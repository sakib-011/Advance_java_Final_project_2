// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize page
    initializePage();
});

// Initialize page
function initializePage() {
    // Check if user came from a specific category
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');

    if (category) {
        showCategory(category);
    }

    // Load user info if logged in
    loadUserInfo();
}

// Search Help
function searchHelp() {
    const searchInput = document.getElementById('search-input');
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
        alert('Please enter a search term');
        return;
    }

    // Show searching indicator
    searchInput.value = 'Searching...';
    searchInput.disabled = true;

    // Simulate search (in real app, this would call API)
    setTimeout(() => {
        // Search through all FAQ items
        const allFaqItems = document.querySelectorAll('.faq-item');
        let found = false;

        allFaqItems.forEach(item => {
            const question = item.querySelector('.faq-question span').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer').textContent.toLowerCase();

            if (question.includes(query) || answer.includes(query)) {
                // Show the category containing this FAQ
                const category = item.closest('.faq-content').id;
                showCategory(category);

                // Scroll to the FAQ item
                item.scrollIntoView({ behavior: 'smooth', block: 'center' });

                // Highlight the item
                item.style.backgroundColor = '#fff9e6';
                setTimeout(() => {
                    item.style.backgroundColor = '';
                }, 2000);

                // Open the FAQ
                if (!item.classList.contains('active')) {
                    toggleFaq(item.querySelector('.faq-question'));
                }

                found = true;
                return;
            }
        });

        searchInput.disabled = false;
        searchInput.value = '';

        if (!found) {
            alert('No results found. Try different keywords or contact support.');
        }
    }, 500);
}

// Show Category
function showCategory(categoryId) {
    // Hide all content
    const allContent = document.querySelectorAll('.faq-content');
    allContent.forEach(content => {
        content.style.display = 'none';
    });

    // Remove active class from all tabs
    const allTabs = document.querySelectorAll('.tab-btn');
    allTabs.forEach(tab => {
        tab.classList.remove('active');
    });

    // Show selected content
    const selectedContent = document.getElementById(categoryId);
    if (selectedContent) {
        selectedContent.style.display = 'block';
    }

    // Add active class to selected tab
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        if (tab.textContent.toLowerCase().includes(categoryId.toLowerCase()) ||
            tab.onclick.toString().includes(categoryId)) {
            tab.classList.add('active');
        }
    });
}

// Toggle FAQ
function toggleFaq(element) {
    const faqItem = element.closest('.faq-item');
    const isActive = faqItem.classList.contains('active');

    // Close all other FAQs in the same category (optional)
    // const allFaqs = faqItem.closest('.faq-content').querySelectorAll('.faq-item');
    // allFaqs.forEach(item => item.classList.remove('active'));

    // Toggle current FAQ
    if (isActive) {
        faqItem.classList.remove('active');
    } else {
        faqItem.classList.add('active');
    }
}

// Open Live Chat
function openChat() {
    // Show notification
    showNotification('Opening live chat...', 'info');

    // In real app, this would open chat widget
    setTimeout(() => {
        alert('Live Chat Feature\n\nOur support team is available 24/7.\nChat window will open here in the actual implementation.');

        // Example: Open chat widget
        // if (window.Tawk_API) {
        //     window.Tawk_API.maximize();
        // }
    }, 500);
}

// Call Support
function callSupport() {
    const phoneNumber = '+1-800-VEHICLE';

    if (confirm(`Call Support\n\nWould you like to call ${phoneNumber}?`)) {
        // Try to initiate call
        window.location.href = 'tel:' + phoneNumber;

        showNotification('Initiating call...', 'success');
    }
}

// Email Support
function emailSupport() {
    const email = 'support@smartvehicle.com';
    const subject = 'Support Request';
    const body = 'Please describe your issue here...';

    // Open email client
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    showNotification('Opening email client...', 'info');
}

// Show Ticket Form
function showTicket() {
    // Scroll to contact form
    const contactSection = document.querySelector('.contact-section');
    contactSection.scrollIntoView({ behavior: 'smooth' });

    // Highlight form
    contactSection.style.animation = 'pulse 1s ease';

    showNotification('Please fill out the form below', 'info');
}

// Submit Contact Form
function submitContact(event) {
    event.preventDefault();

    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const category = document.getElementById('category').value;
    const message = document.getElementById('message').value;

    // Validate
    if (!name || !email || !category || !message) {
        showNotification('Please fill all fields', 'error');
        return;
    }

    // Show loading
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '📤 Sending...';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // In real app, send data to server
        console.log('Support Ticket:', { name, email, category, message });

        // Show success
        showNotification('Message sent successfully! We\'ll respond within 2 hours.', 'success');

        // Reset form
        document.querySelector('.contact-form').reset();

        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;

        // Store in localStorage for tracking
        const tickets = JSON.parse(localStorage.getItem('supportTickets') || '[]');
        tickets.push({
            id: Date.now(),
            name,
            email,
            category,
            message,
            date: new Date().toISOString(),
            status: 'pending'
        });
        localStorage.setItem('supportTickets', JSON.stringify(tickets));

    }, 1500);
}

// Show Notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification ' + type;
    notification.textContent = message;

    // Style based on type
    let bgColor = '#2196F3'; // info
    if (type === 'success') bgColor = '#4CAF50';
    if (type === 'error') bgColor = '#f44336';
    if (type === 'warning') bgColor = '#ff9800';

    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
        font-size: 1rem;
    `;

    document.body.appendChild(notification);

    // Add animation
    if (!document.querySelector('style[data-notification]')) {
        const style = document.createElement('style');
        style.setAttribute('data-notification', 'true');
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
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.02); }
            }
        `;
        document.head.appendChild(style);
    }

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Load User Info
function loadUserInfo() {
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');

    if (user) {
        // Pre-fill form with user info
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');

        if (nameInput && user.name) nameInput.value = user.name;
        if (emailInput && user.email) emailInput.value = user.email;
    }
}

// Search on Enter key
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const searchInput = document.getElementById('search-input');
        if (document.activeElement === searchInput) {
            searchHelp();
        }
    }
});

// Track page analytics
function trackPageView() {
    console.log('Help page viewed');
    // In real app: gtag('event', 'page_view', { page_title: 'Help & Support' });
}

function trackFAQClick(question) {
    console.log('FAQ clicked:', question);
    // In real app: gtag('event', 'faq_click', { question: question });
}

function trackSupportAction(action) {
    console.log('Support action:', action);
    // In real app: gtag('event', 'support_action', { action: action });
}

// Add event listeners for tracking
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function() {
        const questionText = this.querySelector('span').textContent;
        trackFAQClick(questionText);
    });
});

// Track time on page
let pageStartTime = Date.now();
window.addEventListener('beforeunload', function() {
    const timeSpent = Math.floor((Date.now() - pageStartTime) / 1000);
    console.log('Time spent on help page:', timeSpent, 'seconds');
    // In real app: send to analytics
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('search-input').focus();
    }

    // Escape to close active FAQ
    if (e.key === 'Escape') {
        const activeFaq = document.querySelector('.faq-item.active');
        if (activeFaq) {
            activeFaq.classList.remove('active');
        }
    }
});

// Auto-expand FAQ from URL hash
window.addEventListener('load', function() {
    const hash = window.location.hash;
    if (hash) {
        const targetFaq = document.querySelector(hash);
        if (targetFaq && targetFaq.classList.contains('faq-item')) {
            targetFaq.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                toggleFaq(targetFaq.querySelector('.faq-question'));
            }, 500);
        }
    }
});

// Print FAQ
function printFAQ() {
    // Expand all FAQs before printing
    const allFaqs = document.querySelectorAll('.faq-item');
    allFaqs.forEach(faq => {
        if (!faq.classList.contains('active')) {
            faq.classList.add('active');
        }
    });

    setTimeout(() => {
        window.print();
    }, 300);
}

// Export FAQs as text
function exportFAQs() {
    const category = document.querySelector('.tab-btn.active').textContent;
    const faqs = document.querySelectorAll('.faq-content[style*="display: block"] .faq-item');

    let text = `Help & Support - ${category}\n`;
    text += `Generated: ${new Date().toLocaleDateString()}\n\n`;
    text += '=' .repeat(50) + '\n\n';

    faqs.forEach((faq, index) => {
        const question = faq.querySelector('.faq-question span').textContent;
        const answer = faq.querySelector('.faq-answer').textContent.trim();

        text += `${index + 1}. ${question}\n\n`;
        text += `${answer}\n\n`;
        text += '-'.repeat(50) + '\n\n';
    });

    // Download as text file
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `help-faqs-${category.toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    showNotification('FAQs exported successfully!', 'success');
}

// Initialize tracking
trackPageView();