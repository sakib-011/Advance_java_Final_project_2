/**
 * Vehicle Owner Dashboard JS
 * SIMPLE + THYMELEAF SAFE
 * Only handles UI interactions & navigation
 */

(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", init);

    function init() {
        initVehicleCards();
        initAddVehicleModal();
        initDriverModal();
        initDriverSearchModal();

        console.log("Vehicle Owner Dashboard JS loaded");
    }

    /* ==========================
       VEHICLE CARD CLICK
    ========================== */
    function initVehicleCards() {
        document.querySelectorAll(".vehicle-card").forEach(card => {
            card.style.cursor = "pointer";
            card.addEventListener("click", () => {
                const id = card.dataset.vehicleId;
                if (id) {
                    window.location.href = `/vehicle-owner/vehicles/${id}`;
                }
            });
        });
    }

    /* ==========================
       ADD VEHICLE MODAL
    ========================== */
    function initAddVehicleModal() {
        const modal = document.getElementById("modalOverlay");
        const openBtn = document.querySelector(".vehicles-section .btn-primary");
        const closeBtn = document.getElementById("closeModalBtn");
        const cancelBtn = document.getElementById("cancelBtn");

        if (!modal) return;

        openBtn?.addEventListener("click", e => {
            e.preventDefault();
            modal.classList.add("active");
        });

        closeBtn?.addEventListener("click", () => modal.classList.remove("active"));
        cancelBtn?.addEventListener("click", () => modal.classList.remove("active"));

        modal.addEventListener("click", e => {
            if (e.target === modal) modal.classList.remove("active");
        });

        document.addEventListener("keydown", e => {
            if (e.key === "Escape") modal.classList.remove("active");
        });
    }

    /* ==========================
       DRIVER MODAL
    ========================== */
    function initDriverModal() {
        const modal = document.getElementById("driverModal");
        const openBtn = document.getElementById("add-driver");
        const closeBtn = document.getElementById("closeModal");
        const cancelBtn = modal?.querySelector(".btn-secondary");

        if (!modal) return;

        openBtn?.addEventListener("click", () => modal.classList.add("active"));
        closeBtn?.addEventListener("click", () => modal.classList.remove("active"));
        cancelBtn?.addEventListener("click", () => modal.classList.remove("active"));
    }

    /* ==========================
     DRIVER SEARCH MODAL JS
  ========================== */

    /**
     * Initialize Driver Search Modal
     * Fetch driver by username and update preview card
     */
    function initDriverSearchModal() {
        // DOM Elements
        const addDriverBtn = document.getElementById('add-driver');
        const driverModal = document.getElementById('driverModal');
        const closeModalBtn = document.querySelector('#driverModal #closeModal');
        const cancelBtn = document.querySelector('#driverModal #cancelBtn');
        const searchBtn = document.getElementById('searchBtn');
        const addBtn = document.querySelector('#driverModal #addBtn');
        const driverUsername = document.getElementById('driverUsername');
        const driverPreview = document.getElementById('driverPreview');
        const notFound = document.getElementById('notFound');

        // Debounce timer
        let timeoutId;

        // Open modal
        if (addDriverBtn) {
            addDriverBtn.addEventListener('click', (e) => {
                e.preventDefault();
                driverModal.classList.add('active');
                if (driverUsername) {
                    driverUsername.focus();
                }
            });
        }

        // Close modal function
        const closeDriverModal = () => {
            driverModal.classList.remove('active');
            resetDriverModal();
        };

        // Close modal event listeners
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', (e) => {
                e.preventDefault();
                closeDriverModal();
            });
        }

        if (cancelBtn) {
            cancelBtn.addEventListener('click', (e) => {
                e.preventDefault();
                closeDriverModal();
            });
        }

        // Close modal when clicking outside
        if (driverModal) {
            driverModal.addEventListener('click', (e) => {
                if (e.target === driverModal) {
                    closeDriverModal();
                }
            });
        }

        // Search driver function
        const searchDriver = () => {
            const term = driverUsername.value.trim();

            if (!term) {
                driverPreview.style.display = 'none';
                notFound.style.display = 'none';
                if (addBtn) addBtn.disabled = true;
                return;
            }

            // Add loading state
            if (searchBtn) {
                searchBtn.classList.add('loading');
                searchBtn.disabled = true;
            }

            // Fetch driver info from backend
            fetch(`http://localhost:9595/api/vehicle-driver/findBy?username=${encodeURIComponent(term)}`)
                .then(response => {
                    if (!response.ok) throw new Error("Driver not found");
                    return response.json();
                })
                .then(driver => {
                    // Fill driver info into modal
                    const nameElement = document.getElementById("driverName");
                    const emailElement = document.getElementById("driverEmail");
                    const phoneNumberElement = document.getElementById("driverPhoneNumber");
                    const addDriverIds = document.getElementById("addDriverIds");

                    if (nameElement) {
                        nameElement.textContent = driver.firstName + " " + driver.lastName;
                    }

                    if (emailElement) {
                        emailElement.textContent = driver.email || "";
                    }

                    // Set the hidden input value for form submission
                    const driverIdInput = document.getElementById("addDriverId");
                    if (driverIdInput) {
                        driverIdInput.value = driver.id;
                        console.log("Driver ID set to:", driver.id);
                    }

                    if(phoneNumberElement){
                        phoneNumberElement.textContent = driver.phoneNumber || "";
                    }

                    // Show preview, hide not found
                    driverPreview.style.display = "block";
                    notFound.style.display = "none";

                    // Enable add button
                    if (addBtn) addBtn.disabled = false;

                    // Remove loading state
                    if (searchBtn) {
                        searchBtn.classList.remove('loading');
                        searchBtn.disabled = false;
                    }
                })
                .catch((error) => {
                    console.error('Driver search error:', error);

                    // Show "not found" if AJAX fails or driver doesn't exist
                    driverPreview.style.display = "none";
                    notFound.style.display = "block";

                    // Disable add button
                    if (addBtn) addBtn.disabled = true;

                    // Remove loading state
                    if (searchBtn) {
                        searchBtn.classList.remove('loading');
                        searchBtn.disabled = false;
                    }
                });
        };

        // Live search with debounce on input
        if (driverUsername) {
            driverUsername.addEventListener("input", (e) => {
                const term = e.target.value.trim();

                // Hide results initially
                driverPreview.style.display = "none";
                notFound.style.display = "none";
                if (addBtn) addBtn.disabled = true;

                // Clear previous debounce
                clearTimeout(timeoutId);

                if (!term) return; // do nothing for empty input

                // Debounce 500ms
                timeoutId = setTimeout(() => {
                    searchDriver();
                }, 1500);
            });

            // Search on Enter key
            driverUsername.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    clearTimeout(timeoutId);
                    searchDriver();
                }
            });
        }

        // Search button click
        if (searchBtn) {
            searchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                clearTimeout(timeoutId);
                searchDriver();
            });
        }

        // // Add driver function
        // if (addBtn) {
        //     addBtn.addEventListener('click', (e) => {
        //         e.preventDefault();
        //
        //         const term = driverUsername.value.trim();
        //
        //         if (!term) {
        //             alert('Please enter a driver username');
        //             return;
        //         }
        //
        //         const driverName = document.getElementById("driverName")?.textContent || "Driver";
        //
        //         closeDriverModal();
        //     });
        // }

        // Reset modal function
        function resetDriverModal() {
            if (driverUsername) {
                driverUsername.value = '';
            }
            if (driverPreview) {
                driverPreview.style.display = 'none';
            }
            if (notFound) {
                notFound.style.display = 'none';
            }
            if (addBtn) {
                addBtn.disabled = true;
            }
            clearTimeout(timeoutId);
        }

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && driverModal && driverModal.classList.contains('active')) {
                closeDriverModal();
            }
        });
    }

    /* ==========================
       GLOBAL NAVIGATION (USED BY HTML)
    ========================== */
    window.findProviders = () => location.href = "/vehicle-owner/providers";
    window.addExpense = () => location.href = "/vehicle-owner/expenses/add";
    window.getHelp = () => location.href = "/help";
})();