document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal, .reveal-right');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150; // trigger point

        revealElements.forEach((el) => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    // Trigger on load to show elements already in view
    revealOnScroll();

    // Listen to scroll events
    window.addEventListener('scroll', revealOnScroll);

    // Navbar transparency effect on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.05)';
            navbar.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.4)';
            navbar.style.backdropFilter = 'blur(16px)';
        } else {
            navbar.style.background = 'var(--glass-bg)';
            navbar.style.boxShadow = 'var(--glass-shadow)';
            navbar.style.backdropFilter = 'blur(12px)';
        }
    });

    // Optional: Add simple glitch effect on name hover
    const glitchText = document.querySelector('.glitch-text');
    if (glitchText) {
        glitchText.addEventListener('mouseover', () => {
            glitchText.style.textShadow = '2px 0 var(--accent), -2px 0 #ec4899';
            setTimeout(() => {
                glitchText.style.textShadow = 'none';
            }, 300);
        });
    }
});
