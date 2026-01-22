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
    const ensureModalExists = () => {
        let modal = document.getElementById('bookingModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'bookingModal';
            modal.className = 'modal-overlay';
            modal.innerHTML = `
                <div class="modal-card">
                    <span class="close-modal" style="position: absolute; top: 40px; left: 40px; cursor: pointer; font-size: 2rem; color: var(--text-light);">
                        <i class="fas fa-times"></i>
                    </span>
                    <div class="section-title" style="text-align: right; margin-bottom: 40px;">
                        <span>طلب خدمة</span>
                        <h2 style="font-size: 2.5rem;">حجز زيارة منزلية</h2>
                        <p>يرجى تعبئة البيانات التالية وسيقوم فريقنا بالتواصل معكم فوراً.</p>
                    </div>
                    <form id="bookingForm" class="booking-form">
                        <div class="form-group full-width">
                            <label style="display: block; margin-bottom: 12px; font-weight: 800;">الاسم الكامل</label>
                            <input type="text" style="width: 100%; padding: 20px; border-radius: var(--radius-md); border: 1px solid var(--border); background: var(--surface-alt); font-size: 1rem;" placeholder="أدخل اسمك الكريم" required>
                        </div>
                        <div class="form-group">
                            <label style="display: block; margin-bottom: 12px; font-weight: 800;">رقم الجوال</label>
                            <input type="tel" style="width: 100%; padding: 20px; border-radius: var(--radius-md); border: 1px solid var(--border); background: var(--surface-alt); font-size: 1rem;" placeholder="05xxxxxxxx" required>
                        </div>
                        <div class="form-group">
                            <label style="display: block; margin-bottom: 12px; font-weight: 800;">المدينة</label>
                            <select style="width: 100%; padding: 20px; border-radius: var(--radius-md); border: 1px solid var(--border); background: var(--surface-alt); font-size: 1rem; appearance: none;">
                                <option>المدينة المنورة</option>
                                <option>الرياض</option>
                                <option>جدة</option>
                                <option>الدمام</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary btn-lg full-width" style="padding: 25px;">تأكيد طلب الزيارة</button>
                    </form>
                </div>
            `;
            document.body.appendChild(modal);
        }
        return modal;
    };

    const modal = ensureModalExists();
    const closeBtn = modal.querySelector('.close-modal');

    // Auto-bind any button with text 'حجز' or 'زيارة' or 'طلب', AND search results
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn');
        const searchItem = e.target.closest('.search-item');

        if ((btn && (btn.textContent.includes('حجز') || btn.textContent.includes('زيارة') || btn.textContent.includes('طلب'))) || searchItem) {
            if (!e.target.closest('form') || searchItem) {
                e.preventDefault();
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }

        // Close logic
        if (e.target.closest('.close-modal') || e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Form submission handle
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = bookingForm.querySelector('button[type="submit"]');
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';

            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> تم التقديم بنجاح';
                btn.style.background = 'var(--secondary-gradient)';
                setTimeout(() => {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                    bookingForm.reset();
                    btn.innerHTML = 'تأكيد طلب الزيارة';
                    btn.style.background = '';
                }, 2000);
            }, 1500);
        });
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

    // 8. Scroll to Top/Bottom Logic
    const scrollTopBtn = document.getElementById('scrollToTop');
    const scrollBottomBtn = document.getElementById('scrollToBottom');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }

        // Hide "Bottom" button when reaching the footer
        const scrollHeight = document.documentElement.scrollHeight;
        const windowHeight = window.innerHeight;
        const scrollPosition = window.scrollY + windowHeight;

        if (scrollPosition > scrollHeight - 100) {
            scrollBottomBtn.style.opacity = '0';
            scrollBottomBtn.style.pointerEvents = 'none';
        } else {
            scrollBottomBtn.style.opacity = '0.8';
            scrollBottomBtn.style.pointerEvents = 'auto';
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollBottomBtn.addEventListener('click', () => {
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: 'smooth'
        });
    });
});
