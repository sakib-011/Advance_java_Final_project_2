/* =========================================
   SERVICE CENTER DASHBOARD JS
   (Thymeleaf-safe, NO data rendering)
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initDashboardUI();
});

/* =========================================
   INITIALIZE DASHBOARD
   ========================================= */
function initDashboardUI() {
    highlightTodayAppointments();
    attachAppointmentActions();
    animateCards();
    handleEmptyStates();
}

/* =========================================
   HIGHLIGHT TODAY'S APPOINTMENTS
   ========================================= */
function highlightTodayAppointments() {
    const items = document.querySelectorAll(".appointment-item");

    items.forEach(item => {
        item.addEventListener("mouseenter", () => {
            item.classList.add("hover");
        });

        item.addEventListener("mouseleave", () => {
            item.classList.remove("hover");
        });
    });
}

/* =========================================
   BUTTON ACTIONS (VIEW / CHECK-IN)
   ========================================= */
function attachAppointmentActions() {
    const checkinButtons = document.querySelectorAll(".btn-checkin");

    checkinButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            btn.classList.add("loading");
            btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Checking in...`;
        });
    });
}

/* =========================================
   CARD ANIMATION
   ========================================= */
function animateCards() {
    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(() => {
            card.style.transition = "all 0.4s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 100);
    });
}

/* =========================================
   EMPTY STATE HANDLING
   (Only visual tweaks, no DOM removal)
   ========================================= */
function handleEmptyStates() {
    const emptyState = document.querySelector(".empty-state");
    if (!emptyState) return;

    emptyState.classList.add("fade-in");
}
