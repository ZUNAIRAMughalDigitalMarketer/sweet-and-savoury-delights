// Magic Bliss: page interactions.
// To change the WhatsApp number, edit WHATSAPP_NUMBER (country code, no + or spaces)
// and the wa.me / tel: links in index.html.
(() => {
  const WHATSAPP_NUMBER = '923215598879';
  const waUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  // Every link with data-wa gets a prefilled WhatsApp message
  const syncWa = (el) => { el.href = waUrl(el.dataset.wa); };
  document.querySelectorAll('[data-wa]').forEach(syncWa);

  // Mobile navigation
  const toggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (toggle && mobileNav) {
    const openIcon = toggle.querySelector('.nav-open');
    const closeIcon = toggle.querySelector('.nav-close');
    const setOpen = (open) => {
      mobileNav.classList.toggle('hidden', !open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      const hide = ['scale-[0.25]', 'opacity-0', 'blur-[4px]'];
      hide.forEach((c) => { openIcon.classList.toggle(c, open); closeIcon.classList.toggle(c, !open); });
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    // the menu floats over the page; tapping anywhere outside the header closes it
    document.addEventListener('pointerdown', (e) => {
      if (toggle.getAttribute('aria-expanded') === 'true' && !e.target.closest('header')) setOpen(false);
    });
  }

  // Menu filter
  const filters = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.menu-card');
  const status = document.getElementById('menu-status');
  filters.forEach((btn) => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    let shown = 0;
    cards.forEach((card) => {
      const match = f === 'all' || card.dataset.category === f;
      card.hidden = !match;
      card.classList.toggle('hidden', !match);
      if (match) shown += 1;
    });
    if (status) status.textContent = `Showing ${shown} dishes`;
  }));

  // Order builder: pick a dish (listbox with photos) + quantity, add to a cart,
  // then send every line in one WhatsApp message. The cart is kept in localStorage.
  const trigger = document.getElementById('order-item');
  const list = document.getElementById('order-list');
  const form = document.getElementById('order-form');
  const qty = document.getElementById('order-qty');
  const total = document.getElementById('order-total');
  const send = document.getElementById('order-send');
  const cartList = document.getElementById('cart-list');
  const rowTpl = document.getElementById('cart-row');
  const fmt = (n) => `Rs. ${n.toLocaleString('en-PK')}`;
  const MAX_QTY = 50;
  const STORE_KEY = 'magic-bliss-order';

  if (trigger && list && form && qty && total && send && cartList && rowTpl) {
    const options = [...list.querySelectorAll('[role="option"]')];
    const byValue = new Map(options.map((o) => [o.dataset.value, o]));
    const pickedImg = document.getElementById('order-item-img');
    const pickedName = document.getElementById('order-item-name');
    const pickedPrice = document.getElementById('order-item-price');
    const countEl = document.getElementById('cart-count');
    const emptyEl = document.getElementById('cart-empty');
    const clearBtn = document.getElementById('cart-clear');
    const hint = document.getElementById('cart-hint');
    const status = document.getElementById('cart-status');
    let selected = options.find((o) => o.getAttribute('aria-selected') === 'true') || options[0];
    let active = selected;

    // ---- cart state: [{ value, qty }]; price and photo always come from the menu options
    let cart = [];
    try {
      cart = (JSON.parse(localStorage.getItem(STORE_KEY)) || [])
        .map((l) => ({ ...l, value: String(l.value).replace(/^Sundae Glasses, (.+)$/, 'Sundae Glasses ($1)') }))
        .filter((l) => byValue.has(l.value))
        .map((l) => ({ value: l.value, qty: Math.min(MAX_QTY, Math.max(1, l.qty | 0)) }));
    } catch { cart = []; }
    const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch { /* private mode */ } };
    const priceOf = (value) => Number(byValue.get(value).dataset.price);
    const announce = (msg) => { if (status) status.textContent = msg; };

    const cardOrders = [...document.querySelectorAll('.card-order')];
    const orderLinks = [...document.querySelectorAll('[data-order-link]')];

    // Set a dish's quantity anywhere on the page; 0 removes it from the order
    const setQty = (value, n) => {
      const i = cart.findIndex((l) => l.value === value);
      const q = Math.min(MAX_QTY, Math.max(0, n));
      if (q === 0) { if (i >= 0) cart.splice(i, 1); }
      else if (i >= 0) cart[i].qty = q;
      else cart.push({ value, qty: q });
      render();
    };
    const qtyOf = (value) => (cart.find((l) => l.value === value) || { qty: 0 }).qty;

    // WhatsApp formatting: *bold*, one dish per block, totals at the end
    const message = () => {
      const items = cart.reduce((t, l) => t + l.qty, 0);
      const sum = cart.reduce((t, l) => t + priceOf(l.value) * l.qty, 0);
      const lines = cart.flatMap((l, i) => {
        const price = priceOf(l.value);
        const block = [`${i + 1}. *${l.value}*`, `   ↳ ${l.qty} × ${fmt(price)} = *${fmt(price * l.qty)}*`];
        return i < cart.length - 1 ? [...block, ''] : block;
      });
      return [
        'Assalam o Alaikum, Magic Bliss! 👋',
        'I would like to place this order:',
        '',
        '🧾 *ORDER DETAILS*',
        '',
        ...lines,
        '',
        '──────────────',
        `🛍️ *Items:* ${items}`,
        `💰 *Total: ${fmt(sum)}*`,
        '──────────────',
        '',
        '📍 *Delivery details*',
        'Name: ',
        'Address: ',
        '',
        'Please confirm my order. Thank you!',
      ].join('\n');
    };

    const render = () => {
      const items = cart.reduce((t, l) => t + l.qty, 0);
      const sum = cart.reduce((t, l) => t + priceOf(l.value) * l.qty, 0);
      cartList.replaceChildren(...cart.map((line) => {
        const opt = byValue.get(line.value);
        const price = priceOf(line.value);
        const row = rowTpl.content.firstElementChild.cloneNode(true);
        row.dataset.value = line.value;
        row.querySelector('.row-img').src = opt.dataset.img;
        row.querySelector('.row-name').textContent = line.value;
        row.querySelector('.row-unit').textContent = `${fmt(price)} each`;
        row.querySelector('.row-qty').textContent = line.qty;
        row.querySelector('.row-total').textContent = fmt(price * line.qty);
        const dec = row.querySelector('.row-dec');
        const inc = row.querySelector('.row-inc');
        dec.disabled = line.qty <= 1;
        inc.disabled = line.qty >= MAX_QTY;
        dec.setAttribute('aria-label', `One less ${line.value}`);
        inc.setAttribute('aria-label', `One more ${line.value}`);
        row.querySelector('.row-remove').setAttribute('aria-label', `Remove ${line.value}`);
        return row;
      }));
      const empty = cart.length === 0;
      emptyEl.hidden = empty ? false : true;
      clearBtn.hidden = empty;
      countEl.textContent = `${items} ${items === 1 ? 'item' : 'items'}`;
      total.textContent = fmt(sum);
      send.setAttribute('aria-disabled', String(empty));
      if (empty) { send.href = '#order'; send.removeAttribute('target'); }
      else { send.href = waUrl(message()); send.target = '_blank'; }
      if (!empty && hint) hint.hidden = true;
      // menu cards: show how many of each dish are already in the order
      cardOrders.forEach((box) => {
        const n = qtyOf(box.dataset.value);
        box.querySelector('.card-in-order-text').textContent = n ? `✓ ${n} in your order` : '';
      });
      // every general "Order on WhatsApp" button (header, mobile menu, hero, bottom bar) is marked
      // data-order-link and sends the order list once it has dishes, so they can never disagree
      orderLinks.forEach((link) => {
        const text = link.querySelector('.order-link-text');
        if (empty) {
          text.textContent = 'Order on WhatsApp';
          syncWa(link);
        } else {
          text.textContent = `Send order (${items}) ${fmt(sum)}`;
          link.href = waUrl(message());
        }
        link.target = '_blank';
      });
      save();
    };

    const addLine = (value, n) => {
      const line = cart.find((l) => l.value === value);
      if (line) line.qty = Math.min(MAX_QTY, line.qty + n);
      else cart.push({ value, qty: Math.min(MAX_QTY, n) });
      render();
      const row = cartList.querySelector(`[data-value="${CSS.escape(value)}"]`);
      if (row) {
        row.classList.add('just-added');
        setTimeout(() => row.classList.remove('just-added'), 900);
      }
      announce(`${value} added. ${line ? `Now ${line.qty} in your order.` : ''}`);
    };

    cartList.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const row = btn.closest('.cart-row');
      const idx = cart.findIndex((l) => l.value === row.dataset.value);
      if (idx < 0) return;
      const line = cart[idx];
      if (btn.classList.contains('row-inc')) line.qty = Math.min(MAX_QTY, line.qty + 1);
      else if (btn.classList.contains('row-dec')) line.qty = Math.max(1, line.qty - 1);
      else if (btn.classList.contains('row-remove')) {
        cart.splice(idx, 1);
        render();
        announce(`${line.value} removed.`);
        // keep keyboard focus somewhere sensible
        const rows = cartList.querySelectorAll('.row-remove');
        (rows[Math.min(idx, rows.length - 1)] || trigger).focus();
        return;
      }
      render();
      announce(`${line.value}: ${line.qty}`);
      const same = cartList.querySelector(`[data-value="${CSS.escape(line.value)}"] .${[...btn.classList].find((c) => c.startsWith('row-'))}`);
      if (same) same.focus();
    });

    // menu cards: a counter picks how many, "Add to order" adds them
    cardOrders.forEach((box) => {
      const value = box.dataset.value;
      const qtyEl = box.querySelector('.card-qty');
      const dec = box.querySelector('.card-dec');
      const inc = box.querySelector('.card-inc');
      const add = box.querySelector('.card-add');
      const addLabel = box.querySelector('.card-add-label');
      const addedLabel = box.querySelector('.card-added-label');
      let n = 1;
      let timer;
      const show = () => {
        qtyEl.textContent = n;
        dec.disabled = n <= 1;
        inc.disabled = n >= MAX_QTY;
        add.setAttribute('aria-label', `Add to order: ${n} ${value}`);
      };
      dec.addEventListener('click', () => { n = Math.max(1, n - 1); show(); });
      inc.addEventListener('click', () => { n = Math.min(MAX_QTY, n + 1); show(); });
      add.addEventListener('click', () => {
        const added = n;
        setQty(value, qtyOf(value) + added);
        announce(`${added} ${value} added. ${qtyOf(value)} in your order.`);
        n = 1;
        show();
        addLabel.style.opacity = '0';
        addedLabel.style.opacity = '1';
        clearTimeout(timer);
        timer = setTimeout(() => { addLabel.style.opacity = ''; addedLabel.style.opacity = ''; }, 1200);
      });
      show();
    });

    clearBtn.addEventListener('click', () => {
      cart = [];
      render();
      announce('Order cleared.');
      trigger.focus();
    });

    send.addEventListener('click', (e) => {
      if (cart.length) return;
      e.preventDefault();
      if (hint) hint.hidden = false;
      trigger.focus();
    });

    // After an order goes to WhatsApp, empty the list (with Undo, in case it wasn't sent).
    // The clear waits a moment: the link must open with the order *before* render() resets it.
    const toastBox = document.getElementById('toast-box');
    const toastUndo = document.getElementById('toast-undo');
    let lastSent = null;
    let toastTimer;
    const showToast = (on) => { if (toastBox) { toastBox.classList.toggle('hidden', !on); toastBox.classList.toggle('flex', on); } };
    const hideToast = () => { showToast(false); lastSent = null; };
    const orderSent = () => {
      if (!cart.length) return;
      const sent = cart.map((l) => ({ ...l }));
      setTimeout(() => {
        cart = [];
        render();
        lastSent = sent;
        showToast(true);
        clearTimeout(toastTimer);
        toastTimer = setTimeout(hideToast, 10000);
      }, 400);
    };
    [send, ...orderLinks].forEach((link) => link.addEventListener('click', (e) => {
      if (e.defaultPrevented || !cart.length) return;
      orderSent();
    }));
    if (toastUndo) toastUndo.addEventListener('click', () => {
      if (lastSent) { cart = lastSent; render(); announce('Your order list is back.'); }
      clearTimeout(toastTimer);
      hideToast();
    });

    // ---- dish picker (listbox)
    const clampQty = () => Math.min(MAX_QTY, Math.max(1, parseInt(qty.value, 10) || 1));
    const setActive = (opt) => {
      if (active) active.removeAttribute('data-active');
      active = opt;
      active.dataset.active = 'true';
      list.setAttribute('aria-activedescendant', active.id);
      active.scrollIntoView({ block: 'nearest' });
    };
    const isOpen = () => !list.hidden;
    const open = () => {
      list.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      setActive(selected);
      list.focus({ preventScroll: true });
    };
    const close = (refocus = true) => {
      if (!isOpen()) return;
      list.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (refocus) trigger.focus({ preventScroll: true });
    };
    const choose = (opt) => {
      selected.setAttribute('aria-selected', 'false');
      selected = opt;
      selected.setAttribute('aria-selected', 'true');
      pickedImg.src = opt.dataset.img;
      pickedName.textContent = opt.dataset.value;
      pickedPrice.textContent = fmt(Number(opt.dataset.price));
      close();
    };

    trigger.addEventListener('click', () => (isOpen() ? close() : open()));
    trigger.addEventListener('keydown', (e) => {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); open(); }
    });
    list.addEventListener('keydown', (e) => {
      const i = options.indexOf(active);
      const keys = {
        ArrowDown: () => setActive(options[Math.min(options.length - 1, i + 1)]),
        ArrowUp: () => setActive(options[Math.max(0, i - 1)]),
        Home: () => setActive(options[0]),
        End: () => setActive(options[options.length - 1]),
        Enter: () => choose(active),
        ' ': () => choose(active),
        Escape: () => close(),
      };
      if (keys[e.key]) { e.preventDefault(); keys[e.key](); return; }
      if (e.key === 'Tab') { close(false); return; }
      if (e.key.length === 1) { // type a letter to jump to a dish
        const k = e.key.toLowerCase();
        const next = [...options.slice(i + 1), ...options.slice(0, i + 1)].find((o) => o.dataset.value.toLowerCase().startsWith(k));
        if (next) setActive(next);
      }
    });
    options.forEach((opt) => {
      opt.addEventListener('click', () => choose(opt));
      opt.addEventListener('pointermove', () => { if (active !== opt) setActive(opt); });
    });
    document.addEventListener('pointerdown', (e) => {
      if (isOpen() && !e.target.closest('#dish-picker')) close(false);
    });

    document.querySelectorAll('.qty-btn').forEach((b) => b.addEventListener('click', () => {
      qty.value = Math.min(MAX_QTY, Math.max(1, clampQty() + Number(b.dataset.step)));
    }));
    qty.addEventListener('blur', () => { qty.value = clampQty(); });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      addLine(selected.dataset.value, clampQty());
      qty.value = 1;
    });

    window.addEventListener('storage', (e) => {
      if (e.key !== STORE_KEY) return;
      try {
        cart = (JSON.parse(e.newValue) || []).filter((l) => byValue.has(l.value))
          .map((l) => ({ value: l.value, qty: Math.min(MAX_QTY, Math.max(1, l.qty | 0)) }));
      } catch { cart = []; }
      render();
    });

    render();
  }

  // Mobile order bar: appears once the hero buttons scroll out of view
  const bar = document.getElementById('order-bar');
  const heroCta = document.getElementById('hero-cta');
  if (bar && heroCta && 'IntersectionObserver' in window) {
    const barLink = bar.querySelector('a');
    new IntersectionObserver(([entry]) => {
      const show = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      bar.classList.toggle('translate-y-full', !show);
      bar.setAttribute('aria-hidden', String(!show));
      barLink.tabIndex = show ? 0 : -1;
    }).observe(heroCta);
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
