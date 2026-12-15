/* Minimal theme behavior: close the mobile menu after a link is chosen. */
(function () {
	'use strict';

	document.addEventListener('click', function (event) {
		const link = event.target.closest('.navbar-nav a');
		if (!link) return;

		const menu = document.getElementById('collapsibleNavbar');
		if (menu && menu.classList.contains('show') && window.bootstrap) {
			window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
		}
	});
})();
