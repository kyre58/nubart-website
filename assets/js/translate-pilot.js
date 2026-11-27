/* English TRANSLATE pilot only. Native navigation; the video and form retain their existing vendors. */
(() => {
  const header = document.querySelector('.nb-site-header');
  if (!header) return;

  const menu = header.querySelector('.nb-site-nav');
  const toggle = header.querySelector('.nb-menu-toggle');
  const disclosures = [...menu.querySelectorAll('details')];
  const mobile = matchMedia('(max-width: 47.99rem)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const backToTop = document.querySelector('.nb-back-top');
  const zone = document.querySelector('.nb-scroll-marker');
  const hero = document.querySelector('.nb-hero');
  const setMenu = (open) => {
    header.toggleAttribute('data-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('[data-menu-icon]').toggleAttribute('hidden', open);
    toggle.querySelector('[data-close-icon]').toggleAttribute('hidden', !open);
    if (!open) disclosures.forEach((item) => { item.open = false; });
  };

  toggle.hidden = false;
  toggle.addEventListener('click', () => setMenu(!header.hasAttribute('data-menu-open')));
  mobile.addEventListener('change', () => setMenu(false));
  menu.addEventListener('focusin', (event) => {
    disclosures.forEach((item) => {
      if (item.open && !item.contains(event.target)) item.open = false;
    });
  });
  document.addEventListener('click', (event) => {
    if (!header.contains(event.target) || event.target.closest('.nb-site-nav a')) setMenu(false);
  });
  header.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !header.contains(document.activeElement)) return;
    const open = disclosures.find(item => item.open);
    if (open) {
      event.preventDefault();
      open.open = false;
      open.querySelector('summary').focus();
    } else if (header.hasAttribute('data-menu-open')) {
      event.preventDefault();
      setMenu(false);
      toggle.focus();
    }
  });
  const past = (entry) => !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
  new IntersectionObserver(([entry]) => header.toggleAttribute('data-scrolled', past(entry))).observe(zone);
  new IntersectionObserver(([entry]) => { backToTop.hidden = !past(entry); }).observe(hero);
  backToTop.addEventListener('click', () => {
    header.querySelector('.nb-site-header__brand').focus({ preventScroll: true });
  });

  // Reuse the existing lightbox but only initialize the interactions present here.
  if (typeof GLightbox === 'function') {
    GLightbox({
      selector: '.glightbox',
      openEffect: reducedMotion ? 'none' : 'fade',
      closeEffect: reducedMotion ? 'none' : 'fade',
      autoplayVideos: !reducedMotion
    });
  }

  // Keep keyboard focus in the calculator as the existing script swaps steps.
  const pricing = document.querySelector('#pricing');
  pricing.addEventListener('click', (event) => {
    const previous = event.target.closest('button')?.closest('[id^="calc-step-"]');
    if (!previous?.classList.contains('d-none')) return;
    const heading = pricing.querySelector('[id^="calc-step-"]:not(.d-none) h3');
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'nearest' });
  });
  pricing.addEventListener('input', (event) => {
    if (event.target.id !== 'calc-room-count') return;
    const rows = pricing.querySelectorAll('#calc-room-table-wrap tbody tr');
    rows.forEach((row) => {
      row.querySelector('input').setAttribute('aria-label', `Hours for ${row.cells[0].textContent.trim()}`);
    });
  });

  // Accessibility adapter for the shared Zoho widget; no change to the form or its submission.
  const inertZones = [header, document.querySelector('main'), document.querySelector('footer'), backToTop, document.querySelector('.nb-skip')];
  let formTrigger;
  let formOverlay;
  let active = false;
  const syncTrial = () => {
    if (!formOverlay) {
      formOverlay = document.querySelector('#zf-lightbox-overlay');
      if (!formOverlay) return;
      new MutationObserver(syncTrial).observe(formOverlay, { attributes: true, attributeFilter: ['style'] });
    }
    const open = formOverlay.style.display !== 'none';
    if (open) {
      const dialog = formOverlay.querySelector('#zf-lightbox-container');
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      dialog.setAttribute('aria-label', 'Nubart TRANSLATE trial');
      formOverlay.querySelector('iframe')?.setAttribute('title', 'Nubart TRANSLATE trial request form');
      const close = formOverlay.querySelector('.zf-lightbox-close');
      close.setAttribute('role', 'button');
      close.setAttribute('aria-label', 'Close trial form');
    }
    if (active === open) return;
    active = open;
    inertZones.forEach(el => { el.inert = open; });
    if (!open && formTrigger?.getClientRects().length) {
      formTrigger.focus({ preventScroll: true });
    } else if (!open && mobile.matches) {
      toggle.focus({ preventScroll: true });
    }
  };
  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-nb-trial]');
    if (!link) return;
    formTrigger = link;
    // The page keeps Zoho's existing inline click handlers. Sync after they run.
    setTimeout(syncTrial, 0);
  }, true);
  document.addEventListener('keydown', (event) => {
    if (!active || event.key !== 'Escape') return;
    event.preventDefault();
    formOverlay.querySelector('.zf-lightbox-close').click();
  });
})();
