/*
 * Header search drop-down: <predictive-search> in snippets/alc-header-search.liquid.
 *
 * Empty field: the "idle" view (recent searches kept in localStorage, popular searches,
 * popular categories). While typing: sections/predictive-search.liquid, rendered by Shopify
 * from routes.predictive_search_url, goes in [data-ps-results]. Each kind of result has its
 * own quota (resources[limit_scope]=each); the section trims and ranks them.
 *
 * - Every keystroke aborts the request before it, so a slow answer never replaces a newer one.
 * - Answers are cached per term and shared by the header's two fields (desktop and phone).
 * - The section's ids are prefixed with the field's id, so the two copies never clash.
 * - The sticky header (sections/alc-header.liquid) reads `isOpen` to stay put while open.
 *
 * Views (data-view on the element): idle | loading (first answer pending) | results | none.
 */
(() => {
  if (customElements.get('predictive-search')) return;

  const DEBOUNCE_MS = 160;
  const CACHE_MAX = 40;
  const RECENT_KEY = 'alc:recent-searches';
  const RECENT_MAX = 6;
  const PANEL_MAX_WIDTH = 980;
  const DESKTOP = window.matchMedia('(min-width: 750px)');

  const cache = new Map();
  const termKey = (term) => term.trim().replace(/\s+/g, ' ').toLowerCase();

  function cacheSet(key, markup) {
    cache.delete(key);
    cache.set(key, markup);
    if (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value);
  }

  const recent = {
    read() {
      try {
        const list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
        return Array.isArray(list) ? list.filter((term) => typeof term === 'string' && term.trim()).slice(0, RECENT_MAX) : [];
      } catch (error) {
        return [];
      }
    },
    write(list) {
      try {
        if (list.length) localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, RECENT_MAX)));
        else localStorage.removeItem(RECENT_KEY);
      } catch (error) {
        // Private mode or storage full: the history is a nicety, carry on without it.
      }
    },
    add(term) {
      const clean = term.trim().replace(/\s+/g, ' ').slice(0, 80);
      if (clean.length < 2) return;
      const key = clean.toLowerCase();
      this.write([clean, ...this.read().filter((item) => item.toLowerCase() !== key)]);
    },
    remove(term) {
      const key = term.toLowerCase();
      this.write(this.read().filter((item) => item.toLowerCase() !== key));
    },
  };

  const CLOCK_ICON =
    '<svg class="alc-ps__icon" aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
  const REMOVE_ICON =
    '<svg aria-hidden="true" focusable="false" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  class PredictiveSearch extends HTMLElement {
    connectedCallback() {
      if (this.initialised) return;
      this.input = this.querySelector('input[type="search"]');
      this.panel = this.querySelector('[data-predictive-search]');
      if (!this.input || !this.input.form || !this.panel) return;
      this.initialised = true;

      this.form = this.input.form;
      this.resetButton = this.form.querySelector('button[type="reset"]');
      this.field = this.input.closest('.alc-hd-search__field') || this.input;
      this.idleView = this.panel.querySelector('[data-ps-idle]');
      // Older markup (Dawn's header) has no separate views: the results fill the panel.
      this.resultsView = this.panel.querySelector('[data-ps-results]') || this.panel;
      this.statusElement = this.querySelector('.predictive-search-status');
      this.idPrefix = `${this.input.id || 'predictive-search'}-`;

      this.isOpen = false;
      this.resultsTerm = '';
      this.abortController = null;
      this.debounceTimer = 0;

      this.onWindowResize = () => {
        if (!this.isOpen) return;
        cancelAnimationFrame(this.resizeFrame);
        this.resizeFrame = requestAnimationFrame(() => this.position());
      };
      // Safari does not focus a tapped link or button, so a tap in the panel blurs the field
      // like a tap outside would. Presses are tracked instead: inside keeps the panel open
      // until the click lands, outside closes it.
      this.pointerInside = false;
      this.onDocumentPointerDown = (event) => {
        if (!this.contains(event.target)) this.close();
      };
      this.onDocumentPointerUp = () => {
        setTimeout(() => {
          this.pointerInside = false;
        });
      };

      this.input.addEventListener('input', () => this.onInput());
      this.input.addEventListener('focus', () => this.onFocus());
      this.addEventListener('keydown', (event) => this.onKeydown(event));
      this.addEventListener('focusout', () => this.onFocusOut());
      this.addEventListener('pointerdown', () => {
        this.pointerInside = true;
      });
      document.addEventListener('pointerup', this.onDocumentPointerUp);
      document.addEventListener('pointercancel', this.onDocumentPointerUp);
      this.form.addEventListener('submit', (event) => this.onSubmit(event));
      this.form.addEventListener('reset', (event) => this.onReset(event));
      this.panel.addEventListener('click', (event) => this.onPanelClick(event));
      window.addEventListener('pageshow', (event) => {
        this.toggleResetButton();
        // Coming back through the history (back/forward cache): the page may have kept the
        // panel open. Not on the first load, which also fires pageshow: a shopper who clicked
        // the field before the page finished loading would see the panel shut.
        if (event.persisted) this.close();
      });

      this.toggleResetButton();
    }

    getQuery() {
      return this.input.value.trim();
    }

    /* Typing ---------------------------------------------------------------------------- */

    onInput() {
      const term = this.getQuery();
      this.toggleResetButton();
      this.updateTermLabels(term);
      clearTimeout(this.debounceTimer);

      if (!term) {
        this.abort();
        this.showIdle();
        return;
      }

      const cached = cache.get(termKey(term));
      if (cached !== undefined) {
        this.abort();
        this.renderResults(term, cached);
        return;
      }

      this.showLoading(term);
      this.debounceTimer = setTimeout(() => this.fetchResults(term), DEBOUNCE_MS);
    }

    onFocus() {
      const term = this.getQuery();
      if (!term) {
        this.showIdle();
      } else if (termKey(term) === termKey(this.resultsTerm) && this.resultsView.querySelector('[data-ps-count]')) {
        this.setView(this.resultCount() > 0 ? 'results' : 'none');
        this.open();
      } else {
        this.onInput();
      }
    }

    onFocusOut() {
      setTimeout(() => {
        if (this.pointerInside) return;
        if (!this.contains(document.activeElement)) this.close();
      });
    }

    toggleResetButton() {
      if (this.resetButton) this.resetButton.classList.toggle('hidden', this.input.value.length === 0);
    }

    updateTermLabels(term) {
      this.panel.querySelectorAll('[data-ps-term]').forEach((element) => {
        element.textContent = term;
      });
    }

    /* Fetching -------------------------------------------------------------------------- */

    abort() {
      if (this.abortController) this.abortController.abort();
      this.abortController = null;
    }

    fetchResults(term) {
      this.abort();
      const controller = new AbortController();
      this.abortController = controller;

      const params = new URLSearchParams({
        q: term,
        section_id: 'predictive-search',
        'resources[type]': 'query,product,collection,page,article',
        'resources[limit]': '10',
        'resources[limit_scope]': 'each',
        'resources[options][fields]': 'title,product_type,variants.title,variants.sku,vendor',
      });
      const url = (window.routes && window.routes.predictive_search_url) || '/search/suggest';

      fetch(`${url}?${params}`, { signal: controller.signal })
        .then((response) => {
          if (!response.ok) throw new Error(`Predictive search: HTTP ${response.status}`);
          return response.text();
        })
        .then((text) => {
          const section = new DOMParser().parseFromString(text, 'text/html').querySelector('#shopify-section-predictive-search');
          const markup = section ? section.innerHTML : '';
          cacheSet(termKey(term), markup);
          if (this.abortController === controller) this.abortController = null;
          // The field may have changed since: only the current term is shown.
          if (termKey(this.getQuery()) === termKey(term)) this.renderResults(term, markup);
        })
        .catch((error) => {
          if (error.name === 'AbortError') return;
          if (this.abortController === controller) this.abortController = null;
          this.removeAttribute('loading');
          if (this.dataset.view === 'loading') this.close();
          console.error(error);
        });
    }

    /* Rendering ------------------------------------------------------------------------- */

    showLoading(term) {
      // Keep the previous answer on screen, dimmed, while the field still starts with it;
      // otherwise a skeleton.
      const previous = termKey(this.resultsTerm);
      const keep = previous && termKey(term).startsWith(previous) && this.dataset.view !== 'idle';
      if (!keep) this.setView('loading');
      this.setAttribute('loading', '');
      this.announce(this.getAttribute('data-loading-text'));
      this.open();
    }

    renderResults(term, markup) {
      this.resultsView.innerHTML = markup;
      this.prefixIds(this.resultsView);
      this.resultsTerm = term;
      this.updateTermLabels(this.getQuery());
      this.removeAttribute('loading');
      this.clearSelection();

      if (!this.resultsView.querySelector('[data-ps-count]')) {
        // Empty answer (Shopify skipped the search, e.g. a lone symbol).
        this.close();
        return;
      }

      this.setView(this.resultCount() > 0 ? 'results' : 'none');
      const live = this.resultsView.querySelector('[data-ps-live]');
      if (live) this.announce(live.textContent.trim());
      this.open();
      this.resultsView.scrollTop = 0;
      this.panel.scrollTop = 0;
    }

    resultCount() {
      const root = this.resultsView.querySelector('[data-ps-count]');
      return root ? Number(root.getAttribute('data-ps-count')) || 0 : 0;
    }

    prefixIds(root) {
      root.querySelectorAll('[id]').forEach((element) => {
        element.id = this.idPrefix + element.id;
      });
      root.querySelectorAll('[aria-labelledby]').forEach((element) => {
        const ids = element.getAttribute('aria-labelledby').split(/\s+/).filter(Boolean);
        element.setAttribute('aria-labelledby', ids.map((id) => this.idPrefix + id).join(' '));
      });
    }

    showIdle() {
      this.renderRecent();
      this.removeAttribute('loading');
      this.clearSelection();
      if (!this.hasIdleContent()) {
        this.close();
        return;
      }
      this.setView('idle');
      this.open();
    }

    hasIdleContent() {
      if (!this.idleView) return false;
      return Array.from(this.idleView.querySelectorAll('.alc-ps__block')).some((block) => !block.hidden);
    }

    setView(view) {
      this.dataset.view = view;
      const ids = [];
      const results = this.resultsView.querySelector('[role="listbox"]');
      if ((view === 'results' || view === 'none') && results) ids.push(results.id);
      if ((view === 'idle' || view === 'none') && this.idleView) ids.push(this.idleView.id);
      if (ids.length) this.input.setAttribute('aria-controls', ids.join(' '));
      // The no-results view lends the popular blocks: hide the visitor's own history there.
      if (this.idleView) this.idleView.classList.toggle('alc-ps__idle--suggest', view === 'none');
    }

    renderRecent() {
      const block = this.panel.querySelector('[data-ps-recent]');
      if (!block) return;
      const list = block.querySelector('[data-ps-recent-list]');
      const removeLabel = list.getAttribute('data-remove-label') || '';
      const terms = recent.read();

      list.replaceChildren(
        ...terms.map((term, index) => {
          const item = document.createElement('li');
          item.className = 'alc-ps__chip-item';
          item.id = `${this.panel.id}-recent-${index + 1}`;
          item.setAttribute('role', 'option');
          item.setAttribute('aria-selected', 'false');

          const link = document.createElement('a');
          link.className = 'alc-ps__chip';
          link.href = this.searchUrl(term);
          link.tabIndex = -1;
          link.dataset.psQuery = term;
          link.innerHTML = CLOCK_ICON;
          const label = document.createElement('span');
          label.textContent = term;
          link.append(label);

          const remove = document.createElement('button');
          remove.type = 'button';
          remove.className = 'alc-ps__chip-remove';
          remove.dataset.psRecentRemove = term;
          remove.setAttribute('aria-label', `${removeLabel}: ${term}`);
          remove.innerHTML = REMOVE_ICON;

          item.append(link, remove);
          return item;
        })
      );
      block.hidden = terms.length === 0;
    }

    searchUrl(term) {
      const url = new URL(this.form.getAttribute('action') || '/search', window.location.origin);
      url.searchParams.set('q', term);
      url.searchParams.set('options[prefix]', 'last');
      return url.pathname + url.search;
    }

    /* Opening and placing --------------------------------------------------------------- */

    open() {
      this.position();
      if (!this.isOpen) {
        window.addEventListener('resize', this.onWindowResize);
        if (window.visualViewport) window.visualViewport.addEventListener('resize', this.onWindowResize);
        document.addEventListener('pointerdown', this.onDocumentPointerDown, true);
      }
      this.setAttribute('open', '');
      this.input.setAttribute('aria-expanded', 'true');
      this.isOpen = true;
    }

    close() {
      this.removeAttribute('open');
      this.removeAttribute('loading');
      this.input.setAttribute('aria-expanded', 'false');
      this.clearSelection();
      if (this.isOpen) {
        window.removeEventListener('resize', this.onWindowResize);
        if (window.visualViewport) window.visualViewport.removeEventListener('resize', this.onWindowResize);
        document.removeEventListener('pointerdown', this.onDocumentPointerDown, true);
      }
      this.isOpen = false;
    }

    // Desktop: wider than the field, centred under it and kept inside the window.
    // Phones: the field's width (CSS). Both: as tall as the space left below the field.
    position() {
      const field = this.field.getBoundingClientRect();
      const viewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      const maxHeight = Math.max(240, Math.floor(viewportHeight - field.bottom - 20));
      this.panel.style.setProperty('--ps-max-height', `${maxHeight}px`);

      if (!DESKTOP.matches) {
        this.panel.style.removeProperty('width');
        this.panel.style.removeProperty('left');
        return;
      }

      const viewportWidth = document.documentElement.clientWidth;
      const width = Math.round(Math.max(field.width, Math.min(PANEL_MAX_WIDTH, viewportWidth - 32)));
      let left = field.left + field.width / 2 - width / 2;
      left = Math.min(Math.max(left, 16), viewportWidth - 16 - width);
      const anchor = (this.panel.offsetParent || this.field).getBoundingClientRect();
      this.panel.style.width = `${width}px`;
      this.panel.style.left = `${Math.round(left - anchor.left)}px`;
    }

    /* Keyboard -------------------------------------------------------------------------- */

    onKeydown(event) {
      if (event.isComposing || event.target !== this.input) return;

      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowUp':
          event.preventDefault();
          if (!this.isOpen) {
            this.onFocus();
            return;
          }
          this.moveSelection(event.key === 'ArrowDown' ? 1 : -1);
          break;
        case 'Enter': {
          const selected = this.getSelected();
          if (!this.isOpen || !selected) return;
          event.preventDefault();
          this.activate(selected);
          break;
        }
        case 'Escape':
          if (!this.isOpen) return;
          event.preventDefault();
          this.close();
          break;
      }
    }

    visibleOptions() {
      return Array.from(this.panel.querySelectorAll('[role="option"]')).filter(
        (option) => option.getClientRects().length > 0
      );
    }

    getSelected() {
      return this.panel.querySelector('[role="option"][aria-selected="true"]');
    }

    moveSelection(step) {
      const options = this.visibleOptions();
      if (!options.length) return;
      const current = options.indexOf(this.getSelected());
      let next;
      if (current === -1) next = step > 0 ? 0 : options.length - 1;
      else next = current + step;

      if (next < 0 || next >= options.length) {
        // Past either end: back to the text field.
        this.clearSelection();
        return;
      }
      this.select(options[next]);
    }

    select(option) {
      const selected = this.getSelected();
      if (selected) selected.setAttribute('aria-selected', 'false');
      option.setAttribute('aria-selected', 'true');
      this.input.setAttribute('aria-activedescendant', option.id);
      option.scrollIntoView({ block: 'nearest' });
    }

    clearSelection() {
      const selected = this.getSelected();
      if (selected) selected.setAttribute('aria-selected', 'false');
      this.input.setAttribute('aria-activedescendant', '');
    }

    activate(option) {
      const target = option.matches('a, button') ? option : option.querySelector('a[href], button[type="submit"]');
      if (target) target.click();
    }

    /* Clicks, submit, reset ------------------------------------------------------------- */

    onPanelClick(event) {
      const remove = event.target.closest('[data-ps-recent-remove]');
      if (remove) {
        event.preventDefault();
        recent.remove(remove.dataset.psRecentRemove);
        this.input.focus();
        this.showIdle();
        return;
      }

      if (event.target.closest('[data-ps-recent-clear]')) {
        event.preventDefault();
        recent.write([]);
        this.input.focus();
        this.showIdle();
        return;
      }

      // A suggested, popular or recent search counts as a search of its own.
      const query = event.target.closest('a[data-ps-query]');
      if (query) recent.add(query.dataset.psQuery);
    }

    onSubmit(event) {
      const term = this.getQuery();
      if (!term) {
        event.preventDefault();
        this.input.focus();
        return;
      }
      recent.add(term);
    }

    onReset(event) {
      // The form would reset to the value the page loaded with (the search page fills it in).
      event.preventDefault();
      this.input.value = '';
      this.toggleResetButton();
      this.abort();
      clearTimeout(this.debounceTimer);
      this.input.focus();
      this.showIdle();
    }

    announce(text) {
      if (!this.statusElement || !text) return;
      this.statusElement.setAttribute('aria-hidden', 'false');
      this.statusElement.textContent = text;
      clearTimeout(this.announceTimer);
      this.announceTimer = setTimeout(() => this.statusElement.setAttribute('aria-hidden', 'true'), 1000);
    }
  }

  customElements.define('predictive-search', PredictiveSearch);
})();
