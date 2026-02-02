/* ============================
   DRIVER REGISTRATION FORM
============================ */

let currentStep = 1;
const totalSteps = 3;

document.addEventListener('DOMContentLoaded', () => {
    showStep(currentStep);
    setupFileUploads();
    setupInputFormatting();

    const form = document.getElementById('driverRegistrationForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
});

/* ============================
   STEP CONTROL
============================ */

function showStep(step) {
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.querySelector(`.form-step[data-step="${step}"]`)?.classList.add('active');

    document.querySelectorAll('.step').forEach((el, i) => {
        el.classList.toggle('active', i + 1 === step);
        el.classList.toggle('completed', i + 1 < step);
    });
}

async function nextStep() {
    const valid = await validateStep(currentStep);
    if (!valid) return;

    if (currentStep < totalSteps) {
        currentStep++;
        showStep(currentStep);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

/* ============================
   STEP VALIDATION
============================ */

async function validateStep(step) {
    const stepEl = document.querySelector(`.form-step[data-step="${step}"]`);
    let valid = true;

    stepEl.querySelectorAll('input[required], select[required], textarea[required]').forEach(input => {
        if (input.type === 'file') return;

        if (!input.value.trim()) {
            showError(input, 'This field is required');
            valid = false;
        } else {
            removeError(input);
        }
    });

    if (!valid) return false;

    // Step 1 async validation
    if (step === 1) {
        return await validateStep1();
    }

    // Step 3 file validation
    if (step === 3) {
        const requiredFiles = ['licenseFront', 'licenseBack', 'profilePhoto'];
        requiredFiles.forEach(id => {
            const input = document.getElementById(id);
            if (!input || !input.files.length) {
                showError(input.closest('.upload-group'), 'Please upload this document');
                valid = false;
            }
        });
    }

    return valid;
}

/* ============================
   STEP 1 API VALIDATION
============================ */

async function validateStep1() {
    const email = document.querySelector('input[type="email"]');
    const phone = document.getElementById('phoneNumber');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');

    removeError(email);
    removeError(phone);
    removeError(password);
    removeError(confirmPassword);



    if (!validateEmail(email.value)) {
        showError(email, 'Invalid email address');
        return false;
    }

    const phoneValue = phone.value.trim();

    if (!/^(01\d{9}|\+8801\d{9})$/.test(phoneValue)) {
        showError(phone, 'Enter valid phone: 013XXXXXXXX or +88013XXXXXXXX');
        return false;
    }


    if (password.value.length < 8) {
        showError(password, 'Minimum 8 characters required');
        return false;
    }

    if (password.value !== confirmPassword.value) {
        showError(confirmPassword, 'Passwords do not match');
        return false;
    }

    try {
        const [emailRes, phoneRes] = await Promise.all([
            fetch(`http://localhost:9595/api/user/isExistByEmail?email=${encodeURIComponent(email.value)}`),
            fetch(`http://localhost:9595/api/user/isExistByPhone?phone=${encodeURIComponent(phone.value)}`)
        ]);

        if (!emailRes.ok || !phoneRes.ok) {
            throw new Error('Server error');
        }

        const emailExists = await emailRes.json();
        const phoneExists = await phoneRes.json();

        if (emailExists) {
            showError(email, 'Email already exists');
            return false;
        }

        if (phoneExists) {
            showError(phone, 'Phone number already exists');
            return false;
        }

    } catch (err) {
        console.error(err);
        showError(email, 'Server unavailable (CORS / Backend issue)');
        return false;
    }

    return true;
}

/* ============================
   ERROR HANDLING
============================ */

function showError(input, message) {
    if (!input) return;

    removeError(input);
    const div = document.createElement('div');
    div.className = 'error-message';
    div.style.color = '#ef4444';
    div.style.fontSize = '13px';
    div.style.marginTop = '6px';
    div.textContent = message;

    input.parentElement?.appendChild(div);
}

function removeError(input) {
    if (!input || !input.parentElement) return;
    input.parentElement.querySelector('.error-message')?.remove();
}

/* ============================
   VALIDATORS
============================ */

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ============================
   FILE UPLOADS
============================ */

function setupFileUploads() {
    document.querySelectorAll('.upload-box').forEach(box => {
        const input = box.querySelector('input[type="file"]');
        const placeholder = box.querySelector('.upload-placeholder');

        box.addEventListener('click', () => input.click());

        input.addEventListener('change', () => {
            if (!input.files || !input.files.length) return;

            const file = input.files[0];

            // Clear old preview
            placeholder.innerHTML = '';

            // File icon
            const icon = document.createElement('div');
            icon.innerHTML = `
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                          stroke="currentColor" stroke-width="2"/>
                    <path d="M14 2v6h6" stroke="currentColor" stroke-width="2"/>
                </svg>
            `;

            // File name
            const fileName = document.createElement('p');
            fileName.textContent = file.name;
            fileName.style.fontSize = '14px';
            fileName.style.marginTop = '8px';
            fileName.style.wordBreak = 'break-all';

            placeholder.appendChild(icon);
            placeholder.appendChild(fileName);

            box.style.borderColor = '#10b981';
            removeError(input.closest('.upload-group'));
        });
    });
}

/* ============================
   INPUT FORMATTING
============================ */

function setupInputFormatting() {
    document.querySelectorAll('input[type="tel"]').forEach(input => {
        input.addEventListener('input', e => {
            e.target.value = e.target.value.replace(/[^\d+]/g, '');
        });
    });
}

/* ============================
   FORM SUBMIT
============================ */

function handleFormSubmit(e) {
    if (!document.getElementById('terms')?.checked) {
        alert('Accept Terms & Conditions');
        e.preventDefault();
        return false;
    }

    if (!document.getElementById('dataAccuracy')?.checked) {
        alert('Confirm data accuracy');
        e.preventDefault();
        return false;
    }

    return true;
}
