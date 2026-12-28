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
    document.body.classList.toggle('menu-open', open);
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
  const plans = document.getElementById('pet-plan');
  const update = () => {
    sticky.classList.toggle('is-visible', plans.getBoundingClientRect().bottom < 0 &&
      contact.getBoundingClientRect().top > window.innerHeight);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
