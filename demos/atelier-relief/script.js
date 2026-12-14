(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const WORKS = [
    { id: 'AR-01', cat: 'basrelief', name: 'Дюны тишины', dim: '340 × 260 см', mat: 'Архитектурный гипс', price: 'от 28 000 ₽ / м²', desc: 'Плавные волны песчаных дюн, вырезанные вручную прямо по стене гостиной под скрытую верхнюю подсветку.', img: './assets/images/art-basrelief.jpg' },
    { id: 'AR-02', cat: 'panno', name: 'Триптих «Арка и камень»', dim: '210 × 140 см', mat: 'Известковая паста · Травертин', price: '165 000 ₽', desc: 'Модульное скульптурное панно из трёх панелей на скрытом алюминиевом подвесе — идеально над консолью или диваном.', img: './assets/images/art-panno.jpg' },
    { id: 'AR-03', cat: 'sculpture', name: 'Монолит №07', dim: '115 × 42 см', mat: 'Травертин · Белый гипс', price: '140 000 ₽', desc: 'Напольная органическая скульптура на каменном постаменте для входной группы или галерейного холла.', img: './assets/images/art-sculpture.jpg' },
    { id: 'AR-04', cat: 'basrelief', name: 'Флора в известняке', dim: '280 × 240 см', mat: 'Скульптурный гипс · Патина', price: 'от 34 000 ₽ / м²', desc: 'Деликатный ботанический рельеф с глубиной проработки до 65 мм для спальни в стиле quiet luxury.', img: './assets/images/hero-relief.jpg' },
    { id: 'AR-05', cat: 'panno', name: 'Горизонт Микроцемента', dim: '180 × 120 см', mat: 'Микроцемент · Бронзовый штрих', price: '128 000 ₽', desc: 'Монолитное влагостойкое панно с мягким перепадом плоскостей и ручной металлической патиной.', img: './assets/images/art-panno.jpg' },
    { id: 'AR-06', cat: 'sculpture', name: 'Торс «Форма света»', dim: '68 × 32 см', mat: 'Литой гипс · Тёплый воск', price: '76 000 ₽', desc: 'Камерная настольная пластика, обработанная натуральным пчелиным воском для мягкого шёлкового сияния.', img: './assets/images/art-sculpture.jpg' }
  ];

  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 2500);
  }

  /* 1. Render Works Gallery */
  const grid = document.getElementById('worksGrid');
  function renderWorks(filter = 'all') {
    if (!grid) return;
    const list = filter === 'all' ? WORKS : WORKS.filter((w) => w.cat === filter);
    grid.innerHTML = '';
    list.forEach((w) => {
      const card = document.createElement('article');
      card.className = 'work-card';
      const media = document.createElement('div');
      media.className = 'work-media';
      media.dataset.cursor = 'art';
      const img = document.createElement('img');
      img.src = w.img; img.alt = w.name; img.width = 900; img.height = 1125; img.loading = 'lazy';
      const dim = document.createElement('span');
      dim.className = 'work-dim'; dim.textContent = w.dim;
      media.append(img, dim);
      media.addEventListener('click', () => openWorkModal(w));

      const meta = document.createElement('div');
      meta.className = 'work-meta';
      const h3 = document.createElement('h3'); h3.textContent = w.name;
      const sub = document.createElement('div'); sub.className = 'work-sub';
      const m = document.createElement('span'); m.textContent = w.mat;
      const p = document.createElement('strong'); p.textContent = w.price;
      sub.append(m, p);
      meta.append(h3, sub);
      card.append(media, meta);
      grid.appendChild(card);
    });
  }

  document.querySelectorAll('.filter-pill').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((x) => {
        const a = x === b;
        x.classList.toggle('is-active', a);
        x.setAttribute('aria-selected', String(a));
      });
      renderWorks(b.dataset.filter || 'all');
    });
  });
  renderWorks('all');

  /* 2. Interactive Raking Light Simulator */
  const lightRange = document.getElementById('lightAngle');
  const lightStage = document.getElementById('lightStage');
  const lightReadout = document.getElementById('lightReadout');

  function updateLight(val) {
    const v = Number(val);
    const sx = ((50 - v) / 50) * 28;
    const sy = 8 + Math.abs(50 - v) * 0.24;
    if (lightStage) {
      lightStage.style.setProperty('--lx', `${v}%`);
      lightStage.style.setProperty('--shadow-x', `${sx.toFixed(1)}px`);
      lightStage.style.setProperty('--shadow-y', `${sy.toFixed(1)}px`);
    }
    if (lightReadout) {
      const deg = Math.round(12 + (v / 100) * 68);
      if (v < 34) lightReadout.textContent = `09:00 · УТРЕННИЙ СКОЛЬЗЯЩИЙ (${deg}°)`;
      else if (v < 68) lightReadout.textContent = `13:30 · ГАЛЕРЕЙНЫЙ ДЕНЬ (${deg}°)`;
      else lightReadout.textContent = `20:30 · ВЕЧЕРНИЙ СПОТ (${deg}°)`;
    }
  }
  lightRange?.addEventListener('input', () => updateLight(lightRange.value));
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-btn').forEach((x) => x.classList.remove('is-active'));
      btn.classList.add('is-active');
      const ang = btn.dataset.angle || '22';
      if (lightRange) lightRange.value = ang;
      updateLight(ang);
    });
  });
  updateLight(22);

  /* 3. Footer Tactile Material Swatches */
  const matReadout = document.getElementById('matReadout');
  document.querySelectorAll('.mat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mat-btn').forEach((x) => x.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (matReadout && btn.dataset.mat) matReadout.textContent = btn.dataset.mat;
    });
  });

  /* 4. Native Dialogs with Light-Dismiss Fallback */
  const workDialog = document.getElementById('workDialog');
  const workBody = document.getElementById('workDlgBody');
  const commDialog = document.getElementById('commDialog');
  const mobDialog = document.getElementById('mobDialog');

  function wireDialog(d) {
    if (!d) return;
    d.querySelectorAll('[data-close-dialog]').forEach((b) => b.addEventListener('click', () => d.close()));
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      d.addEventListener('click', (e) => {
        if (e.target !== d) return;
        const r = d.getBoundingClientRect();
        if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) d.close();
      });
    }
  }
  [workDialog, commDialog, mobDialog].forEach(wireDialog);

  function openWorkModal(w) {
    if (!workDialog || !workBody) return;
    workBody.innerHTML = '';
    const img = document.createElement('img');
    img.src = w.img; img.alt = w.name;
    const info = document.createElement('div');
    info.className = 'modal-work-info';
    const tag = document.createElement('span');
    tag.className = 'mono-bronze'; tag.textContent = `${w.id} · ${w.dim}`;
    const title = document.createElement('h2');
    title.id = 'workDlgTitle'; title.className = 'modal-title'; title.textContent = w.name;
    const mat = document.createElement('span');
    mat.className = 'mono-label'; mat.textContent = w.mat;
    const desc = document.createElement('p');
    desc.className = 'body-muted'; desc.textContent = w.desc;
    const price = document.createElement('strong');
    price.textContent = w.price;
    const cta = document.createElement('button');
    cta.type = 'button'; cta.className = 'btn-bronze btn-full';
    cta.textContent = 'Заказать адаптацию под мой интерьер';
    cta.addEventListener('click', () => {
      workDialog.close();
      const sz = document.getElementById('cSize');
      if (sz) sz.value = `Референс «${w.name}» (${w.mat})`;
      commDialog?.showModal();
    });
    info.append(tag, title, mat, desc, price, cta);
    workBody.append(img, info);
    workDialog.showModal();
  }

  ['openCommissionBtn', 'heroCommissionBtn', 'footerCommBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => commDialog?.showModal());
  });
  document.getElementById('openMobBtn')?.addEventListener('click', () => mobDialog?.showModal());
  document.querySelectorAll('[data-mob-link]').forEach((a) => a.addEventListener('click', () => mobDialog?.close()));

  document.getElementById('commForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const ct = (document.getElementById('cContact')?.value || '').trim();
    const fb = document.getElementById('commFeedback');
    if (ct.length < 4) { if (fb) fb.textContent = 'Укажите телефон или Telegram.'; return; }
    if (fb) fb.textContent = '✓ Запрос передан ведущему скульптору. Ответим в течение дня!';
    showToast('Запрос на эскиз отправлен');
  });

  document.getElementById('catalogForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('catEmail');
    const fb = document.getElementById('catFeedback');
    if ((inp?.value || '').trim().length < 4) { if (fb) fb.textContent = 'Укажите email или @telegram.'; return; }
    if (fb) fb.textContent = '✓ Каталог фактур и 3D-библиотека отправлены!';
    if (inp) inp.value = '';
    showToast('PDF-каталог отправлен');
  });

  /* 5. Scrollspy, Progress & Parallax */
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('scroll-progress');
  const hero = document.getElementById('hero');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const sections = ['works', 'light-study', 'atelier'].map((id) => document.getElementById(id)).filter(Boolean);
  const needProg = !CSS.supports('animation-timeline', 'scroll()');

  function onScroll() {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 48);
    if (needProg && progress && !prefersReduced) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    }
    let active = '';
    const heroLimit = hero ? hero.offsetHeight * 0.5 : 340;
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 220) active = 'plaque-footer';
    else if (y >= heroLimit) for (const s of sections) if (s.getBoundingClientRect().top <= 240) active = s.id;
    navLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.section === active));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)') && !prefersReduced) {
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.14 });
    document.querySelectorAll('.reveal-up').forEach((el) => io.observe(el));
  }

  if (!prefersReduced) {
    const pNodes = Array.from(document.querySelectorAll('[data-parallax-speed]'));
    const ghost = document.getElementById('atelierGhost');
    const atSec = document.getElementById('atelier');
    let ticking = false;
    const step = () => {
      ticking = false;
      const vh = window.innerHeight;
      pNodes.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const speed = parseFloat(el.dataset.parallaxSpeed || '0');
        const shift = Math.max(-96, Math.min(96, (r.top + r.height * 0.5 - vh * 0.5) * speed));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
      if (ghost && atSec) {
        const r = atSec.getBoundingClientRect();
        if (r.bottom > -100 && r.top < vh + 100) {
          const p = (vh - r.top) / (vh + r.height);
          ghost.style.transform = `translate3d(${((p - 0.5) * -260).toFixed(1)}px, 0, 0)`;
        }
      }
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(step); } }, { passive: true });
    step();
  }

  /* Gallery Cursor */
  if (finePointer && !prefersReduced) {
    const cur = document.getElementById('galleryCursor');
    const lbl = document.getElementById('gcLabel');
    if (cur && lbl) {
      document.body.classList.add('has-gc');
      let mx = 0, my = 0, cx = 0, cy = 0;
      window.addEventListener('pointermove', (e) => {
        mx = e.clientX; my = e.clientY;
        document.body.classList.add('gc-on');
        const mode = e.target.closest('[data-cursor]')?.dataset.cursor || '';
        document.body.classList.toggle('gc-mag', mode === 'magnetic');
        if (mode === 'art') { lbl.textContent = 'РАБОТА →'; document.body.classList.add('gc-art'); }
        else document.body.classList.remove('gc-art');
      }, { passive: true });
      document.addEventListener('pointerleave', () => document.body.classList.remove('gc-on', 'gc-mag', 'gc-art'));
      const loop = () => {
        cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18;
        cur.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }
})();
