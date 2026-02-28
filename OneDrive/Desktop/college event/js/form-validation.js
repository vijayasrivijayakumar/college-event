// ========================================
// Form Validation Functionality
// ========================================

class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.errors = {};
        if (this.form) {
            this.setupValidation();
        }
    }

    setupValidation() {
        this.form.addEventListener('submit', (e) => this.validateForm(e));
        // Real-time validation
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('change', () => this.validateField(input));
        });
    }

    validateForm(event) {
        event.preventDefault();
        this.errors = {};
        
        const inputs = this.form.querySelectorAll('input, select, textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        if (isValid) {
            this.showSuccess();
            this.submitForm();
        } else {
            showNotification('Please fix the errors in the form', 'error');
        }

        return false;
    }

    validateField(field) {
        const value = field.value.trim();
        const errorElement = document.getElementById(`${field.id}-error`);
        let isValid = true;
        let errorMessage = '';

        // Clear previous error
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }

        // Skip validation for non-required fields that are empty
        if (!field.required && !value) {
            field.style.borderColor = '';
            return true;
        }

        switch (field.type) {
            case 'email':
                if (!this.validateEmail(value)) {
                    errorMessage = 'Please enter a valid email address';
                    isValid = false;
                }
                break;

            case 'tel':
                if (!this.validatePhone(value)) {
                    errorMessage = 'Please enter a valid phone number (10 digits)';
                    isValid = false;
                }
                break;

            case 'text':
                if (field.name === 'fullName' || field.name === 'contactName') {
                    if (value.length < 2) {
                        errorMessage = 'Name must be at least 2 characters';
                        isValid = false;
                    }
                } else if (field.name === 'collegeName') {
                    if (value.length < 3) {
                        errorMessage = 'College name must be at least 3 characters';
                        isValid = false;
                    }
                } else if (field.name === 'regNo') {
                    if (value.length < 3) {
                        errorMessage = 'Registration number is invalid';
                        isValid = false;
                    }
                }
                break;

            case 'checkbox':
                if (field.name === 'terms' || field.name === 'captcha') {
                    if (!field.checked) {
                        errorMessage = `You must accept ${field.name === 'terms' ? 'Terms & Conditions' : 'CAPTCHA verification'}`;
                        isValid = false;
                    }
                } else if (field.name === 'events') {
                    // Check if at least one event is selected
                    const checkedEvents = this.form.querySelectorAll('input[name="events"]:checked');
                    if (checkedEvents.length === 0 && !this.errors['events']) {
                        errorMessage = 'Please select at least one event';
                        isValid = false;
                        this.errors['events'] = true;
                    }
                }
                break;

            case 'select-one':
                if (!value || value === '') {
                    errorMessage = 'Please select a valid option';
                    isValid = false;
                }
                break;

            case 'textarea':
                if (value.length < 10) {
                    errorMessage = 'Message must be at least 10 characters';
                    isValid = false;
                }
                break;
        }

        // Handle required field validation
        if (field.required && !value && field.type !== 'checkbox') {
            errorMessage = `${this.getFieldLabel(field)} is required`;
            isValid = false;
        }

        // Show error or success
        if (!isValid) {
            field.style.borderColor = '#ef4444';
            if (errorElement) {
                errorElement.textContent = errorMessage;
                errorElement.classList.add('show');
            }
        } else {
            field.style.borderColor = '#10b981';
            if (errorElement) {
                errorElement.classList.remove('show');
            }
        }

        return isValid;
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    validatePhone(phone) {
        const phoneRegex = /^\d{10}$/;
        const cleanedPhone = phone.replace(/\D/g, '');
        return phoneRegex.test(cleanedPhone);
    }

    getFieldLabel(field) {
        const label = this.form.querySelector(`label[for="${field.id}"]`);
        return label ? label.textContent.replace('*', '').trim() : field.name;
    }

    showSuccess() {
        const successElement = document.getElementById(`${this.form.id}-success`) ||
                              this.form.querySelector('.success-message');
        if (successElement) {
            successElement.style.display = 'block';
            showNotification('Form submitted successfully!', 'success');
        }
    }

    submitForm() {
        // Store form data in localStorage for demo
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        StorageHelper.set(this.form.id + '_data', data);

        // Reset form after 2 seconds
        setTimeout(() => {
            this.form.reset();
            const inputs = this.form.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.style.borderColor = '';
            });
        }, 2000);
    }
}

// Global validation function (for onclick handlers)
function validateForm(event) {
    event.preventDefault();
    const validator = new FormValidator('registrationForm');
    return false;
}

// Initialize form validators on page load
document.addEventListener('DOMContentLoaded', function() {
    // Registration form
    if (document.getElementById('registrationForm')) {
        new FormValidator('registrationForm');
    }

    // Contact form
    if (document.getElementById('contactForm')) {
        new FormValidator('contactForm');
    }

    // Admin login form
    if (document.getElementById('adminLoginForm')) {
        new FormValidator('adminLoginForm');
    }

    // Add real-time phone number formatting
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function() {
            formatPhoneNumber(this);
        });
    });

    // Add real-time email validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('change', function() {
            const validator = new FormValidator(this.form?.id || 'registrationForm');
            validator.validateEmail(this.value);
        });
    });
});

// Export for use in other scripts
window.FormValidator = FormValidator;
window.validateForm = validateForm;
