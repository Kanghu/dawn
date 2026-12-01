/* Winter Sale gifts popup (sections/alc-ws-gifts.liquid).
   Opens by itself per data-frequency after data-delay seconds, once the page is free (no cookie
   banner, menu or cart drawer); ?alc_gifts=1 forces it. Gifts opened are kept in localStorage
   (key = the 5 products), so the launcher counts what is left and opened boxes stay open. */
(() => {
  if (customElements.get('alc-ws-gifts')) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const BURST_COLORS = ['#c8373f', '#f2c14e', '#ffffff', '#8fc3f2', '#1d3f63', '#f2c14e'];

  const store = {
    get(area, key) {
      try {
        return JSON.parse(window[area].getItem(key));
      } catch (e) {
        return null;
      }
    },
    set(area, key, value) {
      try {
        window[area].setItem(key, JSON.stringify(value));
      } catch (e) {
        /* private mode */
      }
    },
  };

  const track = (action, detail) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: 'alc_gifts', alc_gifts_action: action }, detail || {}));
  };

  class AlcWsGifts extends HTMLElement {
    connectedCallback() {
      this.dialog = this.querySelector('.alc-wg__dialog');
      if (!this.dialog) return;
      this.box = this.querySelector('.alc-wg__box');
      this.gifts = Array.from(this.querySelectorAll('.alc-wg__gift'));
      this.offers = [];
      this.dots = Array.from(this.querySelectorAll('.alc-wg__dots i'));
      this.progress = this.querySelector('.alc-wg__progress-text');
      this.launcher = this.querySelector('.alc-wg__launcher');
      this.count = this.querySelector('.alc-wg__launcher-count');
      this.key = 'alc-wg:' + this.dataset.key;
      this.state = store.get('localStorage', this.key) || { opened: [] };
      if (!Array.isArray(this.state.opened)) this.state.opened = [];
      this.active = -1;
      this.busy = false;

      this.applyState();
      this.bind();
      if (this.launcher) this.launcher.hidden = false;

      if (this.hasAttribute('data-design-mode')) {
        this.addEventListener('shopify:section:select', () => this.open('editor'));
        this.addEventListener('shopify:section:deselect', () => this.close());
        this.addEventListener('shopify:block:select', (e) => {
          this.open('editor');
          const i = this.offers.findIndex((o) => o.contains(e.target) || o === e.target);
          if (i > -1) this.reveal(i, true);
        });
        /* The editor's block list points at the cards, so they are there from the start. */
        this.stampOffers();
        return;
      }
      this.schedule();
    }

    bind() {
      this.gifts.forEach((gift, i) => gift.addEventListener('click', () => this.reveal(i)));
      this.querySelector('.alc-wg__close').addEventListener('click', () => this.close());
      this.querySelector('.alc-wg__scrim').addEventListener('click', () => this.close());
      this.dialog.addEventListener('click', (e) => {
        if (e.target === this.dialog) this.close();
      });
      this.dialog.addEventListener('cancel', (e) => {
        e.preventDefault();
        if (this.dialog.classList.contains('is-offer')) this.back();
        else this.close();
      });
      if (this.launcher) this.launcher.addEventListener('click', () => this.open('launcher'));

      /* Once one of the deals is in the cart, the popup steps aside for the cart drawer. */
      const variants = this.gifts.map((g) => String(g.dataset.variant));
      if (typeof subscribe === 'function' && typeof PUB_SUB_EVENTS !== 'undefined') {
        subscribe(PUB_SUB_EVENTS.cartUpdate, (event) => {
          if (event.source !== 'product-form' || !variants.includes(String(event.productVariantId))) return;
          if (this.dialog.open) this.close(true);
        });
      }
    }

    /* The offer cards wait in a <template> until the first open: no live cards, forms or code
       check on pages where nobody opens the popup. */
    stampOffers() {
      if (this.offers.length) return;
      const tpl = this.querySelector('.alc-wg__offers-tpl');
      if (!tpl) return;
      tpl.parentElement.appendChild(tpl.content.cloneNode(true));
      tpl.remove();
      this.offers = Array.from(this.querySelectorAll('.alc-wg__offer'));

      this.querySelectorAll('.alc-wg__back').forEach((b) => b.addEventListener('click', () => this.back()));
      this.querySelectorAll('.alc-wg__copy').forEach((b) =>
        b.addEventListener('click', () => track('copy', { alc_gifts_code: b.closest('.alc-wg__offer').dataset.code }))
      );
      this.querySelectorAll('.alc-wg__cta, .alc-wg__media, .alc-wg__offer-title a').forEach((a) =>
        a.addEventListener('click', () => {
          const gift = this.gifts[this.active];
          track(a.classList.contains('alc-wg__cta') ? 'add' : 'product', {
            alc_gifts_gift: this.active + 1,
            alc_gifts_product: gift ? gift.dataset.product : '',
          });
        })
      );

      /* A code the shop no longer takes (alc-bf-code-deals.js adds is-out): no price, no add. */
      this.offers.forEach((offer, i) => {
        const sync = () => {
          if (!offer.classList.contains('is-out')) return;
          this.gifts[i].classList.add('is-out');
          const button = offer.querySelector('.alc-wg__cta');
          if (button && !button.disabled) {
            button.disabled = true;
            const label = button.querySelector(':scope > span');
            if (label && offer.dataset.soldText) label.textContent = offer.dataset.soldText;
          }
        };
        sync();
        new MutationObserver(sync).observe(offer, { attributes: true, attributeFilter: ['class'] });
      });
    }

    /* Auto-open ------------------------------------------------------------------------ */
    schedule() {
      const params = new URLSearchParams(window.location.search);
      if (params.has('alc_gifts')) {
        setTimeout(() => this.open('forced'), 400);
        return;
      }
      const freq = this.dataset.frequency || 'day';
      if (freq === 'never') return;
      const seen = this.state.seen || 0;
      if (freq === 'once' && seen) return;
      if (freq === 'day' && seen && new Date(seen).toDateString() === new Date().toDateString()) return;
      if (freq === 'session' && store.get('sessionStorage', this.key + ':seen')) return;

      const delay = Math.max(0, Number(this.dataset.delay) || 0) * 1000;
      const started = Date.now();
      const tryOpen = () => {
        if (this.dialog.open) return;
        if (this.pageIsFree()) this.open('auto');
        else if (Date.now() - started < delay + 120000) setTimeout(tryOpen, 900);
      };
      setTimeout(tryOpen, delay);
    }

    pageIsFree() {
      if (document.visibilityState !== 'visible') return false;
      if (/overflow-hidden/.test(document.body.className)) return false;
      if (document.querySelector('cart-drawer.active, .section-header details[open], dialog[open]')) return false;
      const banner = document.getElementById('shopify-pc__banner');
      if (banner) {
        const r = banner.getBoundingClientRect();
        const cs = getComputedStyle(banner);
        if (r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && Number(cs.opacity) > 0) return false;
      }
      return true;
    }

    /* Open / close -------------------------------------------------------------------- */
    open(source) {
      if (this.dialog.open || this.closing) return;
      this.stampOffers();
      this.loadImages();
      this.lockedScroll = !document.body.classList.contains('overflow-hidden');
      this.dialog.classList.remove('is-out', 'is-in');
      this.dialog.showModal();
      if (this.lockedScroll) document.body.classList.add('overflow-hidden');
      this.box.focus({ preventScroll: true });
      requestAnimationFrame(() => requestAnimationFrame(() => this.dialog.classList.add('is-in')));
      if (source !== 'editor') {
        this.state.seen = Date.now();
        this.save();
        store.set('sessionStorage', this.key + ':seen', 1);
        track('view', { alc_gifts_source: source });
      }
    }

    close(fast) {
      if (!this.dialog.open || this.closing) return;
      this.closing = true;
      this.dialog.classList.remove('is-in');
      this.dialog.classList.add('is-out');
      setTimeout(
        () => {
          this.dialog.close();
          this.dialog.classList.remove('is-out', 'is-offer');
          this.offers.forEach((o) => (o.hidden = true));
          this.gifts.forEach((g) => g.classList.remove('is-active'));
          this.active = -1;
          /* The cart drawer locks the page itself when it opens; leave its lock alone. */
          if (this.lockedScroll && !document.querySelector('cart-drawer.active')) {
            document.body.classList.remove('overflow-hidden');
          }
          this.closing = false;
        },
        reduced.matches || fast ? 0 : 300
      );
    }

    loadImages() {
      if (this.imagesLoaded) return;
      this.imagesLoaded = true;
      this.querySelectorAll('image[data-href]').forEach((img) => img.setAttribute('href', img.dataset.href));
      this.querySelectorAll('.alc-wg__img').forEach((img) => (img.loading = 'eager'));
    }

    /* Gifts ------------------------------------------------------------------------------ */
    reveal(i, instant) {
      const gift = this.gifts[i];
      if (!gift || this.busy) return;
      if (gift.classList.contains('is-opened') || instant || reduced.matches) {
        if (!gift.classList.contains('is-opened')) {
          gift.classList.add('is-opened');
          this.markOpened(i);
        }
        this.showOffer(i);
        return;
      }
      this.busy = true;
      gift.classList.add('is-opening');
      setTimeout(() => {
        gift.classList.remove('is-opening');
        gift.classList.add('is-opened');
        this.burst(gift);
        this.markOpened(i);
        setTimeout(() => {
          this.busy = false;
          this.showOffer(i);
        }, 640);
      }, 400);
    }

    showOffer(i) {
      this.active = i;
      this.offers.forEach((o, k) => (o.hidden = k !== i));
      this.gifts.forEach((g, k) => g.classList.toggle('is-active', k === i));
      this.dialog.classList.add('is-offer');
      const offer = this.offers[i];
      if (offer) offer.focus({ preventScroll: true });
      track('open', { alc_gifts_gift: i + 1, alc_gifts_product: this.gifts[i].dataset.product });
    }

    back() {
      const i = this.active;
      this.dialog.classList.remove('is-offer');
      this.gifts.forEach((g) => g.classList.remove('is-active'));
      this.active = -1;
      setTimeout(() => this.offers.forEach((o) => (o.hidden = true)), 320);
      if (this.gifts[i]) this.gifts[i].focus({ preventScroll: true });
    }

    burst(gift) {
      if (reduced.matches) return;
      const host = gift.querySelector('.alc-wg__burst');
      if (!host) return;
      const kinds = ['is-star', 'is-dot', 'is-bit'];
      const scale = Math.max(0.7, Math.min(1.3, gift.offsetWidth / 110));
      const frag = document.createDocumentFragment();
      for (let k = 0; k < 18; k++) {
        const bit = document.createElement('i');
        const angle = ((-160 + Math.random() * 140) * Math.PI) / 180;
        const dist = (46 + Math.random() * 62) * scale;
        bit.className = kinds[k % 3];
        bit.style.setProperty('--c', BURST_COLORS[k % BURST_COLORS.length]);
        bit.style.setProperty('--tx', (Math.cos(angle) * dist).toFixed(1) + 'px');
        bit.style.setProperty('--ty', (Math.sin(angle) * dist).toFixed(1) + 'px');
        bit.style.setProperty('--r', Math.round(Math.random() * 540 - 270) + 'deg');
        bit.style.setProperty('--dl', (Math.random() * 0.08).toFixed(2) + 's');
        frag.appendChild(bit);
      }
      host.appendChild(frag);
      setTimeout(() => host.replaceChildren(), 1200);
    }

    markOpened(i) {
      const id = this.gifts[i].dataset.product;
      if (!this.state.opened.includes(id)) this.state.opened.push(id);
      this.save();
      this.updateProgress();
    }

    applyState() {
      this.classList.add('alc-wg--static');
      this.gifts.forEach((g) => g.classList.toggle('is-opened', this.state.opened.includes(g.dataset.product)));
      this.updateProgress();
      requestAnimationFrame(() => requestAnimationFrame(() => this.classList.remove('alc-wg--static')));
    }

    updateProgress() {
      const opened = this.gifts.filter((g) => this.state.opened.includes(g.dataset.product)).length;
      const total = this.gifts.length;
      this.dots.forEach((d, k) => d.classList.toggle('is-on', k < opened));
      if (this.progress) {
        if (opened === 0) this.progress.textContent = this.progress.dataset.hint;
        else if (opened >= total) this.progress.textContent = this.progress.dataset.done;
        else this.progress.textContent = (this.dataset.progress || '').replace('{x}', opened);
      }
      if (this.count) {
        this.count.textContent = total - opened;
        this.count.hidden = opened >= total;
      }
    }

    save() {
      store.set('localStorage', this.key, this.state);
    }
  }

  customElements.define('alc-ws-gifts', AlcWsGifts);
})();
