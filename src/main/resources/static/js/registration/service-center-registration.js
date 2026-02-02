let currentStep = 1;
const totalSteps = 5;

document.addEventListener("DOMContentLoaded", () => {
    showStep(currentStep);
    initUploads();
});

document.getElementById("prevBtn").addEventListener("click", prevStep);


/* =========================
   STEP CONTROL
========================= */
function showStep(step) {
    document.querySelectorAll(".form-step").forEach(s => s.classList.remove("active"));
    document.querySelector(`.form-step[data-step="${step}"]`)?.classList.add("active");

    document.getElementById("prevBtn").style.display = step === 1 ? "none" : "inline-flex";
    document.getElementById("nextBtn").style.display = step === totalSteps ? "none" : "inline-flex";
    document.getElementById("submitBtn").style.display = step === totalSteps ? "inline-flex" : "none";

    updateProgress(step);
}

async function nextStep() {

    // STEP-1 async validation BEFORE step change
    if (currentStep === 1) {
        const ok = await validateStep1();
        if (!ok) return;
    }

    // Normal validation
    if (!validateStep(currentStep)) return;

    if (currentStep < totalSteps) {
        currentStep++;
        showStep(currentStep);
    }

    if (currentStep === totalSteps) {
        populateReview();
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
    }
}

/* =========================
   PROGRESS BAR
========================= */
function updateProgress(step) {
    const percent = ((step - 1) / (totalSteps - 1)) * 100;
    document.getElementById("progressFill").style.width = percent + "%";

    document.querySelectorAll(".step").forEach((el, i) => {
        el.classList.toggle("active", i + 1 === step);
        el.classList.toggle("completed", i + 1 < step);
    });
}

/* =========================
   VALIDATION
========================= */
function validateStep(step) {
    const stepEl = document.querySelector(`.form-step[data-step="${step}"]`);
    let valid = true;

    stepEl.querySelectorAll("input[required], select[required]").forEach(el => {
        if (!el.value) {
            showError(el, "This field is required");
            valid = false;
        } else {
            clearError(el);
        }
    });

    // Step-2 checkbox validation
    if (step === 2) {
        if (!anyChecked("servicesOffered")) {
            alert("Select at least one service");
            return false;
        }
        if (!anyChecked("workingDays")) {
            alert("Select at least one working day");
            return false;
        }
    }

    return valid;
}

function anyChecked(name) {
    return document.querySelectorAll(`input[name="${name}"]:checked`).length > 0;
}

/* =========================
   STEP-1 ASYNC VALIDATION
========================= */
async function validateStep1() {
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    // Email format
    if (!isValidEmail(email.value)) {
        showError(email, "Please enter a valid email");
        return false;
    } else {
        clearError(email);
    }

    const phoneValue = phone.value.trim();

    if (!/^(01\d{9}|\+8801\d{9})$/.test(phoneValue)) {
        showError(phone, 'Enter valid phone: 013XXXXXXXX or +88013XXXXXXXX');
        return false;
    }


    // Password length
    if (password.value.length < 8) {
        showError(password, "Password must be at least 8 characters");
        return false;
    } else {
        clearError(password);
    }

    // Password match
    if (password.value !== confirmPassword.value) {
        showError(confirmPassword, "Passwords do not match");
        return false;
    } else {
        clearError(confirmPassword);
    }

    try {
        const emailRes = await fetch(
            `http://localhost:9595/api/user/isExistByEmail?email=${encodeURIComponent(email.value)}`
        );
        const phoneRes = await fetch(
            `http://localhost:9595/api/user/isExistByPhone?phone=${encodeURIComponent(phone.value)}`
        );

        const emailExists = await emailRes.json();
        const phoneExists = await phoneRes.json();

        if (emailExists) {
            showError(email, "This email is already taken");
            return false;
        }

        if (phoneExists) {
            showError(phone, "This phone number is already taken");
            return false;
        }

    } catch (err) {
        console.error(err);
        showError(email, "Server unavailable");
        return false;
    }

    return true;
}

/* =========================
   FILE UPLOAD
========================= */
function initUploads() {
    setupUpload("licenseUpload", "licenseFile", "licensePreview");
    setupUpload("gstUpload", "gstFile", "gstPreview");
    setupUpload("shopPhotoUpload", "shopPhotos", "shopPhotoPreview", true);
}

function setupUpload(areaId, inputId, previewId, multiple = false) {
    const area = document.getElementById(areaId);
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);

    if (!area || !input) return;

    area.addEventListener("click", () => input.click());

    area.addEventListener("dragover", e => {
        e.preventDefault();
        area.classList.add("dragging");
    });

    area.addEventListener("dragleave", () => {
        area.classList.remove("dragging");
    });

    area.addEventListener("drop", e => {
        e.preventDefault();
        area.classList.remove("dragging");
        input.files = e.dataTransfer.files;
        previewFiles(input.files, preview);
    });

    input.addEventListener("change", () => {
        previewFiles(input.files, preview);
    });
}

function previewFiles(files, preview) {
    preview.innerHTML = "";

    Array.from(files).forEach(file => {
        const div = document.createElement("div");
        div.className = "file-item";

        if (file.type.startsWith("image")) {
            const img = document.createElement("img");
            img.src = URL.createObjectURL(file);
            div.appendChild(img);
        } else {
            div.textContent = file.name;
        }

        preview.appendChild(div);
    });
}

/* =========================
   REVIEW PAGE
========================= */
function populateReview() {
    setText("reviewBusinessName", getVal("businessName"));
    setText("reviewOwnerName", getVal("ownerName"));
    setText("reviewEmail", getVal("email"));
    setText("reviewPhone", getVal("phoneNumber"));
    setText("reviewAddress",
        `${getVal("address")}, ${getVal("city")}, ${getVal("state")} ${getVal("zipCode")}`
    );

    setText("reviewServices", getCheckedText("servicesOffered"));
    setText("reviewWorkingDays", getCheckedText("workingDays"));
    setText("reviewWorkingHours", `${getVal("openingTime")} - ${getVal("closingTime")}`);

    setText("reviewLicenseNumber", getVal("licenseNumber"));
    setText("reviewGstNumber", getVal("gstNumber") || "N/A");
    setText("reviewBankName", getVal("bankName"));
    setText("reviewAccountNumber", getVal("accountNumber"));
    setText("reviewIfscCode", getVal("ifscCode"));
}

/* =========================
   HELPERS
========================= */
function getVal(id) {
    return document.getElementById(id)?.value || "";
}

function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val || "-";
}

function getCheckedText(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`))
        .map(cb => cb.closest("label").innerText.trim())
        .join(", ") || "-";
}

function showError(input, message) {
    if (!input) return;

    input.classList.add("error");

    let errorEl = input.nextElementSibling;
    if (!errorEl || !errorEl.classList.contains("error-text")) {
        errorEl = document.createElement("div");
        errorEl.className = "error-text";
        input.after(errorEl);
    }

    errorEl.textContent = message;
}

function clearError(input) {
    if (!input) return;

    input.classList.remove("error");
    const errorEl = input.nextElementSibling;
    if (errorEl && errorEl.classList.contains("error-text")) {
        errorEl.remove();
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
