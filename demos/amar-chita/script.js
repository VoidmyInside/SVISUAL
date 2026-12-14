(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const MENU = [
    { id: 'AM-1', cat: 'buuzy', name: 'Буузы классические', weight: '95 г / шт.', price: 115, desc: 'Рубленая говядина и свинина, репчатый лук, тонкое тесто и 33 защипа на пару.', img: './assets/images/dish-buuzy.jpg' },
    { id: 'AM-2', cat: 'buuzy', name: 'Буузы с мраморной говядиной', weight: '100 г / шт.', price: 145, desc: 'Чистая рубленная говядина Агинских степей с насыщенным бульоном внутри.', img: './assets/images/hero-amar.jpg' },
    { id: 'AM-3', cat: 'buuzy', name: 'Буузы с бараниной и мангиром', weight: '95 г / шт.', price: 140, desc: 'Нежная молодая баранина с ароматным забайкальским диким луком мангиром.', img: './assets/images/dish-buuzy.jpg' },
    { id: 'AM-4', cat: 'soups', name: 'Бухлёр на кости', weight: '420 г', price: 440, desc: 'Наваристый прозрачный бульон 6-часового томления, крупный кусок говядины, картофель и зелень.', img: './assets/images/dish-buhler.jpg' },
    { id: 'AM-5', cat: 'soups', name: 'Шулэн с домашней лапшой', weight: '380 г', price: 320, desc: 'Крепкий говяжий бульон с тонкой лапшой ручной нарезки и зелёным луком.', img: './assets/images/dish-buhler.jpg' },
    { id: 'AM-6', cat: 'hot', name: 'Хушууры со сковороды', weight: '110 г / шт.', price: 130, desc: 'Хрустящие золотистые мясные пирожки из тонкого теста с острым соусом.', img: './assets/images/dish-hushuur.jpg' },
    { id: 'AM-7', cat: 'hot', name: 'Цуйван по-домашнему', weight: '350 г', price: 410, desc: 'Паровая лапша, томлёная с сочной говядиной, сладким перцем и пряностями.', img: './assets/images/dish-hushuur.jpg' },
    { id: 'AM-8', cat: 'sweet', name: 'Боовы с урмэ и зутраан сай', weight: '260 г + 300 мл', price: 290, desc: 'Хрустящие румяные боовы, густые сливки урмэ с брусникой и зелёный чай с молоком.', img: './assets/images/dish-tea-boovy.jpg' }
  ];

  const BLESSINGS = [
    '«Пусть дорога будет белой (Сагаан харгы!), а за столом всегда собираются близкие и радостные вести.»',
    '«Пусть очаг в доме горит ровно, бульон будет горячим, а год приносит достаток и ясное небо над Читой.»',
    '«Амар мэндэ! Пусть каждый ваш день начинается со спокойного сердца и тёплой пиалы зелёного чая.»',
    '«Желаем крепкого здоровья, как забайкальский кедр, и щедрости, как летняя бурятская степь.»'
  ];

  const cart = new Map();
  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 2400);
  }

  function updateCart() {
    const countEl = document.getElementById('cartCount');
    const listEl = document.getElementById('cartList');
    const totalEl = document.getElementById('cartTotal');
    let qty = 0, sum = 0;
    cart.forEach((e) => { qty += e.qty; sum += e.qty * e.dish.price; });
    if (countEl) countEl.textContent = String(qty);
    if (totalEl) totalEl.textContent = `${sum.toLocaleString('ru-RU')} ₽`;
    if (!listEl) return;
    listEl.innerHTML = '';
    if (cart.size === 0) {
      const empty = document.createElement('p');
      empty.className = 'body-muted';
      empty.textContent = 'Корзина пуста — добавьте горячие буузы, бухлёр или хушууры.';
      listEl.appendChild(empty);
      return;
    }
    cart.forEach((entry, id) => {
      const row = document.createElement('div');
      row.className = 'cart-row';
      const left = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = entry.dish.name;
      const qtyBox = document.createElement('div');
      qtyBox.className = 'cart-qty';
      const minus = document.createElement('button');
      minus.type = 'button'; minus.textContent = '−';
      minus.addEventListener('click', () => {
        if (entry.qty > 1) entry.qty -= 1; else cart.delete(id);
        updateCart();
      });
      const num = document.createElement('span');
      num.className = 'mono-label'; num.textContent = String(entry.qty);
      const plus = document.createElement('button');
      plus.type = 'button'; plus.textContent = '+';
      plus.addEventListener('click', () => { entry.qty += 1; updateCart(); });
      qtyBox.append(minus, num, plus);
      left.append(title, qtyBox);
      const price = document.createElement('span');
      price.className = 'mono-label';
      price.textContent = `${(entry.qty * entry.dish.price).toLocaleString('ru-RU')} ₽`;
      row.append(left, price);
      listEl.appendChild(row);
    });
  }

  function addDish(dish) {
    const cur = cart.get(dish.id);
    if (cur) cur.qty += 1; else cart.set(dish.id, { dish, qty: 1 });
    updateCart();
    showToast(`В заказе: ${dish.name}`);
  }

  const menuGrid = document.getElementById('menuGrid');
  function renderMenu(filter = 'all') {
    if (!menuGrid) return;
    const list = filter === 'all' ? MENU : MENU.filter((m) => m.cat === filter);
    menuGrid.innerHTML = '';
    list.forEach((dish) => {
      const card = document.createElement('article');
      card.className = 'dish-card';
      const media = document.createElement('div');
      media.className = 'dish-media';
      media.dataset.cursor = 'dish';
      const img = document.createElement('img');
      img.src = dish.img; img.alt = dish.name; img.width = 800; img.height = 600; img.loading = 'lazy';
      const wt = document.createElement('span');
      wt.className = 'dish-weight'; wt.textContent = dish.weight;
      media.append(img, wt);
      media.addEventListener('click', () => addDish(dish));

      const body = document.createElement('div');
      body.className = 'dish-body';
      const h3 = document.createElement('h3'); h3.textContent = dish.name;
      const p = document.createElement('p'); p.textContent = dish.desc;
      const foot = document.createElement('div'); foot.className = 'dish-foot';
      const pr = document.createElement('span'); pr.className = 'dish-price'; pr.textContent = `${dish.price} ₽`;
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn-add-dish';
      btn.dataset.cursor = 'magnetic'; btn.textContent = '+ В заказ';
      btn.addEventListener('click', () => addDish(dish));
      foot.append(pr, btn);
      body.append(h3, p, foot);
      card.append(media, body);
      menuGrid.appendChild(card);
    });
  }

  document.querySelectorAll('.filter-pill').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((x) => {
        const a = x === b;
        x.classList.toggle('is-active', a);
        x.setAttribute('aria-selected', String(a));
      });
      renderMenu(b.dataset.filter || 'all');
    });
  });
  renderMenu('all');
  updateCart();

  /* Footer Steppe Blessings */
  let bIdx = 0;
  const bText = document.getElementById('blessingText');
  document.getElementById('nextBlessingBtn')?.addEventListener('click', () => {
    bIdx = (bIdx + 1) % BLESSINGS.length;
    if (bText) bText.textContent = BLESSINGS[bIdx];
  });

  /* Dialogs with Light-Dismiss Fallback */
  const cartDialog = document.getElementById('cartDialog');
  const reserveDialog = document.getElementById('reserveDialog');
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
  [cartDialog, reserveDialog, mobDialog].forEach(wireDialog);

  document.getElementById('openCartBtn')?.addEventListener('click', () => cartDialog?.showModal());
  ['openReserveBtn', 'heroReserveBtn', 'footerReserveBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => reserveDialog?.showModal());
  });
  document.getElementById('openMobBtn')?.addEventListener('click', () => mobDialog?.showModal());
  document.querySelectorAll('[data-mob-link]').forEach((a) => a.addEventListener('click', () => mobDialog?.close()));

  document.getElementById('submitOrderBtn')?.addEventListener('click', () => {
    const msg = document.getElementById('cartMsg');
    if (cart.size === 0) return;
    const num = Math.floor(100 + Math.random() * 900);
    if (msg) msg.textContent = `✓ Заказ #AM-${num} передан на кухню в Чите! Ожидайте курьера через ~45 минут.`;
    cart.clear();
    updateCart();
    showToast(`Заказ #AM-${num} принят на кухню`);
  });

  document.getElementById('reserveForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const ph = (document.getElementById('rPhone')?.value || '').trim();
    const fb = document.getElementById('resFeedback');
    if (ph.length < 6) { if (fb) fb.textContent = 'Укажите номер телефона.'; return; }
    if (fb) fb.textContent = '✓ Столик забронирован на ул. Ленина, 94! Ждём вас в «Амаре».';
    showToast('Столик забронирован');
  });

  document.getElementById('footerOrderForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('uPhone');
    const fb = document.getElementById('uFeedback');
    if ((inp?.value || '').trim().length < 6) { if (fb) fb.textContent = 'Введите номер телефона.'; return; }
    if (fb) fb.textContent = '✓ Спасибо! Администратор перезвонит в течение 10 минут.';
    if (inp) inp.value = '';
    showToast('Запрос на предзаказ принят');
  });

  /* Scrollspy, Progress & Parallax */
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('scroll-progress');
  const hero = document.getElementById('hero');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const sections = ['menu', 'tradition', 'delivery'].map((id) => document.getElementById(id)).filter(Boolean);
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
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 220) active = 'ulzy-footer';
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
    const ghost = document.getElementById('tradGhost');
    const tradSec = document.getElementById('tradition');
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
      if (ghost && tradSec) {
        const r = tradSec.getBoundingClientRect();
        if (r.bottom > -100 && r.top < vh + 100) {
          const p = (vh - r.top) / (vh + r.height);
          ghost.style.transform = `translate3d(${((p - 0.5) * -260).toFixed(1)}px, 0, 0)`;
        }
      }
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(step); } }, { passive: true });
    step();
  }

  /* Ceramic Stamp Cursor */
  if (finePointer && !prefersReduced) {
    const cur = document.getElementById('stampCursor');
    const lbl = document.getElementById('stampLabel');
    if (cur && lbl) {
      document.body.classList.add('has-stamp');
      let mx = 0, my = 0, cx = 0, cy = 0;
      window.addEventListener('pointermove', (e) => {
        mx = e.clientX; my = e.clientY;
        document.body.classList.add('stamp-on');
        const mode = e.target.closest('[data-cursor]')?.dataset.cursor || '';
        document.body.classList.toggle('stamp-mag', mode === 'magnetic');
        if (mode === 'dish') { lbl.textContent = '+ В ЗАКАЗ'; document.body.classList.add('stamp-dish'); }
        else document.body.classList.remove('stamp-dish');
      }, { passive: true });
      document.addEventListener('pointerleave', () => document.body.classList.remove('stamp-on', 'stamp-mag', 'stamp-dish'));
      const loop = () => {
        cx += (mx - cx) * 0.19; cy += (my - cy) * 0.19;
        cur.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }
})();
