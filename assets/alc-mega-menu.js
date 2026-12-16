/**
 * Desktop header menu (snippets/aless-mega-menu.liquid).
 *
 * - Pointer: opens on hover after a short intent delay and closes shortly after
 *   the pointer leaves, so crossing the menu bar does not flash panels.
 * - A title that is a link (it has a collection/page URL): a mouse click opens that
 *   page. A tap (touch laptops, tablets) first opens the panel and a second tap opens
 *   the page. Keyboard: Enter opens the page, Space toggles the panel, ArrowDown
 *   opens it and moves focus into it.
 * - A title without a link (a button): click/tap and Enter/Space toggle its panel.
 * - Esc closes and returns focus to the trigger.
 * - Mega panels: hovering or focusing a category on the left shows its pane on
 *   the right. The last active category is kept, so a panel never opens empty.
 */
(() => {
  const nav = document.querySelector('.alc-mm');
  if (!nav || nav.dataset.alcMmReady) return;
  nav.dataset.alcMmReady = 'true';

  const OPEN_DELAY = 120;
  const CLOSE_DELAY = 220;
  const backdrop = document.querySelector('[data-alc-mm-backdrop]');
  const items = Array.from(nav.querySelectorAll('[data-alc-mm-item]'));
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  let openItem = null;
  let timer = 0;

  const parts = (item) => ({
    trigger: item.querySelector('[data-alc-mm-trigger]'),
    panel: item.querySelector('[data-alc-mm-panel]'),
  });

  function activateCat(panel, cat) {
    if (!cat) return;
    const id = cat.dataset.alcMmCat;
    panel.querySelectorAll('[data-alc-mm-cat]').forEach((c) => c.classList.toggle('is-active', c === cat));
    panel.querySelectorAll('[data-alc-mm-pane]').forEach((p) => {
      p.hidden = p.dataset.alcMmPane !== id;
    });
  }

  function open(item) {
    if (openItem === item) return;
    close();
    const { trigger, panel } = parts(item);
    if (!trigger || !panel) return;
    if (!panel.querySelector('.alc-mm__cat.is-active')) {
      activateCat(panel, panel.querySelector('[data-alc-mm-cat]'));
    }
    panel.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    if (backdrop && item.classList.contains('alc-mm__item--mega')) backdrop.hidden = false;
    openItem = item;
  }

  function close() {
    if (!openItem) return;
    const { trigger, panel } = parts(openItem);
    if (panel) panel.hidden = true;
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (backdrop) backdrop.hidden = true;
    openItem = null;
  }

  function toggle(item) {
    if (openItem === item) close();
    else open(item);
  }

  function schedule(fn, delay) {
    clearTimeout(timer);
    timer = setTimeout(fn, delay);
  }

  items.forEach((item) => {
    const { trigger, panel } = parts(item);
    if (!trigger || !panel) return;
    const isLink = trigger.tagName === 'A' && trigger.hasAttribute('href');
    let pointerType = '';

    item.addEventListener('mouseenter', () => {
      if (!canHover.matches) return;
      schedule(() => open(item), openItem ? 0 : OPEN_DELAY);
    });
    item.addEventListener('mouseleave', () => {
      if (!canHover.matches) return;
      schedule(close, CLOSE_DELAY);
    });

    trigger.addEventListener('pointerdown', (event) => {
      pointerType = event.pointerType;
    });

    trigger.addEventListener('click', (event) => {
      clearTimeout(timer);
      // No pointerdown before the click: keyboard (Enter) or an assistive tool.
      const isTap = pointerType ? pointerType !== 'mouse' : !canHover.matches;
      pointerType = '';

      if (isLink) {
        // Mouse click, or a tap on an open panel: follow the link.
        if (!isTap || openItem === item) return;
        event.preventDefault();
        open(item);
        return;
      }

      event.preventDefault();
      toggle(item);
    });

    if (isLink) {
      trigger.addEventListener('keydown', (event) => {
        if (event.key === ' ' || event.key === 'Spacebar') {
          event.preventDefault();
          clearTimeout(timer);
          toggle(item);
        } else if (event.key === 'ArrowDown') {
          event.preventDefault();
          clearTimeout(timer);
          open(item);
          const first = Array.from(panel.querySelectorAll('a[href]')).find((link) => link.getClientRects().length > 0);
          if (first) first.focus();
        }
      });
    }

    panel.querySelectorAll('[data-alc-mm-cat]').forEach((cat) => {
      cat.addEventListener('mouseenter', () => activateCat(panel, cat));
      cat.addEventListener('focus', () => activateCat(panel, cat));
    });

    item.addEventListener('focusout', (event) => {
      if (!item.contains(event.relatedTarget)) schedule(close, 0);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !openItem) return;
    const { trigger } = parts(openItem);
    close();
    if (trigger) trigger.focus();
  });

  document.addEventListener('click', (event) => {
    if (openItem && !openItem.contains(event.target)) close();
  });
})();
