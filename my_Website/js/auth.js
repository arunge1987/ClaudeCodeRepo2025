// Authentication Module

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.loadUser();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Register form
        const registerForm = document.getElementById('register-form');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Update UI based on auth state
        this.updateAuthUI();
    }

    handleLogin(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        const email = formData.get('email');
        const password = formData.get('password');
        const remember = formData.get('remember') === 'on';

        // Validate inputs
        if (!this.validateEmail(email)) {
            this.showMessage('Bitte geben Sie eine gültige E-Mail-Adresse ein.', 'error', 'login-card');
            return;
        }

        if (password.length < 8) {
            this.showMessage('Das Passwort muss mindestens 8 Zeichen lang sein.', 'error', 'login-card');
            return;
        }

        // In a real application, this would make an API call to verify credentials
        // For now, we'll simulate a successful login
        const loginData = {
            email: email,
            timestamp: new Date().toISOString(),
            remember: remember
        };

        // Check if user exists in localStorage (from registration)
        const users = this.getUsers();
        const user = users.find(u => u.email === email);

        if (user) {
            // In a real app, we would verify the password here
            this.currentUser = {
                name: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address
            };
            this.saveUser(remember);
            this.showMessage('Erfolgreich angemeldet! Sie werden weitergeleitet...', 'success', 'login-card');

            // Redirect after 2 seconds
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        } else {
            this.showMessage('Login-Daten werden verarbeitet. In einer produktiven Umgebung würde hier eine Backend-Authentifizierung stattfinden.', 'success', 'login-card');

            // For demo purposes, allow login
            this.currentUser = {
                name: email.split('@')[0],
                email: email
            };
            this.saveUser(remember);

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }
    }

    handleRegister(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const address = formData.get('address');
        const password = formData.get('password');
        const passwordConfirm = formData.get('password-confirm');
        const terms = formData.get('terms') === 'on';

        // Validate inputs
        if (!name || name.trim().length < 2) {
            this.showMessage('Bitte geben Sie Ihren vollständigen Namen ein.', 'error', 'register-card');
            return;
        }

        if (!this.validateEmail(email)) {
            this.showMessage('Bitte geben Sie eine gültige E-Mail-Adresse ein.', 'error', 'register-card');
            return;
        }

        if (!phone || phone.length < 5) {
            this.showMessage('Bitte geben Sie eine gültige Telefonnummer ein.', 'error', 'register-card');
            return;
        }

        if (!address || address.trim().length < 10) {
            this.showMessage('Bitte geben Sie eine vollständige Adresse ein.', 'error', 'register-card');
            return;
        }

        if (password.length < 8) {
            this.showMessage('Das Passwort muss mindestens 8 Zeichen lang sein.', 'error', 'register-card');
            return;
        }

        if (password !== passwordConfirm) {
            this.showMessage('Die Passwörter stimmen nicht überein.', 'error', 'register-card');
            return;
        }

        if (!terms) {
            this.showMessage('Bitte akzeptieren Sie die AGB und Datenschutzerklärung.', 'error', 'register-card');
            return;
        }

        // Check if user already exists
        const users = this.getUsers();
        if (users.find(u => u.email === email)) {
            this.showMessage('Ein Konto mit dieser E-Mail-Adresse existiert bereits.', 'error', 'register-card');
            return;
        }

        // In a real application, this would make an API call to create the account
        // For now, we'll save to localStorage
        const userData = {
            name: name.trim(),
            email: email,
            phone: phone,
            address: address.trim(),
            registeredAt: new Date().toISOString()
        };

        // Save user to localStorage
        users.push(userData);
        localStorage.setItem('registered-users', JSON.stringify(users));

        // Auto-login the user
        this.currentUser = {
            name: userData.name,
            email: userData.email,
            phone: userData.phone,
            address: userData.address
        };
        this.saveUser(true);

        this.showMessage('Konto erfolgreich erstellt! Sie werden weitergeleitet...', 'success', 'register-card');

        // Redirect after 2 seconds
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showMessage(message, type, cardId) {
        const card = document.getElementById(cardId);
        if (!card) return;

        // Remove existing messages
        const existingMessage = card.querySelector('.auth-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `auth-message ${type}`;
        messageDiv.textContent = message;

        // Insert at the beginning of the form
        const form = card.querySelector('.auth-form');
        form.parentNode.insertBefore(messageDiv, form);
    }

    saveUser(remember) {
        if (remember) {
            localStorage.setItem('current-user', JSON.stringify(this.currentUser));
        } else {
            sessionStorage.setItem('current-user', JSON.stringify(this.currentUser));
        }
    }

    loadUser() {
        const storedUser = localStorage.getItem('current-user') || sessionStorage.getItem('current-user');
        if (storedUser) {
            this.currentUser = JSON.parse(storedUser);
        }
    }

    getUsers() {
        const users = localStorage.getItem('registered-users');
        return users ? JSON.parse(users) : [];
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('current-user');
        sessionStorage.removeItem('current-user');
        window.location.href = 'account.html';
    }

    updateAuthUI() {
        // Update navigation based on auth state
        const accountLinks = document.querySelectorAll('.account-link');
        accountLinks.forEach(link => {
            if (this.currentUser) {
                link.innerHTML = `👤 ${this.currentUser.name.split(' ')[0]}`;
            }
        });
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    getCurrentUser() {
        return this.currentUser;
    }
}

// Global functions for inline onclick handlers
function switchToRegister(event) {
    event.preventDefault();
    document.getElementById('login-card').classList.add('hidden');
    document.getElementById('register-card').classList.remove('hidden');
}

function switchToLogin(event) {
    event.preventDefault();
    document.getElementById('register-card').classList.add('hidden');
    document.getElementById('login-card').classList.remove('hidden');
}

// Initialize auth manager when DOM is loaded
let authManager;
document.addEventListener('DOMContentLoaded', () => {
    authManager = new AuthManager();
    window.authManager = authManager; // Make globally accessible
});
