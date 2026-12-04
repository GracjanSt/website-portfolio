(() => {
    const form = document.getElementById('contactForm');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const confirmation = document.getElementById('confirmationModal');
    const submitButton = form.querySelector('button[type="submit"]');
    const buttonContent = submitButton.innerHTML;

    form.noValidate = true;
    confirmation.addEventListener('close', () => submitButton.focus());
    confirmation.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            confirmation.close();
        }
    });
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (submitButton.disabled) return;

        emailError.textContent = '';
        messageError.textContent = '';
        emailInput.removeAttribute('aria-invalid');
        messageInput.removeAttribute('aria-invalid');
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        if (!email) {
            emailError.textContent = 'Email is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            emailError.textContent = 'Please enter a valid email address.';
        }
        if (!message) messageError.textContent = 'Message is required.';

        if (emailError.textContent || messageError.textContent) {
            if (emailError.textContent) emailInput.setAttribute('aria-invalid', 'true');
            if (messageError.textContent) messageInput.setAttribute('aria-invalid', 'true');
            (emailError.textContent ? emailInput : messageInput).focus();
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
        form.setAttribute('aria-busy', 'true');
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' }
            });
            if (!response.ok) throw new Error(`Contact submission failed: HTTP ${response.status}`);
            confirmation.showModal();
            form.reset();
        } catch (error) {
            console.error('Unable to send contact message.', error);
            messageError.textContent = 'There was a problem sending your message. Please try again later.';
        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML = buttonContent;
            form.removeAttribute('aria-busy');
        }
    });
})();
