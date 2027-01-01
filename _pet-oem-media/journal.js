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

const lotTool = document.querySelector('.lot-tool');
if (lotTool) {
  const fields = [...lotTool.querySelectorAll('input')];
  function updateLots() {
    const [bags, portions] = fields.map(field => field.valueAsNumber);
    lotTool.querySelector('output').textContent =
      fields.every(field => field.value && field.validity.valid)
        ? `外袋 ${bags.toLocaleString('ja-JP')}枚 ／ 個包装 ${(bags * portions).toLocaleString('ja-JP')}包`
        : '1〜999,999の整数を入力してください。';
  }
  lotTool.addEventListener('input', updateLots);
  updateLots();
  lotTool.hidden = false;
}
