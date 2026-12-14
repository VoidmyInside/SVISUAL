(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const SYSTEMS = [
    {
      id: 'sectional',
      audience: 'private',
      badge: 'ЧАСТНЫЙ ГАРАЖ · 45 ММ',
      name: 'Секционные гаражные ворота',
      desc: 'Тёплое полотно с энергоэффективной сэндвич-панелью 45 мм и EPDM-уплотнителем по периметру. Сохраняют тепло в гараже даже в −40°C.',
      specs: ['Панель 45 мм', '25 000 циклов', 'Защита от обрыва пружин', 'Любой RAL + фактура дерева'],
      price: 'от 78 000 ₽',
      img: './assets/images/hero-gates.jpg'
    },
    {
      id: 'sliding',
      audience: 'private',
      badge: 'ВЪЕЗД НА УЧАСТОК · КОНСОЛЬ',
      name: 'Откатные уличные ворота',
      desc: 'Алюминиевая или стальная рама без нижнего рельса в проёме — не нужно чистить снег на линии въезда. Плавный ход на роликовых опорах.',
      specs: ['Проём до 6.5 м', 'Винтовые сваи / бетон', 'Заполнение штакетник / жалюзи', 'Привод с зубчатой рейкой'],
      price: 'от 96 000 ₽',
      img: './assets/images/gate-sliding.jpg'
    },
    {
      id: 'industrial',
      audience: 'industrial',
      badge: 'СКЛАДЫ · СТО · ТЕРМИНАЛЫ',
      name: 'Промышленные панорамные ворота',
      desc: 'Усиленные направляющие из стали 2 мм, торсионный ресурс до 100 000 циклов, панорамное остекление для автомойки, СТО и логистических доков.',
      specs: ['Проём до 8 × 7 м', '100 000 циклов', 'Валный привод 380V/230V', 'Антикоррозийный пакет'],
      price: 'от 148 000 ₽',
      img: './assets/images/gate-industrial.jpg'
    },
    {
      id: 'automation',
      audience: 'industrial',
      badge: 'КОНТРОЛЬ ДОСТУПА · 24/7',
      name: 'Шлагбаумы и умная автоматика',
      desc: 'Скоростные шлагбаумы для ЖК и паркингов, автоматизация уже установленных распашных/откатных ворот, GSM-модули и распознавание номеров.',
      specs: ['Стрела 3–6 м', 'Открытие за 1.8 сек', 'GSM + Wi-Fi + Apple/Android', 'Обогрев блока до −45°C'],
      price: 'от 44 000 ₽',
      img: './assets/images/gate-automation.jpg'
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

  /* 1. Hero Live Remote Gate Toggle */
  const gateLeaf = document.getElementById('gateLeaf');
  const gateBtn = document.getElementById('gateToggleBtn');
  const remoteState = document.getElementById('remoteState');
  let gateOpen = false;
  gateBtn?.addEventListener('click', () => {
    gateOpen = !gateOpen;
    gateLeaf?.classList.toggle('is-open', gateOpen);
    if (gateBtn) gateBtn.textContent = gateOpen ? '▼ ЗАКРЫТЬ ВОРОТА' : '▲ ОТКРЫТЬ ВОРОТА';
    if (remoteState) remoteState.textContent = gateOpen ? 'ОТКРЫТО 100%' : 'ЗАКРЫТО 0%';
  });

  /* 2. Systems Catalog & Filtering */
  const grid = document.getElementById('systemsGrid');
  function renderSystems(filter = 'all') {
    if (!grid) return;
    const list = filter === 'all' ? SYSTEMS : SYSTEMS.filter((s) => s.audience === filter);
    grid.innerHTML = '';
    list.forEach((sys) => {
      const card = document.createElement('article');
      card.className = 'sys-card';

      const media = document.createElement('div');
      media.className = 'sys-media';
      media.dataset.cursor = 'view';
      const img = document.createElement('img');
      img.src = sys.img;
      img.alt = sys.name;
      img.width = 1344;
      img.height = 840;
      img.loading = 'lazy';
      const tag = document.createElement('span');
      tag.className = 'sys-tag';
      tag.textContent = sys.badge;
      media.append(img, tag);
      media.addEventListener('click', () => openSystemModal(sys));

      const body = document.createElement('div');
      body.className = 'sys-body';
      const h3 = document.createElement('h3');
      h3.textContent = sys.name;
      const p = document.createElement('p');
      p.textContent = sys.desc;
      const specs = document.createElement('div');
      specs.className = 'sys-specs';
      sys.specs.forEach((sp) => {
        const s = document.createElement('span');
        s.textContent = sp;
        specs.appendChild(s);
      });
      const foot = document.createElement('div');
      foot.className = 'sys-foot';
      const price = document.createElement('span');
      price.className = 'sys-price';
      price.textContent = sys.price;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-outline-dark';
      btn.dataset.cursor = 'magnetic';
      btn.textContent = 'Характеристики →';
      btn.addEventListener('click', () => openSystemModal(sys));
      foot.append(price, btn);

      body.append(h3, p, specs, foot);
      card.append(media, body);
      grid.appendChild(card);
    });
  }

  document.querySelectorAll('.filter-btn').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((x) => {
        const active = x === b;
        x.classList.toggle('is-active', active);
        x.setAttribute('aria-selected', String(active));
      });
      renderSystems(b.dataset.filter || 'all');
    });
  });
  renderSystems('all');

  /* 3. Interactive Live Blueprint Calculator */
  let calcBase = 78000;
  let calcTypeName = 'Секционные гаражные';
  const widthRange = document.getElementById('widthRange');
  const heightRange = document.getElementById('heightRange');
  const widthOut = document.getElementById('widthOut');
  const heightOut = document.getElementById('heightOut');
  const bpWidthLabel = document.getElementById('bpWidthLabel');
  const bpHeightLabel = document.getElementById('bpHeightLabel');
  const bpArea = document.getElementById('bpArea');
  const bpDoor = document.getElementById('bpDoor');
  const bpWicket = document.getElementById('bpWicket');
  const calcTotal = document.getElementById('calcTotal');
  const calcSummaryText = document.getElementById('calcSummaryText');
  const checks = Array.from(document.querySelectorAll('.calc-checks input[type="checkbox"]'));

  let currentEstimateSummary = '';

  function recalc() {
    const w = parseFloat(widthRange?.value || '3.0');
    const h = parseFloat(heightRange?.value || '2.4');
    const area = w * h;
    const areaFactor = Math.max(0.85, area / 7.2);
    let total = Math.round((calcBase * areaFactor) / 500) * 500;
    const picked = [];

    checks.forEach((c) => {
      if (c.checked) {
        total += parseInt(c.dataset.add || '0', 10);
        picked.push(c.parentElement?.querySelector('span')?.textContent?.split(' ')[0] || '');
      }
    });

    if (widthOut) widthOut.textContent = `${w.toFixed(1)} м`;
    if (heightOut) heightOut.textContent = `${h.toFixed(1)} м`;
    if (bpWidthLabel) bpWidthLabel.textContent = `${Math.round(w * 1000).toLocaleString('ru-RU')} мм`;
    if (bpHeightLabel) bpHeightLabel.textContent = `${Math.round(h * 1000).toLocaleString('ru-RU')} мм`;
    if (bpArea) bpArea.textContent = `${area.toFixed(1)} м²`;
    if (bpDoor) {
      bpDoor.style.width = `${Math.round(130 + ((w - 2.2) / 3.8) * 140)}px`;
      bpDoor.style.height = `${Math.round(108 + ((h - 2.0) / 2.5) * 76)}px`;
    }
    const wicketChk = document.getElementById('optWicket');
    if (bpWicket && wicketChk) bpWicket.hidden = !wicketChk.checked;

    const priceStr = `${total.toLocaleString('ru-RU')} ₽`;
    if (calcTotal) calcTotal.textContent = priceStr;
    currentEstimateSummary = `${calcTypeName} · ${w.toFixed(1)} × ${h.toFixed(1)} м${picked.length ? ' · ' + picked.join(' + ') : ''} (${priceStr})`;
    if (calcSummaryText) calcSummaryText.textContent = currentEstimateSummary;
  }

  document.querySelectorAll('.calc-type-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.calc-type-btn').forEach((x) => x.classList.remove('is-active'));
      btn.classList.add('is-active');
      calcBase = parseInt(btn.dataset.base || '78000', 10);
      calcTypeName = btn.textContent || '';
      recalc();
    });
  });
  widthRange?.addEventListener('input', recalc);
  heightRange?.addEventListener('input', recalc);
  checks.forEach((c) => c.addEventListener('change', recalc));
  recalc();

  /* 4. Native Dialogs with Light-Dismiss Fallback */
  const sysDialog = document.getElementById('systemDialog');
  const sysBody = document.getElementById('sysDialogBody');
  const measureDialog = document.getElementById('measureDialog');
  const mobileNavDialog = document.getElementById('mobileNavDialog');
  const measureContext = document.getElementById('measureContext');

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
  [sysDialog, measureDialog, mobileNavDialog].forEach(wireDialog);

  function openSystemModal(sys) {
    if (!sysDialog || !sysBody) return;
    sysBody.innerHTML = '';
    const img = document.createElement('img');
    img.src = sys.img;
    img.alt = sys.name;
    const info = document.createElement('div');
    info.className = 'modal-sys-info';
    const badge = document.createElement('span');
    badge.className = 'mono-accent';
    badge.textContent = sys.badge;
    const title = document.createElement('h2');
    title.id = 'sysDialogTitle';
    title.className = 'modal-title';
    title.textContent = sys.name;
    const desc = document.createElement('p');
    desc.className = 'modal-note';
    desc.textContent = sys.desc;
    const specs = document.createElement('div');
    specs.className = 'sys-specs';
    sys.specs.forEach((s) => {
      const sp = document.createElement('span');
      sp.textContent = s;
      specs.appendChild(sp);
    });
    const price = document.createElement('strong');
    price.className = 'sys-price';
    price.textContent = sys.price;
    const cta = document.createElement('button');
    cta.type = 'button';
    cta.className = 'btn-amber btn-full';
    cta.textContent = 'Заказать замер под этот тип';
    cta.addEventListener('click', () => {
      sysDialog.close();
      if (measureContext) measureContext.textContent = `Выбрано: ${sys.name} (${sys.price}). Инженер подготовит точную смету на месте.`;
      measureDialog?.showModal();
    });
    info.append(badge, title, desc, specs, price, cta);
    sysBody.append(img, info);
    sysDialog.showModal();
  }

  document.getElementById('openMeasureBtn')?.addEventListener('click', () => measureDialog?.showModal());
  document.getElementById('footerMeasureBtn')?.addEventListener('click', () => measureDialog?.showModal());
  document.getElementById('lockEstimateBtn')?.addEventListener('click', () => {
    if (measureContext) measureContext.textContent = `Расчёт зафиксирован: ${currentEstimateSummary}`;
    measureDialog?.showModal();
  });
  document.getElementById('openMobileNavBtn')?.addEventListener('click', () => mobileNavDialog?.showModal());
  document.querySelectorAll('[data-mob-link]').forEach((a) => a.addEventListener('click', () => mobileNavDialog?.close()));

  document.getElementById('measureForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = (document.getElementById('mPhone')?.value || '').trim();
    const fb = document.getElementById('measureFeedback');
    if (phone.length < 6) {
      if (fb) fb.textContent = 'Введите корректный номер телефона.';
      return;
    }
    const num = Math.floor(1000 + Math.random() * 9000);
    if (fb) fb.textContent = `✓ Заявка #VKT-${num} принята! Инженер перезвонит в течение 15 минут.`;
    showToast(`Заявка #VKT-${num} отправлена`);
  });

  document.getElementById('footerForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('npPhone');
    const fb = document.getElementById('npFeedback');
    if ((inp?.value || '').trim().length < 6) {
      if (fb) fb.textContent = 'Укажите номер телефона.';
      return;
    }
    if (fb) fb.textContent = '✓ Принято! Инженер свяжется с вами в ближайшее время.';
    if (inp) inp.value = '';
    showToast('Запрос на обратный звонок принят');
  });

  /* 5. Footer Nameplate Diagnostic Modes */
  const modeReadout = document.getElementById('modeReadout');
  document.querySelectorAll('.mode-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.mode-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      if (modeReadout && pill.dataset.mode) modeReadout.textContent = pill.dataset.mode;
    });
  });

  /* 6. Scrollspy, Progress Fallback & Multi-Plane Parallax */
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('scroll-progress');
  const hero = document.getElementById('hero');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const sections = ['systems', 'calculator', 'automation', 'process'].map((id) => document.getElementById(id)).filter(Boolean);
  const needProgFallback = !CSS.supports('animation-timeline', 'scroll()');

  function onScrollUI() {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 48);
    if (needProgFallback && progress && !prefersReduced) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    }
    let active = '';
    const heroLimit = hero ? hero.offsetHeight * 0.5 : 340;
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 220) {
      active = 'nameplate-footer';
    } else if (y >= heroLimit) {
      for (const s of sections) if (s.getBoundingClientRect().top <= 240) active = s.id;
    }
    navLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.section === active));
  }
  window.addEventListener('scroll', onScrollUI, { passive: true });
  onScrollUI();

  if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)') && !prefersReduced) {
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.14 });
    document.querySelectorAll('.reveal-up').forEach((el) => io.observe(el));
  }

  if (!prefersReduced) {
    const pNodes = Array.from(document.querySelectorAll('[data-parallax-speed]'));
    const ghost = document.getElementById('autoGhost');
    const autoSec = document.getElementById('automation');
    let ticking = false;
    const step = () => {
      ticking = false;
      const vh = window.innerHeight;
      pNodes.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const speed = parseFloat(el.dataset.parallaxSpeed || '0');
        const shift = Math.max(-100, Math.min(100, (r.top + r.height * 0.5 - vh * 0.5) * speed));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
      if (ghost && autoSec) {
        const r = autoSec.getBoundingClientRect();
        if (r.bottom > -100 && r.top < vh + 100) {
          const p = (vh - r.top) / (vh + r.height);
          ghost.style.transform = `translate3d(${((p - 0.5) * -260).toFixed(1)}px, 0, 0)`;
        }
      }
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(step); } }, { passive: true });
    step();
  }

  /* 7. Precision Reticle Cursor */
  if (finePointer && !prefersReduced) {
    const reticle = document.getElementById('cursorReticle');
    const label = document.getElementById('cursorLabel');
    if (reticle && label) {
      document.body.classList.add('has-cursor');
      let mx = 0, my = 0, rx = 0, ry = 0;
      window.addEventListener('pointermove', (e) => {
        mx = e.clientX; my = e.clientY;
        document.body.classList.add('cursor-on');
        const mode = e.target.closest('[data-cursor]')?.dataset.cursor || '';
        document.body.classList.toggle('cursor-mag', mode === 'magnetic');
        if (mode === 'view') {
          label.textContent = 'ДЕТАЛИ →';
          document.body.classList.add('cursor-pill');
        } else {
          document.body.classList.remove('cursor-pill');
        }
      }, { passive: true });
      document.addEventListener('pointerleave', () => document.body.classList.remove('cursor-on', 'cursor-mag', 'cursor-pill'));
      const loop = () => {
        rx += (mx - rx) * 0.22;
        ry += (my - ry) * 0.22;
        reticle.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }
})();
