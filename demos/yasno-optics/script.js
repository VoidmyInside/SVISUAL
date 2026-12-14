(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const FRAMES = [
    {
      id: 'YN-01', cat: 'optical', chip: 'ТИТАН · 9 ГРАММ',
      name: 'AIR TITANIUM 01',
      desc: 'Невесомая японская титановая оправа с мягкими силиконовыми носоупорами — вообще не оставляет следов к вечеру.',
      price: '16 900 ₽', img: './assets/images/frame-titanium.jpg'
    },
    {
      id: 'YN-02', cat: 'optical', chip: 'АЦЕТАТ MAZZUCCHELLI',
      name: 'AMBER TORTOISE ARCH',
      desc: 'Скульптурная геометрия из итальянского био-ацетата тёплого янтарного оттенка. Идеально держит диоптрии до −8.0.',
      price: '14 400 ₽', img: './assets/images/frame-acetate.jpg'
    },
    {
      id: 'YN-03', cat: 'sun', chip: 'ПОЛЯРИЗАЦИЯ UV400',
      name: 'SOLAR GRAPHITE 04',
      desc: 'Солнцезащитная архитектурная оправа с возможностью установки диоптрийных поляризационных линз для вождения.',
      price: '15 800 ₽', img: './assets/images/frame-sun.jpg'
    },
    {
      id: 'YN-04', cat: 'lenses', chip: 'НЕМЕЦКАЯ ОПТИКА',
      name: 'ZEISS DIGITAL BLUEGUARD',
      desc: 'Тонкие асферические линзы с фильтром синего спектра для тех, кто проводит за экранами больше 6 часов в день.',
      price: 'от 9 500 ₽', img: './assets/images/optics-diagnostic.jpg'
    },
    {
      id: 'YN-05', cat: 'lenses', chip: 'ФОТОХРОМ · ХАМЕЛЕОН',
      name: 'TRANSITIONS GEN S',
      desc: 'Прозрачные в помещении, затемняются на солнце за 25 секунд — одни очки вместо двух пар на весь год.',
      price: 'от 13 200 ₽', img: './assets/images/frame-sun.jpg'
    },
    {
      id: 'YN-06', cat: 'optical', chip: 'МИНИМАЛИЗМ · УНИСЕКС',
      name: 'SCANDI CLEAR LINE',
      desc: 'Светлая полупрозрачная оправа с пружинными флексами — универсальный акцент под деловой и повседневный образ.',
      price: '12 900 ₽', img: './assets/images/hero-optics.jpg'
    }
  ];

  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 2600);
  }

  /* 1. Render Frames Catalog */
  const grid = document.getElementById('framesGrid');
  function renderFrames(filter = 'all') {
    if (!grid) return;
    const list = filter === 'all' ? FRAMES : FRAMES.filter((f) => f.cat === filter);
    grid.innerHTML = '';
    list.forEach((f) => {
      const card = document.createElement('article');
      card.className = 'frame-card';
      const media = document.createElement('div');
      media.className = 'frame-media';
      media.dataset.cursor = 'view';
      const img = document.createElement('img');
      img.src = f.img;
      img.alt = f.name;
      img.width = 864;
      img.height = 648;
      img.loading = 'lazy';
      const chip = document.createElement('span');
      chip.className = 'frame-chip';
      chip.textContent = f.chip;
      media.append(img, chip);
      media.addEventListener('click', () => openFrameModal(f));

      const body = document.createElement('div');
      body.className = 'frame-body';
      const h3 = document.createElement('h3');
      h3.textContent = f.name;
      const p = document.createElement('p');
      p.textContent = f.desc;
      const foot = document.createElement('div');
      foot.className = 'frame-foot';
      const pr = document.createElement('span');
      pr.className = 'frame-price';
      pr.textContent = f.price;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-mini';
      btn.dataset.cursor = 'magnetic';
      btn.textContent = 'Примерить →';
      btn.addEventListener('click', () => openFrameModal(f));
      foot.append(pr, btn);
      body.append(h3, p, foot);
      card.append(media, body);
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
      renderFrames(b.dataset.filter || 'all');
    });
  });
  renderFrames('all');

  /* 2. Interactive Diopter Blur Simulator */
  const slider = document.getElementById('diopterSlider');
  const board = document.getElementById('sivtsevBoard');
  const badge = document.getElementById('diopterBadge');
  function updateDiopters() {
    const val = parseFloat(slider?.value || '0');
    if (board) board.style.filter = val === 0 ? 'none' : `blur(${(val * 2.2).toFixed(1)}px)`;
    if (badge) badge.textContent = val === 0 ? '0.00 D · ЧЁТКОЕ ЗРЕНИЕ' : `−${val.toFixed(2)} D · БЕЗ КОРРЕКЦИИ`;
  }
  slider?.addEventListener('input', updateDiopters);
  document.getElementById('resetFocusBtn')?.addEventListener('click', () => {
    if (slider) slider.value = '0';
    updateDiopters();
    showToast('Фокус 1.0 восстановлен');
  });

  /* 3. Dialogs with Light-Dismiss Fallback */
  const frameDialog = document.getElementById('frameDialog');
  const frameDlgBody = document.getElementById('frameDlgBody');
  const bookDialog = document.getElementById('bookDialog');
  const mobDialog = document.getElementById('mobNavDialog');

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
  [frameDialog, bookDialog, mobDialog].forEach(wireDialog);

  function openFrameModal(f) {
    if (!frameDialog || !frameDlgBody) return;
    frameDlgBody.innerHTML = '';
    const img = document.createElement('img');
    img.src = f.img;
    img.alt = f.name;
    const info = document.createElement('div');
    info.className = 'modal-frame-info';
    const chip = document.createElement('span');
    chip.className = 'mono-accent';
    chip.textContent = `${f.id} · ${f.chip}`;
    const title = document.createElement('h2');
    title.id = 'frameDlgTitle';
    title.className = 'modal-title';
    title.textContent = f.name;
    const desc = document.createElement('p');
    desc.className = 'body-muted';
    desc.textContent = f.desc;
    const pr = document.createElement('strong');
    pr.className = 'frame-price';
    pr.textContent = f.price;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-cobalt btn-full';
    btn.textContent = 'Отложить на примерку в салоне';
    btn.addEventListener('click', () => {
      frameDialog.close();
      bookDialog?.showModal();
      showToast(`Оправа ${f.name} выбрана для примерки`);
    });
    info.append(chip, title, desc, pr, btn);
    frameDlgBody.append(img, info);
    frameDialog.showModal();
  }

  ['openBookBtn', 'heroBookBtn', 'diagBookBtn', 'astigBookBtn', 'footerBookBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => bookDialog?.showModal());
  });
  document.getElementById('openMobBtn')?.addEventListener('click', () => mobDialog?.showModal());
  document.querySelectorAll('[data-mob-link]').forEach((a) => a.addEventListener('click', () => mobDialog?.close()));

  document.getElementById('bookForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = (document.getElementById('bookPhone')?.value || '').trim();
    const fb = document.getElementById('bookFeedback');
    if (phone.length < 6) {
      if (fb) fb.textContent = 'Пожалуйста, укажите номер телефона.';
      return;
    }
    const code = Math.floor(100 + Math.random() * 900);
    if (fb) fb.textContent = `✓ Запись #YN-${code} подтверждена! Администратор пришлёт напоминание.`;
    showToast(`Запись #YN-${code} оформлена`);
  });

  document.getElementById('rxForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('rxPhone');
    const fb = document.getElementById('rxFeedback');
    if ((inp?.value || '').trim().length < 6) {
      if (fb) fb.textContent = 'Укажите телефон для подбора времени.';
      return;
    }
    if (fb) fb.textContent = '✓ Перезвоним в течение 10 минут и подберём окно к оптометристу.';
    if (inp) inp.value = '';
    showToast('Запрос на запись принят');
  });

  /* 4. Scrollspy, Progress & Parallax */
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('scroll-progress');
  const hero = document.getElementById('hero');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const sections = ['diagnostics', 'frames', 'vision-test'].map((id) => document.getElementById(id)).filter(Boolean);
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
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 220) active = 'rx-footer';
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
    document.querySelectorAll('.focus-reveal').forEach((el) => io.observe(el));
  }

  if (!prefersReduced) {
    const pNodes = Array.from(document.querySelectorAll('[data-parallax-speed]'));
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
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(step); } }, { passive: true });
    step();
  }

  /* 5. Optical Lens Cursor */
  if (finePointer && !prefersReduced) {
    const lens = document.getElementById('lensCursor');
    const label = document.getElementById('lensLabel');
    if (lens && label) {
      document.body.classList.add('has-lens');
      let mx = 0, my = 0, lx = 0, ly = 0;
      window.addEventListener('pointermove', (e) => {
        mx = e.clientX; my = e.clientY;
        document.body.classList.add('lens-on');
        const mode = e.target.closest('[data-cursor]')?.dataset.cursor || '';
        document.body.classList.toggle('lens-mag', mode === 'magnetic');
        document.body.classList.toggle('lens-zoom', mode === 'lens');
        if (mode === 'view') {
          label.textContent = 'ПРИМЕРИТЬ →';
          document.body.classList.add('lens-view');
        } else {
          document.body.classList.remove('lens-view');
        }
      }, { passive: true });
      document.addEventListener('pointerleave', () => document.body.classList.remove('lens-on', 'lens-mag', 'lens-view', 'lens-zoom'));
      const tick = () => {
        lx += (mx - lx) * 0.19;
        ly += (my - ly) * 0.19;
        lens.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`;
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }
})();
