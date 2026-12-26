(() => {
  const get = id => document.getElementById(id);
  const form = get('partner-form');
  const route = get('route');
  const contact = get('contact-fields');
  const status = get('copy-status');
  const manual = get('manual-copy');
  const partner = document.body.classList.contains('partner-story');
  const products = { bread: '犬用米粉パン', jerky: '犬用ジャーキー', food: 'ドッグフード' };
  if (partner) route.value = 'partner';
  const tracked = new Set();
  // Only fixed category codes, never form text or the generated mailto URL.
  function track(event, code = route.value, once = false) {
    if (once && tracked.has(event)) return;
    tracked.add(event);
    if (typeof window.gtag === 'function') {
      window.gtag('event', event, { page_type: partner ? 'partner' : 'oem', choice: code });
    }
  }
  function resetFeedback() {
    status.textContent = '';
    manual.hidden = true;
    manual.value = '';
  }
  document.querySelectorAll('[data-route],[data-idea],[data-method],[data-case]').forEach(link => {
    link.addEventListener('click', () => {
      const data = link.dataset;
      if (data.case) return track('development_case_click', data.case);
      if (data.method) return track('development_detail_click', data.method);
      if (data.idea) get('product').value = products[data.idea];
      route.value = data.route || 'ingredient';
      if (data.idea === 'food') route.value = 'partner';
      resetFeedback();
      track('development_choice', data.idea || route.value);
    });
  });
  route.addEventListener('change', () => track('development_choice'));
  form.addEventListener('input', () => {
    resetFeedback();
    track('development_input_start', route.value, true);
  });
  get('next-step').addEventListener('click', () => {
    contact.hidden = false;    get('next-step').setAttribute('aria-expanded', 'true');
    contact.querySelector('legend').focus();
    contact.scrollIntoView({ block: 'start' });
    track('development_contact_step', route.value, true);
  });
  function draft() {
    return ['商品開発について相談します。','希望：' + route.selectedOptions[0].textContent,
      ...Object.entries({product:'商品', company:'会社名・屋号', person:'お名前', email:'メールアドレス',
        site:'Web・SNS', quantity:'希望数量', note:'相談内容'})
        .filter(([id]) => get(id).value.trim())
        .map(([id, label]) => label + '：' + get(id).value.trim())].join('\r\n');
  }
  function showText(message) {
    manual.value = draft();
    manual.hidden = false;
    manual.select();
    status.textContent = message;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const subject = partner ? 'わん酵素の共同開発について' : 'OEM・商品開発について';
    const url = get('direct-inquiry').href + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(draft());
    if (url.length > 1900) {
      showText('長い文章のため、下の相談文をコピーしてメールに貼り付けてください。');
      return;
    }
    track('development_draft_request');
    location.href = url;
  });
  get('copy-inquiry').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(draft());
      status.textContent = 'コピーしました。メール本文に貼り付けてください。';
      track('development_copy');
    } catch {
      showText('下の相談文を選択してコピーしてください。');
    }
  });
  form.hidden = false;
  const shortcut = document.querySelector('.quick-inquiry');
  if (shortcut) {
    const hero = document.querySelector('.studio');
    const section = get('oem-contact');
    const mobile = matchMedia('(max-width: 760px)');
    let pending = false;
    function placeShortcut() {
      pending = false;
      shortcut.hidden = !mobile.matches || hero.getBoundingClientRect().bottom > 72 ||
        section.getBoundingClientRect().top <= window.innerHeight;
    }
    function schedulePlacement() {
      if (!pending) requestAnimationFrame(placeShortcut);
      pending = true;
    }
    window.addEventListener('scroll', schedulePlacement, { passive: true });
    window.addEventListener('resize', schedulePlacement);
    window.addEventListener('pageshow', schedulePlacement);
    document.addEventListener('toggle', schedulePlacement, true);
    shortcut.addEventListener('click', () => track('development_quick_contact'));
    placeShortcut();
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        track('development_form_view', route.value, true);
        observer.disconnect();
      }
    });
    observer.observe(form);
  }
})();
