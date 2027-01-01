const filters = document.querySelector('.filters');
const companies = document.querySelectorAll('tr[data-topics]');
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const panel = filters.parentElement;
  const pinned = panel.getBoundingClientRect().top < 0;
  const topic = button.textContent;
  for (const item of filters.children) item.setAttribute('aria-pressed', String(item === button));
  let count = 0;
  for (const row of companies) {
    row.hidden = topic !== 'すべて' && !row.dataset.topics.split(' ').includes(topic);
    if (!row.hidden) count++;
  }
  document.querySelector('caption').textContent = topic + '　' + count + '社を表示';
  if (pinned) panel.scrollIntoView({block:'start', behavior:'instant'});
});
