// script.js

// Vehicle data
const vehicles = {
    'BMW 5 Series': {
        regNo: 'DL-01-AB-1234',
        model: 'BMW 5 Series 2022',
        mileage: '45,230 km',
        lastService: 'Jan 15, 2026',
        nextService: 'Apr 15, 2026',
        insurance: 'Dec 31, 2026',
        status: 'Good Condition'
    },
    'Toyota Camry': {
        regNo: 'DL-02-CD-5678',
        model: 'Toyota Camry 2021',
        mileage: '67,890 km',
        lastService: 'Jan 10, 2026',
        nextService: 'Jan 28, 2026',
        insurance: 'Mar 15, 2026',
        status: 'Service Due'
    },
    'Mercedes C-Class': {
        regNo: 'DL-03-EF-9012',
        model: 'Mercedes C-Class 2023',
        mileage: '32,450 km',
        lastService: 'Jan 5, 2026',
        nextService: 'Apr 5, 2026',
        insurance: 'Nov 20, 2026',
        status: 'Good Condition'
    }
};

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const closeSidebar = document.getElementById('closeSidebar');
const profileBtn = document.getElementById('profileBtn');
const profileDropdown = document.getElementById('profileDropdown');
const vehicleModal = document.getElementById('vehicleModal');

// Sidebar Toggle
menuToggle.addEventListener('click', function() {
    sidebar.classList.toggle('show');
});

closeSidebar.addEventListener('click', function() {
    sidebar.classList.remove('show');
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', function(event) {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
            sidebar.classList.remove('show');
        }
    }
});

// Profile Dropdown Toggle
profileBtn.addEventListener('click', function(event) {
    event.stopPropagation();
    profileDropdown.classList.toggle('show');
});

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    if (!profileBtn.contains(event.target)) {
        profileDropdown.classList.remove('show');
    }
});

// Active Navigation
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.addEventListener('click', function(e) {
        // Don't prevent default for logout and footer items
        if (!this.parentElement.classList.contains('sidebar-footer')) {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        }
    });
});

// Show Vehicle Details Modal
function showVehicleDetails(vehicleName) {
    const vehicle = vehicles[vehicleName];
    if (vehicle) {
        document.getElementById('modalTitle').textContent = vehicleName + ' Details';
        document.getElementById('regNo').textContent = vehicle.regNo;
        document.getElementById('model').textContent = vehicle.model;
        document.getElementById('mileage').textContent = vehicle.mileage;
        document.getElementById('lastService').textContent = vehicle.lastService;
        document.getElementById('nextService').textContent = vehicle.nextService;
        document.getElementById('insurance').textContent = vehicle.insurance;
        document.getElementById('status').textContent = vehicle.status;

        vehicleModal.style.display = 'block';
    }
}

// Close Modal
function closeModal() {
    vehicleModal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target == vehicleModal) {
        closeModal();
    }
}

// Book Service
function bookService() {
    alert('Redirecting to service booking page...');
    // In Thymeleaf, you would redirect like:
    // window.location.href = '/book-service';
}

// View Reports
function viewReports() {
    alert('Opening full service reports...');
    // In Thymeleaf, you would redirect like:
    // window.location.href = '/reports';
}

// Book Service for specific vehicle
function bookServiceForVehicle() {
    const vehicleName = document.getElementById('modalTitle').textContent.replace(' Details', '');
    alert('Opening service booking for ' + vehicleName + '...');
    closeModal();
    // In Thymeleaf, you would redirect like:
    // window.location.href = '/book-service?vehicle=' + encodeURIComponent(vehicleName);
}

// View Vehicle History
function viewVehicleHistory() {
    const vehicleName = document.getElementById('modalTitle').textContent.replace(' Details', '');
    alert('Opening service history for ' + vehicleName + '...');
    closeModal();
    // In Thymeleaf, you would redirect like:
    // window.location.href = '/vehicle-history?vehicle=' + encodeURIComponent(vehicleName);
}

// Search Functionality
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        console.log('Searching for:', searchTerm);
        // Implement search functionality here
        // Filter vehicles, services, etc. based on search term
    });
}

// Initialize tooltips or other UI enhancements
document.addEventListener('DOMContentLoaded', function() {
    console.log('Driver Dashboard Loaded Successfully');

    // Add animation to stat cards on load
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';

            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Close sidebar on desktop view
        if (window.innerWidth > 768) {
            sidebar.classList.remove('show');
        }
        // Close dropdown on resize
        profileDropdown.classList.remove('show');
    }, 250);
});

// Notification button functionality
const notificationBtn = document.querySelector('.notification-btn');
if (notificationBtn) {
    notificationBtn.addEventListener('click', function() {
        alert('You have 5 pending notifications');
        // In production, this would open a notifications panel
    });
}

// View All buttons functionality
const viewAllBtns = document.querySelectorAll('.view-all-btn');
viewAllBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const cardTitle = this.parentElement.querySelector('h2').textContent;
        alert('Viewing all ' + cardTitle);
        // In Thymeleaf, redirect to appropriate page
    });
});

// Add click handlers to vehicle items
const vehicleItems = document.querySelectorAll('.vehicle-item');
vehicleItems.forEach(item => {
    item.addEventListener('click', function() {
        const vehicleName = this.querySelector('h3').textContent;
        showVehicleDetails(vehicleName);
    });
});

// Table row click handler
const tableRows = document.querySelectorAll('.history-table tbody tr');
tableRows.forEach(row => {
    row.addEventListener('click', function() {
        const vehicleName = this.cells[0].textContent;
        const serviceType = this.cells[1].textContent;
        alert('Service Details:\nVehicle: ' + vehicleName + '\nService: ' + serviceType);
        // In production, open detailed service view
    });

    // Add pointer cursor
    row.style.cursor = 'pointer';
});

// Reminder items click handler
const reminderItems = document.querySelectorAll('.reminder-item');
reminderItems.forEach(item => {
    item.addEventListener('click', function() {
        const title = this.querySelector('h4').textContent;
        alert('Reminder: ' + title);
        // In production, open reminder details or booking page
    });

    // Add pointer cursor
    item.style.cursor = 'pointer';
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (searchInput) {
            searchInput.focus();
        }
    }

    // ESC to close modal
    if (e.key === 'Escape') {
        closeModal();
        profileDropdown.classList.remove('show');
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('show');
        }
    }
});

// Smooth scroll for any anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Loading state helper
function showLoading(element) {
    element.disabled = true;
    element.innerHTML = '<span>Loading...</span>';
}

function hideLoading(element, originalText) {
    element.disabled = false;
    element.innerHTML = originalText;
}

// Export functions for use in HTML onclick attributes
window.showVehicleDetails = showVehicleDetails;
window.closeModal = closeModal;
window.bookService = bookService;
window.viewReports = viewReports;
window.bookServiceForVehicle = bookServiceForVehicle;
window.viewVehicleHistory = viewVehicleHistory;