(function () {
    "use strict";

    let currentStep = 1;
    const totalSteps = 4;

    document.addEventListener("DOMContentLoaded", init);

    /* =========================
       INIT
    ========================= */
    function init() {
        showStep();
        bindEvents();
        setupPasswordStrength();
    }

    function bindEvents() {
        document.getElementById("nextBtn")?.addEventListener("click", nextStep);
        document.getElementById("prevBtn")?.addEventListener("click", prevStep);
    }

    /* =========================
       STEP NAVIGATION
    ========================= */
    async function nextStep() {
        if (!(await validateCurrentStep())) return;

        if (currentStep < totalSteps) {
            currentStep++;
            showStep();

            if (currentStep === totalSteps) {
                populateReview();
            }
        }
    }

    function prevStep() {
        if (currentStep > 1) {
            currentStep--;
            showStep();
        }
    }

    function showStep() {
        document.querySelectorAll(".form-step").forEach(step =>
            step.classList.remove("active")
        );

        document
            .querySelector(`.form-step[data-step="${currentStep}"]`)
            ?.classList.add("active");

        document.getElementById("prevBtn").style.display =
            currentStep === 1 ? "none" : "inline-flex";

        document.getElementById("nextBtn").style.display =
            currentStep === totalSteps ? "none" : "inline-flex";

        document.getElementById("submitBtn").style.display =
            currentStep === totalSteps ? "inline-flex" : "none";

        updateProgress();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    /* =========================
       PROGRESS BAR
    ========================= */
    function updateProgress() {
        const percent = ((currentStep - 1) / (totalSteps - 1)) * 100;
        document.getElementById("progressFill").style.width = percent + "%";

        document.querySelectorAll(".progress-steps .step").forEach((step, i) => {
            step.classList.remove("active", "completed");
            if (i + 1 < currentStep) step.classList.add("completed");
            if (i + 1 === currentStep) step.classList.add("active");
        });
    }

    /* =========================
       VALIDATION
    ========================= */
    async function validateCurrentStep() {
        let valid = true;

        const stepEl = document.querySelector(
            `.form-step[data-step="${currentStep}"]`
        );

        stepEl
            .querySelectorAll("input[required], select[required]")
            .forEach(input => {
                clearError(input);
                if (!input.value.trim()) {
                    showError(input, "This field is required");
                    valid = false;
                }
            });

        if (!valid) return false;

        if (currentStep === 1) return await validateStep1();

        return true;
    }

    /* =========================
       STEP 1 VALIDATION (FETCH)
    ========================= */
    async function validateStep1() {
        const email = document.querySelector('input[type="email"]');
        const phone = document.getElementById("phoneNumber");
        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirmPassword");

        // Email format
        if (!isValidEmail(email.value)) {
            showError(email, "Enter a valid email address");
            return false;
        }

        // Phone: 11 or 14 digits only
        if (!/^(01\d{9}|\+8801\d{9})$/.test(phone.value.trim())) {
            showError(phone, "Use 013XXXXXXXX or +88013XXXXXXXX");
            return false;
        }

        // Password rules
        if (password.value.length < 8) {
            showError(password, "Password must be at least 8 characters");
            return false;
        }

        if (password.value !== confirmPassword.value) {
            showError(confirmPassword, "Passwords do not match");
            return false;
        }

        // 🔥 BACKEND CHECK
        try {
            const emailRes = await fetch(
                `http://localhost:9595/api/user/isExistByEmail?email=${encodeURIComponent(email.value)}`
            );

            const phoneRes = await fetch(
                `http://localhost:9595/api/user/isExistByPhone?phone=${encodeURIComponent(phone.value)}`
            );

            if (!emailRes.ok || !phoneRes.ok) {
                throw new Error("Server error");
            }

            const emailExists = await emailRes.json();
            const phoneExists = await phoneRes.json();

            if (emailExists) {
                showError(email, "Email already exists");
                return false;
            }

            if (phoneExists) {
                showError(phone, "Phone number already exists");
                return false;
            }

        } catch (err) {
            console.error(err);
            alert("Server unavailable. Please try again later.");
            return false;
        }

        return true;
    }

    /* =========================
       REVIEW PAGE
    ========================= */
    function populateReview() {
        document.getElementById("reviewEmail").textContent =
            document.querySelector('input[type="email"]').value;

        document.getElementById("reviewPhone").textContent =
            document.getElementById("phoneNumber").value;

        document.getElementById("reviewName").textContent =
            document.querySelector('input[name="firstName"]').value +
            " " +
            document.querySelector('input[name="lastName"]').value;

        document.getElementById("reviewAddress").textContent =
            document.querySelector('input[name="address"]').value;

        document.getElementById("reviewVehicleReg").textContent =
            document.querySelector('input[name="vehicleRegistrationNumber"]').value || "-";

        document.getElementById("reviewVehicleModel").textContent =
            document.querySelector('input[name="vehicleModel"]').value || "-";
    }

    /* =========================
       HELPERS
    ========================= */
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showError(input, message) {
        input.style.borderColor = "red";
        const group = input.closest(".form-group");

        let error = group.querySelector(".error-message");
        if (!error) {
            error = document.createElement("div");
            error.className = "error-message";
            group.appendChild(error);
        }
        error.textContent = message;
    }

    function clearError(input) {
        input.style.borderColor = "";
        input.closest(".form-group")
            ?.querySelector(".error-message")
            ?.remove();
    }

    /* =========================
       PASSWORD STRENGTH
    ========================= */
    function setupPasswordStrength() {
        const password = document.getElementById("password");
        const bar = document.querySelector(".strength-bar");

        if (!password || !bar) return;

        password.addEventListener("input", () => {
            let score = 0;
            if (password.value.length >= 8) score++;
            if (/[A-Z]/.test(password.value)) score++;
            if (/[0-9]/.test(password.value)) score++;
            if (/[^a-zA-Z0-9]/.test(password.value)) score++;

            bar.className =
                "strength-bar " +
                (score <= 1 ? "weak" : score === 2 ? "medium" : "strong");
        });
    }

})();
