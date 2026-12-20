/* Accessible mobile/desktop navigation for the remaining owner-approved legacy documents. */
(() => {
  const nav = document.querySelector('#navbar');
  const header = document.querySelector('#header');
  const toggle = nav?.querySelector('.nb-legacy-menu-toggle');
  if (!nav || !header || !toggle) return;

  const language = document.documentElement.lang.toLowerCase().split('-')[0];
  const labels = {
    en: ['Open navigation', 'Close navigation'],
    de: ['Navigation öffnen', 'Navigation schließen'],
    ca: ['Obrir la navegació', 'Tancar la navegació'],
    es: ['Abrir navegación', 'Cerrar navegación'],
    fr: ['Ouvrir la navigation', 'Fermer la navigation'],
    he: ['פתיחת תפריט ניווט', 'סגירת תפריט ניווט'],
    it: ['Apri navigazione', 'Chiudi navigazione'],
    ja: ['ナビゲーションを開く', 'ナビゲーションを閉じる'],
    nl: ['Navigatie openen', 'Navigatie sluiten'],
    pl: ['Otwórz nawigację', 'Zamknij nawigację'],
    pt: ['Abrir navegação', 'Fechar navegação']
  }[language] || ['Open navigation', 'Close navigation'];
  const mobile = matchMedia('(max-width: 991.98px)');
  const disclosures = [...nav.querySelectorAll('li.dropdown')].filter(item => item.querySelector(':scope > ul'));

  const setDisclosure = (item, open) => {
    item.classList.toggle('dropdown-active', open);
    item.querySelector(':scope > a')?.setAttribute('aria-expanded', String(open));
  };
  const closeDisclosures = () => disclosures.forEach(item => setDisclosure(item, false));
  const openDisclosure = selected => {
    disclosures.forEach(item => {
      if (item !== selected && !item.contains(document.activeElement)) setDisclosure(item, false);
    });
    setDisclosure(selected, true);
  };
  const setMenu = open => {
    nav.classList.toggle('navbar-mobile', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', labels[open ? 1 : 0]);
    if (!open) closeDisclosures();
  };

  toggle.setAttribute('aria-controls', 'navbar');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', labels[0]);
  disclosures.forEach((item, index) => {
    const trigger = item.querySelector(':scope > a');
    const panel = item.querySelector(':scope > ul');
    if (!trigger || !panel) return;
    if (!panel.id) panel.id = `nb-legacy-menu-panel-${index + 1}`;
    trigger.setAttribute('aria-controls', panel.id);
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-haspopup', 'true');
    item.addEventListener('pointerenter', event => {
      if (!mobile.matches && event.pointerType === 'mouse') openDisclosure(item);
    });
    item.addEventListener('pointerleave', event => {
      if (!mobile.matches && event.pointerType === 'mouse' && !item.contains(document.activeElement)) setDisclosure(item, false);
    });
    item.addEventListener('focusin', () => { if (!mobile.matches) openDisclosure(item); });
    item.addEventListener('focusout', event => {
      if (!item.contains(event.relatedTarget)) setDisclosure(item, false);
    });
  });

  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target.closest('a') : null;
    if (!target || !nav.contains(target)) return;
    const item = target.closest('li.dropdown');
    const panel = item?.querySelector(':scope > ul');
    if (panel && item.querySelector(':scope > a') === target) {
      event.preventDefault();
      const open = !item.classList.contains('dropdown-active');
      if (mobile.matches) closeDisclosures();
      setDisclosure(item, open);
      return;
    }
    if (mobile.matches) setMenu(false);
  });

  document.addEventListener('click', event => {
    if (header.contains(event.target)) return;
    setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = disclosures.find(item => item.classList.contains('dropdown-active'));
    if (open) {
      event.preventDefault();
      closeDisclosures();
      open.querySelector(':scope > a')?.focus();
    } else if (nav.classList.contains('navbar-mobile')) {
      event.preventDefault();
      setMenu(false);
      toggle.focus();
    }
  });
  nav.addEventListener('focusout', event => {
    if (!event.relatedTarget || nav.contains(event.relatedTarget)) return;
    closeDisclosures();
  });
  mobile.addEventListener('change', () => setMenu(false));
})();
