// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {

    // Get all role cards
    const roleCards = document.querySelectorAll('.role-card');
    const roleSelection = document.querySelector('.role-selection');
    const termsContent = document.getElementById('terms-content');
    const backBtn = document.getElementById('back-btn');
    const roleTitle = document.getElementById('role-title');
    const acceptBtn = document.getElementById('accept-btn');

    // Role titles mapping
    const roleTitles = {
        'vehicle-owner': 'Vehicle Owner - Terms & Conditions',
        'service-center': 'Service Center - Terms & Conditions',
        'mechanic': 'Mechanic - Terms & Conditions',
        'car-dealer': 'Car Dealer - Terms & Conditions',
        'parts-supplier': 'Parts Supplier - Terms & Conditions',
        'roadside-assistance': 'Roadside Assistance - Terms & Conditions',
        'platform-admin': 'Platform Admin - Terms & Conditions'
    };

    // Add click event to each role card
    roleCards.forEach(card => {
        card.addEventListener('click', function() {
            const role = this.getAttribute('data-role');
            showTerms(role);
        });
    });

    // Function to show terms for selected role
    function showTerms(role) {
        // Hide role selection
        roleSelection.style.display = 'none';

        // Show terms content
        termsContent.style.display = 'block';

        // Update title
        roleTitle.textContent = roleTitles[role] || 'Terms & Conditions';

        // Hide all term sections
        const allSections = document.querySelectorAll('.terms-section');
        allSections.forEach(section => {
            section.style.display = 'none';
        });

        // Show selected role's terms
        const selectedSection = document.getElementById(role);
        if (selectedSection) {
            selectedSection.style.display = 'block';
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Reset checkbox and button
        acceptCheckbox.checked = false;
        acceptBtn.disabled = true;
    }

    // Back button functionality
    backBtn.addEventListener('click', function() {
        // Hide terms content
        termsContent.style.display = 'none';

        // Show role selection
        roleSelection.style.display = 'block';

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Checkbox functionality
    acceptCheckbox.addEventListener('change', function() {
        if (this.checked) {
            acceptBtn.disabled = false;
        } else {
            acceptBtn.disabled = true;
        }
    });

    // Accept button functionality
    acceptBtn.addEventListener('click', function() {
        if (acceptCheckbox.checked) {
            alert('Terms & Conditions Accepted! Redirecting to registration...');
            // Here you can redirect to registration or next page
            // window.location.href = 'registration.html';
        }
    });

    // Add hover effect with sound feedback (optional)
    roleCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Smooth scroll for content wrapper
    const contentWrapper = document.querySelector('.content-wrapper');
    if (contentWrapper) {
        contentWrapper.addEventListener('scroll', function() {
            // You can add scroll-based animations here if needed
        });
    }

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Press Escape to go back
        if (e.key === 'Escape' && termsContent.style.display === 'block') {
            backBtn.click();
        }
    });

    // Print functionality (optional)
    function printTerms() {
        window.print();
    }

    // Add print button dynamically (optional)
    const termsHeader = document.querySelector('.terms-header');
    if (termsHeader) {
        const printBtn = document.createElement('button');
        printBtn.textContent = '🖨️ Print';
        printBtn.className = 'back-btn';
        printBtn.style.marginLeft = '10px';
        printBtn.addEventListener('click', printTerms);
        termsHeader.appendChild(printBtn);
    }

    // Analytics tracking (placeholder)
    function trackRoleSelection(role) {
        console.log('Role selected:', role);
        // Add your analytics code here
        // Example: gtag('event', 'role_selected', { role: role });
    }

    // Track when terms are accepted
    acceptBtn.addEventListener('click', function() {
        if (acceptCheckbox.checked) {
            console.log('Terms accepted for current role');
            // Add your analytics code here
        }
    });

    // Load saved preference (if user previously selected a role)
    const savedRole = localStorage.getItem('selectedRole');
    if (savedRole && document.getElementById(savedRole)) {
        // Uncomment to auto-load last viewed terms
        // showTerms(savedRole);
    }

    // Save role preference when selected
    roleCards.forEach(card => {
        card.addEventListener('click', function() {
            const role = this.getAttribute('data-role');
            localStorage.setItem('selectedRole', role);
            trackRoleSelection(role);
        });
    });

    // Mobile touch optimization
    if ('ontouchstart' in window) {
        roleCards.forEach(card => {
            card.addEventListener('touchstart', function() {
                this.style.opacity = '0.8';
            });

            card.addEventListener('touchend', function() {
                this.style.opacity = '1';
            });
        });
    }

    // Lazy loading for images (if you add any)
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // Accessibility: Announce content changes
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);

        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }

    // Update announcements when showing terms
    const originalShowTerms = showTerms;
    showTerms = function(role) {
        originalShowTerms(role);
        announceToScreenReader(`Now showing ${roleTitles[role] || 'Terms & Conditions'}`);
    };

});

// Add screen reader only class to CSS if not present
const style = document.createElement('style');
style.textContent = `
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border-width: 0;
    }
`;
document.head.appendChild(style);