// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {

    // Create and add scroll to top button
    createScrollTopButton();

    // Smooth scroll for TOC links
    setupSmoothScroll();

    // Track scroll position
    handleScrollEvents();

    // Add reading progress bar
    createProgressBar();

    // Highlight active section in TOC
    highlightActiveTOC();
});

// Accept Privacy Policy
function acceptPrivacy() {
    // Save acceptance to localStorage
    const acceptance = {
        accepted: true,
        timestamp: new Date().toISOString(),
        version: '1.0'
    };

    localStorage.setItem('privacyAcceptance', JSON.stringify(acceptance));

    // Show confirmation
    alert('Thank you for reviewing our Privacy Policy!');

    // Redirect to home or close window
    // window.location.href = 'index.html';
    // or
    window.close();
}

// Download Privacy Policy as PDF
function downloadPrivacy() {
    alert('PDF download will be initiated. (Implement PDF generation library for actual download)');

    // In real implementation, use libraries like jsPDF or html2pdf
    // Example with html2pdf:
    /*
    const element = document.querySelector('.privacy-content');
    const opt = {
        margin: 1,
        filename: 'Privacy-Policy-Smart-Vehicle-Services.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
    */
}

// Create Scroll to Top Button
function createScrollTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-top';
    scrollBtn.innerHTML = '↑';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollBtn);

    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Setup Smooth Scroll for TOC Links
function setupSmoothScroll() {
    const tocLinks = document.querySelectorAll('.toc-list a');

    tocLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offset = 80; // Offset for fixed header if any
                const targetPosition = targetSection.offsetTop - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Update URL without jumping
                history.pushState(null, null, targetId);
            }
        });
    });
}

// Handle Scroll Events
function handleScrollEvents() {
    const scrollBtn = document.querySelector('.scroll-top');
    const progressBar = document.querySelector('.progress-bar');

    window.addEventListener('scroll', function() {
        // Show/hide scroll to top button
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }

        // Update progress bar
        updateProgressBar();

        // Highlight active section in TOC
        highlightActiveTOC();
    });
}

// Create Reading Progress Bar
function createProgressBar() {
    const progressContainer = document.createElement('div');
    progressContainer.className = 'progress-container';
    progressContainer.innerHTML = '<div class="progress-bar"></div>';
    document.body.insertBefore(progressContainer, document.body.firstChild);

    // Add styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .progress-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: rgba(255, 255, 255, 0.3);
            z-index: 9999;
        }
        .progress-bar {
            height: 100%;
            background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
            width: 0%;
            transition: width 0.1s ease;
        }
    `;
    document.head.appendChild(style);
}

// Update Progress Bar
function updateProgressBar() {
    const progressBar = document.querySelector('.progress-bar');
    if (!progressBar) return;

    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.pageYOffset;
    const progress = (scrolled / documentHeight) * 100;

    progressBar.style.width = progress + '%';
}

// Highlight Active Section in TOC
function highlightActiveTOC() {
    const sections = document.querySelectorAll('.section-card[id]');
    const tocLinks = document.querySelectorAll('.toc-list a');

    let currentSection = '';
    const offset = 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - offset;
        const sectionHeight = section.offsetHeight;

        if (window.pageYOffset >= sectionTop &&
            window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    tocLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');

            // Add active style if not exists
            if (!document.querySelector('style[data-toc-active]')) {
                const style = document.createElement('style');
                style.setAttribute('data-toc-active', 'true');
                style.textContent = `
                    .toc-list a.active {
                        background: #667eea;
                        color: white;
                        font-weight: bold;
                    }
                `;
                document.head.appendChild(style);
            }
        }
    });
}

// Check if user has already accepted privacy policy
function checkPrivacyAcceptance() {
    const acceptance = localStorage.getItem('privacyAcceptance');

    if (acceptance) {
        const data = JSON.parse(acceptance);
        console.log('Privacy Policy was accepted on:', data.timestamp);

        // You can show a badge or indication
        showAcceptanceBadge();
    }
}

// Show acceptance badge
function showAcceptanceBadge() {
    const badge = document.createElement('div');
    badge.className = 'acceptance-badge';
    badge.innerHTML = '✓ You have accepted this policy';
    badge.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 10px 20px;
        border-radius: 25px;
        font-size: 0.9rem;
        box-shadow: 0 4px 10px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideInRight 0.5s ease;
    `;

    document.body.appendChild(badge);

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);

    // Auto hide after 5 seconds
    setTimeout(() => {
        badge.style.animation = 'slideOutRight 0.5s ease';
        badge.style.transform = 'translateX(100%)';
        setTimeout(() => badge.remove(), 500);
    }, 5000);
}

// Copy section link to clipboard
function copyLinkToSection(sectionId) {
    const url = window.location.origin + window.location.pathname + '#' + sectionId;

    if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Link copied to clipboard!');
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = url;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Link copied to clipboard!');
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: #333;
        color: white;
        padding: 15px 30px;
        border-radius: 8px;
        font-size: 1rem;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        animation: fadeIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add copy link buttons to sections
function addCopyLinkButtons() {
    const sections = document.querySelectorAll('.section-card[id]');

    sections.forEach(section => {
        const heading = section.querySelector('h2');
        if (heading) {
            const copyBtn = document.createElement('button');
            copyBtn.innerHTML = '🔗';
            copyBtn.className = 'copy-link-btn';
            copyBtn.title = 'Copy link to this section';
            copyBtn.style.cssText = `
                margin-left: 10px;
                background: transparent;
                border: none;
                cursor: pointer;
                font-size: 1.2rem;
                opacity: 0.5;
                transition: opacity 0.3s ease;
            `;

            copyBtn.addEventListener('click', function() {
                copyLinkToSection(section.id);
            });

            copyBtn.addEventListener('mouseenter', function() {
                this.style.opacity = '1';
            });

            copyBtn.addEventListener('mouseleave', function() {
                this.style.opacity = '0.5';
            });

            heading.appendChild(copyBtn);
        }
    });
}

// Track time spent reading
let startTime = Date.now();
window.addEventListener('beforeunload', function() {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    console.log('Time spent reading privacy policy:', timeSpent, 'seconds');

    // You can send this to analytics
    // trackAnalytics('privacy_policy_time', timeSpent);
});

// Print optimized version
window.addEventListener('beforeprint', function() {
    document.body.classList.add('printing');
});

window.addEventListener('afterprint', function() {
    document.body.classList.remove('printing');
});

// Accessibility: Keyboard navigation
document.addEventListener('keydown', function(e) {
    // Press 'T' to go to top
    if (e.key === 't' || e.key === 'T') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Press 'B' to go to bottom
    if (e.key === 'b' || e.key === 'B') {
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: 'smooth'
        });
    }
});

// Initialize additional features
setTimeout(() => {
    checkPrivacyAcceptance();
    addCopyLinkButtons();
}, 500);

// Analytics tracking (placeholder)
function trackAnalytics(eventName, value) {
    console.log('Analytics:', eventName, value);
    // Implement your analytics tracking here
    // Example: gtag('event', eventName, { value: value });
}

// Track section views
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            trackAnalytics('section_viewed', sectionId);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.section-card[id]').forEach(section => {
    sectionObserver.observe(section);
});