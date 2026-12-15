/* Language switching (EN / FR). The choice is remembered in the browser. */
PF.i18n = {
  init: function () {
    var saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) {}
    var fr = saved ? saved === 'fr' : (navigator.language || '').slice(0, 2) === 'fr';
    PF.state.lang = fr ? 1 : 0;
    PF.$('b-en').onclick = function () { PF.i18n.set(0); };
    PF.$('b-fr').onclick = function () { PF.i18n.set(1); };
  },
  set: function (l) {
    PF.state.lang = l;
    try { localStorage.setItem('lang', l ? 'fr' : 'en'); } catch (e) {}
    PF.i18n.apply();
  },
  apply: function () {
    PF.render.all();
    PF.$('b-en').setAttribute('aria-pressed', PF.state.lang === 0);
    PF.$('b-fr').setAttribute('aria-pressed', PF.state.lang === 1);
    document.documentElement.lang = PF.state.lang ? 'fr' : 'en';
    if (PF.$('dlg').open) PF.interactions.fillDialog(PF.$('dlg').dataset.id);
  }
};
