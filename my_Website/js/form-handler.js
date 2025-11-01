// Form Handler Module

class FormHandler {
    constructor() {
        this.form = document.querySelector('.contact-form');
        this.submitButton = null;

        // EmailJS Configuration
        // Get your keys from https://www.emailjs.com/
        this.emailjsConfig = {
            serviceId: 'YOUR_SERVICE_ID',      // Replace with your EmailJS Service ID
            templateId: 'YOUR_TEMPLATE_ID',    // Replace with your EmailJS Template ID
            publicKey: 'YOUR_PUBLIC_KEY'       // Replace with your EmailJS Public Key
        };

        this.recipientEmail = 'andreas.runge1987@gmail.com';

        this.init();
    }

    init() {
        if (!this.form) {
            console.warn('Contact form not found');
            return;
        }

        this.submitButton = this.form.querySelector('button[type="submit"]');
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    async handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData);

        // Validate form data
        if (!this.validateForm(data)) {
            return;
        }

        // Show loading state
        this.setLoadingState(true);

        // Send email
        const success = await this.sendEmail(data);

        // Reset loading state
        this.setLoadingState(false);

        if (success) {
            // Show success message
            this.showMessage(
                `Danke für deine Nachricht, ${data.name}!\n\nDeine Nachricht wurde erfolgreich versendet. Ich werde mich bald bei dir melden.`,
                'success'
            );

            // Reset form
            event.target.reset();
        }
    }

    setLoadingState(isLoading) {
        if (this.submitButton) {
            this.submitButton.disabled = isLoading;
            this.submitButton.textContent = isLoading ? 'Wird gesendet...' : 'Nachricht senden';
        }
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

    showMessage(message) {
        alert(message);
        // In a more professional setup, you would use a custom modal or toast notification
    }

    async sendEmail(data) {
        // Check if EmailJS is loaded
        if (typeof emailjs === 'undefined') {
            console.error('EmailJS is not loaded');
            this.showMessage('E-Mail-Service nicht verfügbar. Bitte verwende andreas.runge1987@gmail.com direkt.', 'error');
            return false;
        }

        // Check if configuration is set
        if (this.emailjsConfig.serviceId === 'YOUR_SERVICE_ID') {
            console.warn('EmailJS not configured - showing demo mode');
            this.showMessage(
                `Demo-Modus: E-Mail würde an ${this.recipientEmail} gesendet werden.\n\nBitte konfiguriere EmailJS für echten E-Mail-Versand.\n\nName: ${data.name}\nE-Mail: ${data.email}\nNachricht: ${data.message}`,
                'info'
            );
            return true;
        }

        try {
            // Template parameters that will be sent to your email
            const templateParams = {
                to_email: this.recipientEmail,
                from_name: data.name,
                from_email: data.email,
                message: data.message,
                reply_to: data.email
            };

            // Send email using EmailJS
            const response = await emailjs.send(
                this.emailjsConfig.serviceId,
                this.emailjsConfig.templateId,
                templateParams,
                this.emailjsConfig.publicKey
            );

            console.log('Email sent successfully:', response);
            return true;

        } catch (error) {
            console.error('Error sending email:', error);
            this.showMessage(
                'Es gab einen Fehler beim Senden der Nachricht.\n\nBitte sende eine E-Mail direkt an: andreas.runge1987@gmail.com',
                'error'
            );
            return false;
        }
    }
}

// Initialize form handler when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.formHandler = new FormHandler();
});
