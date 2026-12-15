/* One-page navigation: #home, #work, #about, #contact, with a curtain transition */
PF.router = {
  views: ['home', 'work', 'about', 'contact'],
  show: function (v) {
    PF.state.view = v;
    PF.router.views.forEach(function (x) { PF.$(x).hidden = x !== v; });
    document.querySelectorAll('nav a').forEach(function (a) { a.setAttribute('aria-current', a.dataset.v === v ? 'page' : 'false'); });
    scrollTo(0, 0);
    document.querySelectorAll('#' + v + ' .rv').forEach(function (e, i) { e.style.animationDelay = i * 90 + 'ms'; });
    v === 'home' ? PF.network.start() : PF.network.stop();
  },
  go: function () {
    var v = location.hash.slice(1);
    if (PF.router.views.indexOf(v) < 0) v = 'home';
    if (v === PF.state.view) return;
    if (PF.state.view === null || PF.reduceMotion) { PF.router.show(v); return; }
    var o = { duration: 420, easing: 'cubic-bezier(.7,0,.3,1)' }, c = PF.$('curtain');
    c.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], o).finished.then(function () {
      PF.router.show(v);
      return c.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], o).finished;
    });
  },
  init: function () { addEventListener('hashchange', PF.router.go); }
};
