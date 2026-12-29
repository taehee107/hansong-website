(function () {
  var screens = Array.prototype.slice.call(document.querySelectorAll('[data-screen]'));
  if (!screens.length) return;

  var current = null;
  var valid = ['home', 'products', 'about', 'contact'];

  function show(id, animate) {
    screens.forEach(function (s) {
      var on = s.id === id;
      s.classList.toggle('is-hidden', !on);
      s.classList.remove('is-entering');
      if (on && animate && current !== id) {
        void s.offsetWidth;
        s.classList.add('is-entering');
      }
    });
    document.querySelectorAll('nav.main a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-go') === id);
    });
    if (current !== id) window.scrollTo(0, 0);
    current = id;
  }

  screens.forEach(function (s) {
    s.addEventListener('animationend', function () { s.classList.remove('is-entering'); });
  });

  document.querySelectorAll('[data-go]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('data-go');
      if (valid.indexOf(id) === -1) return;
      e.preventDefault();
      show(id, true);
      history.replaceState(null, '', '#' + id);
    });
  });

  function fromHash() {
    var start = (location.hash || '#home').replace('#', '');
    if (valid.indexOf(start) !== -1) show(start, false);
    else if (start === 'faq') {
      show('about', false);
      var faq = document.getElementById('faq');
      if (faq) faq.scrollIntoView();
    } else {
      show('home', false);
    }
  }

  fromHash();
  window.addEventListener('hashchange', fromHash);
})();
