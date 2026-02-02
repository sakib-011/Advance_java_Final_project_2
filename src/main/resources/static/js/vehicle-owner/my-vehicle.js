/* =========================================
   MY VEHICLES PAGE - SIMPLE JS (THYMELEAF)
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ===============================
       SIDEBAR TOGGLE
       =============================== */
    const sidebar = document.getElementById("sidebar")
    const sidebarOverlay = document.getElementById("sidebarOverlay")
    const menuToggle = document.getElementById("menuToggle")
    const closeSidebar = document.getElementById("closeSidebar")

    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            sidebar.classList.add("open")
            sidebarOverlay.classList.add("active")
        })
    }

    if (closeSidebar) {
        closeSidebar.addEventListener("click", closeSidebarFn)
    }

    if (sidebarOverlay) {
        sidebarOverlay.addEventListener("click", closeSidebarFn)
    }

    function closeSidebarFn() {
        sidebar.classList.remove("open")
        sidebarOverlay.classList.remove("active")
    }

    /* ===============================
       ADD VEHICLE MODAL
       =============================== */
    const addVehicleBtn = document.getElementById("addVehicleBtn")
    const addFirstVehicleBtn = document.getElementById("first-vehicle-btn")
    const modalOverlay = document.getElementById("modalOverlay")
    const closeModalBtn = document.getElementById("closeModalBtn")
    const cancelBtn = document.getElementById("cancelBtn")
    const modalContainer = document.querySelector(".modal-container")

    if (addVehicleBtn) {
        addVehicleBtn.addEventListener("click", openModal)
    }

    if(addFirstVehicleBtn){
        addFirstVehicleBtn.addEventListener("click" , openModal);
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", closeModal)
    }

    if (cancelBtn) {
        cancelBtn.addEventListener("click", closeModal)
    }

    if (modalOverlay) {
        modalOverlay.addEventListener("click", closeModal)
    }

    if (modalContainer) {
        modalContainer.addEventListener("click", function (e) {
            e.stopPropagation()
        })
    }

    function openModal() {
        modalOverlay.classList.add("active")
        document.body.style.overflow = "hidden"
    }

    function closeModal() {
        modalOverlay.classList.remove("active")
        document.body.style.overflow = ""
    }

    /* ===============================
       EMPTY STATE CHECK
       =============================== */
    const vehiclesContainer = document.getElementById("vehiclesContainer")
    const emptyState = document.getElementById("emptyState")

    if (vehiclesContainer && emptyState) {
        if (vehiclesContainer.children.length === 0) {
            emptyState.style.display = "flex"
        }
    }

})
