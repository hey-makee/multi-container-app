document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
    animatedElements.forEach(el => observer.observe(el));

    // Form Submission Details
    const feedbackForm = document.getElementById('feedbackForm');
    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');

    if (feedbackForm) {
        feedbackForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // disable btn & show loading state
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span><i class="bx bx-loader bx-spin"></i>';
            submitBtn.disabled = true;

            // hide previous message
            formMessage.className = 'form-feedback hidden';

            // Gather Data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                service: document.getElementById('service').value,
                message: document.getElementById('message').value
            };

            try {
                const response = await fetch('/api/feedback', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                const data = await response.json();

                if (response.ok) {
                    // Success
                    formMessage.textContent = 'Thank you! Your inquiry has been received. Our team will contact you shortly.';
                    formMessage.className = 'form-feedback success';
                    feedbackForm.reset(); // clear form
                } else {
                    // Server returned error (e.g. 400 Bad Request)
                    formMessage.textContent = data.error || 'Failed to send message. Please try again.';
                    formMessage.className = 'form-feedback error';
                }
            } catch (error) {
                // Fetch failed (network error, server down)
                console.error('Submission Error:', error);
                formMessage.textContent = 'An error occurred. Please check your connection and try again later.';
                formMessage.className = 'form-feedback error';
            } finally {
                // Restore Button State
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
});
