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
})();
