/* English TRANSLATE only: focus and accessible labels for the existing calculator. */
(() => {
  // Keep keyboard focus in the calculator as the existing script swaps steps.
  const pricing = document.querySelector('.nb-translate #pricing');
  if (!pricing) return;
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
})();
