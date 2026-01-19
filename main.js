/** 
 * Al-Hakeem Medical Labs - Luxury Interactivity
 * High-performance scripts for premium medical experience
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Header Luxury State Management
    const header = document.getElementById('header');
    const updateHeader = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', updateHeader);
    updateHeader(); // Initial check

    // 2. Scroll Reveal Animations (Intersection Observer)
    const revealOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve after revealing to save performance
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    // Targets for reveal
    const revealTargets = document.querySelectorAll('section, .stat-item, .package-card, .feature-card, .floating-card');
    revealTargets.forEach(target => {
        target.classList.add('reveal');
        revealObserver.observe(target);
    });

    // 3. Booking Modal Interface
    const modal = document.getElementById('bookingModal');
    const closeBtn = document.querySelector('.close-modal');

    // Auto-bind any button with text 'حجز' or 'زيارة'
    document.addEventListener('click', (e) => {
        const target = e.target.closest('.btn');
        if (target && (target.innerText.includes('حجز') || target.innerText.includes('زيارة'))) {
            e.preventDefault();
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }
    });

    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        };
    }

    if (modal) {
        window.onclick = (e) => {
            if (e.target === modal) {
                closeBtn.onclick();
            }
        };
    }

    // 4. Branch Switcher Interactive logic
    const branches = document.querySelectorAll('.branch-item');
    branches.forEach(branch => {
        branch.addEventListener('click', () => {
            branches.forEach(b => b.classList.remove('active'));
            branch.classList.add('active');

            // Concepts: Smoothly update the map frame if coordinates were provided
            // For now, we just simulate the UI feedback
            const container = branch.closest('.branches-wrapper');
            if (container) {
                const map = container.querySelector('.map-container');
                if (map) {
                    map.classList.add('loading');
                    setTimeout(() => map.classList.remove('loading'), 600);
                }
            }
        });
    });

    // 5. Smart Search Micro-interactions
    const searchInput = document.getElementById('testSearch');
    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            searchInput.closest('.search-container').classList.add('focused');
        });
        searchInput.addEventListener('blur', () => {
            searchInput.closest('.search-container').classList.remove('focused');
        });

        // Mock search logic for demonstration
        searchInput.addEventListener('input', (e) => {
            const results = document.getElementById('searchResults');
            if (results) {
                if (e.target.value.length > 2) {
                    results.classList.add('has-results');
                    results.innerHTML = `
                        <div class="search-item"><i class="fas fa-flask"></i> تحليل فيتامين د - <span>199 ريال</span></div>
                        <div class="search-item"><i class="fas fa-heart"></i> فحص وظائف القلب - <span>250 ريال</span></div>
                        <div class="search-item"><i class="fas fa-dna"></i> فحص السكر التراكمي - <span>80 ريال</span></div>
                    `;
                } else {
                    results.classList.remove('has-results');
                    results.innerHTML = '';
                }
            }
        });
    }

    // 6. Smooth Scrolling for Internal Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 7. Mobile Menu Interaction
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMobileMenu = document.querySelector('.close-mobile-menu');

    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        if (closeMobileMenu) {
            closeMobileMenu.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }

        // Close menu when clicking a link
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }
});
