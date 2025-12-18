document.addEventListener('DOMContentLoaded', () => {
	const loading = document.getElementById('loadingScreen');
	const loginPage = document.getElementById('loginPage');
	const form = document.getElementById('loginForm');
	const errorMsg = document.getElementById('errorMsg');

	
	const DEMO_USER = 'Fernandez';
	const DEMO_PASS = 'MerryChristmas2025!';

	
	setTimeout(() => {
		if (loading) loading.hidden = true;
		if (loginPage) loginPage.style.display = 'flex';
		const firstInput = document.getElementById('username');
		if (firstInput) firstInput.focus();
	}, 1000);

	
	if (form) {
		form.addEventListener('submit', (ev) => {
			ev.preventDefault();
			errorMsg.textContent = '';

			const user = (document.getElementById('username') || {}).value || '';
			const pass = (document.getElementById('password') || {}).value || '';

			if (!user || !pass) {
				errorMsg.textContent = 'Please enter both ID and password.';
				(document.getElementById('username') || document.getElementById('password')).focus();
				return;
			}

			
			if (user === DEMO_USER && pass === DEMO_PASS) {
				
				window.location.href = 'homepage.html';
			} else {
				errorMsg.textContent = 'Incorrect ID or password.';
				errorMsg.focus && errorMsg.focus();
			}
		});
	}

	// Show password functionality
	const showPasswordCheckbox = document.getElementById('showPassword');
	const passwordInput = document.getElementById('password');

	if (showPasswordCheckbox && passwordInput) {
		showPasswordCheckbox.addEventListener('change', () => {
			passwordInput.type = showPasswordCheckbox.checked ? 'text' : 'password';
		});
	}

	// Navigation toggle functionality
	const navToggle = document.querySelector('.nav-toggle');
	const nav = document.querySelector('nav');

	if (navToggle && nav) {
		// Collapse nav by default on mobile
		if (window.innerWidth <= 768) {
			nav.classList.add('collapsed');
		}

		navToggle.addEventListener('click', () => {
			nav.classList.toggle('collapsed');
		});
	}
});
