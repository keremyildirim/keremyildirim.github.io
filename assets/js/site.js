// Small behaviors: research topics, map readout. The site also works without them.
(function () {
  document.documentElement.classList.add('js');

  // Opened straight from a folder on a computer? Then links need the file name.
  if (location.protocol === 'file:') {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (!/^[a-z]+:/i.test(h) && /(^\.{0,2}|\/)$/.test(h)) a.setAttribute('href', (h || './') + 'index.html');
    });
  }

  var topics = [].slice.call(document.querySelectorAll('.topic'));
  if (topics.length) {
    var tabs = [].slice.call(document.querySelectorAll('.topics a'));
    var show = function (id) {
      if (!topics.some(function (t) { return t.id === id; })) id = topics[0].id;
      topics.forEach(function (t) { t.classList.toggle('on', t.id === id); });
      tabs.forEach(function (a) {
        if (a.hash === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    };
    tabs.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault(); show(a.hash.slice(1)); history.replaceState(null, '', a.hash);
        var top = document.querySelector('main').getBoundingClientRect().top + scrollY;
        if (scrollY > top) scrollTo({ top: top, behavior: 'instant' });
      });
    });
    addEventListener('hashchange', function () { show(location.hash.slice(1)); });
    show(location.hash.slice(1));
  }

  var map = document.querySelector('.enp'), out = document.querySelector('.readout');
  if (map && out) {
    var rest = out.textContent, hot = null;
    var pick = function (e) {
      var p = e.target.closest('path');
      if (hot) hot.classList.remove('hot');
      hot = p;
      if (!p) { out.textContent = rest; return; }
      p.classList.add('hot'); p.parentNode.appendChild(p);
      out.textContent = p.dataset.n + ': ' + p.dataset.v;
    };
    map.addEventListener('pointerover', pick);
    map.addEventListener('click', pick);
    map.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') pick({ target: map }); });
  }
})();
