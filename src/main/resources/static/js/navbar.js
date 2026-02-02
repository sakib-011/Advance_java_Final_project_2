/**
 * Navbar JavaScript
 * For Thymeleaf/Spring Boot Projects
 * Handles search, notifications, user dropdown, and mobile interactions
 */

;(() => {
    // Initialize when DOM is ready
    document.addEventListener("DOMContentLoaded", () => {
        initNavbar()
    })

    function initNavbar() {
        initSearch()
        initNotifications()
        initUserDropdown()
        initScrollBehavior()
        initKeyboardShortcuts()
    }

    // Search Functionality
    function initSearch() {
        var searchBox = document.querySelector(".search-box")
        var searchInput = searchBox ? searchBox.querySelector("input") : null
        var searchResults = document.getElementById("searchResults")

        if (!searchInput) return

        var searchTimer = null

        // Handle search input with debounce
        searchInput.addEventListener("input", (e) => {
            var query = e.target.value.trim()

            clearTimeout(searchTimer)
            searchTimer = setTimeout(() => {
                if (query.length >= 2) {
                    performSearch(query)
                } else {
                    hideSearchResults()
                }
            }, 300)
        })

        // Focus state
        searchInput.addEventListener("focus", () => {
            if (searchBox) {
                searchBox.classList.add("focused")
            }
        })

        searchInput.addEventListener("blur", () => {
            if (searchBox) {
                searchBox.classList.remove("focused")
            }
            // Delay hiding results to allow click on results
            setTimeout(hideSearchResults, 200)
        })

        // Handle Enter key
        searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault()
                var query = searchInput.value.trim()
                if (query.length > 0) {
                    navigateToSearch(query)
                }
            }

            // Escape to clear
            if (e.key === "Escape") {
                searchInput.value = ""
                searchInput.blur()
                hideSearchResults()
            }
        })
    }

    function performSearch(query) {
        var searchResults = document.getElementById("searchResults")
        if (!searchResults) return

        // Mock search results - replace with actual API call via fetch
        var results = mockSearchResults(query)

        if (results.length > 0) {
            var html = ""
            for (var i = 0; i < results.length; i++) {
                var result = results[i]
                html +=
                    '<a href="' +
                    result.url +
                    '" class="search-result-item">' +
                    '<div class="search-result-icon">' +
                    result.icon +
                    "</div>" +
                    '<div class="search-result-content">' +
                    '<span class="search-result-title">' +
                    highlightMatch(result.title, query) +
                    "</span>" +
                    '<span class="search-result-meta">' +
                    result.meta +
                    "</span>" +
                    "</div>" +
                    "</a>"
            }
            searchResults.innerHTML = html
        } else {
            searchResults.innerHTML =
                '<div class="search-no-results"><p>No results found for "' + escapeHtml(query) + '"</p></div>'
        }

        searchResults.classList.add("active")
    }

    function hideSearchResults() {
        var searchResults = document.getElementById("searchResults")
        if (searchResults) {
            searchResults.classList.remove("active")
        }
    }

    function mockSearchResults(query) {
        var allResults = [
            { title: "Dashboard", url: "/dashboard", icon: "📊", meta: "Main dashboard" },
            { title: "My Vehicles", url: "/vehicles", icon: "🚗", meta: "Vehicle management" },
            { title: "Bookings", url: "/bookings", icon: "📅", meta: "Booking management" },
            { title: "Service History", url: "/service-history", icon: "🕐", meta: "View service history" },
            { title: "Expenses", url: "/expenses", icon: "💰", meta: "Expense tracking" },
            { title: "Providers", url: "/providers", icon: "🏪", meta: "Service providers" },
            { title: "Settings", url: "/settings", icon: "⚙️", meta: "Account settings" },
            { title: "Help & Support", url: "/help", icon: "❓", meta: "Get help" },
        ]

        var lowerQuery = query.toLowerCase()
        var filtered = []

        for (var i = 0; i < allResults.length; i++) {
            var item = allResults[i]
            if (item.title.toLowerCase().indexOf(lowerQuery) !== -1 || item.meta.toLowerCase().indexOf(lowerQuery) !== -1) {
                filtered.push(item)
                if (filtered.length >= 5) break
            }
        }

        return filtered
    }

    function highlightMatch(text, query) {
        var regex = new RegExp("(" + escapeRegex(query) + ")", "gi")
        return text.replace(regex, "<mark>$1</mark>")
    }

    function navigateToSearch(query) {
        window.location.href = "/search?q=" + encodeURIComponent(query)
    }

    // Notifications
    function initNotifications() {
        var notificationBtn = document.querySelector(".notification-btn")
        var notificationsDropdown = document.getElementById("notificationsDropdown")

        if (!notificationBtn) return

        notificationBtn.addEventListener("click", (e) => {
            e.preventDefault()
            e.stopPropagation()

            // Close other dropdowns
            closeAllDropdowns()

            // Toggle notifications dropdown
            if (notificationsDropdown) {
                notificationsDropdown.classList.toggle("active")
                notificationBtn.classList.toggle("active")
            }
        })

        // Mark all as read button
        var markAllReadBtn = document.querySelector(".mark-all-read")
        if (markAllReadBtn) {
            markAllReadBtn.addEventListener("click", (e) => {
                e.preventDefault()
                markAllNotificationsRead()
            })
        }

        // Individual notification items
        var notificationItems = document.querySelectorAll(".notification-item")
        for (var i = 0; i < notificationItems.length; i++) {
            notificationItems[i].addEventListener("click", function () {
                markNotificationRead(this)
            })
        }

        // Close dropdown when clicking outside
        document.addEventListener("click", (e) => {
            if (
                notificationsDropdown &&
                notificationsDropdown.classList.contains("active") &&
                !notificationsDropdown.contains(e.target) &&
                !notificationBtn.contains(e.target)
            ) {
                notificationsDropdown.classList.remove("active")
                notificationBtn.classList.remove("active")
            }
        })
    }

    function markAllNotificationsRead() {
        var unreadItems = document.querySelectorAll(".notification-item.unread")
        for (var i = 0; i < unreadItems.length; i++) {
            unreadItems[i].classList.remove("unread")
        }
        updateNotificationBadge()
    }

    function markNotificationRead(item) {
        item.classList.remove("unread")
        updateNotificationBadge()
    }

    function updateNotificationBadge() {
        var badge = document.querySelector(".notification-badge")
        var unreadCount = document.querySelectorAll(".notification-item.unread").length

        if (badge) {
            if (unreadCount > 0) {
                badge.textContent = unreadCount > 9 ? "9+" : unreadCount
                badge.style.display = "flex"
            } else {
                badge.style.display = "none"
            }
        }
    }

    // User Dropdown
    function initUserDropdown() {
        var userBtn = document.querySelector(".header-user")
        var userDropdown = document.getElementById("userDropdown")

        if (!userBtn || !userDropdown) return

        userBtn.addEventListener("click", (e) => {
            e.preventDefault()
            e.stopPropagation()

            // Close other dropdowns
            closeAllDropdowns()

            // Toggle user dropdown
            userDropdown.classList.toggle("active")
            userBtn.classList.toggle("active")
        })

        // Close dropdown when clicking outside
        document.addEventListener("click", (e) => {
            if (
                userDropdown &&
                userDropdown.classList.contains("active") &&
                !userDropdown.contains(e.target) &&
                !userBtn.contains(e.target)
            ) {
                userDropdown.classList.remove("active")
                userBtn.classList.remove("active")
            }
        })
    }

    function closeAllDropdowns() {
        var dropdowns = document.querySelectorAll(
            ".notifications-dropdown.active, .user-dropdown.active, .search-results.active",
        )
        var activeButtons = document.querySelectorAll(".notification-btn.active, .header-user.active")

        for (var i = 0; i < dropdowns.length; i++) {
            dropdowns[i].classList.remove("active")
        }

        for (var j = 0; j < activeButtons.length; j++) {
            activeButtons[j].classList.remove("active")
        }
    }

    // Scroll Behavior
    function initScrollBehavior() {
        var header = document.querySelector(".header")
        if (!header) return

        var lastScroll = 0
        var scrollThreshold = 10
        var ticking = false

        window.addEventListener("scroll", () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    var currentScroll = window.pageYOffset

                    if (currentScroll > scrollThreshold) {
                        header.classList.add("scrolled")
                    } else {
                        header.classList.remove("scrolled")
                    }

                    lastScroll = currentScroll
                    ticking = false
                })
                ticking = true
            }
        })
    }

    // Keyboard Shortcuts
    function initKeyboardShortcuts() {
        document.addEventListener("keydown", (e) => {
            // Ctrl/Cmd + K to focus search
            if ((e.ctrlKey || e.metaKey) && e.key === "k") {
                e.preventDefault()
                var searchInput = document.querySelector(".search-box input")
                if (searchInput) {
                    searchInput.focus()
                    searchInput.select()
                }
            }

            // Escape to close all dropdowns
            if (e.key === "Escape") {
                closeAllDropdowns()
            }
        })
    }

    // Utility Functions
    function escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function escapeHtml(text) {
        var div = document.createElement("div")
        div.textContent = text
        return div.innerHTML
    }

    // Export for External Use
    window.NavbarModule = {
        closeAllDropdowns: closeAllDropdowns,
        updateNotificationBadge: updateNotificationBadge,
        performSearch: performSearch,
    }
})()
