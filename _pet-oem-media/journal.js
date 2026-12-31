const motion = matchMedia('(prefers-reduced-motion: no-preference)');
if (motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.notes article, .reading section, #about, .invite')
    .forEach(section => observer.observe(section));
}

const tools = document.querySelector('.copy-tools');
if (tools && navigator.clipboard?.writeText) {
  tools.hidden = false;
  const status = tools.querySelector('[role=status]');
  let timer;
  tools.querySelector('button').addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(tools.previousElementSibling.textContent.trim());
      status.textContent = 'コピーしました';
      timer = setTimeout(() => { status.textContent = ''; }, 3000);
    } catch {
      status.textContent = '上の例文を選択してコピーしてください。';
    }
  });
}
