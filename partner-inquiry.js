(() => {
  const form = document.getElementById('partner-form');
  const product = document.getElementById('idea-type');
  const direct = document.getElementById('direct-inquiry');
  const status = document.getElementById('copy-status');
  const manual = document.getElementById('manual-copy');
  const address = direct.href.split('?')[0];
  function draft() {
    return [
      '「わん酵素配合」の共同開発について相談します。',
      '商品：' + product.selectedOptions[0].textContent,
      '会社名・ブランド名：' + document.getElementById('idea-brand').value.trim(),
      '相談内容：' + document.getElementById('idea-note').value.trim()
    ].join('\r\n');
  }
  function clearFeedback() {
    status.textContent = '';
    manual.hidden = true;
  }
  form.addEventListener('input', clearFeedback);
  document.querySelectorAll('[data-idea]').forEach(link => {
    link.addEventListener('click', () => {
      product.value = link.dataset.idea;
      clearFeedback();
    });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const subject = '「わん酵素配合」共同開発のご相談';
    location.href = address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(draft());
  });
  document.getElementById('copy-inquiry').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft());
      status.textContent = 'コピーしました。メール本文に貼り付けてください。';
    } catch {
      manual.value = draft();
      manual.hidden = false;
      manual.select();
      status.textContent = '下の文章を選択してコピーしてください。';
    }
  });
  direct.hidden = true;
  form.hidden = false;
})();
