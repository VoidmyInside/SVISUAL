/* ==========================================================================
   LIQUID DRIP — Interactive Logic, Parallax, Liquid Cursor & Modals
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. Drop 04 Catalog Data (All 8 Nano Banana Garments)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 'LD-04-T1',
      category: 'tee',
      categoryLabel: 'Футболка',
      name: 'TOPO WAVE TEE',
      price: 5400,
      gsm: '320 GSM',
      color: 'Washed Ecru',
      fit: 'Boxy Oversize',
      edition: '14 / 50',
      printShort: '2-слойная шелкография на спине (графит + вермилион)',
      printFull: 'Крупная топографическая графика на спине в 2 прохода матовой краской. Вываренный 100% гребенной хлопок 320 г/м² с плотной горловиной 2.8 см.',
      image: './assets/images/product-tee-1.jpg',
      alt: 'Футболка TOPO WAVE TEE цвета washed ecru с графическим принтом-топографией на спине'
    },
    {
      id: 'LD-04-H1',
      category: 'hoodie',
      categoryLabel: 'Худи',
      name: 'MONOLITH SUN HOODIE',
      price: 11900,
      gsm: '480 GSM',
      color: 'Graphite Black',
      fit: 'Double Hood Boxy',
      edition: '06 / 30',
      printShort: 'Объёмная puff-краска + халфтон на груди',
      printFull: 'Архитектурный монолит серебристо-серым пигментом и растровое вермилионное солнце. Футер 480 г/м² без начёса, двойной структурный капюшон.',
      image: './assets/images/product-hoodie-1.jpg',
      alt: 'Тяжёлое графитовое худи MONOLITH SUN HOODIE с принтом монолита и красного халфтон-солнца'
    },
    {
      id: 'LD-04-T2',
      category: 'tee',
      categoryLabel: 'Футболка',
      name: 'SIGNAL GRID TEE',
      price: 5400,
      gsm: '320 GSM',
      color: 'Washed Black',
      fit: 'Drop Shoulder',
      edition: '09 / 50',
      printShort: 'Вытравная печать + плотный вермилион на груди',
      printFull: 'Геометрическая сетка и концентрические дуги на груди в оттенках сырой кости и вермилиона. Энзимная стирка даёт благородный графитовый тон.',
      image: './assets/images/product-tee-2.jpg',
      alt: 'Чёрная вываренная футболка SIGNAL GRID TEE с геометрическим принтом на груди'
    },
    {
      id: 'LD-04-S1',
      category: 'sweatshirt',
      categoryLabel: 'Свитшот',
      name: 'KINETIC LINE CREW',
      price: 8900,
      gsm: '420 GSM',
      color: 'Warm Oatmeal',
      fit: 'Relaxed Heavy Rib',
      edition: '12 / 35',
      printShort: 'Водная краска (чёрный + приглушённый кобальт)',
      printFull: 'Модернистская линейная иллюстрация глубокого проникновения — краска дышит вместе с тканью и не ощущается плёнкой. Усиленный ворот и манжеты.',
      image: './assets/images/product-sweatshirt-1.jpg',
      alt: 'Свитшот KINETIC LINE CREW цвета warm oatmeal с абстрактным чёрно-синим принтом'
    },
    {
      id: 'LD-04-H2',
      category: 'hoodie',
      categoryLabel: 'Худи',
      name: 'CONCRETE ECHO HOODIE',
      price: 12200,
      gsm: '480 GSM',
      color: 'Raw Concrete',
      fit: 'Boxy Oversize',
      edition: '11 / 30',
      printShort: 'Крупный принт на спине, матовый пигмент',
      printFull: 'Бруталистская лестница и рассечённый круг во всю спину. Тяжёлый футер оттенка сырого бетона с двойным капюшоном, который держит форму.',
      image: './assets/images/product-hoodie-2.jpg',
      alt: 'Светлое бетонное худи CONCRETE ECHO HOODIE с крупным чёрно-оранжевым принтом на спине'
    },
    {
      id: 'LD-04-T3',
      category: 'tee',
      categoryLabel: 'Футболка',
      name: 'HALFTONE BAR TEE',
      price: 5600,
      gsm: '320 GSM',
      color: 'Stone Ash',
      fit: 'Boxy Oversize',
      edition: '21 / 50',
      printShort: 'Растровая шелкография (графит + кобальт) на спине',
      printFull: 'Халфтон-сфера и кинетические диагональные штрихи на спине. Сложный оттенок вываренного серо-оливкового камня с винтажным эффектом швов.',
      image: './assets/images/product-tee-3.jpg',
      alt: 'Футболка HALFTONE BAR TEE серо-оливкового оттенка с растровым принтом на спине'
    },
    {
      id: 'LD-04-S2',
      category: 'sweatshirt',
      categoryLabel: 'Свитшот',
      name: 'NOIR CONTOUR CREW',
      price: 9200,
      gsm: '420 GSM',
      color: 'Faded Obsidian',
      fit: 'Boxy Oversize',
      edition: '08 / 35',
      printShort: 'Рельефный puff-контур + метки совмещения',
      printFull: 'Многослойная карта высот и полиграфические кресты совмещения, нанесённые вспененной puff-краской по вываренному тёмному графиту.',
      image: './assets/images/product-sweatshirt-2.jpg',
      alt: 'Тёмно-графитовый свитшот NOIR CONTOUR CREW с рельефным контурным принтом на груди'
    },
    {
      id: 'LD-04-L1',
      category: 'longsleeve',
      categoryLabel: 'Лонгслив',
      name: 'SLEEVE GRID LONG',
      price: 6900,
      gsm: '300 GSM',
      color: 'Slate Charcoal',
      fit: 'Garment Dyed Loose',
      edition: '10 / 40',
      printShort: 'Двусторонняя печать вдоль рукавов + эмблема',
      printFull: 'Графические полосы шелкографии вдоль обоих рукавов и компактная эмблема на груди. Плотный трикотаж 300 г/м² с окрашиванием готового изделия.',
      image: './assets/images/product-longsleeve-1.jpg',
      alt: 'Графитовый лонгслив SLEEVE GRID LONG с геометрическим принтом по обоим рукавам'
    }
  ];

  const formatPrice = (num) => `${num.toLocaleString('ru-RU')} ₽`;

  /* ------------------------------------------------------------------------
     2. Shopping Bag State & Toast Utility
     ------------------------------------------------------------------------ */
  const bag = new Map(); // key: `${id}:${size}` -> { product, size, qty }
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-shown');
    }, 2600);
  }

  function updateBagUI() {
    const countEl = document.getElementById('bagCount');
    const itemsEl = document.getElementById('bagItems');
    const totalEl = document.getElementById('bagTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');

    let totalQty = 0;
    let totalPrice = 0;

    bag.forEach((entry) => {
      totalQty += entry.qty;
      totalPrice += entry.product.price * entry.qty;
    });

    if (countEl) {
      countEl.textContent = String(totalQty);
      countEl.classList.remove('is-bumped');
      void countEl.offsetWidth;
      if (totalQty > 0) countEl.classList.add('is-bumped');
    }

    if (totalEl) totalEl.textContent = formatPrice(totalPrice);
    if (checkoutBtn) checkoutBtn.disabled = totalQty === 0;

    if (!itemsEl) return;
    itemsEl.innerHTML = '';

    if (bag.size === 0) {
      const empty = document.createElement('div');
      empty.className = 'bag-empty';
      empty.textContent = 'Пока пусто — выбери футболку, худи, свитшот или лонгслив из DROP 04.';
      itemsEl.appendChild(empty);
      return;
    }

    bag.forEach((entry, key) => {
      const row = document.createElement('div');
      row.className = 'bag-item';

      const img = document.createElement('img');
      img.src = entry.product.image;
      img.alt = entry.product.name;
      img.width = 68;
      img.height = 90;

      const info = document.createElement('div');
      const title = document.createElement('h3');
      title.className = 'bag-item-title';
      title.textContent = entry.product.name;

      const meta = document.createElement('div');
      meta.className = 'bag-item-meta';
      meta.textContent = `${entry.product.categoryLabel} · Размер ${entry.size} · ${entry.product.gsm}`;

      const qtyWrap = document.createElement('div');
      qtyWrap.className = 'bag-qty';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.textContent = '−';
      minus.setAttribute('aria-label', 'Уменьшить количество');
      minus.addEventListener('click', () => {
        if (entry.qty > 1) {
          entry.qty -= 1;
        } else {
          bag.delete(key);
        }
        updateBagUI();
      });

      const qtyText = document.createElement('span');
      qtyText.className = 'mono-label';
      qtyText.textContent = String(entry.qty);

      const plus = document.createElement('button');
      plus.type = 'button';
      plus.textContent = '+';
      plus.setAttribute('aria-label', 'Увеличить количество');
      plus.addEventListener('click', () => {
        entry.qty += 1;
        updateBagUI();
      });

      qtyWrap.append(minus, qtyText, plus);
      info.append(title, meta, qtyWrap);

      const price = document.createElement('div');
      price.className = 'mono-label';
      price.textContent = formatPrice(entry.product.price * entry.qty);

      row.append(img, info, price);
      itemsEl.appendChild(row);
    });
  }

  function addToBag(productId, size = 'L') {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const key = `${product.id}:${size}`;
    const existing = bag.get(key);
    if (existing) {
      existing.qty += 1;
    } else {
      bag.set(key, { product, size, qty: 1 });
    }
    updateBagUI();
    showToast(`Добавлено: ${product.name} (${size})`);
  }

  /* ------------------------------------------------------------------------
     3. Render Collection Grid + Category Filter Pills
     ------------------------------------------------------------------------ */
  const productGrid = document.getElementById('productGrid');
  let activeFilter = 'all';

  function renderProducts(filter = 'all', animate = false) {
    if (!productGrid) return;
    activeFilter = filter;

    const list = filter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === filter);

    productGrid.innerHTML = '';

    list.forEach((product, idx) => {
      const card = document.createElement('article');
      card.className = `product-card${animate ? ' is-entering' : ''}`;
      if (animate) {
        card.style.animationDelay = `${idx * 45}ms`;
      }

      const media = document.createElement('div');
      media.className = 'product-media';
      media.tabIndex = 0;
      media.setAttribute('role', 'button');
      media.setAttribute('aria-label', `Открыть ${product.name}`);
      media.dataset.cursor = 'view';

      const img = document.createElement('img');
      img.src = product.image;
      img.alt = product.alt;
      img.width = 864;
      img.height = 1152;
      img.loading = 'lazy';
      img.decoding = 'async';

      const badges = document.createElement('div');
      badges.className = 'product-badges';

      const catBadge = document.createElement('span');
      catBadge.className = 'product-badge';
      catBadge.textContent = `${product.categoryLabel} · ${product.gsm}`;

      const edBadge = document.createElement('span');
      edBadge.className = 'product-edition';
      edBadge.textContent = product.edition.replace(/\s+/g, '');

      badges.append(catBadge, edBadge);

      const hoverBar = document.createElement('div');
      hoverBar.className = 'product-hover-bar';
      const hoverLeft = document.createElement('span');
      hoverLeft.textContent = 'Быстрый просмотр';
      const hoverRight = document.createElement('span');
      hoverRight.textContent = '⊕';
      hoverBar.append(hoverLeft, hoverRight);

      media.append(img, badges, hoverBar);

      const openDetail = () => openProductModal(product.id);
      media.addEventListener('click', openDetail);
      media.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDetail();
        }
      });

      const meta = document.createElement('div');
      meta.className = 'product-meta';

      const skuRow = document.createElement('div');
      skuRow.className = 'product-sku-row';
      const skuSpan = document.createElement('span');
      skuSpan.textContent = product.id;
      const colorSpan = document.createElement('span');
      colorSpan.textContent = product.color;
      skuRow.append(skuSpan, colorSpan);

      const nameEl = document.createElement('h3');
      nameEl.className = 'product-name';
      nameEl.textContent = product.name;

      const printDesc = document.createElement('p');
      printDesc.className = 'product-print-desc';
      printDesc.textContent = product.printShort;

      const bottomRow = document.createElement('div');
      bottomRow.className = 'product-bottom-row';

      const priceEl = document.createElement('span');
      priceEl.className = 'product-price';
      priceEl.textContent = formatPrice(product.price);

      const quickBtn = document.createElement('button');
      quickBtn.type = 'button';
      quickBtn.className = 'btn-quick-add';
      quickBtn.dataset.cursor = 'magnetic';
      quickBtn.textContent = '+ В заказ';
      quickBtn.addEventListener('click', () => addToBag(product.id, 'L'));

      bottomRow.append(priceEl, quickBtn);
      meta.append(skuRow, nameEl, printDesc, bottomRow);

      card.append(media, meta);
      productGrid.appendChild(card);
    });
  }

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      if (filter === activeFilter) return;

      document.querySelectorAll('.filter-pill').forEach((pill) => {
        const active = pill === btn;
        pill.classList.toggle('is-active', active);
        pill.setAttribute('aria-selected', String(active));
      });

      renderProducts(filter, !prefersReducedMotion);
    });
  });

  renderProducts('all', false);
  updateBagUI();

  /* ------------------------------------------------------------------------
     4. Native <dialog closedby="any"> Setup + Mandatory Light-Dismiss Fallback
     ------------------------------------------------------------------------ */
  const productDialog = document.getElementById('productDialog');
  const productDialogBody = document.getElementById('productDialogBody');
  const sizeDialog = document.getElementById('sizeDialog');
  const bagDialog = document.getElementById('bagDialog');
  const mobileNavDialog = document.getElementById('mobileNavDialog');

  function setupDialog(dialog) {
    if (!dialog) return;

    // Close buttons inside dialog
    dialog.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => dialog.close());
    });

    // Mandatory fallback for browsers without native closedby="any" (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isInside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isInside) {
          dialog.close();
        }
      });
    }
  }

  [productDialog, sizeDialog, bagDialog, mobileNavDialog].forEach(setupDialog);

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !productDialog || !productDialogBody) return;

    let selectedSize = 'L';
    productDialogBody.innerHTML = '';

    const photoWrap = document.createElement('div');
    photoWrap.className = 'modal-product-photo';
    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.alt;
    img.width = 864;
    img.height = 1152;
    photoWrap.appendChild(img);

    const info = document.createElement('div');
    info.className = 'modal-product-info';

    const sku = document.createElement('p');
    sku.className = 'mono-label';
    sku.textContent = `${product.id} · ${product.categoryLabel} · ТИРАЖ ${product.edition}`;

    const title = document.createElement('h2');
    title.id = 'productDialogTitle';
    title.className = 'modal-title';
    title.textContent = product.name;

    const price = document.createElement('div');
    price.className = 'modal-price';
    price.textContent = formatPrice(product.price);

    const desc = document.createElement('p');
    desc.className = 'modal-note';
    desc.style.marginBottom = '0';
    desc.textContent = product.printFull;

    const specs = document.createElement('div');
    specs.className = 'modal-specs';
    const specRows = [
      ['Плотность ткани', product.gsm],
      ['Оттенок', product.color],
      ['Посадка', product.fit],
      ['Остаток партии', product.edition]
    ];
    specRows.forEach(([k, v]) => {
      const row = document.createElement('div');
      const kSpan = document.createElement('span');
      kSpan.textContent = k;
      const vSpan = document.createElement('span');
      vSpan.className = 'mono-label';
      vSpan.textContent = v;
      row.append(kSpan, vSpan);
      specs.appendChild(row);
    });

    const sizeHeader = document.createElement('div');
    sizeHeader.style.display = 'flex';
    sizeHeader.style.justifyContent = 'space-between';
    sizeHeader.style.alignItems = 'center';

    const sizeLabel = document.createElement('span');
    sizeLabel.className = 'mono-label';
    sizeLabel.textContent = 'ВЫБЕРИ РАЗМЕР';

    const sizeGuideLink = document.createElement('button');
    sizeGuideLink.type = 'button';
    sizeGuideLink.className = 'footer-text-btn mono-label';
    sizeGuideLink.style.color = 'var(--accent)';
    sizeGuideLink.textContent = 'Таблица замеров →';
    sizeGuideLink.addEventListener('click', () => {
      productDialog.close();
      sizeDialog?.showModal();
    });
    sizeHeader.append(sizeLabel, sizeGuideLink);

    const picker = document.createElement('div');
    picker.className = 'size-picker';
    ['S', 'M', 'L', 'XL'].forEach((size) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `size-btn${size === selectedSize ? ' is-selected' : ''}`;
      btn.textContent = size;
      btn.addEventListener('click', () => {
        selectedSize = size;
        picker.querySelectorAll('.size-btn').forEach((b) => {
          b.classList.toggle('is-selected', b === btn);
        });
      });
      picker.appendChild(btn);
    });

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn-primary btn-full';
    addBtn.textContent = `Добавить в заказ — ${formatPrice(product.price)}`;
    addBtn.addEventListener('click', () => {
      addToBag(product.id, selectedSize);
      productDialog.close();
    });

    info.append(sku, title, price, desc, specs, sizeHeader, picker, addBtn);
    productDialogBody.append(photoWrap, info);
    productDialog.showModal();
  }

  // Trigger buttons for Size Guide, Bag, Mobile Menu, Lookbook tiles
  document.getElementById('openSizeGuideBtn')?.addEventListener('click', () => sizeDialog?.showModal());
  document.getElementById('footerSizeBtn')?.addEventListener('click', () => sizeDialog?.showModal());
  document.getElementById('openBagBtn')?.addEventListener('click', () => {
    const msg = document.getElementById('bagCheckoutMsg');
    if (msg) msg.textContent = '';
    bagDialog?.showModal();
  });
  document.getElementById('openMobileMenuBtn')?.addEventListener('click', () => mobileNavDialog?.showModal());

  document.querySelectorAll('[data-mobile-link]').forEach((link) => {
    link.addEventListener('click', () => mobileNavDialog?.close());
  });

  document.querySelectorAll('.lookbook-tile[data-product-id]').forEach((tile) => {
    const open = () => openProductModal(tile.dataset.productId);
    tile.addEventListener('click', open);
    tile.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    const msg = document.getElementById('bagCheckoutMsg');
    if (bag.size === 0) return;
    const orderNum = `LD04-${Math.floor(1000 + Math.random() * 9000)}`;
    if (msg) {
      msg.textContent = `✓ Заявка #${orderNum} зафиксирована! Менеджер свяжется для подтверждения доставки.`;
    }
    bag.clear();
    updateBagUI();
    showToast(`Заявка #${orderNum} оформлена`);
  });

  /* ------------------------------------------------------------------------
     5. Scroll Progress Fallback, Shrinking Header & Active Section Nav
     ------------------------------------------------------------------------ */
  const headerEl = document.getElementById('siteHeader');
  const progressEl = document.getElementById('scroll-progress');
  const heroEl = document.getElementById('hero');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const contentSectionIds = ['manifesto', 'collection', 'craft', 'lookbook'];
  const contentSections = contentSectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const needsProgressFallback = !CSS.supports('animation-timeline', 'scroll()');

  function updateActiveNav() {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const heroLimit = heroEl ? heroEl.offsetHeight * 0.52 : 360;

    let activeId = '';

    if (y + vh >= docHeight - 240) {
      activeId = 'care-footer';
    } else if (y >= heroLimit) {
      for (const sec of contentSections) {
        if (sec.getBoundingClientRect().top <= 240) {
          activeId = sec.id;
        }
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.section === activeId);
    });
  }

  function updateHeaderAndProgress() {
    const y = window.scrollY;
    headerEl?.classList.toggle('is-scrolled', y > 48);
    updateActiveNav();

    if (needsProgressFallback && progressEl && !prefersReducedMotion) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
      progressEl.style.transform = `scaleX(${pct})`;
    }
  }

  window.addEventListener('scroll', updateHeaderAndProgress, { passive: true });
  window.addEventListener('resize', updateHeaderAndProgress, { passive: true });
  updateHeaderAndProgress();

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Fallback (Only when CSS view() timelines unavailable)
     ------------------------------------------------------------------------ */
  const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  if (!supportsViewTimeline && !prefersReducedMotion) {
    document.documentElement.classList.add('js-reveal-fallback');
    const revealEls = document.querySelectorAll('.reveal-up');
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Smooth Multi-Plane Scroll Parallax (Vertical + Horizontal Craft Word)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion) {
    const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax-speed]'));
    const ghostWord = document.getElementById('craftGhostWord');
    const craftSection = document.getElementById('craft');
    let parallaxTicking = false;

    function runParallax() {
      parallaxTicking = false;
      const vh = window.innerHeight;

      parallaxNodes.forEach((node) => {
        const speed = parseFloat(node.dataset.parallaxSpeed || '0');
        if (!speed) return;
        const rect = node.getBoundingClientRect();
        if (rect.bottom < -220 || rect.top > vh + 220) return;

        const centerOffset = (rect.top + rect.height * 0.5) - vh * 0.5;
        const shift = Math.max(-120, Math.min(120, centerOffset * speed));
        node.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });

      if (ghostWord && craftSection) {
        const rect = craftSection.getBoundingClientRect();
        if (rect.bottom > -100 && rect.top < vh + 100) {
          const progress = (vh - rect.top) / (vh + rect.height);
          const xShift = (progress - 0.5) * -280;
          ghostWord.style.transform = `translate3d(${xShift.toFixed(1)}px, 0, 0)`;
        }
      }
    }

    const requestParallax = () => {
      if (!parallaxTicking) {
        parallaxTicking = true;
        requestAnimationFrame(runParallax);
      }
    };

    window.addEventListener('scroll', requestParallax, { passive: true });
    window.addEventListener('resize', requestParallax, { passive: true });
    runParallax();
  }

  /* ------------------------------------------------------------------------
     8. Custom Liquid Silkscreen Cursor + Magnetic Hover
     ------------------------------------------------------------------------ */
  if (supportsFinePointer && !prefersReducedMotion) {
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    const label = document.getElementById('cursorLabel');

    if (dot && ring && label) {
      document.body.classList.add('has-custom-cursor');

      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let ringX = mouseX;
      let ringY = mouseY;
      let activeMagnetic = null;

      window.addEventListener('pointermove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        document.body.classList.add('cursor-visible');
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

        const target = e.target.closest('[data-cursor]');
        const mode = target?.dataset.cursor || '';

        document.body.classList.toggle('cursor-magnetic', mode === 'magnetic');

        if (mode === 'view' || mode === 'print') {
          label.textContent = mode === 'view' ? 'СМОТРЕТЬ →' : 'ПРИНТ +';
          document.body.classList.add('cursor-badge');
        } else {
          document.body.classList.remove('cursor-badge');
        }

        // Subtle magnetic pull for .magnetic controls
        const magEl = e.target.closest('.magnetic');
        if (activeMagnetic && activeMagnetic !== magEl) {
          activeMagnetic.style.transform = '';
          activeMagnetic = null;
        }
        if (magEl) {
          activeMagnetic = magEl;
          const r = magEl.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
          magEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        }
      }, { passive: true });

      document.addEventListener('pointerleave', () => {
        document.body.classList.remove('cursor-visible', 'cursor-magnetic', 'cursor-badge');
        if (activeMagnetic) {
          activeMagnetic.style.transform = '';
          activeMagnetic = null;
        }
      });

      function animateRing() {
        const dx = mouseX - ringX;
        const dy = mouseY - ringY;
        ringX += dx * 0.16;
        ringY += dy * 0.16;

        // Subtle liquid velocity stretch when not showing a badge pill
        const speed = Math.min(28, Math.hypot(dx, dy));
        const isBadge = document.body.classList.contains('cursor-badge');
        if (isBadge || speed < 1.5) {
          ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
        } else {
          const angle = Math.atan2(dy, dx) * (180 / Math.PI);
          const scaleX = 1 + speed * 0.011;
          const scaleY = 1 - speed * 0.006;
          ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) rotate(${angle.toFixed(1)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
        }

        requestAnimationFrame(animateRing);
      }
      requestAnimationFrame(animateRing);
    }
  }

  /* ------------------------------------------------------------------------
     9. Unique Care Label Footer Interactions
        (Care Symbols, Live Ink Switcher, Misregistration Wordmark, Drop Form)
     ------------------------------------------------------------------------ */
  const careReadout = document.getElementById('careReadout');
  const careBtns = document.querySelectorAll('.care-symbol-btn');

  careBtns.forEach((btn) => {
    const activate = () => {
      careBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (careReadout && btn.dataset.care) {
        careReadout.textContent = btn.dataset.care;
      }
    };
    btn.addEventListener('click', activate);
    btn.addEventListener('mouseenter', activate);
  });

  // Live Silkscreen Ink Switcher (recolors entire brand accent across page!)
  const inkLabels = {
    vermilion: 'Краска: VERMILION (#E84524)',
    cobalt: 'Краска: COBALT (#3D74BA)',
    acid: 'Краска: ACID INK (#B8E635)'
  };

  document.querySelectorAll('[data-set-ink]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ink = btn.dataset.setInk || 'vermilion';
      document.body.dataset.ink = ink;
      document.querySelectorAll('[data-set-ink]').forEach((s) => {
        s.classList.toggle('is-active', s === btn);
      });
      showToast(inkLabels[ink] || 'Слой краски обновлён');
    });
  });

  // Giant Wordmark Silkscreen Misregistration driven by pointer over footer
  const careFooter = document.getElementById('care-footer');
  const wordmarkStage = document.getElementById('wordmarkStage');

  if (careFooter && wordmarkStage && !prefersReducedMotion) {
    careFooter.addEventListener('pointermove', (e) => {
      const rect = careFooter.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      wordmarkStage.style.setProperty('--shift-x', `${(nx * 7).toFixed(1)}px`);
      wordmarkStage.style.setProperty('--shift-y', `${(ny * 5).toFixed(1)}px`);
    }, { passive: true });

    careFooter.addEventListener('pointerleave', () => {
      wordmarkStage.style.setProperty('--shift-x', '0px');
      wordmarkStage.style.setProperty('--shift-y', '0px');
    });
  }

  // Drop 05 Early Access Form
  const dropForm = document.getElementById('dropForm');
  const dropInput = document.getElementById('dropContact');
  const dropFeedback = document.getElementById('dropFeedback');

  dropForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (dropInput?.value || '').trim();
    if (val.length < 3) {
      if (dropFeedback) dropFeedback.textContent = 'Укажи корректный @telegram или email.';
      dropInput?.focus();
      return;
    }
    const passCode = `LD05-${Math.floor(100 + Math.random() * 899)}`;
    if (dropFeedback) {
      dropFeedback.textContent = `✓ ВЫ В СПИСКЕ DROP 05 · ПРОПУСК #${passCode}`;
    }
    if (dropInput) dropInput.value = '';
    showToast(`Пропуск #${passCode} оформлен`);
  });
})();
