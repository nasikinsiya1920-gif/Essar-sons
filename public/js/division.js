/* Business sales pages: the inline enquiry form, product "Ask for a quote"
   links that pre-fill it, the sticky in-page nav, and lead tracking.
   Uses helpers from quick-quote.js (window.EssarQuote). */
(function () {
  var form = document.getElementById('divisionForm');
  if (!form) return;
  var Q = window.EssarQuote || {};
  function track(name, params) { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); }

  var team = form.getAttribute('data-team');
  var done = document.querySelector('[data-dv-done]');
  var errorEl = form.querySelector('[data-dv-error]');
  var submitBtn = form.querySelector('[data-dv-submit]');
  var submitLabel = submitBtn.innerHTML;
  var fileInput = form.querySelector('[data-dv-file]');
  var fileText = form.querySelector('[data-dv-file-text]');
  var fileClear = form.querySelector('[data-dv-file-clear]');
  var drop = form.querySelector('[data-dv-drop]');
  var productSelect = form.querySelector('[data-product-select]');
  var prepared = null;
  var touched = false;

  // "Ask for a quote" on a product card picks that product in the form.
  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-dv-product]');
    if (link && productSelect) {
      var want = link.getAttribute('data-dv-product').toLowerCase();
      Array.prototype.some.call(productSelect.options, function (o) {
        var t = o.text.toLowerCase();
        if (t && (t === want || t.indexOf(want) === 0 || want.indexOf(t) === 0)) { productSelect.value = o.text; return true; }
        return false;
      });
      track('division_cta_click', { event_category: 'division_page', event_label: 'product:' + link.getAttribute('data-dv-product'), division: team });
    }
    var cta = e.target.closest('[data-dv-cta]');
    if (cta) track('division_cta_click', { event_category: 'division_page', event_label: cta.getAttribute('data-dv-cta'), division: team });
    var call = e.target.closest('[data-dv-call]');
    if (call) track('click_to_call', { event_category: 'contact', event_label: 'division_page', division: team });
    var wa = e.target.closest('[data-dv-whatsapp]');
    if (wa) track('whatsapp_click', { event_category: 'contact', event_label: 'division_page', division: team });
  });

  // Focus the first field when the visitor lands on the form via a CTA.
  window.addEventListener('hashchange', function () {
    if (location.hash === '#enquire') setTimeout(function () { var f = form.querySelector('select, input'); if (f) f.focus({ preventScroll: true }); }, 500);
  });

  // ---- File (same rules as the quick-quote form) ----
  function setFile(text, has) { fileText.textContent = text; drop.classList.toggle('has-file', !!has); fileClear.hidden = !has; }
  function clearFile() { prepared = null; fileInput.value = ''; setFile('Tap to add a photo or PDF', false); }
  fileClear.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); clearFile(); });
  fileInput.addEventListener('change', function () {
    var f = fileInput.files && fileInput.files[0];
    if (!f) return clearFile();
    hideError();
    setFile('Preparing ' + f.name + '…', true);
    var job;
    if (f.type === 'application/pdf') {
      if (f.size > 4 * 1024 * 1024) { clearFile(); return showError('That PDF is over 4 MB. Please choose a smaller file.'); }
      job = Q.readAsDataURL(f).then(function (u) { return { type: 'application/pdf', data: u }; });
    } else if (/^image\//.test(f.type)) {
      job = Q.shrinkImage(f).then(function (u) { return { type: 'image/jpeg', data: u }; });
    } else { clearFile(); return showError('Please choose a photo (JPG, PNG, WEBP) or a PDF.'); }
    job.then(function (r) { prepared = { type: r.type, data: r.data.split(',')[1] }; setFile(f.name, true); })
       .catch(function (err) { clearFile(); showError(err.message); });
  });

  // ---- Validate + submit ----
  function showError(m) { errorEl.textContent = m; errorEl.hidden = false; }
  function hideError() { errorEl.hidden = true; }
  function digitsOf(v) { var d = v.replace(/\D/g, ''); return d.length === 12 && d.indexOf('91') === 0 ? d.slice(2) : d; }
  function validate() {
    var loc = form.location, phone = form.phone;
    var okLoc = !!loc.value.trim(), okPhone = digitsOf(phone.value).length === 10;
    loc.classList.toggle('is-invalid', !okLoc);
    phone.closest('.qq-phone').classList.toggle('is-invalid', !okPhone);
    if (!okLoc) return 'Please add your location.';
    if (!okPhone) return 'Please enter a 10-digit mobile number.';
    return null;
  }
  function recheck() { if (!touched) return; var m = validate(); if (m) showError(m); else hideError(); }
  form.addEventListener('input', recheck);
  form.addEventListener('change', recheck);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    touched = true;
    var problem = validate();
    if (problem) return showError(problem);
    hideError();

    var details = [];
    form.querySelectorAll('[data-label]').forEach(function (el) { if (el.value.trim()) details.push([el.getAttribute('data-label'), el.value.trim()]); });

    var payload = {
      source: 'division_page',
      need: form.getAttribute('data-need'),
      details: details,
      location: form.location.value.trim(),
      phone: digitsOf(form.phone.value),
      name: form.name.value.trim(),
      company: form.company.value.trim(),
      message: form.message.value.trim(),
      website: form.website.value,
      page: location.pathname,
      file: prepared,
    };
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    fetch('/api/quick-quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (res) { return res.json().catch(function () { return {}; }).then(function (b) { return { ok: res.ok, body: b }; }); })
      .then(function (r) {
        if (!r.ok || !r.body.ok) { var err = new Error((r.body && r.body.error) || 'Something went wrong. Please try again.'); err.phone = r.body && r.body.phone; throw err; }
        form.hidden = true;
        done.hidden = false;
        done.focus();
        track('generate_lead', { event_category: 'division_page', event_label: form.getAttribute('data-need'), form: 'division_enquiry', division: team });
      })
      .catch(function (err) { showError((err.message || 'Something went wrong.') + (err.phone ? ' (' + err.phone + ')' : '')); })
      .then(function () { submitBtn.disabled = false; submitBtn.innerHTML = submitLabel; });
  });

  // ---- Sub-nav: highlight the section in view ----
  var links = document.querySelectorAll('.dv-subnav a[href^="#"]');
  if ('IntersectionObserver' in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (a) { a.classList.remove('is-current'); });
          map[en.target.id].classList.add('is-current');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }
})();
