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

// Suggest a draft only while the visitor has not written their own message.
(() => {
  const picker = document.querySelector('.project-picker');
  const form = document.querySelector('#partner-form');
  if (!picker || !form) return;
  const shortcut = document.querySelector('.quick-inquiry');
  if (shortcut && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      shortcut.classList.toggle('choosing-project', entry.isIntersecting);
    }).observe(picker);
  }
  const note = form.querySelector('#note');
  const route = form.querySelector('#route');
  const preview = picker.querySelector('[aria-live]');
  const initial = preview.textContent;
  const choices = [...picker.querySelectorAll('input[name="project"]')];
  let suggested = '';
  let explicitPurpose = false;
  route.addEventListener('change', () => { explicitPurpose = true; });
  function update() {
    const selected = choices.find(input => input.checked);
    if (!selected) return;
    if (note.value && note.value !== suggested) {
      preview.textContent = '入力済みの相談文を残しています。フォームで内容をご確認ください。';
      return;
    }
    suggested = selected.dataset.draft;
    note.value = suggested;
    if (!explicitPurpose) route.value = selected.dataset.purpose;
    form.querySelector('#copy-status').textContent = '';
    form.querySelector('#manual-copy').hidden = true;
    preview.textContent = '相談文の例　' + suggested;
  }
  picker.addEventListener('change', update);
  form.addEventListener('reset', () => {
    choices.forEach(input => { input.checked = false; });
    preview.textContent = initial;
    suggested = '';
    explicitPurpose = false;
  });
})();
