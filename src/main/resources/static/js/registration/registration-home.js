// Smart Vehicle Services - Home Page JavaScript
// Role selection interactions

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        console.log('Smart Vehicle Services - Home Page Loaded');

        initializeRoleCards();
        setupSmoothScrolling();
        addInteractionTracking();
    });

    // ===========================
    // Role Cards Enhancement
    // ===========================
    function initializeRoleCards() {
        const roleCards = document.querySelectorAll('.role-card');

        roleCards.forEach(card => {
            // Add click handler for the entire card
            card.addEventListener('click', function(e) {
                // Don't trigger if clicking the button directly
                if (e.target.closest('.select-btn')) return;

                const selectBtn = this.querySelector('.select-btn');
                if (selectBtn) {
                    selectBtn.click();
                }
            });

            // Enhanced hover effect with mouse tracking
            card.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });

            card.addEventListener('mouseleave', function() {
                this.style.transform = '';
            });

            // Add keyboard navigation
            card.setAttribute('tabindex', '0');
            card.addEventListener('keypress', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const selectBtn = this.querySelector('.select-btn');
                    if (selectBtn) {
                        selectBtn.click();
                    }
                }
            });
        });
    }

    // ===========================
    // Smooth Scrolling
    // ===========================
    function setupSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');

                if (href === '#') {
                    e.preventDefault();
                    return;
                }

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // ===========================
    // Interaction Tracking
    // ===========================
    function addInteractionTracking() {
        // Track role selection clicks
        const selectButtons = document.querySelectorAll('.select-btn');

        selectButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                const card = this.closest('.role-card');
                const role = card ? card.dataset.role : 'unknown';

                console.log('Role selected:', role);

                // Here you would typically send analytics data
                // Example: analytics.track('role_selected', { role: role });

                // Optional: Show loading state
                showLoadingState(this);
            });
        });

        // Track CTA button clicks
        const ctaButtons = document.querySelectorAll('.cta-btn');

        ctaButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                const buttonType = this.classList.contains('primary') ? 'primary' : 'secondary';
                const buttonText = this.textContent.trim();

                console.log('CTA clicked:', buttonType, buttonText);

                // Prevent default for demo purposes (remove in production)
                if (this.getAttribute('href') === '#') {
                    e.preventDefault();
                    alert(`${buttonText} - This would connect to your backend`);
                }
            });
        });
    }

    // ===========================
    // Loading State
    // ===========================
    function showLoadingState(button) {
        const originalHTML = button.innerHTML;

        // Add loading indicator
        button.innerHTML = `
            <svg style="width:18px;height:18px;animation:spin 1s linear infinite" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" opacity="0.25"/>
                <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-width="2"/>
            </svg>
            <span>Loading...</span>
        `;

        button.style.pointerEvents = 'none';

        // Reset after a short delay (remove in production)
        setTimeout(() => {
            button.innerHTML = originalHTML;
            button.style.pointerEvents = '';
        }, 2000);
    }

    // ===========================
    // Intersection Observer for Animations
    // ===========================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    document.addEventListener('DOMContentLoaded', function() {
        const animatedElements = document.querySelectorAll('.role-card, .stat, .cta-section');

        animatedElements.forEach(el => {
            observer.observe(el);
        });
    });

    // ===========================
    // Header Scroll Effect
    // ===========================
    let lastScroll = 0;
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.background = 'rgba(15, 23, 42, 0.8)';
            header.style.backdropFilter = 'blur(20px)';
            header.style.borderBottom = '1px solid rgba(248, 250, 252, 0.1)';
            header.style.padding = '20px 0';
        } else {
            header.style.background = 'transparent';
            header.style.backdropFilter = 'none';
            header.style.borderBottom = 'none';
            header.style.padding = '30px 0';
        }

        lastScroll = currentScroll;
    });

    // ===========================
    // Dynamic Badge Colors
    // ===========================
    function updateBadgeColors() {
        const badges = document.querySelectorAll('.badge');
        const colors = [
            { bg: 'rgba(124, 58, 237, 0.15)', border: 'rgba(124, 58, 237, 0.3)', text: '#a78bfa' },
            { bg: 'rgba(236, 72, 153, 0.15)', border: 'rgba(236, 72, 153, 0.3)', text: '#f9a8d4' },
            { bg: 'rgba(245, 158, 11, 0.15)', border: 'rgba(245, 158, 11, 0.3)', text: '#fbbf24' },
            { bg: 'rgba(16, 185, 129, 0.15)', border: 'rgba(16, 185, 129, 0.3)', text: '#34d399' }
        ];

        badges.forEach((badge, index) => {
            if (!badge.classList.contains('badge-secondary') &&
                !badge.classList.contains('badge-warning') &&
                !badge.classList.contains('badge-success')) {
                const color = colors[index % colors.length];
                badge.style.background = color.bg;
                badge.style.borderColor = color.border;
                badge.style.color = color.text;
            }
        });
    }

    // ===========================
    // Add Spinning Animation for Loading
    // ===========================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        
        .role-card {
            cursor: pointer;
        }
        
        .role-card:active {
            transform: scale(0.98) !important;
        }
    `;
    document.head.appendChild(style);

    // ===========================
    // Prevent Card Interaction on Mobile
    // ===========================
    if (window.innerWidth <= 768) {
        const roleCards = document.querySelectorAll('.role-card');
        roleCards.forEach(card => {
            card.style.cursor = 'default';
            card.removeEventListener('mousemove', () => {});
        });
    }

    // ===========================
    // Console Easter Egg
    // ===========================
    console.log('%c🚗 Smart Vehicle Services', 'font-size: 20px; font-weight: bold; color: #7c3aed;');
    console.log('%cWelcome to the platform! Choose your role to get started.', 'font-size: 12px; color: #94a3b8;');
    console.log('%cVersion 1.0.0', 'font-size: 10px; color: #64748b;');

})();