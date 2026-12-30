(function () {
  var menu = document.querySelector('.mobile-nav');
  if (!menu) return;
  var trigger = menu.querySelector('summary');
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      trigger.focus();
    }
  });
  document.addEventListener('click', function (event) {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
})();

if ('serviceWorker' in navigator) {
  var aimReloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (aimReloaded) return;
    aimReloaded = true;
    location.reload();
  });
  addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  });
}

(function () {
  var ticker = document.querySelector('.ticker');
  if (!ticker) return;
  var control = ticker.querySelector('.ticker-toggle');
  if (!control) return; /* v21: the strip is a still band, there is no pause control */
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var paused = false;
  function paint() {
    ticker.classList.toggle('ticker-ready', !reduce.matches);
    ticker.classList.toggle('ticker-still', paused);
    control.hidden = reduce.matches;
    control.title = paused ? 'Play' : 'Pause';
    control.setAttribute('aria-label', paused ? 'Play moving skills strip' : 'Pause moving skills strip');
  }
  control.addEventListener('click', function () { paused = !paused; paint(); });
  if (reduce.addEventListener) reduce.addEventListener('change', paint);
  paint();
})();

(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('project-in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.26 });
  document.querySelectorAll('.project-preview').forEach(function (card) { observer.observe(card); });
})();

/* invisible visitor analytics: cookieless, no badge, nothing shown on the page */
(function () {
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://cloud.umami.is/script.js';
  s.setAttribute('data-website-id', 'e01036ff-1108-42d0-b265-e3fba193a1f3');
  document.head.appendChild(s);
})();

/* translation: the page always opens in English, and a revealed state is never remembered */
(function () {
  try {
    var setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      if (k === 'aim-lang') return;
      return setItem.call(this, k, v);
    };
    localStorage.removeItem('aim-lang');
  } catch (e) {}
  var blocks = document.querySelectorAll('.arx');
  for (var i = 0; i < blocks.length; i++) blocks[i].hidden = true;
  var buttons = document.querySelectorAll('.trb');
  for (var j = 0; j < buttons.length; j++) buttons[j].setAttribute('aria-pressed', 'false');
})();
