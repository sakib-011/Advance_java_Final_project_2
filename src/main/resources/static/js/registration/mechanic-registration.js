// ================== HELPERS ==================
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, message) {
    if (!input) return;
    input.classList.add('error');

    let errorMsg = input.parentElement.querySelector('.error-message');
    if (!errorMsg) {
        errorMsg = document.createElement('span');
        errorMsg.className = 'error-message';
        input.parentElement.appendChild(errorMsg);
    }
    errorMsg.textContent = message;
}

function clearError(input) {
    if (!input) return;
    input.classList.remove('error');
    const errorMsg = input.parentElement.querySelector('.error-message');
    if (errorMsg) errorMsg.remove();
}

// ================== STEP 1 VALIDATION ==================
async function validateStep1() {
    const email = document.getElementById('email');
    const phone = document.getElementById('phoneNumber');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');

    if (!email || !phone || !password || !confirmPassword) {
        console.error('Step 1 elements missing');
        return false;
    }

    [email, phone, password, confirmPassword].forEach(clearError);

    if (!email.value.trim() || !isValidEmail(email.value)) {
        showError(email, 'Invalid email address');
        return false;
    }

    if (!/^(01\d{9}|\+8801\d{9})$/.test(phone.value.trim())) {
        showError(phone, 'Enter valid phone number');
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

        if (await emailRes.json()) {
            showError(email, 'Email already exists');
            return false;
        }
        if (await phoneRes.json()) {
            showError(phone, 'Phone already exists');
            return false;
        }
    } catch {
        showError(email, 'Server error');
        return false;
    }

    return true;
}

// ================== MAIN SCRIPT ==================
document.addEventListener('DOMContentLoaded', () => {

    const steps = document.querySelectorAll('.form-step');
    const progressFill = document.getElementById('progressFill');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const submitBtn = document.getElementById('submitBtn');

    let currentStep = 1;
    const totalSteps = 5;

    updateProgress();

    nextBtn.addEventListener('click', async () => {
        if (await validateStep(currentStep)) {
            currentStep++;
            updateProgress();
            updateReview();
        }
    });

    prevBtn.addEventListener('click', () => {
        currentStep--;
        updateProgress();
    });

    async function validateStep(step) {
        const stepEl = document.querySelector(`.form-step[data-step="${step}"]`);
        if (!stepEl) return false;

        let valid = true;
        stepEl.querySelectorAll('[required]').forEach(input => {
            if (!input.value?.trim()) {
                showError(input, 'Required field');
                valid = false;
            } else {
                clearError(input);
            }
        });

        if (!valid) return false;

        if (step === 1) return await validateStep1();

        if (step === 3) {
            const checked = stepEl.querySelectorAll('input[type="checkbox"]:checked');
            if (!checked.length) {
                alert('Select at least one vehicle type');
                return false;
            }
        }

        if (step === 5) {
            if (!document.getElementById('agreeTerms')?.checked ||
                !document.getElementById('agreeAccuracy')?.checked) {
                alert('Please accept required agreements');
                return false;
            }
        }

        return true;
    }

    function updateProgress() {
        progressFill.style.width =
            ((currentStep - 1) / (totalSteps - 1)) * 100 + '%';

        steps.forEach((step, i) => {
            step.classList.toggle('active', i + 1 === currentStep);
        });

        prevBtn.style.display = currentStep === 1 ? 'none' : 'flex';
        nextBtn.style.display = currentStep === totalSteps ? 'none' : 'flex';
        submitBtn.style.display = currentStep === totalSteps ? 'flex' : 'none';

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ================== FIXED REVIEW PREVIEW ==================
    function updateReview() {
        if (currentStep !== 5) return;

        document.getElementById('reviewEmail').textContent =
            document.getElementById('email')?.value || '-';

        document.getElementById('reviewPhone').textContent =
            document.getElementById('phoneNumber')?.value || '-';

        document.getElementById('reviewName').textContent =
            `${document.getElementById('firstName')?.value || ''} ${document.getElementById('lastName')?.value || ''}`.trim() || '-';

        document.getElementById('reviewAddress').textContent =
            document.getElementById('address')?.value || '-';

        document.getElementById('reviewNID').textContent =
            document.getElementById('nid')?.value || '-';

        document.getElementById('reviewExperience').textContent =
            document.getElementById('experience')?.selectedOptions[0]?.text || '-';

        document.getElementById('reviewSpecialization').textContent =
            document.getElementById('specialization')?.selectedOptions[0]?.text || '-';

        document.getElementById('reviewServiceArea').textContent =
            document.getElementById('serviceArea')?.value || '-';

        previewImage('profilePhoto', 'profile-preview');
        previewImage('nidPhoto', 'nid-preview');
    }

    // ================== IMAGE PREVIEW (FIX ONLY) ==================
    function previewImage(inputId, previewId) {
        const input = document.getElementById(inputId);
        if (!input || !input.files || !input.files[0]) return;

        let img = document.getElementById(previewId);
        if (!img) {
            img = document.createElement('img');
            img.id = previewId;
            img.style.maxWidth = '120px';
            img.style.borderRadius = '8px';
            img.style.marginTop = '10px';
            document.querySelector('.verification-section').appendChild(img);
        }
        img.src = URL.createObjectURL(input.files[0]);
    }

    // ================== FILE NAME PREVIEW ==================
    function bindFileNamePreview(inputId, labelId) {
        const input = document.getElementById(inputId);
        const label = document.getElementById(labelId);
        if (!input || !label) return;

        input.addEventListener('change', () => {
            if (!input.files.length) {
                label.textContent = '';
                label.style.display = 'none';
                return;
            }
            label.textContent = input.multiple
                ? `${input.files.length} file(s) selected`
                : input.files[0].name;
            label.style.display = 'block';
        });
    }

    bindFileNamePreview('nidPhoto', 'nidFileName');
    bindFileNamePreview('profilePhoto', 'profileFileName');
    bindFileNamePreview('tradeLicense', 'licenseFileName');
    bindFileNamePreview('certifications', 'certFileName');

});
