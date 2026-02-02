// Smart Vehicle Services - Login Page JavaScript
// Minimal interactions without affecting core functionality

(function() {
    'use strict';

    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {

        // ===========================
        // Role Selector Toggle
        // ===========================
        const roleButtons = document.querySelectorAll('.role-btn');

        roleButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                roleButtons.forEach(btn => btn.classList.remove('active'));

                // Add active class to clicked button
                this.classList.add('active');

                // Optional: Store selected role for form submission
                const selectedRole = this.dataset.role;
                console.log('Selected role:', selectedRole);
            });
        });

        // ===========================
        // Password Toggle Visibility
        // ===========================
        const togglePassword = document.getElementById('togglePassword');
        const passwordInput = document.getElementById('password');

        if (togglePassword && passwordInput) {
            togglePassword.addEventListener('click', function() {
                // Toggle password visibility
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);

                // Optional: Change icon (already has eye icon, can be enhanced)
                this.classList.toggle('active');
            });
        }

        // // ===========================
        // // Form Submit Handler
        // // ===========================
        // const loginForm = document.getElementById('loginForm');
        //
        // if (loginForm) {
        //     loginForm.addEventListener('submit', function(e) {
        //         e.preventDefault();
        //
        //         // Get form values
        //         const email = document.getElementById('email').value;
        //         const password = document.getElementById('password').value;
        //         const activeRole = document.querySelector('.role-btn.active');
        //         const role = activeRole ? activeRole.dataset.role : 'owner';
        //         const rememberMe = document.querySelector('.checkbox-input').checked;
        //
        //         // Basic validation (browser handles required fields)
        //         console.log('Login attempt:', {
        //             email,
        //             role,
        //             rememberMe
        //         });
        //
        //         // Optional: Add loading state to button
        //         const submitBtn = this.querySelector('.submit-btn');
        //         const btnText = submitBtn.querySelector('.btn-text');
        //         const originalText = btnText.textContent;
        //
        //         btnText.textContent = 'Signing In...';
        //         submitBtn.disabled = true;
        //
        //         // Simulate API call (remove in production)
        //         setTimeout(() => {
        //             btnText.textContent = originalText;
        //             submitBtn.disabled = false;
        //
        //             // Here you would typically:
        //             // 1. Send data to your backend API
        //             // 2. Handle response
        //             // 3. Redirect to dashboard on success
        //
        //             alert('Login functionality would connect to your backend here.');
        //         }, 1500);
        //     });
        // }

        // ===========================
        // Input Focus Effects
        // ===========================
        const inputFields = document.querySelectorAll('.input-field');

        inputFields.forEach(input => {
            // Add focus class to parent wrapper
            input.addEventListener('focus', function() {
                const wrapper = this.closest('.input-wrapper');
                if (wrapper) {
                    wrapper.classList.add('focused');
                }
            });

            input.addEventListener('blur', function() {
                const wrapper = this.closest('.input-wrapper');
                if (wrapper) {
                    wrapper.classList.remove('focused');
                }
            });
        });

        // ===========================
        // Social Login Handlers
        // ===========================
        const socialButtons = document.querySelectorAll('.social-btn');

        socialButtons.forEach((button, index) => {
            button.addEventListener('click', function() {
                const providers = ['Google', 'Facebook', 'Telegram'];
                console.log('Social login with:', providers[index]);

                // Here you would integrate with OAuth providers
                alert(`${providers[index]} login would be integrated here.`);
            });
        });

        // ===========================
        // Keyboard Navigation Enhancement
        // ===========================
        document.addEventListener('keydown', function(e) {
            // Enter key on role buttons
            if (e.key === 'Enter' && e.target.classList.contains('role-btn')) {
                e.target.click();
            }
        });

        // ===========================
        // Prevent Multiple Form Submissions
        // ===========================
        let isSubmitting = false;

        if (loginForm) {
            loginForm.addEventListener('submit', function() {
                if (isSubmitting) {
                    return false;
                }
                isSubmitting = true;

                // Reset after 3 seconds (adjust based on your API response time)
                setTimeout(() => {
                    isSubmitting = false;
                }, 3000);
            });
        }


        //=============================== Alert Message ================
        const alertBox = document.getElementById("alertBox");
        if (alertBox) {
            setTimeout(() => alertBox.style.display = "none", 1000);
        }


        // ===========================
        // Remember Me Functionality
        // ===========================
        const emailInput = document.getElementById('email');
        const rememberCheckbox = document.querySelector('.checkbox-input');

        // Load saved email if remember me was checked
        if (localStorage.getItem('rememberMe') === 'true') {
            const savedEmail = localStorage.getItem('savedEmail');
            if (savedEmail && emailInput) {
                emailInput.value = savedEmail;
                if (rememberCheckbox) {
                    rememberCheckbox.checked = true;
                }
            }
        }

        // Save email when form is submitted with remember me checked
        if (loginForm) {
            loginForm.addEventListener('submit', function() {
                if (rememberCheckbox && rememberCheckbox.checked) {
                    localStorage.setItem('rememberMe', 'true');
                    localStorage.setItem('savedEmail', emailInput.value);
                } else {
                    localStorage.removeItem('rememberMe');
                    localStorage.removeItem('savedEmail');
                }
            });
        }

        // ===========================
        // Initialize: Log page load
        // ===========================
        console.log('Smart Vehicle Services Login Page Loaded');
        console.log('Version: 1.0.0');
    });

})();