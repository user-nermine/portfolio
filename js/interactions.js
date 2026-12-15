/* Clicks and pointer effects: project window, filters, card tilt */
PF.interactions = {
  fillDialog: function (id) {
    var p = PF.projects.filter(function (x) { return x.id === id; })[0], d = p.demo, demo = '';
    PF.$('dlg').dataset.id = id;
    if (d && d.video) demo = '<video src="' + d.video + '" controls playsinline></video>';
    else if (d && d.image) demo = '<img src="' + d.image + '" alt="">';
    else if (d && d.url) demo = '<a class="btn p" target="_blank" rel="noopener" href="' + d.url + '">' + PF.t(PF.UI.demo) + '</a>';
    else demo = PF.t(PF.UI.soon);
    if (p.code) demo += '<a class="btn" target="_blank" rel="noopener" href="' + p.code + '">' + PF.t(PF.UI.code) + '</a>';
    PF.$('dbody').innerHTML = '<div class="meta">' + p.yr + '</div><h2 style="font-size:1.9rem;padding-right:2rem">' + PF.t(p.t) + '</h2><p>' + PF.t(p.d) + '</p>' +
      '<ul>' + p.b.map(function (b) { return '<li>' + PF.t(b) + '</li>'; }).join('') + '</ul>' +
      '<div class="chips">' + p.tech.map(function (x) { return '<i>' + x + '</i>'; }).join('') + '</div>' + PF.render.docLinks(p.docs) + '<div class="demo">' + demo + '</div>';
  },
  init: function () {
    document.addEventListener('click', function (e) {
      var card = e.target.closest('.card'), filt = e.target.closest('[data-c]');
      if (card) { PF.interactions.fillDialog(card.dataset.id); PF.$('dlg').showModal(); }
      if (filt) { PF.state.filter = filt.dataset.c; PF.render.projects(); }
      if (e.target === PF.$('dlg') || e.target === PF.$('dx')) PF.$('dlg').close();
    });
    if (PF.reduceMotion) return;
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.card'); if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg');
      c.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -8 + 'deg');
    });
    document.addEventListener('pointerout', function (e) {
      var c = e.target.closest && e.target.closest('.card');
      if (c) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); }
    });
  }
};
