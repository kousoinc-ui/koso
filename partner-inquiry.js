(() => {
  const get = id => document.getElementById(id);
  const endpoint = 'https://formspree.io/f/mzegyarz';
  const form = get('partner-form');
  const route = get('route');
  const status = get('copy-status');
  const manual = get('manual-copy');
  const partner = document.body.classList.contains('partner-story');
  const topic = partner ? 'partner' : form.dataset.topic || 'oem';
  const subjects = {
    partner: 'わん酵素の共同開発について',
    pet: '犬用サプリメントのOEM・PBについて',
    'small-lot': '小ロットの酵素ドリンクOEMについて',
    oem: 'OEM・商品開発について'
  };
  if (partner) route.value = 'partner';
  const tracked = new Set();
  // Only fixed category codes, never form text or the generated mailto URL.
  function track(event, code = route.value, once = false) {
    if (once && tracked.has(event)) return;
    tracked.add(event);
    if (typeof window.gtag === 'function') {
      window.gtag('event', event, { page_type: topic, choice: code });
    }
  }
  function resetFeedback() {
    status.textContent = '';
    manual.hidden = true;
    manual.value = '';
  }
  document.querySelectorAll('[data-plan]').forEach(link => {
    link.addEventListener('click', () => {
      route.value = link.dataset.plan;
      route.closest('details').open = true;
      resetFeedback();
      track('development_choice');
    });
  });
  route.addEventListener('change', () => track('development_choice'));
  form.addEventListener('input', () => {
    resetFeedback();
    track('development_input_start', route.value, true);
  });
  form.addEventListener('focusin', () => track('development_contact_step', route.value, true));
  function draft() {
    return [subjects[topic],'希望：' + route.selectedOptions[0].textContent,
      ...Object.entries({product:'商品', company:'会社名・屋号', person:'お名前', email:'メールアドレス',
        site:'Web・SNS', 'inquiry-quantity':'希望数量', budget:'予算', note:'相談内容'})
        .filter(([id]) => get(id)?.value.trim())
        .map(([id, label]) => label + '：' + get(id).value.trim())].join('\r\n');
  }
  function showText(message) {
    manual.value = draft();
    manual.hidden = false;
    manual.select();
    status.textContent = message;
  }
  const submit = form.querySelector('[type="submit"]');
  const received = get('received');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled || form.hidden) return;
    const data = {
      subject: subjects[topic],
      email: get('email').value.trim(),
      message: draft()
    };
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    const fields = [...form.querySelectorAll('fieldset')];
    fields.forEach(field => { field.disabled = true; });
    submit.disabled = true;
    resetFeedback();
    status.textContent = '送信中です。';
    try {
      const response = await fetch(endpoint, {
        method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(data), credentials: 'omit', referrerPolicy: 'origin', signal: controller.signal
      });
      if (!response.ok) {
        status.textContent = response.status === 429
          ? '現在受付が混み合っています。時間をおいてお試しいただくか、ページ内のメールをご利用ください。'
          : '送信できませんでした。入力内容を確認して再度お試しください。';
        return;
      }
      const result = await response.json();
      if (result.ok !== true) throw new Error('No receipt');
      resetFeedback();
      form.hidden = true;
      received.hidden = false;
      received.focus({ preventScroll: true });
      received.scrollIntoView({ block: "center", behavior: "instant" });
      track('development_inquiry_success');
      form.reset();
    } catch {
      status.textContent = '送信結果を確認できませんでした。入力内容は残っています。通信環境をご確認ください。';
    } finally {
      clearTimeout(timer);
      fields.forEach(field => { field.disabled = false; });
      submit.disabled = false;
    }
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
  form.hidden = !endpoint;
  const shortcut = document.querySelector('.quick-inquiry');
  if (shortcut) {
    const introduction = document.querySelector('.benefit-contact, #ideas, #oem-case') || document.querySelector('.studio');
    const section = get('oem-contact');
    const mobile = matchMedia('(max-width: 760px)');
    let pending = false;
    function placeShortcut() {
      pending = false;
      shortcut.hidden = !mobile.matches || introduction.getBoundingClientRect().bottom > 72 ||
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
