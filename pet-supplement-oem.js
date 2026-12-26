// One-time, reduced-motion-aware reveals. All content remains readable without JavaScript.
(() => {
  const page = document.querySelector('.pet-oem-page');
  const toggle = document.querySelector('.pet-motion-toggle');
  if (!page || !toggle || !('IntersectionObserver' in window)) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;
  try { paused = paused || sessionStorage.getItem('pet-oem-motion-paused') === 'true'; } catch (_) {}
  const targets = document.querySelectorAll([
    '.pet-intro > div', '.pet-service-facts', '.pet-section-heading',
    '.pet-spec-product', '.pet-spec-table > div', '.pet-plan-card',
    '.pet-case-primary > figure', '.pet-case-primary > div', '.pet-case-collab',
    '.pet-materials > figure', '.pet-materials-copy', '.pet-cost-table > div',
    '.pet-consult-prompt', '.pet-steps > li', '.pet-faq details',
    '.pet-contact-layout > div', '.pet-form'
  ].join(','));
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (!isIntersecting) return;
      target.classList.add('is-visible');
      reveal.unobserve(target);
    });
  }, {threshold: 0.06, rootMargin: '0px 0px -16px 0px'});
  const updateMotion = () => {
    page.classList.toggle('pet-motion-paused', paused);
    toggle.disabled = reducedMotion.matches;
    toggle.textContent = reducedMotion.matches ? '動きを控えめに' : paused ? '動きを再生' : '動きを停止';
    toggle.setAttribute('aria-label', reducedMotion.matches ? '端末の設定に合わせて動きを控えています' : paused ? 'ページのアニメーションを再生' : 'ページのアニメーションを停止');
    toggle.setAttribute('aria-pressed', String(paused));
    if (paused) {
      reveal.disconnect();
      targets.forEach(target => target.classList.add('is-visible'));
    }
  };
  targets.forEach(target => {
    target.classList.add('pet-reveal');
    if (paused || target.getBoundingClientRect().top < window.innerHeight * .94) target.classList.add('is-visible');
    else reveal.observe(target);
  });
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    paused = !paused;
    updateMotion();
    try { sessionStorage.setItem('pet-oem-motion-paused', String(paused)); } catch (_) {}
  });
  reducedMotion.addEventListener('change', event => { paused = event.matches; updateMotion(); });
  document.addEventListener('focusin', event => {
    const target = event.target.closest('.pet-reveal');
    if (target) { target.classList.add('is-visible'); reveal.unobserve(target); }
  });
  updateMotion();
  page.classList.add('pet-motion-ready');
})();

// The mobile navigation is local to this landing page.
(() => {
  const button = document.getElementById('ghBurger');
  const menu = document.getElementById('ghMenu');
  if (!button || !menu) return;
  const setOpen = (open) => {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    menu.setAttribute('aria-hidden', String(!open));
    menu.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false); button.focus();
    }
  });
  window.matchMedia('(max-width: 760px)').addEventListener('change', () => setOpen(false));
  const sticky = document.querySelector('.pet-floating-contact');
  const contact = document.getElementById('pet-contact');
  if (sticky && contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      sticky.classList.toggle('is-hidden', entries[0].isIntersecting);
    }).observe(contact);
  }
})();
