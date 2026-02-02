/**
 * Sidebar Navigation JavaScript
 * For Thymeleaf/Spring Boot Projects
 * Handles sidebar toggle, mobile menu, and navigation state
 */

;(() => {
    // DOM Elements
    var sidebar = null
    var sidebarOverlay = null
    var menuToggle = null
    var closeSidebarBtn = null

    // Initialize when DOM is ready
    document.addEventListener("DOMContentLoaded", () => {
        initSidebar()
    })

    function initSidebar() {
        // Get DOM elements
        sidebar = document.getElementById("sidebar")
        sidebarOverlay = document.getElementById("sidebarOverlay")
        menuToggle = document.getElementById("menuToggle")
        closeSidebarBtn = document.getElementById("closeSidebar")

        // Setup event listeners
        setupEventListeners()

        // Set active navigation item based on current URL
        setActiveNavItem()

        // Initialize collapsible submenus if any
        initCollapsibleMenus()
    }

    function setupEventListeners() {
        // Menu toggle button (hamburger menu)
        if (menuToggle) {
            menuToggle.addEventListener("click", (e) => {
                e.preventDefault()
                e.stopPropagation()
                openSidebar()
            })
        }

        // Close sidebar button (X button inside sidebar)
        if (closeSidebarBtn) {
            closeSidebarBtn.addEventListener("click", (e) => {
                e.preventDefault()
                closeSidebar()
            })
        }

        // Overlay click to close
        if (sidebarOverlay) {
            sidebarOverlay.addEventListener("click", () => {
                closeSidebar()
            })
        }

        // Close on Escape key
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && sidebar && sidebar.classList.contains("active")) {
                closeSidebar()
            }
        })

        // Handle window resize
        var resizeTimer
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer)
            resizeTimer = setTimeout(handleResize, 250)
        })

        // Handle navigation link clicks on mobile (close sidebar after navigation)
        var navLinks = document.querySelectorAll(".nav-link")
        for (var i = 0; i < navLinks.length; i++) {
            navLinks[i].addEventListener("click", () => {
                // Close sidebar on mobile after clicking a link
                if (window.innerWidth <= 1024) {
                    setTimeout(closeSidebar, 150)
                }
            })
        }
    }

    function openSidebar() {
        if (sidebar) {
            sidebar.classList.add("active")
        }
        if (sidebarOverlay) {
            sidebarOverlay.classList.add("active")
        }
        document.body.classList.add("sidebar-open")
        document.body.style.overflow = "hidden"

        // Focus first focusable element in sidebar for accessibility
        if (sidebar) {
            var firstFocusable = sidebar.querySelector(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
            )
            if (firstFocusable) {
                firstFocusable.focus()
            }
        }
    }

    function closeSidebar() {
        if (sidebar) {
            sidebar.classList.remove("active")
        }
        if (sidebarOverlay) {
            sidebarOverlay.classList.remove("active")
        }
        document.body.classList.remove("sidebar-open")
        document.body.style.overflow = ""

        // Return focus to menu toggle button
        if (menuToggle) {
            menuToggle.focus()
        }
    }

    function toggleSidebar() {
        if (sidebar && sidebar.classList.contains("active")) {
            closeSidebar()
        } else {
            openSidebar()
        }
    }

    function handleResize() {
        // Reset sidebar state on desktop
        if (window.innerWidth > 1024) {
            if (sidebar) {
                sidebar.classList.remove("active")
            }
            if (sidebarOverlay) {
                sidebarOverlay.classList.remove("active")
            }
            document.body.classList.remove("sidebar-open")
            document.body.style.overflow = ""
        }
    }

    function setActiveNavItem() {
        var currentPath = window.location.pathname
        var currentHash = window.location.hash
        var navItems = document.querySelectorAll(".nav-item")

        for (var i = 0; i < navItems.length; i++) {
            var item = navItems[i]
            var link = item.querySelector(".nav-link")
            if (!link) continue

            var href = link.getAttribute("href")

            // Remove existing active class
            item.classList.remove("active")

            // Check various matching conditions
            var isActive = false

            if (href) {
                // Exact match
                if (href === currentPath) {
                    isActive = true
                }
                // Hash match (for single-page sections)
                else if (href.indexOf("#") === 0 && href === currentHash) {
                    isActive = true
                }
                // Path starts with href (for nested routes)
                else if (href !== "/" && href !== "#" && currentPath.indexOf(href) === 0) {
                    isActive = true
                }
                // Home page
                else if (href === "/" && currentPath === "/") {
                    isActive = true
                }
            }

            if (isActive) {
                item.classList.add("active")

                // Expand parent submenu if this item is inside one
                var parentSubmenu = item.closest(".nav-submenu")
                if (parentSubmenu) {
                    var parentItem = parentSubmenu.closest(".nav-item.has-submenu")
                    if (parentItem) {
                        parentItem.classList.add("expanded")
                        parentSubmenu.style.maxHeight = parentSubmenu.scrollHeight + "px"
                    }
                }
            }
        }
    }

    function initCollapsibleMenus() {
        var collapsibleItems = document.querySelectorAll(".nav-item.has-submenu")

        for (var i = 0; i < collapsibleItems.length; i++) {
            ;((item) => {
                var toggle = item.querySelector(".nav-link")
                var submenu = item.querySelector(".nav-submenu")

                if (toggle && submenu) {
                    toggle.addEventListener("click", (e) => {
                        e.preventDefault()

                        var isExpanded = item.classList.contains("expanded")

                        if (isExpanded) {
                            item.classList.remove("expanded")
                            submenu.style.maxHeight = null
                        } else {
                            item.classList.add("expanded")
                            submenu.style.maxHeight = submenu.scrollHeight + "px"
                        }
                    })

                    // Set initial state based on active item
                    var hasActiveChild = submenu.querySelector(".nav-item.active")
                    if (hasActiveChild) {
                        item.classList.add("expanded")
                        submenu.style.maxHeight = submenu.scrollHeight + "px"
                    }
                }
            })(collapsibleItems[i])
        }
    }


    // Initialize logout when DOM is ready
    document.addEventListener("DOMContentLoaded", initLogout)

    // Export for External Use
    window.SidebarModule = {
        open: openSidebar,
        close: closeSidebar,
        toggle: toggleSidebar,
        setActiveNavItem: setActiveNavItem,
    }
})()
