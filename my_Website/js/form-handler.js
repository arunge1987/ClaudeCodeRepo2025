// Form Handler Module

class FormHandler {
    constructor() {
        this.form = document.querySelector('.contact-form');
        this.init();
    }

    init() {
        if (!this.form) {
            console.warn('Contact form not found');
            return;
        }

        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData);

        // Validate form data
        if (!this.validateForm(data)) {
            return;
        }

        // Show success message
        this.showMessage(
            `Danke für deine Nachricht, ${data.name}!\n\nDeine Nachricht wurde empfangen. Ich werde mich bald bei dir melden.`,
            'success'
        );

        // Reset form
        event.target.reset();

        // In production, you would send this data to a server
        // this.sendToServer(data);
    }

    validateForm(data) {
        if (!data.name || data.name.trim().length < 2) {
            this.showMessage('Bitte gib einen gültigen Namen ein.', 'error');
            return false;
        }

        if (!this.isValidEmail(data.email)) {
            this.showMessage('Bitte gib eine gültige E-Mail-Adresse ein.', 'error');
            return false;
        }

        if (!data.message || data.message.trim().length < 10) {
            this.showMessage('Bitte gib eine Nachricht mit mindestens 10 Zeichen ein.', 'error');
            return false;
        }

        return true;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showMessage(message, type) {
        alert(message);
        // In a more professional setup, you would use a custom modal or toast notification
    }

    async sendToServer(data) {
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            return await response.json();
        } catch (error) {
            console.error('Error sending form data:', error);
            this.showMessage('Es gab einen Fehler beim Senden der Nachricht. Bitte versuche es später erneut.', 'error');
        }
    }
}

// Initialize form handler when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.formHandler = new FormHandler();
});
