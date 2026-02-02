/**
 * Root JavaScript - Shared functionality for sidebar, navbar, and common features
 * For use with Spring Boot backend
 */

// ===== API Configuration =====
const API_BASE_URL = "/api" // Change this to your Spring Boot API base URL

// ===== DOM Ready =====
document.addEventListener("DOMContentLoaded", () => {
    initSidebar()
    initSearch()
    initNotifications()
    initUserProfile()
    setActiveNavItem()
})

// ===== Sidebar Functionality =====
function initSidebar() {
    const sidebar = document.querySelector(".sidebar")
    const sidebarOverlay = document.querySelector(".sidebar-overlay")
    const menuToggle = document.querySelector(".menu-toggle")
    const sidebarClose = document.querySelector(".sidebar-close")

    // Open sidebar
    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            openSidebar()
        })
    }

    // Close sidebar via close button
    if (sidebarClose) {
        sidebarClose.addEventListener("click", () => {
            closeSidebar()
        })
    }

    // Close sidebar via overlay click
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener("click", () => {
            closeSidebar()
        })
    }

    // Close sidebar on escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeSidebar()
            closeAllModals()
        }
    })

    // Handle window resize
    window.addEventListener("resize", () => {
        if (window.innerWidth > 1024) {
            closeSidebar()
        }
    })
}

function openSidebar() {
    const sidebar = document.querySelector(".sidebar")
    const sidebarOverlay = document.querySelector(".sidebar-overlay")

    if (sidebar) sidebar.classList.add("active")
    if (sidebarOverlay) sidebarOverlay.classList.add("active")
    document.body.style.overflow = "hidden"
}

function closeSidebar() {
    const sidebar = document.querySelector(".sidebar")
    const sidebarOverlay = document.querySelector(".sidebar-overlay")

    if (sidebar) sidebar.classList.remove("active")
    if (sidebarOverlay) sidebarOverlay.classList.remove("active")
    document.body.style.overflow = ""
}

// ===== Set Active Navigation Item =====
function setActiveNavItem() {
    const currentPath = window.location.pathname
    const navLinks = document.querySelectorAll(".nav-link")

    navLinks.forEach((link) => {
        const href = link.getAttribute("href")
        const navItem = link.parentElement

        // Remove active class from all items
        navItem.classList.remove("active")

        // Add active class to matching item
        if (href && (currentPath === href || currentPath.startsWith(href + "/"))) {
            navItem.classList.add("active")
        }
    })
}

// ===== Search Functionality =====
function initSearch() {
    const searchInput = document.querySelector(".search-box input")

    if (searchInput) {
        let searchTimeout

        searchInput.addEventListener("input", (e) => {
            clearTimeout(searchTimeout)
            const query = e.target.value.trim()

            searchTimeout = setTimeout(() => {
                if (query.length >= 2) {
                    performSearch(query)
                }
            }, 300)
        })

        // Handle search on enter
        searchInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                const query = e.target.value.trim()
                if (query) {
                    performSearch(query)
                }
            }
        })
    }
}

async function performSearch(query) {
    // Override this function in page-specific JS for custom search behavior
    console.log("Search query:", query)

    // Uncomment for Spring Boot integration:
    // try {
    //     const response = await fetch(`${API_BASE_URL}/search?q=${encodeURIComponent(query)}`);
    //     const results = await response.json();
    //     displaySearchResults(results);
    // } catch (error) {
    //     console.error('Search failed:', error);
    // }
}

// ===== Notifications =====
function initNotifications() {
    const notificationBtn = document.querySelector(".notification-btn")

    if (notificationBtn) {
        notificationBtn.addEventListener("click", () => {
            toggleNotifications()
        })
    }

    // Load notification count
    loadNotificationCount()
}

async function loadNotificationCount() {
    // Uncomment for Spring Boot integration:
    // try {
    //     const response = await fetch(`${API_BASE_URL}/notifications/unread-count`);
    //     const data = await response.json();
    //     updateNotificationBadge(data.count);
    // } catch (error) {
    //     console.error('Failed to load notifications:', error);
    // }
}

function updateNotificationBadge(count) {
    const badge = document.querySelector(".notification-badge")
    if (badge) {
        if (count > 0) {
            badge.textContent = count > 99 ? "99+" : count
            badge.style.display = "flex"
        } else {
            badge.style.display = "none"
        }
    }
}

function toggleNotifications() {
    // Override this function in page-specific JS for custom notification dropdown
    console.log("Toggle notifications")
}

// ===== User Profile =====
function initUserProfile() {
    const logoutBtn = document.querySelector(".logout-btn")

    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault()
            logout()
        })
    }

    // Load user data
    loadUserProfile()
}

async function loadUserProfile() {
    // Uncomment for Spring Boot integration:
    // try {
    //     const response = await fetch(`${API_BASE_URL}/user/profile`);
    //     const user = await response.json();
    //     updateUserDisplay(user);
    // } catch (error) {
    //     console.error('Failed to load user profile:', error);
    // }
}

function updateUserDisplay(user) {
    const userName = document.querySelector(".user-name")
    const userRole = document.querySelector(".user-role")
    const userAvatar = document.querySelector(".user-avatar")

    if (userName) userName.textContent = user.name || "User"
    if (userRole) userRole.textContent = user.role || "Vehicle Owner"

    if (userAvatar && user.avatar) {
        userAvatar.innerHTML = `<img src="${user.avatar}" alt="${user.name}">`
    } else if (userAvatar && user.name) {
        userAvatar.textContent = user.name.charAt(0).toUpperCase()
    }
}


// ===== Toast Notifications =====
function showToast(message, type = "success", duration = 4000) {
    let container = document.querySelector(".toast-container")

    if (!container) {
        container = document.createElement("div")
        container.className = "toast-container"
        document.body.appendChild(container)
    }

    const toast = document.createElement("div")
    toast.className = `toast toast-${type}`

    const icons = {
        success:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/></svg>',
        error:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
        warning:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    }

    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${message}</span>
        <span class="toast-close" onclick="closeToast(this)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
        </span>
    `

    container.appendChild(toast)

    // Auto remove
    setTimeout(() => {
        removeToast(toast)
    }, duration)

    return toast
}

function closeToast(closeBtn) {
    const toast = closeBtn.closest(".toast")
    if (toast) {
        removeToast(toast)
    }
}

function removeToast(toast) {
    toast.classList.add("removing")
    setTimeout(() => {
        toast.remove()
    }, 300)
}

// ===== Modal Functions =====
function openModal(modalId) {
    const modal = document.getElementById(modalId)
    if (modal) {
        modal.classList.add("active")
        document.body.style.overflow = "hidden"
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId)
    if (modal) {
        modal.classList.remove("active")
        document.body.style.overflow = ""
    }
}

function closeAllModals() {
    const modals = document.querySelectorAll(".modal-overlay.active")
    modals.forEach((modal) => {
        modal.classList.remove("active")
    })
    document.body.style.overflow = ""
}

// Close modal on overlay click
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal-overlay")) {
        e.target.classList.remove("active")
        document.body.style.overflow = ""
    }
})

// ===== Utility Functions =====
function formatCurrency(amount, currency = "INR") {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount)
}

function formatDate(dateString, options = {}) {
    const defaultOptions = {
        year: "numeric",
        month: "short",
        day: "numeric",
    }
    return new Date(dateString).toLocaleDateString("en-IN", { ...defaultOptions, ...options })
}

function formatDateTime(dateString) {
    return new Date(dateString).toLocaleString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    })
}

function getDaysUntil(dateString) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const targetDate = new Date(dateString)
    targetDate.setHours(0, 0, 0, 0)
    const diffTime = targetDate - today
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

function debounce(func, wait) {
    let timeout
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout)
            func(...args)
        }
        clearTimeout(timeout)
        timeout = setTimeout(later, wait)
    }
}

function throttle(func, limit) {
    let inThrottle
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args)
            inThrottle = true
            setTimeout(() => (inThrottle = false), limit)
        }
    }
}

// ===== API Helper Functions =====
async function apiGet(endpoint) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`)
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
        return await response.json()
    } catch (error) {
        console.error(`API GET ${endpoint} failed:`, error)
        throw error
    }
}

async function apiPost(endpoint, data) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        })
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
        return await response.json()
    } catch (error) {
        console.error(`API POST ${endpoint} failed:`, error)
        throw error
    }
}

async function apiPut(endpoint, data) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        })
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
        return await response.json()
    } catch (error) {
        console.error(`API PUT ${endpoint} failed:`, error)
        throw error
    }
}

async function apiDelete(endpoint) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: "DELETE",
        })
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
        return response.status === 204 ? null : await response.json()
    } catch (error) {
        console.error(`API DELETE ${endpoint} failed:`, error)
        throw error
    }
}

async function apiUpload(endpoint, formData) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: "POST",
            body: formData,
        })
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
        return await response.json()
    } catch (error) {
        console.error(`API Upload ${endpoint} failed:`, error)
        throw error
    }
}

// ===== Loading States =====
function showLoading(container) {
    const loadingHtml = `
        <div class="loading-spinner">
            <svg class="spinner" viewBox="0 0 50 50">
                <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="4"></circle>
            </svg>
        </div>
    `
    if (typeof container === "string") {
        container = document.querySelector(container)
    }
    if (container) {
        container.innerHTML = loadingHtml
    }
}

function hideLoading(container) {
    if (typeof container === "string") {
        container = document.querySelector(container)
    }
    const spinner = container?.querySelector(".loading-spinner")
    if (spinner) {
        spinner.remove()
    }
}

// ===== Confirmation Dialog =====
function confirmAction(message, onConfirm, onCancel) {
    const confirmed = confirm(message)
    if (confirmed && onConfirm) {
        onConfirm()
    } else if (!confirmed && onCancel) {
        onCancel()
    }
    return confirmed
}

// ===== Export for modules (if needed) =====
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        openSidebar,
        closeSidebar,
        showToast,
        openModal,
        closeModal,
        formatCurrency,
        formatDate,
        formatDateTime,
        getDaysUntil,
        apiGet,
        apiPost,
        apiPut,
        apiDelete,
        apiUpload,
        showLoading,
        hideLoading,
    }
}
