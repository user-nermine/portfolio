/* Entry point: starts every part in order */
PF.i18n.init();
PF.interactions.init();
PF.network.init();
PF.router.init();
PF.i18n.apply();
PF.router.go();
