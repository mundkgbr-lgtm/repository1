// ============================================
// Kennethateinenkleinen - Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // ---- Navbar Scroll Effect ----
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 10);
    });

    // ---- Mobile Menu ----
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.remove('active'));
        });
    }

    // ---- Modals ----
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const bookingModal = document.getElementById('bookingModal');

    function openModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Login
    document.getElementById('loginBtn')?.addEventListener('click', () => openModal(loginModal));
    document.getElementById('closeLoginModal')?.addEventListener('click', () => closeModal(loginModal));
    document.getElementById('switchToRegister')?.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(loginModal);
        openModal(registerModal);
    });

    // Register
    document.getElementById('registerBtn')?.addEventListener('click', () => openModal(registerModal));
    document.getElementById('closeRegisterModal')?.addEventListener('click', () => closeModal(registerModal));
    document.getElementById('switchToLogin')?.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(registerModal);
        openModal(loginModal);
    });

    // Booking
    document.getElementById('closeBookingModal')?.addEventListener('click', () => closeModal(bookingModal));
    document.getElementById('closeBookingSuccess')?.addEventListener('click', () => closeModal(bookingModal));

    // Close modals on overlay click
    [loginModal, registerModal, bookingModal].forEach(modal => {
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeModal(modal);
            });
        }
    });

    // ---- Login Form ----
    document.getElementById('loginForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Anmeldung erfolgreich! (Demo)');
        closeModal(loginModal);
    });

    // ---- Register Form ----
    document.getElementById('registerForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Registrierung erfolgreich! (Demo)');
        closeModal(registerModal);
    });

    // ---- Book Appointment Buttons ----
    document.querySelectorAll('.btn-book').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.lawyer-card');
            const name = card.querySelector('h3').textContent;
            const spec = card.querySelector('.lawyer-specialty').textContent;

            document.getElementById('bookingLawyerName').textContent = name;
            document.getElementById('bookingLawyerSpec').textContent = spec;

            // Set min date to today
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('bookingDate').setAttribute('min', today);
            document.getElementById('bookingDate').value = today;

            // Reset view
            document.getElementById('bookingContent').style.display = 'block';
            document.getElementById('bookingSuccess').style.display = 'none';

            openModal(bookingModal);
        });
    });

    // ---- Time Slot Selection ----
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.addEventListener('click', () => {
            document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('active'));
            slot.classList.add('active');
        });
    });

    // ---- Booking Form ----
    document.getElementById('bookingForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('bookingContent').style.display = 'none';
        document.getElementById('bookingSuccess').style.display = 'block';
    });

    // ---- Search Redirect ----
    document.getElementById('searchBtn')?.addEventListener('click', () => {
        const query = document.getElementById('searchInput').value;
        const location = document.getElementById('locationInput').value;
        const params = new URLSearchParams();
        if (query) params.set('q', query);
        if (location) params.set('loc', location);
        window.location.href = `maps.html?${params.toString()}`;
    });

    // Also trigger on Enter
    ['searchInput', 'locationInput'].forEach(id => {
        document.getElementById(id)?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                document.getElementById('searchBtn')?.click();
            }
        });
    });

    // ---- Animated Counters ----
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = { threshold: 0.5 };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                animateCounter(el, target);
                counterObserver.unobserve(el);
            }
        });
    }, observerOptions);

    counters.forEach(c => counterObserver.observe(c));

    function animateCounter(el, target) {
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = Math.floor(current).toLocaleString('de-DE');
        }, 16);
    }

    // ---- Scroll Reveal Animation ----
    const revealElements = document.querySelectorAll('.fach-card, .step, .lawyer-card, .testimonial-card');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        revealObserver.observe(el);
    });
});
