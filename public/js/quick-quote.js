/* "Get a Quick Quote": open the dialog from the sticky button (or any
   [data-quick-quote] element), shrink photos in the browser, send to
   /api/quick-quote and show the confirmation. */
(function () {
  var dialog = document.getElementById('quickQuote');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  var form = document.getElementById('quickQuoteForm');
  var done = document.getElementById('quickQuoteDone');
  var errorEl = document.getElementById('qqError');
  var submitBtn = document.getElementById('qqSubmit');
  var fileInput = document.getElementById('qqFile');
  var drop = document.getElementById('qqDrop');
  var dropText = document.getElementById('qqDropText');
  var clearBtn = document.getElementById('qqClear');
  var launch = document.querySelector('.qq-launch');
  var preparedFile = null; // { name, type, data(base64) }
  var opened = false;

  function track(name, params) { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); }

  function open(source) {
    if (dialog.open) return;
    if (!done.hidden) reset();
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    if (!opened) { opened = true; }
    track('quick_quote_open', { event_category: 'quick_quote', event_label: source || 'sticky_button' });
    var first = form.querySelector('input[name="need"]:checked') ? form.querySelector('select[name="industry"]') : form.querySelector('input[name="need"]');
    if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 60);
  }
  function close() { dialog.close(); }

  dialog.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) close(); }); // backdrop
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-quick-quote]');
    if (trigger) { e.preventDefault(); open(trigger.getAttribute('data-quick-quote') || 'sticky_button'); return; }
    if (e.target.closest('[data-qq-close]')) close();
  });

  // Hide the sticky button over the footer so it doesn't cover links.
  var footer = document.querySelector('footer');
  if (launch && footer && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      launch.classList.toggle('is-hidden', entries[0].isIntersecting && entries[0].intersectionRatio > 0.35);
    }, { threshold: [0, 0.35, 0.6] }).observe(footer);
  }

  // ---- File: images are resized to max 1600px JPEG; PDFs pass through (≤ 4 MB) ----
  function setFileLabel(text, has) {
    dropText.textContent = text;
    drop.classList.toggle('has-file', !!has);
    clearBtn.hidden = !has;
  }
  function clearFile() { preparedFile = null; fileInput.value = ''; setFileLabel('Tap to add a photo or PDF', false); }
  clearBtn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); clearFile(); });
  ['dragenter', 'dragover'].forEach(function (t) { drop.addEventListener(t, function () { drop.classList.add('is-over'); }); });
  ['dragleave', 'drop'].forEach(function (t) { drop.addEventListener(t, function () { drop.classList.remove('is-over'); }); });

  function readAsDataURL(blob) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve(r.result); };
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
  }
  function shrinkImage(file) {
    return readAsDataURL(file).then(function (url) {
      return new Promise(function (resolve, reject) {
        var img = new Image();
        img.onload = function () {
          var max = 1600, w = img.naturalWidth, h = img.naturalHeight;
          var scale = Math.min(1, max / Math.max(w, h));
          var c = document.createElement('canvas');
          c.width = Math.round(w * scale); c.height = Math.round(h * scale);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = function () { reject(new Error('That image could not be read. Please try a JPG or PNG.')); };
        img.src = url;
      });
    });
  }
  window.EssarQuote = { readAsDataURL: readAsDataURL, shrinkImage: shrinkImage, track: track };

  fileInput.addEventListener('change', function () {
    var f = fileInput.files && fileInput.files[0];
    if (!f) return clearFile();
    hideError();
    setFileLabel('Preparing ' + f.name + '…', true);
    var job;
    if (f.type === 'application/pdf') {
      if (f.size > 4 * 1024 * 1024) { clearFile(); return showError('That PDF is over 4 MB. Please choose a smaller file.'); }
      job = readAsDataURL(f).then(function (u) { return { type: 'application/pdf', data: u }; });
    } else if (/^image\//.test(f.type)) {
      job = shrinkImage(f).then(function (u) { return { type: 'image/jpeg', data: u }; });
    } else {
      clearFile(); return showError('Please choose a photo (JPG, PNG, WEBP) or a PDF.');
    }
    job.then(function (r) {
      preparedFile = { name: f.name, type: r.type, data: r.data.split(',')[1] };
      setFileLabel(f.name, true);
    }).catch(function (err) { clearFile(); showError(err.message); });
  });

  // ---- Validation + submit ----
  function showError(msg) { errorEl.textContent = msg; errorEl.hidden = false; }
  function hideError() { errorEl.hidden = true; }
  function mark(el, bad) { if (el) el.classList.toggle('is-invalid', bad); }

  function validate() {
    var need = form.querySelector('input[name="need"]:checked');
    var industry = form.industry, location = form.location;
    var digits = form.phone.value.replace(/\D/g, '');
    if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
    mark(form.querySelector('.qq-options'), !need);
    mark(industry, !industry.value);
    mark(location, !location.value.trim());
    mark(form.phone.closest('.qq-phone'), digits.length !== 10);
    if (!need) return 'Please choose what you are looking for.';
    if (!industry.value) return 'Please choose your industry.';
    if (!location.value.trim()) return 'Please add your location.';
    if (digits.length !== 10) return 'Please enter a 10-digit mobile number.';
    return null;
  }
  var touched = false;
  function recheck() { if (!touched) return; var m = validate(); if (m) showError(m); else hideError(); }
  form.addEventListener('change', recheck);
  form.addEventListener('input', recheck);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    touched = true;
    var problem = validate();
    if (problem) return showError(problem);
    hideError();

    var digits = form.phone.value.replace(/\D/g, '');
    if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
    var need = form.querySelector('input[name="need"]:checked').value;
    var payload = {
      need: need,
      industry: form.industry.value,
      location: form.location.value.trim(),
      phone: digits,
      name: form.name.value.trim(),
      website: form.website.value,
      page: window.location.pathname,
      file: preparedFile ? { type: preparedFile.type, data: preparedFile.data } : null,
    };

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    fetch('/api/quick-quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (res) { return res.json().catch(function () { return {}; }).then(function (b) { return { ok: res.ok, body: b }; }); })
      .then(function (r) {
        if (!r.ok || !r.body.ok) {
          var err = new Error((r.body && r.body.error) || 'Something went wrong. Please try again.');
          err.phone = r.body && r.body.phone;
          throw err;
        }
        var team = r.body.team || 'sales';
        document.getElementById('qqRouted').textContent = 'Your enquiry has gone straight to our ' + team + ' team.';
        if (r.body.phone) {
          var wa = r.body.phone.replace(/\D/g, '');
          if (wa.length === 10) wa = '91' + wa;
          document.getElementById('qqWhatsApp').href = 'https://wa.me/' + wa;
        }
        form.hidden = true;
        done.hidden = false;
        done.focus();
        track('generate_lead', { event_category: 'quick_quote', event_label: need, form: 'quick_quote' });
      })
      .catch(function (err) {
        var msg = err.message || 'Something went wrong. Please try again.';
        if (err.phone) msg += ' (' + err.phone + ')';
        showError(msg);
      })
      .then(function () { submitBtn.disabled = false; submitBtn.innerHTML = 'Send my requirement &rarr;'; });
  });

  function reset() {
    form.reset();
    clearFile();
    touched = false;
    form.querySelectorAll('.is-invalid').forEach(function (el) { el.classList.remove('is-invalid'); });
    hideError();
    form.hidden = false;
    done.hidden = true;
  }
})();
