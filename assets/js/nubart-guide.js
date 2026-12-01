/* English GUIDE: product disclosures. */
(() => {
  const page = document.querySelector('.nb-guide');
  if (!page) return;

  const nav = page.querySelector('.nb-product-nav');
  const closeMenus = () => nav?.querySelectorAll('details[open]').forEach(item => { item.open = false; });
  document.addEventListener('click', event => { if (!nav?.contains(event.target)) closeMenus(); });
  nav?.addEventListener('focusout', event => { if (event.relatedTarget && !nav.contains(event.relatedTarget)) closeMenus(); });
  nav?.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = nav.querySelector('details[open]');
    if (!open) return;
    event.preventDefault();
    open.open = false;
    open.querySelector('summary').focus();
  });
})();
