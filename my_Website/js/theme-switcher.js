// Theme Switcher Module

class ThemeSwitcher {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        // Set initial theme
        this.setTheme(this.theme);

        // Create theme toggle button
        this.createToggleButton();

        // Add event listener
        this.toggleButton.addEventListener('click', () => this.toggleTheme());
    }

    createToggleButton() {
        this.toggleButton = document.querySelector('.theme-toggle');
        if (!this.toggleButton) {
            console.warn('Theme toggle button not found');
            return;
        }
        this.updateButtonText();
    }

    setTheme(theme) {
        this.theme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.updateButtonText();
    }

    toggleTheme() {
        const newTheme = this.theme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    updateButtonText() {
        if (this.toggleButton) {
            const icon = this.theme === 'light' ? '🌙' : '☀️';
            const text = this.theme === 'light' ? 'Dark' : 'Light';
            this.toggleButton.innerHTML = `${icon} <span>${text}</span>`;
        }
    }

    getCurrentTheme() {
        return this.theme;
    }
}

// Initialize theme switcher when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.themeSwitcher = new ThemeSwitcher();
});
