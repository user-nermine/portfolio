/* Turns the data files into HTML. Called again whenever the language or filter changes. */
PF.render = {
  docLinks: function (docs) {
    return (docs || []).filter(function (d) { return d.file; }).map(function (d) {
      return '<a class="doc" href="' + d.file + '" target="_blank" rel="noopener">' + PF.t(d.label) + '<span>PDF</span></a>';
    }).join('');
  },
  cert: function (c) {
    var badge = c.badge ? '<img src="' + c.badge + '" alt="' + c.issuer + ' badge" loading="lazy">' : '<span class="ph">' + c.issuer.charAt(0) + '</span>';
    var links = (c.url ? '<a href="' + c.url + '" target="_blank" rel="noopener">' + PF.t(PF.UI.verify) + '</a>' : '') +
                (c.file ? '<a href="' + c.file + '" target="_blank" rel="noopener">' + PF.t(PF.UI.pdf) + '</a>' : '');
    return '<article class="cert">' + badge + '<div><h4>' + c.t + '</h4><div class="meta">' + c.issuer + ' · ' + c.date + '</div><div class="links">' + links + '</div></div></article>';
  },
  card: function (p) {
    return '<button class="card" data-id="' + p.id + '"><div class="meta">' + p.yr + '</div><h3>' + PF.t(p.t) + '</h3><p>' + PF.t(p.d) + '</p>' +
      '<div class="chips">' + p.tech.slice(0, 4).map(function (x) { return '<i>' + x + '</i>'; }).join('') + '</div>' +
      '<span class="go">' + PF.t(PF.UI.go) + '</span></button>';
  },
  texts: function () {
    document.querySelectorAll('[data-k]').forEach(function (e) { e.innerHTML = PF.K[e.dataset.k][PF.state.lang]; });
    PF.$('foot').textContent = PF.profile.footer;
  },
  photo: function () {
    var p = PF.profile;
    PF.$('photo').innerHTML = p.photo ? '<img src="' + p.photo + '" alt="Nermine Rahali">' : '<span>' + p.initials + '</span>';
  },
  projects: function () {
    PF.$('feat').innerHTML = PF.projects.slice(0, 3).map(PF.render.card).join('');
    PF.$('filters').innerHTML = PF.CATS.map(function (c) {
      return '<button data-c="' + c[0] + '" aria-pressed="' + (PF.state.filter === c[0]) + '">' + PF.t(c[1]) + '</button>';
    }).join('');
    PF.$('all').innerHTML = PF.projects.filter(function (p) { return PF.state.filter === 'all' || p.cat === PF.state.filter; })
      .map(PF.render.card).join('');
  },
  about: function () {
    PF.$('exp').innerHTML = PF.experience.map(function (e) {
      return '<article><h3>' + e.t + '</h3><div class="meta">' + PF.t(e.r) + ' · ' + PF.t(e.w) + '</div><ul>' +
        e.b.map(function (b) { return '<li>' + PF.t(b) + '</li>'; }).join('') + '</ul>' + PF.render.docLinks(e.docs) + '</article>';
    }).join('');
    PF.$('sk').innerHTML = PF.skills.map(function (s) { return '<div class="sk"><h3>' + PF.t(s[0]) + '</h3><p>' + s[1] + '</p></div>'; }).join('');
    PF.$('cert').innerHTML = PF.certifications.map(PF.render.cert).join('');
    PF.$('edu').innerHTML = PF.education.map(function (e) {
      return '<p><b>' + PF.t(e.t) + '</b><br>' + e.s + ' · ' + PF.t(e.w) + '</p>';
    }).join('') +
      '<p>' + PF.languages.map(function (l) { return PF.t(l); }).join(' · ') + '</p><p>' + PF.involvement + '</p>';
  },
  contact: function () {
    var p = PF.profile, cv = p.cv[PF.state.lang ? 'fr' : 'en'] || p.cv.en || p.cv.fr, h = '';
    if (p.email) h += '<a class="btn p" href="mailto:' + p.email + '">' + p.email + '</a>';
    if (p.linkedin) h += '<a class="btn" href="' + p.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>';
    if (p.github) h += '<a class="btn" href="' + p.github + '" target="_blank" rel="noopener">GitHub</a>';
    if (p.phone) h += '<a class="btn" href="tel:' + p.phone.replace(/\s/g, '') + '">' + p.phone + '</a>';
    if (cv) h += '<a class="btn" href="' + cv + '" download>' + PF.t(PF.UI.cv) + '</a>';
    PF.$('links').innerHTML = h;
  },
  all: function () {
    PF.render.texts(); PF.render.photo(); PF.render.projects(); PF.render.about(); PF.render.contact();
  }
};
