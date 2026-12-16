(function () {
  var S = window.SITE || {};
  var get = function (o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); };
  var isPh = function (v) { return /^\[.*\]$/.test(String(v).trim()); };

  document.querySelectorAll('[data-cfg]').forEach(function (el) {
    var v = get(S, el.dataset.cfg);
    if (v != null) el.textContent = v;
    if (isPh(el.textContent)) { el.classList.add('ph'); el.title = 'Placeholder: edit js/config.js'; }
  });
  document.querySelectorAll('[data-rating]').forEach(function (el) {
    var value = get(S, el.dataset.rating), rating = Number(value), hasRating = Number.isInteger(rating) && rating >= 1 && rating <= 5;
    var stars = '';
    for (var i = 1; i <= 5; i++) stars += hasRating && i <= rating ? '★' : '☆';
    el.textContent = stars;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', hasRating ? rating + ' out of 5 stars' : 'Rating placeholder');
    if (!hasRating) el.classList.add('quote-card__stars--placeholder');
  });
  document.querySelectorAll('[data-href]').forEach(function (el) {
    var p = el.dataset.href.split(':'), v = get(S, p[1]) || '';
    if (!v || isPh(v)) { el.setAttribute('href', '#'); el.setAttribute('aria-disabled', 'true'); el.addEventListener('click', function (e) { e.preventDefault(); }); return; }
    el.href = p[0] === 'tel' ? 'tel:' + v.replace(/[^+\d]/g, '') : p[0] === 'mail' ? 'mailto:' + v : v;
  });
  var ph = function (t) {
    t = String(t || 'Photo').replace(/[&<>"]/g, '');
    var fill = /^after/i.test(t) ? '#7A7F82' : '#45494B';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="' + fill + '"/><g fill="none" stroke="#C4C7C9" stroke-width="6"><rect x="520" y="300" width="160" height="120" rx="8"/><circle cx="560" cy="340" r="14"/><path d="M530 410l45-45 30 30 25-25 50 40"/></g><text x="600" y="500" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" fill="#F0F0F3">' + t + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
  document.querySelectorAll('img[data-img]').forEach(function (img) {
    var u = get(S, 'images.' + img.dataset.img);
    img.addEventListener('error', function () { img.onerror = null; img.src = ph(img.alt); }, { once: true });
    if (u) img.src = u; else img.src = ph(img.alt);
  });
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  var t = document.querySelector('.nav-toggle'), n = document.getElementById('nav');
  if (t && n) t.addEventListener('click', function () {
    var open = t.getAttribute('aria-expanded') === 'true';
    t.setAttribute('aria-expanded', String(!open)); n.classList.toggle('is-open', !open);
  });

  var theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
    button.setAttribute('aria-pressed', String(theme === 'dark'));
    button.addEventListener('click', function () {
      theme = theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = theme;
      localStorage.setItem('auto-alaga-theme', theme);
      button.setAttribute('aria-pressed', String(theme === 'dark'));
    });
  });

  document.querySelectorAll('[data-ba]').forEach(function (b) {
    var r = b.querySelector('input'), set = function () { b.style.setProperty('--pos', r.value + '%'); };
    r.addEventListener('input', set); set();
  });

  var quoteTrack = document.querySelector('[data-quote-track]');
  var quotePrev = document.querySelector('[data-quote-prev]');
  var quoteNext = document.querySelector('[data-quote-next]');
  if (quoteTrack && quotePrev && quoteNext) {
    var updateQuoteControls = function () {
      quotePrev.disabled = quoteTrack.scrollLeft <= 3;
      quoteNext.disabled = quoteTrack.scrollLeft + quoteTrack.clientWidth >= quoteTrack.scrollWidth - 3;
    };
    var scrollQuotes = function (direction) {
      var card = quoteTrack.querySelector('.quote-card');
      var gap = parseFloat(getComputedStyle(quoteTrack).columnGap) || 0;
      quoteTrack.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
    };
    quotePrev.addEventListener('click', function () { scrollQuotes(-1); });
    quoteNext.addEventListener('click', function () { scrollQuotes(1); });
    quoteTrack.addEventListener('scroll', updateQuoteControls);
    window.addEventListener('resize', updateQuoteControls);
    updateQuoteControls();
  }

  var f = document.getElementById('booking-form');
  if (f) {
    f.elements.date.min = new Date().toISOString().slice(0, 10);
    var rules = {
      name: function (v) { return v.trim().length >= 2 || 'Enter your full name.'; },
      phone: function (v) { return /^[+\d][\d\s()-]{6,}$/.test(v.trim()) || 'Enter a phone number we can reach, like 09XX XXX XXXX.'; },
      car: function (v) { return !!v || 'Choose your vehicle type.'; },
      service: function (v) { return !!v || 'Choose a service.'; },
      date: function (v) { return !!v || 'Pick your preferred date.'; }
    };
    var out = document.getElementById('booking-result'), pre = document.getElementById('booking-text');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      Object.keys(rules).forEach(function (k) {
        var el = f.elements[k], err = f.querySelector('[data-err="' + k + '"]'), r = rules[k](el.value);
        if (r !== true) { ok = false; err.textContent = r; el.setAttribute('aria-invalid', 'true'); }
        else { err.textContent = ''; el.removeAttribute('aria-invalid'); }
      });
      if (!ok) { f.querySelector('[aria-invalid="true"]').focus(); return; }
      var d = new Date(f.elements.date.value + 'T00:00:00').toLocaleDateString('en-PH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      var msg = f.elements.message.value.trim();
      pre.textContent = ['Booking request for Auto Alaga', 'Name: ' + f.elements.name.value.trim(), 'Phone: ' + f.elements.phone.value.trim(),
        'Vehicle: ' + f.elements.car.value, 'Service: ' + f.elements.service.value, 'Preferred date: ' + d].concat(msg ? ['Message: ' + msg] : []).join('\n');
      out.hidden = false; out.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); out.focus();
    });
    document.getElementById('copy-booking').addEventListener('click', function (e) {
      var btn = e.currentTarget, text = pre.textContent;
      var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy details'; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done);
      else { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done(); }
    });
  }
})();
