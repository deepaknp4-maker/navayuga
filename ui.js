/* നവയുഗ ക്ലബ് - UI സഹായി: തീം, ദീപാലങ്കാരം, ഫൂട്ടർ, ഇൻസ്റ്റാൾ ബട്ടൺ.
   ഡാറ്റ (Google Sheet) ആയി ബന്ധപ്പെട്ട ഒന്നും ഇതിലില്ല. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try { root.dataset.theme = localStorage.getItem('theme') || 'dark'; } catch (e) { root.dataset.theme = 'dark'; }

  // Google Analytics (പേജിൽ ഇതിനകം ഇല്ലെങ്കിൽ മാത്രം)
  if (!window.dataLayer) {
    var g = document.createElement('script');
    g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=G-94LGFR5KLX';
    document.head.appendChild(g);
    window.dataLayer = [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', 'G-94LGFR5KLX');
  }

  var btn;
  function paintToggle() {
    if (!btn) return;
    var dark = root.dataset.theme !== 'light';
    btn.innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    var label = dark ? 'ലൈറ്റ് മോഡിലേക്ക് മാറ്റുക' : 'ഡാർക്ക് മോഡിലേക്ക് മാറ്റുക';
    btn.setAttribute('aria-label', label); btn.title = label;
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
    btn.type = 'button'; btn.className = 'theme-toggle';
    btn.addEventListener('click', function () { setTheme(root.dataset.theme === 'light' ? 'dark' : 'light'); });
    zone.prepend(btn); paintToggle();
  }

  function buildLights() {
    var box = document.querySelector('.lights');
    if (!box) return;
    var w = box.clientWidth;
    if (!w) return;
    box.innerHTML = '';
    var small = w < 600, gap = small ? 38 : 52, seg = small ? 5 : 7, sag = small ? 16 : 24;
    var n = Math.max(seg, Math.floor(w / gap)), colors = ['#ffc247', '#3ddc97', '#fff1c9'], pts = [];
    for (var i = 0; i <= n; i++) pts.push([i * w / n, 6 + sag * Math.sin(Math.PI * ((i % seg) / seg))]);
    box.insertAdjacentHTML('beforeend',
      '<svg aria-hidden="true"><polyline fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5" points="' +
      pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '"/></svg>');
    pts.forEach(function (p, i) {
      if (i % seg === 0) return;
      var b = document.createElement('span');
      b.className = 'bulb';
      b.style.cssText = 'left:' + (p[0] - 6) + 'px;top:' + (p[1] + 1) + 'px;--c:' + colors[i % 3] + ';--d:' + (Math.random() * 2.6).toFixed(2) + 's';
      box.appendChild(b);
    });
  }

  function setupReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  function injectFooter() {
    var ph = document.getElementById('footer-placeholder');
    if (!ph) return;
    ph.outerHTML =
      '<footer><div class="footer-content">' +
      '<p>© 2026 നവയുഗ ക്ലബ്. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.</p>' +
      '<p>Designed and developed by <strong>Deepak NP</strong></p>' +
      '<div class="social-links"><a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook"></i></a>' +
      '<a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>' +
      '<a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a></div>' +
      '<div class="app-downloads"><p style="font-size:.9em">ഫോണിൽ ആപ്പ് ആയി ഉപയോഗിക്കാം:</p><div class="store-links">' +
      '<a href="#" class="app-btn" id="installBtn"><i class="fa-solid fa-mobile-screen"></i> ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുക</a></div></div>' +
      '</div></footer>';
    document.getElementById('installBtn').addEventListener('click', function (e) {
      e.preventDefault();
      var p = window.deferredPWAInstall;
      if (p) { p.prompt(); p.userChoice.then(function () { window.deferredPWAInstall = null; }); }
      else alert('ആൻഡ്രോയിഡ്: ബ്രൗസർ മെനുവിൽ നിന്ന് "Install app" / "Add to Home screen" തിരഞ്ഞെടുക്കുക.\nഐഫോൺ: Share ബട്ടൺ അമർത്തി "Add to Home Screen" തിരഞ്ഞെടുക്കുക.');
    });
  }

  function init() {
    addToggle(); injectFooter(); buildLights(); setupReveal();
    var timer;
    window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(buildLights, 200); });
  }
  // app.js ഹെഡർ ഉണ്ടാക്കിയതിന് ശേഷം മാത്രം പ്രവർത്തിക്കാൻ
  document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/service-worker.js').catch(function () {}); });
  }
})();
