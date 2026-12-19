/* നവയുഗ ക്ലബ് - UI ഇഫക്ടുകൾ (ഡാർക്ക്/ലൈറ്റ് സ്വിച്ച്, ദീപാലങ്കാരം, തെളിഞ്ഞു വരുന്ന സെക്ഷനുകൾ)
   ഡാറ്റയുമായി ബന്ധപ്പെട്ട ഒന്നും ഇതിലില്ല. app.js-ന് ശേഷം ലോഡ് ചെയ്യണം. */
(function () {
  var root = document.documentElement;
  var btn;

  function paintToggle() {
    if (!btn) return;
    var dark = root.dataset.theme !== 'light';
    btn.innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    var label = dark ? 'ലൈറ്റ് മോഡിലേക്ക് മാറ്റുക' : 'ഡാർക്ക് മോഡിലേക്ക് മാറ്റുക';
    btn.setAttribute('aria-label', label);
    btn.title = label;
  }

  function setTheme(t) {
    root.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
    paintToggle();
  }

  function addToggle() {
    var zone = document.querySelector('.header-auth-zone');
    if (!zone || document.querySelector('.theme-toggle')) return;
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle';
    btn.addEventListener('click', function () {
      setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
    });
    zone.prepend(btn);
    paintToggle();
  }

  function buildLights() {
    var box = document.querySelector('.lights');
    if (!box) return;
    var w = box.clientWidth;
    if (!w) return;
    box.innerHTML = '';
    var small = w < 600;
    var gap = small ? 38 : 52, seg = small ? 5 : 7, sag = small ? 16 : 24;
    var n = Math.max(seg, Math.floor(w / gap));
    var colors = ['#ffc247', '#3ddc97', '#fff1c9'];
    var pts = [];
    for (var i = 0; i <= n; i++) {
      var t = (i % seg) / seg;
      pts.push([i * w / n, 6 + sag * Math.sin(Math.PI * t)]);
    }
    box.insertAdjacentHTML('beforeend',
      '<svg aria-hidden="true"><polyline fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5" points="' +
      pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '"/></svg>');
    pts.forEach(function (p, i) {
      if (i % seg === 0) return;
      var b = document.createElement('span');
      b.className = 'bulb';
      b.style.cssText = 'left:' + (p[0] - 6) + 'px;top:' + (p[1] + 1) + 'px;--c:' + colors[i % 3] +
        ';--d:' + (Math.random() * 2.6).toFixed(2) + 's';
      box.appendChild(b);
    });
  }

  function setupReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  function init() {
    addToggle();
    buildLights();
    setupReveal();
    var timer;
    window.addEventListener('resize', function () {
      clearTimeout(timer);
      timer = setTimeout(buildLights, 200);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
