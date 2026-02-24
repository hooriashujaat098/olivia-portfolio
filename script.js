document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.querySelector('#menu-btn');
    const navLinks = document.querySelector('#nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle menu icon
            const icon = menuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('ri-menu-line');
                icon.classList.add('ri-close-line');
            } else {
                icon.classList.remove('ri-close-line');
                icon.classList.add('ri-menu-line');
            }
        });
    }

    // Scroll effect for nav
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('#nav');
        if (window.scrollY > 50) {
            nav.style.padding = '15px 60px';
            nav.style.background = 'rgba(244, 243, 238, 0.95)';
        } else {
            nav.style.padding = '20px 60px';
            nav.style.background = 'rgba(244, 243, 238, 0.8)';
        }
    });
});
