/* Height Musical Instrument - main.js */
(function () {
  var WHATSAPP_NUMBER = '8613829901556';
  var CONTACT_EMAIL = 'sales@heightindustry.com';

  // current year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // mobile drawer
  var mnav = document.getElementById('mnav');
  var burger = document.querySelector('.burger');
  var mclose = document.querySelector('.m-close');
  if (burger && mnav) {
    burger.addEventListener('click', function () { mnav.classList.add('open'); });
    if (mclose) mclose.addEventListener('click', function () { mnav.classList.remove('open'); });
    mnav.addEventListener('click', function (e) { if (e.target === mnav) mnav.classList.remove('open'); });
  }

  // hero slider
  var track = document.querySelector('.hero-track');
  if (track) {
    var slides = track.children.length;
    var idx = 0;
    var dots = document.querySelectorAll('.hero-dots button');
    var go = function (n) {
      idx = (n + slides) % slides;
      track.style.transform = 'translateX(-' + (idx * 100) + '%)';
      dots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
    };
    var prev = document.querySelector('.hero-arrow.prev');
    var next = document.querySelector('.hero-arrow.next');
    if (prev) prev.addEventListener('click', function () { go(idx - 1); reset(); });
    if (next) next.addEventListener('click', function () { go(idx + 1); reset(); });
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); reset(); }); });
    var timer = null;
    var reset = function () {
      if (timer) clearInterval(timer);
      timer = setInterval(function () { go(idx + 1); }, 5000);
    };
    go(0);
    reset();
  }

  // product gallery
  var mainImg = document.getElementById('pdMain');
  if (mainImg) {
    var thumbs = document.querySelectorAll('.pd-thumbs button');
    thumbs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        mainImg.src = btn.getAttribute('data-img');
        thumbs.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
      });
    });
  }

  // inquiry form -> WhatsApp (with mailto fallback link)
  var form = document.getElementById('inquiryForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ''; };
      var text = 'Hello, I am ' + (get('name') || 'a buyer') + ' from ' + (get('company') || '-') + ' (' + (get('country') || '-') + ').\n' +
        'Email: ' + (get('email') || '-') + '\n' +
        'Interested in: ' + (get('product') || '-') + '\n' +
        'Message: ' + (get('message') || '-');
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text), '_blank');
      var mail = document.getElementById('mailFallback');
      if (mail) {
        mail.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Inquiry from ' + (get('name') || 'website')) + '&body=' + encodeURIComponent(text);
      }
      var ok = document.getElementById('formOk');
      if (ok) ok.style.display = 'block';
    });
  }

  // prefill product select from ?product=
  var params = new URLSearchParams(location.search);
  var pname = params.get('product');
  if (pname) {
    var sel = document.getElementById('productSelect');
    if (sel) {
      var opt = document.createElement('option');
      opt.value = pname; opt.textContent = pname; opt.selected = true;
      sel.insertBefore(opt, sel.firstChild);
    }
    var msg = document.getElementById('msgField');
    if (msg && !msg.value) msg.value = 'I would like to get a quotation for: ' + pname + '\nQuantity: \nCustomization (logo/package/color): ';
  }
})();
