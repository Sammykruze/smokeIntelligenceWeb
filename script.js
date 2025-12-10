/*
----------------------------------------------------
SMOKE INTELLIGENCE // FUNCTIONAL NEXUS V6.0
----------------------------------------------------
*/

document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    const cursorSignal = document.getElementById('cursor-signal');
    const body = document.body;
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelectorAll('.main-nav a');
    const contentSections = document.querySelectorAll('.content-section');

    // --- 1. Header Scroll Effect & Mobile Menu ---
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); 
    
    // Mobile Menu Toggle
    navToggle.addEventListener('click', () => {
        header.classList.toggle('nav-open'); 
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (header.classList.contains('nav-open')) {
                header.classList.remove('nav-open');
            }
        });
    });


    // --- 2. Intelligence Signal (Dynamic Cursor Follower) ---
    
    if (cursorSignal) {
        body.classList.add('js-active');

        document.addEventListener('mousemove', (e) => {
            // Use requestAnimationFrame for smooth updates
            requestAnimationFrame(() => {
                cursorSignal.style.left = `${e.clientX}px`;
                cursorSignal.style.top = `${e.clientY}px`;
            });
        });
        
        // Dynamic size change on hover
        const interactiveElements = document.querySelectorAll('a, button, .pillar, .value-item, .service-card, .project-item');

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorSignal.style.width = '40px';
                cursorSignal.style.height = '40px';
                cursorSignal.style.opacity = '0.7';
            });
            el.addEventListener('mouseleave', () => {
                cursorSignal.style.width = '20px';
                cursorSignal.style.height = '20px';
                cursorSignal.style.opacity = '0.4';
            });
        });
    }

    // --- 3. Advanced Scroll Animation (Intersection Observer) ---

    const animationObserverCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add 'visible' class to the section
                entry.target.classList.add('visible');
                
                // Add 'visible' class to specific elements inside the section
                entry.target.querySelectorAll('[data-animate]').forEach(el => {
                    el.classList.add('visible');
                });
                
                observer.unobserve(entry.target); 
            }
        });
    };

    const animationObserverOptions = {
        root: null, 
        threshold: 0.1 
    };

    const animationObserver = new IntersectionObserver(animationObserverCallback, animationObserverOptions);

    // Observe all content sections
    contentSections.forEach(section => {
        animationObserver.observe(section);
    });
    
    // --- 4. Active Link Tracking (Intersection Observer) ---
    
    const navObserverCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove 'active' from all links
                navLinks.forEach(link => link.classList.remove('active'));

                // Find the link corresponding to the intersecting section
                const targetId = entry.target.id;
                const activeLink = document.querySelector(`.main-nav a[data-section="${targetId}"]`);
                
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    };

    // Trigger when the section is near the top of the viewport
    const navObserverOptions = {
        root: null, 
        rootMargin: '-30% 0px -70% 0px', 
        threshold: 0 
    };

    const navObserver = new IntersectionObserver(navObserverCallback, navObserverOptions);

    // Observe sections for navigation tracking
    contentSections.forEach(section => {
        navObserver.observe(section);
    });
});
