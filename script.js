document.addEventListener('DOMContentLoaded', () => {

    // --- Render Services ---
    const servicesGrid = document.getElementById('services-grid');
    if (servicesGrid && typeof servicesData !== 'undefined') {
        servicesData.forEach(service => {
            const card = document.createElement('div');
            card.className = 'service-card reveal';
            card.innerHTML = `
                <i class="${service.icon} service-icon"></i>
                <h3>${service.title}</h3>
                <p>${service.description}</p>
            `;
            servicesGrid.appendChild(card);
        });
    }

    // --- Render Portfolio ---
    const portfolioGrid = document.getElementById('portfolio-grid');

    const renderPortfolio = (filter = 'all') => {
        if (!portfolioGrid || typeof portfolioData === 'undefined') return;

        portfolioGrid.innerHTML = '';
        const filteredData = filter === 'all'
            ? portfolioData
            : portfolioData.filter(item => item.category === filter);

        filteredData.forEach(item => {
            const el = document.createElement('div');
            el.className = 'portfolio-item reveal';
            el.innerHTML = `
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <div class="portfolio-overlay">
                    <h3>${item.title}</h3>
                    <p>${item.category}</p>
                </div>
            `;
            portfolioGrid.appendChild(el);

            // Re-trigger reveal animation for newly added elements shortly after they are added
            setTimeout(() => {
                el.classList.add('active');
            }, 50);
        });
    };

    if (portfolioGrid) {
        renderPortfolio();
    }

    // --- Portfolio Filters ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filterValue = btn.getAttribute('data-filter');
                renderPortfolio(filterValue);
            });
        });
    }

    // --- Scroll Animations (Reveal) ---
    const revealOnScroll = () => {
        // Find all reveals currently in document (including dynamically added ones)
        const revealElements = document.querySelectorAll('.reveal');
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // --- Navbar Style on Scroll ---
    const navbar = document.querySelector('.navbar');
    // For pages other than index, we might want the navbar to be always standard, but we used `.scrolled-always` class in html
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#FFFFFF';
                navLinks.style.padding = '2rem 0';
                navLinks.style.gap = '1.5rem';
                navLinks.style.borderBottom = '1px solid #E2E8F0';
                navLinks.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';

                // Set text color for mobile menu links dynamically
                const links = navLinks.querySelectorAll('a');
                links.forEach(link => {
                    if (!link.classList.contains('btn-primary')) {
                        link.style.color = '#0F172A';
                    }
                });
            }
        });
    }

    // --- Contact form mock submission ---
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.style.opacity = '0.7';

            setTimeout(() => {
                btn.textContent = 'Message Sent!';
                btn.style.backgroundColor = '#10B981'; // green
                btn.style.color = 'white';
                btn.style.opacity = '1';
                contactForm.reset();

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                }, 3000);
            }, 1000);
        });
    }
});
