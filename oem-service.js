(() => {
  const controls = document.querySelector('.studio-controls');
  const buttons = [...controls.querySelectorAll('button')];
  const photos = document.querySelectorAll('.studio-images img');
  const steps = [...document.querySelectorAll('.flow-steps article')];
  const frames = document.querySelectorAll('.process-film img');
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
  render();
})();
