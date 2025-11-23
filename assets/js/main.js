document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    // Using delegation to handle dynamically injected header
    document.addEventListener('click', (e) => {
        const toggle = e.target.closest('#mobile-toggle');
        if (toggle) {
            const navLinks = document.getElementById('nav-links');
            navLinks.classList.toggle('active');
        } else {
            // Close menu if clicking outside
            const navLinks = document.getElementById('nav-links');
            if (navLinks && navLinks.classList.contains('active') && !e.target.closest('.nav-links')) {
                navLinks.classList.remove('active');
            }
        }
    });

    // Smooth Scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Accordion for FAQs
    const accordions = document.querySelectorAll('.accordion-header');
    accordions.forEach(acc => {
        acc.addEventListener('click', () => {
            // Close other open accordions (optional, but good for UX)
            const currentlyActive = document.querySelector('.accordion-header.active');
            if (currentlyActive && currentlyActive !== acc) {
                currentlyActive.classList.remove('active');
                currentlyActive.nextElementSibling.style.maxHeight = 0;
            }

            acc.classList.toggle('active');
            const body = acc.nextElementSibling;
            if (acc.classList.contains('active')) {
                body.style.maxHeight = body.scrollHeight + 'px';
            } else {
                body.style.maxHeight = 0;
            }
        });
    });

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                // Add a class to trigger CSS animation if we weren't using the default one
                // But our CSS has 'animation: fadeInUp 0.8s forwards' which runs immediately.
                // To make it run on scroll, we should set opacity 0 initially and add class on scroll.
                entry.target.classList.add('animate-on-scroll');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // We need to modify the CSS slightly to support this or just add the class
    // Let's select elements that we want to animate
    const animatedElements = document.querySelectorAll('.fade-in, .card, h2, .grid > div');
    animatedElements.forEach(el => {
        // Only observe if it doesn't already have the class (some might be manually added in HTML)
        // Actually, let's just add a helper class for scroll animation
        el.classList.add('scroll-hidden');
        observer.observe(el);
    });
});

// Add this style dynamically for scroll animations
const style = document.createElement('style');
style.innerHTML = `
    .scroll-hidden {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    .scroll-hidden.animate-on-scroll {
        opacity: 1;
        transform: translateY(0);
    }
    /* Override CSS animations if they conflict, or integrate them */
    .fade-in { animation: none !important; } 
`;
document.head.appendChild(style);
