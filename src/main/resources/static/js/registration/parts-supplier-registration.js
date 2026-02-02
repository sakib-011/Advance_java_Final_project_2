// supplier-registration.js

// Global variables
let currentStep = 1;
const totalSteps = 5;
let brands = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    initializeBrandsInput();
    initializeFileUploads();
});

// Initialize form
function initializeForm() {
    updateProgressBar();

    // Form submission
    document.getElementById('supplierRegistrationForm').addEventListener('submit', handleSubmit);
}

// Navigate to next step
function nextStep() {
    if (validateCurrentStep()) {
        // Mark current step as completed
        document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('completed');

        // Hide current step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
        document.querySelector(`.step[data-step="${currentStep}"]`).classList.remove('active');

        // Move to next step
        currentStep++;

        // Show next step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
        document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('active');

        // Update progress bar
        updateProgressBar();

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Navigate to previous step
function prevStep() {
    // Hide current step
    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
    document.querySelector(`.step[data-step="${currentStep}"]`).classList.remove('active');

    // Move to previous step
    currentStep--;

    // Show previous step
    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
    document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('active');

    // Update progress bar
    updateProgressBar();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Update progress bar
function updateProgressBar() {
    const progressPercentage = (currentStep / totalSteps) * 100;
    document.getElementById('progressFill').style.width = progressPercentage + '%';
}

// Validate current step
function validateCurrentStep() {
    const currentStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    const requiredInputs = currentStepElement.querySelectorAll('[required]');

    let isValid = true;

    // Check required fields
    requiredInputs.forEach(input => {
        if (input.type === 'checkbox') {
            // For checkboxes in a group, check if at least one is checked
            const checkboxGroup = input.closest('.services-section');
            if (checkboxGroup) {
                const checkedBoxes = checkboxGroup.querySelectorAll('input[type="checkbox"]:checked');
                if (checkedBoxes.length === 0) {
                    showError('Please select at least one option');
                    isValid = false;
                }
            } else if (!input.checked) {
                showError('Please accept the required terms');
                isValid = false;
            }
        } else if (input.type === 'file') {
            if (!input.files || input.files.length === 0) {
                showError('Please upload all required documents');
                isValid = false;
            }
        } else if (!input.value.trim()) {
            input.style.borderColor = 'var(--danger)';
            isValid = false;
        } else {
            input.style.borderColor = '';
        }
    });

    // Step-specific validations
    if (currentStep === 1) {
        // Check if at least one category is selected
        const categories = document.querySelectorAll('input[name="categories"]:checked');
        if (categories.length === 0) {
            showError('Please select at least one parts category');
            isValid = false;
        }
    }

    if (currentStep === 3) {
        // Check if at least one delivery option is selected
        const deliveryOptions = document.querySelectorAll('input[name="delivery"]:checked');
        if (deliveryOptions.length === 0) {
            showError('Please select at least one delivery option');
            isValid = false;
        }

        // Check if at least one brand is added
        if (brands.length === 0) {
            showError('Please add at least one brand');
            isValid = false;
        }
    }

    if (currentStep === 5) {
        // Validate passwords match
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            showError('Passwords do not match');
            isValid = false;
        }

        // Validate password strength
        if (password.length < 8) {
            showError('Password must be at least 8 characters long');
            isValid = false;
        }

        // Check all checkboxes are checked
        const checkboxes = document.querySelectorAll('.terms-section .checkbox');
        let allChecked = true;
        checkboxes.forEach(cb => {
            if (!cb.checked) {
                allChecked = false;
            }
        });

        if (!allChecked) {
            showError('Please accept all terms and conditions');
            isValid = false;
        }
    }

    if (!isValid) {
        showError('Please fill in all required fields correctly');
    }

    return isValid;
}

// Initialize brands input
function initializeBrandsInput() {
    const brandsInput = document.getElementById('brandsInput');
    const brandsList = document.getElementById('brandsList');

    brandsInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const brand = brandsInput.value.trim();

            if (brand && !brands.includes(brand)) {
                brands.push(brand);
                addBrandTag(brand);
                brandsInput.value = '';
            }
        }
    });
}

// Add brand tag
function addBrandTag(brand) {
    const brandsList = document.getElementById('brandsList');
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.innerHTML = `
        ${brand}
        <button type="button" onclick="removeBrand('${brand}')">
            <i class="fas fa-times"></i>
        </button>
    `;
    brandsList.appendChild(tag);
}

// Remove brand
function removeBrand(brand) {
    brands = brands.filter(b => b !== brand);
    updateBrandsList();
}

// Update brands list display
function updateBrandsList() {
    const brandsList = document.getElementById('brandsList');
    brandsList.innerHTML = '';
    brands.forEach(brand => addBrandTag(brand));
}

// Initialize file uploads
function initializeFileUploads() {
    const fileInputs = document.querySelectorAll('input[type="file"]');

    fileInputs.forEach(input => {
        input.addEventListener('change', function(e) {
            const label = this.closest('.upload-area');
            if (this.files.length > 0) {
                const fileName = this.files.length > 1
                    ? `${this.files.length} files selected`
                    : this.files[0].name;
                label.querySelector('p').textContent = fileName;
                label.style.borderColor = 'var(--success)';
            }
        });
    });
}

// Toggle password visibility
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const button = field.nextElementSibling;

    if (field.type === 'password') {
        field.type = 'text';
        button.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        field.type = 'password';
        button.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

// Handle form submission
function handleSubmit(e) {
    e.preventDefault();

    if (!validateCurrentStep()) {
        return;
    }

    // Show loading state
    const submitBtn = e.target.querySelector('.btn-success');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';

    // Collect form data
    const formData = new FormData(e.target);
    formData.append('brands', JSON.stringify(brands));

    // Simulate API call
    setTimeout(() => {
        // Show success message
        showSuccess();
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Submit Application';
    }, 2000);
}

// Show error message
function showError(message) {
    // Remove existing alerts
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }

    // Create alert
    const alert = document.createElement('div');
    alert.className = 'alert alert-danger';
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(255, 51, 102, 0.2);
        border: 1px solid var(--danger);
        color: var(--danger);
        padding: 1rem 1.5rem;
        border-radius: 10px;
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
    `;
    alert.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span style="margin-left: 0.5rem;">${message}</span>
    `;

    document.body.appendChild(alert);

    setTimeout(() => {
        alert.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => alert.remove(), 300);
    }, 3000);
}

// Show success message
function showSuccess() {
    const formContainer = document.querySelector('.form-container');
    formContainer.innerHTML = `
        <div class="success-message">
            <i class="fas fa-check-circle"></i>
            <h3>Application Submitted Successfully!</h3>
            <p>Thank you for registering as a parts supplier. Your application will be reviewed within 24-48 hours. You will receive an email notification once your account is verified and approved.</p>
            <a href="/login" class="btn btn-primary" style="margin-top: 2rem; text-decoration: none;">
                Go to Login
                <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `;
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    .success-message {
        text-align: center;
        padding: 3rem 2rem;
        background: rgba(0, 255, 135, 0.1);
        border: 2px solid var(--success);
        border-radius: 12px;
    }
    
    .success-message i {
        font-size: 4rem;
        color: var(--success);
        margin-bottom: 1.5rem;
        display: block;
    }
    
    .success-message h3 {
        font-size: 1.75rem;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 1rem;
    }
    
    .success-message p {
        font-size: 1rem;
        color: var(--text-secondary);
        max-width: 500px;
        margin: 0 auto;
        line-height: 1.6;
    }
`;
document.head.appendChild(style);