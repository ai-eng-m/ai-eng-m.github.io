/* v17 motion: entrances, pointer tilt, hero drift. All optional, all reversible. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* ---- entrance stagger ---- */
  var targets = document.querySelectorAll(
    '.hero .hero-copy > *, .hero-side > *, .sec > *, .works-grid > .card, .grid > .card, .steps > .step, .links > .card, .skills > span'
  );
  if ('IntersectionObserver' in window && targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -6% 0px' });

    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      if (el.classList.contains('mv')) continue;
      el.classList.add('mv');
      el.style.setProperty('--d', ((i % 4) * 70) + 'ms');
      io.observe(el);
    }
  }

  /* ---- pointer tilt ---- */
  var tiltEls = document.querySelectorAll('.project-stage, .quran-stage, .portrait-image');
  Array.prototype.forEach.call(tiltEls, function (el) {
    el.classList.add('tilt');
    var raf = null;
    el.addEventListener('pointermove', function (ev) {
      var r = el.getBoundingClientRect();
      var px = (ev.clientX - r.left) / r.width - 0.5;
      var py = (ev.clientY - r.top) / r.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        el.style.setProperty('--ry', (px * 7).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (-py * 6).toFixed(2) + 'deg');
      });
    });
    el.addEventListener('pointerleave', function () {
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--rx', '0deg');
    });
  });

  /* ---- hero drift on scroll ---- */
  var copy = document.querySelector('.hero-copy');
  var side = document.querySelector('.hero-side');
  var root = document.documentElement;
  var ticking = false;
  function frame() {
    var y = window.scrollY || 0;
    var h = window.innerHeight || 800;
    var p = Math.min(1, y / h);
    if (copy) copy.style.setProperty('--py', (-p * 26).toFixed(1) + 'px');
    if (side) side.style.setProperty('--py', (p * 18).toFixed(1) + 'px');
    root.style.setProperty('--zoom', (1 - p * 0.035).toFixed(4));
    root.style.setProperty('--bgY', (-y * 0.045).toFixed(1) + 'px');
    ticking = false;
  }
  addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(frame);
  }, { passive: true });
  frame();

  /* ---- scroll turns the page in perspective ---- */
  var planes = Array.prototype.slice.call(document.querySelectorAll('.hero, .sec'));
  var mockups = Array.prototype.slice.call(document.querySelectorAll('.project-stage, .quran-stage'));
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function turn() {
    var vh = window.innerHeight || 800;
    planes.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var p = clamp(((r.top + r.height / 2) - vh / 2) / vh, -1, 1);
      el.style.setProperty('--rx3d', (-p * 10).toFixed(2) + 'deg');
      el.style.setProperty('--tz3d', (-Math.abs(p) * 90).toFixed(1) + 'px');
      el.style.setProperty('--sc3d', (1 - Math.abs(p) * 0.075).toFixed(3));
    });
    mockups.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var p = clamp(((r.top + r.height / 2) - vh / 2) / vh, -1, 1);
      el.style.setProperty('--scry', (p * 15).toFixed(2) + 'deg');
    });
    turning = false;
  }
  var turning = false;
  function queueTurn() {
    if (turning) return;
    turning = true;
    requestAnimationFrame(turn);
  }
  addEventListener('scroll', queueTurn, { passive: true });
  addEventListener('resize', queueTurn);
  turn();

  /* ---- the whole page turns: scroll tips it, drag rotates it ---- */
  var main = document.querySelector('.plane') || document.querySelector('main');
  if (main) {
    var G = { rx: 0, ry: 0, trx: 0, try_: 0, on: false, dragging: false };
    var vh = innerHeight || 800;
    var lastY = scrollY || 0;
    var mainTop = 0;
    function measure() {
      vh = innerHeight || 800;
      mainTop = main.getBoundingClientRect().top + scrollY;
      main.style.setProperty('--originY', (scrollY + vh / 2 - mainTop).toFixed(0) + 'px');
    }
    measure();
    function paint() {
      main.style.setProperty('--gRx', G.rx.toFixed(2) + 'deg');
      main.style.setProperty('--gRy', G.ry.toFixed(2) + 'deg');
      main.style.setProperty('--dragX', '0deg');
      main.style.setProperty('--dragY', '0deg');
      var mag = Math.abs(G.rx) + Math.abs(G.ry);
      main.style.setProperty('--gS', (1 + Math.min(0.06, mag * 0.006)).toFixed(3));
    }
    function gTick() {
      if (!G.dragging) G.trx *= 0.9;
      G.rx += (G.trx - G.rx) * 0.16;
      G.ry += (G.try_ - G.ry) * 0.16;
      paint();
      var mag = Math.abs(G.rx) + Math.abs(G.ry);
      if (mag > 0.05 || Math.abs(G.trx) > 0.05) { requestAnimationFrame(gTick); }
      else {
        G.rx = 0; G.ry = 0; G.trx = 0; G.try_ = 0;
        main.style.setProperty('--gRx', '0deg');
        main.style.setProperty('--gRy', '0deg');
        main.style.setProperty('--gS', '1');
        G.on = false;
      }
    }
    function gKick() { if (G.on) return; G.on = true; requestAnimationFrame(gTick); }
    addEventListener('scroll', function () {
      var y = scrollY, dy = y - lastY;
      lastY = y;
      main.style.setProperty('--originY', (y + vh / 2 - mainTop).toFixed(0) + 'px');
      if (!G.dragging) { G.trx = clamp(-dy * 1.6, -13, 13); gKick(); }
    }, { passive: true });
    addEventListener('resize', measure);

    var grab = null;
    (document.querySelector('main') || main).addEventListener('pointerdown', function (ev) {
      if (ev.pointerType !== 'mouse' || ev.button !== 0) return;
      grab = { x: ev.clientX, y: ev.clientY };
      G.dragging = true;
      main.classList.add('dragging');
      gKick();
    });
    addEventListener('pointermove', function (ev) {
      if (!grab) return;
      G.try_ = clamp((ev.clientX - grab.x) * 0.09, -18, 18);
      G.trx = clamp((grab.y - ev.clientY) * 0.06, -10, 10);
      gKick();
    });
    function endDrag() {
      if (!grab) return;
      grab = null;
      G.dragging = false;
      main.classList.remove('dragging');
      G.try_ = 0;
      G.trx = 0;
      gKick();
    }
    addEventListener('pointerup', endDrag);
    addEventListener('pointercancel', endDrag);
    addEventListener('blur', endDrag);
  }
})();
