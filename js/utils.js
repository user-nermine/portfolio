/* Shared state and tiny helpers used by every other script */
PF.state = { lang: 0, view: null, filter: 'all' };   // lang: 0 = English, 1 = Français
PF.reduceMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
PF.$ = function (id) { return document.getElementById(id); };
/* Pick the current language from a [EN, FR] pair (plain strings pass through) */
PF.t = function (v) { return typeof v === 'string' ? v : v[PF.state.lang]; };
