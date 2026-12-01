/* English GUIDE: product disclosures and the existing HubSpot sample form. */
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

  const area = page.querySelector('[data-guide-sample]');
  if (!area) return;
  const target = area.querySelector('[data-guide-sample-embed]');
  const status = area.querySelector('[role="status"]');
  const retry = area.querySelector('button');
  let active = false;
  let attempt = 0;
  let timer;
  let script;

  // HubSpot's legacy embed writes a same-origin document, so page CSS does not cascade into it.
  // Load the same foundation there; leave a cross-origin embed to its vendor styles.
  const styleSampleSubmit = () => {
    const frame = target.querySelector('iframe');
    const frameDocument = frame?.contentDocument;
    if (frame && !frameDocument?.body) return;
    const scope = frameDocument?.body || target;
    if (frameDocument) {
      frame.title = 'Request a Free Nubart Guide Sample';
      const foundation = [...document.querySelectorAll('link[rel~="stylesheet"]')]
        .find(link => new URL(link.href).pathname.endsWith('/nubart.css'));
      if (!foundation) return;
      if (!frameDocument.querySelector('link[data-nb-foundation]')) {
        const stylesheet = frameDocument.createElement('link');
        stylesheet.rel = 'stylesheet';
        stylesheet.href = foundation.href;
        stylesheet.setAttribute('data-nb-foundation', '');
        frameDocument.head.append(stylesheet);
      }
    }
    scope.classList.add('nb-theme', 'nb-embedded-form');
    scope.querySelectorAll('input.hs-button[type="submit"]').forEach(button => button.classList.add('nb-button'));
  };

  const onError = id => {
    if (id !== attempt) return;
    attempt += 1;
    clearTimeout(timer);
    active = false;
    script?.remove();
    target.textContent = '';
    area.setAttribute('aria-busy', 'false');
    status.textContent = 'The sample request form could not load. Try again.';
    retry.hidden = false;
  };
  const create = id => {
    if (id !== attempt) return;
    if (!window.hbspt?.forms) return onError(id);
    try {
      window.hbspt.forms.create({
        region: 'na1',
        portalId: area.dataset.portal,
        formId: area.dataset.form,
        target: `#${target.id}`,
        onFormReady: () => {
          if (id !== attempt) return;
          clearTimeout(timer);
          styleSampleSubmit();
          status.hidden = true;
          area.setAttribute('aria-busy', 'false');
        }
      });
    } catch {
      onError(id);
    }
  };
  const load = () => {
    if (active) return;
    active = true;
    const id = ++attempt;
    timer = setTimeout(() => onError(id), 15000);
    area.setAttribute('aria-busy', 'true');
    status.hidden = false;
    status.textContent = 'Loading sample request form…';
    retry.hidden = true;
    if (window.hbspt?.forms) return create(id);
    script = document.createElement('script');
    script.src = 'https://js.hsforms.net/forms/embed/v2.js';
    script.onload = () => create(id);
    script.onerror = () => onError(id);
    document.head.append(script);
  };
  retry.addEventListener('click', load);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      load();
    }, { rootMargin: '800px 0px' });
    observer.observe(area);
  } else {
    load();
  }
})();
