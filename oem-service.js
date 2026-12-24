(() => {
  const controls = document.querySelector('.studio-controls');
  const buttons = [...controls.querySelectorAll('button')];
  const photos = document.querySelectorAll('.studio-images img');
  const stage = document.querySelector('.studio-images');
  const steps = [...document.querySelectorAll('.flow-steps article')];
  const frames = document.querySelectorAll('.process-film img');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  controls.hidden = false;
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    buttons.forEach((item, j) => {
      item.setAttribute('aria-pressed', String(i === j));
      photos[j].classList.toggle('current', i === j);
    });
  }));

  let pending = false;
  function render() {
    pending = false;
    const offset = Math.min(Math.max(scrollY, 0), stage.offsetHeight);
    stage.style.transform = reduced.matches ? 'none' : 'translateY(' + offset * .13 + 'px)';
    const next = steps.findIndex(step => step.getBoundingClientRect().bottom > innerHeight * .52);
    const active = next < 0 ? steps.length - 1 : next;
    steps.forEach((step, i) => {
      step.classList.toggle('current', i === active);
      frames[i].classList.toggle('current', i === active);
    });
  }
  function update() {
    if (!pending) requestAnimationFrame(render);
    pending = true;
  }
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  reduced.addEventListener('change', update);
  render();
})();
