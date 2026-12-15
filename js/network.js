/* The living network behind the hero: nodes like a 5G mesh that react to the pointer */
PF.network = {
  nodes: [], w: 0, h: 0, mx: -999, my: -999, raf: 0,
  init: function () {
    var n = PF.network, hero = document.querySelector('.hero');
    n.cv = PF.$('net'); n.cx = n.cv.getContext('2d');
    hero.addEventListener('pointermove', function (e) { var r = n.cv.getBoundingClientRect(); n.mx = e.clientX - r.left; n.my = e.clientY - r.top; });
    hero.addEventListener('pointerleave', function () { n.mx = n.my = -999; });
    addEventListener('resize', function () { if (PF.state.view === 'home') n.start(); });
  },
  size: function () {
    var n = PF.network, r = n.cv.getBoundingClientRect(), count;
    n.w = n.cv.width = r.width; n.h = n.cv.height = r.height;
    count = Math.min(90, Math.round(n.w * n.h / 15000)); n.nodes = [];
    for (var i = 0; i < count; i++) n.nodes.push({ x: Math.random() * n.w, y: Math.random() * n.h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: 1.5 + Math.random() * 2 });
  },
  color: function (name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); },
  frame: function () {
    var n = PF.network, cx = n.cx, rose = n.color('--rose'), gold = n.color('--gold'), still = PF.reduceMotion;
    cx.clearRect(0, 0, n.w, n.h);
    n.nodes.forEach(function (a, i) {
      if (!still) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > n.w) a.vx *= -1; if (a.y < 0 || a.y > n.h) a.vy *= -1; }
      var dm = Math.hypot(a.x - n.mx, a.y - n.my);
      if (dm < 170 && !still) {
        a.x += (n.mx - a.x) * .006; a.y += (n.my - a.y) * .006;
        cx.strokeStyle = gold; cx.globalAlpha = (1 - dm / 170) * .7; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(n.mx, n.my); cx.stroke();
      }
      for (var j = i + 1; j < n.nodes.length; j++) {
        var b = n.nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 125) { cx.strokeStyle = rose; cx.globalAlpha = (1 - d / 125) * .35; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      }
      cx.globalAlpha = .85; cx.fillStyle = i % 7 === 0 ? gold : rose; cx.beginPath(); cx.arc(a.x, a.y, a.r, 0, 7); cx.fill();
    });
    if (!still) n.raf = requestAnimationFrame(n.frame);
  },
  start: function () { PF.network.stop(); PF.network.size(); PF.network.frame(); },
  stop: function () { cancelAnimationFrame(PF.network.raf); }
};
