// Organization Registration - JavaScript
// Multi-step form with validation

(function() {
    'use strict';

    let currentStep = 1;
    const totalSteps = 4;

    document.addEventListener('DOMContentLoaded', function() {
        console.log('Organization Registration Initialized');

        initializeForm();
        setupEventListeners();
        setupPasswordFeatures();
    });

    // ===========================
    // Initialize
    // ===========================
    function initializeForm() {
        updateProgressBar();
        updateStepIndicators();
    }

    // ===========================
    // Event Listeners
    // ===========================
    function setupEventListeners() {
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        const submitBtn = document.getElementById('submitBtn');
        const form = document.getElementById('orgRegistrationForm');

        if (nextBtn) {
            nextBtn.addEventListener('click', handleNext);
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', handlePrevious);
        }

        if (form) {
            form.addEventListener('submit', handleSubmit);
        }

        // Real-time validation
        const inputs = document.querySelectorAll('.input-wrapper input, .input-wrapper select, .input-wrapper textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateInput);

            // For select fields, also validate on change
            if (input.tagName === 'SELECT') {
                input.addEventListener('change', function() {
                    if (this.value) {
                        clearInputError(this);
                    }
                });
            }
        });

        // Password toggle
        const toggleButtons = document.querySelectorAll('.toggle-btn');
        toggleButtons.forEach(btn => {
            btn.addEventListener('click', togglePassword);
        });
    }

    // ===========================
    // Navigation
    // ===========================
    function handleNext() {
        if (validateStep()) {
            saveStepData();

            if (currentStep < totalSteps) {
                currentStep++;
                updateFormDisplay();

                if (currentStep === totalSteps) {
                    populateReview();
                }
            }
        }
    }

    function handlePrevious() {
        if (currentStep > 1) {
            currentStep--;
            updateFormDisplay();
        }
    }

    function updateFormDisplay() {
        // Hide all steps
        const steps = document.querySelectorAll('.form-step');
        steps.forEach(step => step.classList.remove('active'));

        // Show current step
        const currentStepEl = document.querySelector(`.form-step[data-step="${currentStep}"]`);
        if (currentStepEl) {
            currentStepEl.classList.add('active');
        }

        // Update buttons
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        const submitBtn = document.getElementById('submitBtn');

        prevBtn.style.display = currentStep === 1 ? 'none' : 'flex';
        nextBtn.style.display = currentStep === totalSteps ? 'none' : 'flex';
        submitBtn.style.display = currentStep === totalSteps ? 'flex' : 'none';

        // Update progress
        updateProgressBar();
        updateStepIndicators();

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ===========================
    // Progress
    // ===========================
    function updateProgressBar() {
        const progressFill = document.getElementById('progressFill');
        const percentage = (currentStep / totalSteps) * 100;

        if (progressFill) {
            progressFill.style.width = `${percentage}%`;
        }
    }

    function updateStepIndicators() {
        const stepEls = document.querySelectorAll('.steps-indicator .step');

        stepEls.forEach((stepEl, index) => {
            const stepNumber = index + 1;

            stepEl.classList.remove('active', 'completed');

            if (stepNumber < currentStep) {
                stepEl.classList.add('completed');
            } else if (stepNumber === currentStep) {
                stepEl.classList.add('active');
            }
        });
    }

    // ===========================
    // Validation
    // ===========================
    function validateStep() {
        const currentStepEl = document.querySelector(`.form-step[data-step="${currentStep}"]`);
        const requiredInputs = currentStepEl.querySelectorAll('[required]');
        let isValid = true;

        requiredInputs.forEach(input => {
            clearInputError(input);

            if (!input.value || input.value.trim() === '') {
                showInputError(input, 'This field is required');
                isValid = false;
            }
        });

        // Step-specific validation
        if (currentStep === 2 && isValid) {
            isValid = validateAdminDetails() && isValid;
        }

        return isValid;
    }

    function validateAdminDetails() {
        const email = document.querySelector('.form-step[data-step="2"] input[type="email"]');
        const password = document.getElementById('orgPassword');
        const confirmPassword = document.getElementById('orgConfirmPassword');
        let isValid = true;

        // Email validation
        if (email && !isValidEmail(email.value)) {
            showInputError(email, 'Please enter a valid email address');
            isValid = false;
        }

        // Password validation
        if (password) {
            if (password.value.length < 8) {
                showInputError(password, 'Password must be at least 8 characters');
                isValid = false;
            }
        }

        // Password match
        if (password && confirmPassword) {
            if (password.value !== confirmPassword.value) {
                showInputError(confirmPassword, 'Passwords do not match');
                isValid = false;
            }
        }

        return isValid;
    }

    function validateInput(e) {
        const input = e.target;

        if (input.hasAttribute('required')) {
            if (!input.value || input.value.trim() === '') {
                showInputError(input, 'This field is required');
            } else if (input.type === 'email' && !isValidEmail(input.value)) {
                showInputError(input, 'Please enter a valid email');
            } else {
                clearInputError(input);
            }
        }
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showInputError(input, message) {
        input.style.borderColor = 'var(--danger)';
        input.style.background = 'rgba(239, 68, 68, 0.05)';

        const fieldGroup = input.closest('.field-group');
        if (!fieldGroup) return;

        // Remove existing error
        const existingError = fieldGroup.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Add new error
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                <path d="M12 8v4M12 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <span>${message}</span>
        `;

        fieldGroup.appendChild(errorDiv);
    }

    function clearInputError(input) {
        input.style.borderColor = '';
        input.style.background = '';

        const fieldGroup = input.closest('.field-group');
        if (fieldGroup) {
            const errorMessage = fieldGroup.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.remove();
            }
        }
    }

    // ===========================
    // Save Step Data
    // ===========================
    function saveStepData() {
        // Data is saved in the form itself, no need to store separately
        console.log('Step data saved');
    }

    // ===========================
    // Review Section
    // ===========================
    function populateReview() {
        const step1 = document.querySelector('.form-step[data-step="1"]');
        const step2 = document.querySelector('.form-step[data-step="2"]');
        const step3 = document.querySelector('.form-step[data-step="3"]');

        // Company info
        const companyName = step1.querySelectorAll('input')[0]?.value || '-';
        const companyEmail = step1.querySelector('input[type="email"]')?.value || '-';
        const address = step1.querySelectorAll('input[type="text"]')[2]?.value || '';
        const city = step1.querySelectorAll('input[type="text"]')[3]?.value || '';

        document.getElementById('reviewCompanyName').textContent = companyName;
        document.getElementById('reviewCompanyEmail').textContent = companyEmail;
        document.getElementById('reviewAddress').textContent = `${address}, ${city}`.trim() || '-';

        // Admin info
        const firstName = step2.querySelectorAll('input[type="text"]')[0]?.value || '';
        const lastName = step2.querySelectorAll('input[type="text"]')[1]?.value || '';
        const jobTitle = step2.querySelectorAll('input[type="text"]')[2]?.value || '-';
        const adminEmail = step2.querySelector('input[type="email"]')?.value || '-';

        document.getElementById('reviewAdminName').textContent = `${firstName} ${lastName}`.trim() || '-';
        document.getElementById('reviewJobTitle').textContent = jobTitle;
        document.getElementById('reviewAdminEmail').textContent = adminEmail;

        // Fleet info
        const vehicles = step3.querySelector('select')?.selectedOptions[0]?.text || '-';
        const drivers = step3.querySelector('input[type="number"]')?.value || '-';

        document.getElementById('reviewVehicles').textContent = vehicles;
        document.getElementById('reviewDrivers').textContent = drivers;
    }

    // ===========================
    // Password Features
    // ===========================
    function setupPasswordFeatures() {
        const passwordInput = document.getElementById('orgPassword');

        if (passwordInput) {
            passwordInput.addEventListener('input', function() {
                updatePasswordStrength(this.value);
            });
        }
    }

    function togglePassword(e) {
        const button = e.currentTarget;
        const inputWrapper = button.closest('.input-wrapper');
        const input = inputWrapper.querySelector('input');

        if (input.type === 'password') {
            input.type = 'text';
            button.classList.add('active');
        } else {
            input.type = 'password';
            button.classList.remove('active');
        }
    }

    function updatePasswordStrength(password) {
        const strengthBar = document.querySelector('.strength-bar');

        if (!strengthBar) return;

        let strength = 0;

        if (password.length >= 8) strength++;
        if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
        if (password.match(/[0-9]/)) strength++;
        if (password.match(/[^a-zA-Z0-9]/)) strength++;

        strengthBar.classList.remove('weak', 'medium', 'strong');

        if (strength === 0) {
            strengthBar.style.width = '0%';
        } else if (strength <= 2) {
            strengthBar.classList.add('weak');
        } else if (strength === 3) {
            strengthBar.classList.add('medium');
        } else {
            strengthBar.classList.add('strong');
        }
    }

    // ===========================
    // Form Submission
    // ===========================
    function handleSubmit(e) {
        e.preventDefault();

        // Check terms
        const agreeTerms = document.getElementById('agreeTerms');
        if (!agreeTerms || !agreeTerms.checked) {
            alert('Please agree to the Terms & Conditions');
            return;
        }

        // Collect all data
        const formData = collectFormData();

        console.log('Organization Registration Data:', formData);

        // Show loading
        const submitBtn = document.getElementById('submitBtn');
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = `
            <svg style="width:18px;height:18px;animation:spin 1s linear infinite" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" opacity="0.25"/>
                <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-width="2"/>
            </svg>
            Creating Account...
        `;
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            submitBtn.innerHTML = originalHTML;
            submitBtn.disabled = false;

            alert('Organization account created successfully! (This would connect to your backend API)');

            // Redirect to login or dashboard
            // window.location.href = 'login.html';
        }, 2000);
    }

    function collectFormData() {
        const data = {};

        // Collect all inputs
        const allInputs = document.querySelectorAll('.input-wrapper input, .input-wrapper select, .input-wrapper textarea');
        allInputs.forEach(input => {
            if (input.type !== 'password' && input.value) {
                const label = input.closest('.field-group')?.querySelector('label')?.textContent || 'field';
                data[label.replace('*', '').trim()] = input.value;
            }
        });

        // Collect checkboxes
        const checkboxes = document.querySelectorAll('.checkbox-item input[type="checkbox"]:checked');
        const selectedServices = [];
        checkboxes.forEach(cb => {
            if (cb.value) {
                selectedServices.push(cb.value);
            }
        });

        if (selectedServices.length > 0) {
            data['Selected Services'] = selectedServices;
        }

        data.agreedToTerms = document.getElementById('agreeTerms')?.checked || false;
        data.wantsMarketing = document.getElementById('agreeMarketing')?.checked || false;

        return data;
    }

    // ===========================
    // Keyboard Navigation
    // ===========================
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
            const nextBtn = document.getElementById('nextBtn');
            const submitBtn = document.getElementById('submitBtn');

            if (nextBtn && nextBtn.style.display !== 'none') {
                e.preventDefault();
                handleNext();
            } else if (submitBtn && submitBtn.style.display !== 'none') {
                e.preventDefault();
                submitBtn.click();
            }
        }
    });

    // Add spin animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

})();