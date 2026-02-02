// Car Dealer Registration Form Handler
let currentStep = 1;
const totalSteps = 3;
let brands = [];

// Initialize form
document.addEventListener('DOMContentLoaded', function() {
    // Setup file uploads
    setupFileUploads();

    // Setup brand tags input
    setupBrandTags();

    // Handle form submission
    const form = document.getElementById('dealerRegistrationForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
});

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.toggle-password');

    if (input.type === 'password') {
        input.type = 'text';
        button.innerHTML = `
            <svg class="eye-icon" viewBox="0 0 24 24" fill="none">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2"/>
                <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" stroke-width="2"/>
            </svg>
        `;
    } else {
        input.type = 'password';
        button.innerHTML = `
            <svg class="eye-icon" viewBox="0 0 24 24" fill="none">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2"/>
                <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
            </svg>
        `;
    }
}

// Setup brand tags input
function setupBrandTags() {
    const brandInput = document.getElementById('brandInput');
    const brandsDisplay = document.getElementById('brandsDisplay');
    const brandsHidden = document.getElementById('brands');

    brandInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const brand = brandInput.value.trim();

            if (brand && !brands.includes(brand)) {
                brands.push(brand);
                updateBrandsDisplay();
                brandInput.value = '';
                brandsHidden.value = brands.join(',');
            }
        }
    });

    function updateBrandsDisplay() {
        brandsDisplay.innerHTML = brands.map((brand, index) => `
            <span class="tag">
                ${brand}
                <span class="tag-remove" onclick="removeBrand(${index})">×</span>
            </span>
        `).join('');
    }

    window.removeBrand = function(index) {
        brands.splice(index, 1);
        updateBrandsDisplay();
        brandsHidden.value = brands.join(',');
    };
}

// Navigate to next step
function nextStep() {
    if (validateStep(currentStep)) {
        if (currentStep < totalSteps) {
            // Hide current step
            document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
            document.querySelectorAll('.step')[currentStep - 1].classList.remove('active');
            document.querySelectorAll('.step')[currentStep - 1].classList.add('completed');

            // Show next step
            currentStep++;
            document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
            document.querySelectorAll('.step')[currentStep - 1].classList.add('active');

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
}

// Navigate to previous step
function prevStep() {
    if (currentStep > 1) {
        // Hide current step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
        document.querySelectorAll('.step')[currentStep - 1].classList.remove('active');

        // Show previous step
        currentStep--;
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
        document.querySelectorAll('.step')[currentStep - 1].classList.remove('completed');

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Validate current step
function validateStep(step) {
    const currentFormStep = document.querySelector(`.form-step[data-step="${step}"]`);
    const inputs = currentFormStep.querySelectorAll('input[required], select[required], textarea[required]');

    let isValid = true;

    inputs.forEach(input => {
        // Skip file inputs in step 1 and 2
        if (step < 3 && input.type === 'file') {
            return;
        }


        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'var(--error)';
            showError(input, 'This field is required');
        } else {
            input.style.borderColor = 'var(--gray-light)';
            removeError(input);

            // Step 1 validations
            if (step === 1) {
                if (input.name === 'yearEstablished') {
                    const year = parseInt(input.value);
                    const currentYear = new Date().getFullYear();
                    if (year < 1900 || year > currentYear) {
                        isValid = false;
                        input.style.borderColor = 'var(--error)';
                        showError(input, `Year must be between 1900 and ${currentYear}`);
                    }
                }
            }

            // Step 2 validations
            if (step === 2) {
                if (input.type === 'email' && !validateEmail(input.value)) {
                    isValid = false;
                    input.style.borderColor = 'var(--error)';
                    showError(input, 'Please enter a valid email address');
                }

                if (input.type === 'tel' && !validatePhone(input.value)) {
                    isValid = false;
                    input.style.borderColor = 'var(--error)';
                    showError(input, 'Please enter a valid phone number');
                }

                if (input.type === 'url' && input.value && !validateURL(input.value)) {
                    isValid = false;
                    input.style.borderColor = 'var(--error)';
                    showError(input, 'Please enter a valid URL (including https://)');
                }
            }

            // Step 3 validations
            if (step === 3) {
                if (input.id === 'password') {
                    if (!validatePassword(input.value)) {
                        isValid = false;
                        input.style.borderColor = 'var(--error)';
                        showError(input, 'Password must be at least 8 characters with uppercase, lowercase, and number');
                    }
                }

                if (input.id === 'confirmPassword') {
                    const password = document.getElementById('password').value;
                    if (input.value !== password) {
                        isValid = false;
                        input.style.borderColor = 'var(--error)';
                        showError(input, 'Passwords do not match');
                    }
                }
            }
        }
    });

    // Validate file uploads in step 3
    if (step === 3) {
        const requiredFiles = ['businessLicense', 'taxCertificate', 'dealerLicense', 'showroomPhotos', 'ownerId'];
        requiredFiles.forEach(fileId => {
            const fileInput = document.getElementById(fileId);
            if (fileInput && !fileInput.files.length) {
                isValid = false;
                const uploadBox = fileInput.closest('.upload-box');
                uploadBox.style.borderColor = 'var(--error)';
                showError(fileInput.closest('.upload-group'), 'Please upload this document');
            }
        });
    }

    if (!isValid) {
        // Scroll to first error
        const firstError = currentFormStep.querySelector('input[style*="error"], select[style*="error"], textarea[style*="error"], .upload-box[style*="error"]');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    return isValid;
}

// Validate password
function validatePassword(password) {
    return password.length >= 8 &&
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password) &&
        /[0-9]/.test(password);
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate phone
function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]{10,}$/;
    return re.test(phone);
}

// Validate URL
function validateURL(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

// Show error message
function showError(input, message) {
    removeError(input);

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = 'var(--error)';
    errorDiv.style.fontSize = '13px';
    errorDiv.style.marginTop = '6px';
    errorDiv.style.fontWeight = '500';
    errorDiv.textContent = message;

    const parent = input.classList && input.classList.contains('upload-group')
        ? input
        : input.parentElement;
    parent.appendChild(errorDiv);
}

// Remove error message
function removeError(input) {
    const parent = input.classList && input.classList.contains('upload-group')
        ? input
        : input.parentElement;
    const existingError = parent.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
}

// Setup file upload handlers
function setupFileUploads() {
    const uploadBoxes = document.querySelectorAll('.upload-box');

    uploadBoxes.forEach(box => {
        const input = box.querySelector('input[type="file"]');
        const placeholder = box.querySelector('.upload-placeholder');

        // Click to upload
        box.addEventListener('click', (e) => {
            if (e.target !== input) {
                input.click();
            }
        });

        // File selected
        input.addEventListener('change', (e) => {
            const files = e.target.files;
            if (files.length > 0) {
                // Handle multiple files
                if (input.multiple) {
                    const maxSize = 5 * 1024 * 1024; // 5MB per file
                    let allValid = true;

                    for (let file of files) {
                        if (file.size > maxSize) {
                            alert(`${file.name} exceeds 5MB limit`);
                            allValid = false;
                            break;
                        }
                    }

                    if (!allValid) {
                        input.value = '';
                        return;
                    }

                    placeholder.innerHTML = `
                        <svg viewBox="0 0 24 24" fill="none" style="width: 48px; height: 48px; color: var(--success); margin-bottom: 12px;">
                            <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        <span style="color: var(--success);">${files.length} photos uploaded</span>
                        <small style="color: var(--gray); font-size: 13px;">Total: ${formatTotalSize(files)}</small>
                    `;
                } else {
                    const file = files[0];
                    const maxSize = input.id === 'showroomPhotos' ? 5 * 1024 * 1024 : 10 * 1024 * 1024;

                    if (file.size > maxSize) {
                        alert(`File size must be less than ${maxSize / (1024 * 1024)}MB`);
                        input.value = '';
                        return;
                    }

                    placeholder.innerHTML = `
                        <svg viewBox="0 0 24 24" fill="none" style="width: 48px; height: 48px; color: var(--success); margin-bottom: 12px;">
                            <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        <span style="color: var(--success);">${file.name}</span>
                        <small style="color: var(--gray); font-size: 13px;">${formatFileSize(file.size)} - Uploaded</small>
                    `;
                }

                box.style.borderColor = 'var(--success)';
                box.style.background = 'rgba(16, 185, 129, 0.05)';
                removeError(input.closest('.upload-group'));
            }
        });

        // Drag and drop
        box.addEventListener('dragover', (e) => {
            e.preventDefault();
            box.style.borderColor = 'var(--primary)';
            box.style.background = 'rgba(99, 102, 241, 0.05)';
        });

        box.addEventListener('dragleave', () => {
            if (!input.files.length) {
                box.style.borderColor = 'var(--gray-light)';
                box.style.background = 'transparent';
            }
        });

        box.addEventListener('drop', (e) => {
            e.preventDefault();
            const files = e.dataTransfer.files;

            if (files.length > 0) {
                const dataTransfer = new DataTransfer();
                for (let file of files) {
                    dataTransfer.items.add(file);
                }
                input.files = dataTransfer.files;
                input.dispatchEvent(new Event('change', { bubbles: true }));
            }

            if (!input.files.length) {
                box.style.borderColor = 'var(--gray-light)';
                box.style.background = 'transparent';
            }
        });
    });
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Format total size for multiple files
function formatTotalSize(files) {
    let total = 0;
    for (let file of files) {
        total += file.size;
    }
    return formatFileSize(total);
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();

    // Validate final step
    if (!validateStep(currentStep)) {
        return;
    }

    // Check required checkboxes
    const termsCheckbox = document.getElementById('terms');
    const accuracyCheckbox = document.getElementById('accuracy');
    const commissionCheckbox = document.getElementById('commission');

    if (!termsCheckbox.checked) {
        alert('Please accept the Terms & Conditions');
        termsCheckbox.focus();
        return;
    }

    if (!accuracyCheckbox.checked) {
        alert('Please confirm the accuracy of your information');
        accuracyCheckbox.focus();
        return;
    }

    if (!commissionCheckbox.checked) {
        alert('Please agree to the commission structure');
        commissionCheckbox.focus();
        return;
    }

    // Collect form data
    const formData = new FormData(e.target);

    const data = {
        businessInfo: {
            businessName: formData.get('businessName'),
            dealershipType: formData.get('dealershipType'),
            businessRegNumber: formData.get('businessRegNumber'),
            taxId: formData.get('taxId'),
            yearEstablished: formData.get('yearEstablished'),
            brands: brands,
            inventorySize: formData.get('inventorySize'),
            description: formData.get('description')
        },
        contactLocation: {
            ownerFirstName: formData.get('ownerFirstName'),
            ownerLastName: formData.get('ownerLastName'),
            businessPhone: formData.get('businessPhone'),
            businessEmail: formData.get('businessEmail'),
            website: formData.get('website'),
            address: formData.get('address'),
            city: formData.get('city'),
            state: formData.get('state'),
            zipCode: formData.get('zipCode'),
            country: formData.get('country'),
            businessHours: {
                weekdays: `${formData.get('weekdayOpen')} - ${formData.get('weekdayClose')}`,
                weekends: `${formData.get('weekendOpen')} - ${formData.get('weekendClose')}`
            }
        },
        account: {
            email: formData.get('email'),
            password: formData.get('password')
        },
        documents: {
            businessLicense: formData.get('businessLicense'),
            taxCertificate: formData.get('taxCertificate'),
            dealerLicense: formData.get('dealerLicense'),
            showroomPhotos: formData.getAll('showroomPhotos'),
            ownerId: formData.get('ownerId')
        }
    };

    // Show loading state
    const submitBtn = e.target.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" style="width: 20px; height: 20px; animation: spin 1s linear infinite;">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" stroke-dasharray="31.4 31.4" fill="none"/>
        </svg>
        Submitting Application...
    `;

    // Add spin animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    // Simulate API call
    setTimeout(() => {
        console.log('Dealer registration submitted:', data);

        // Show success message
        alert('Application submitted successfully! Our team will review your documents and contact you within 2-3 business days. You will receive an email confirmation shortly.');

        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        // Redirect
        window.location.href = '/registration-success';
    }, 2500);
}

// Input formatting
document.addEventListener('DOMContentLoaded', function() {
    // Phone number formatting
    const phoneInput = document.getElementById('businessPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value.length <= 3) {
                    value = `(${value}`;
                } else if (value.length <= 6) {
                    value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
                } else {
                    value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
                }
            }
            e.target.value = value;
        });
    }

    // Uppercase for registration numbers
    const regNumberInputs = ['businessRegNumber', 'taxId'];
    regNumberInputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', function(e) {
                e.target.value = e.target.value.toUpperCase();
            });
        }
    });
});