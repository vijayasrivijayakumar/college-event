// ========================================
// Admin Login Functionality
// ========================================

const DEMO_CREDENTIALS = {
    id: 'admin@vit.edu.in',
    password: 'demo1234'
};

function validateAdminLogin(event) {
    event.preventDefault();

    const adminId = document.getElementById('adminId').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    const adminIdError = document.getElementById('adminId-error');
    const passwordError = document.getElementById('password-error');
    const loginError = document.getElementById('loginError');
    const loginSuccess = document.getElementById('loginSuccess');

    // Clear previous errors
    if (adminIdError) adminIdError.textContent = '';
    if (passwordError) passwordError.textContent = '';
    if (loginError) loginError.style.display = 'none';
    if (loginSuccess) loginSuccess.style.display = 'none';

    let isValid = true;

    // Validate Admin ID
    if (!adminId) {
        if (adminIdError) {
            adminIdError.textContent = 'Admin ID or Email is required';
        }
        isValid = false;
    }

    // Validate Password
    if (!password) {
        if (passwordError) {
            passwordError.textContent = 'Password is required';
        }
        isValid = false;
    } else if (password.length < 6) {
        if (passwordError) {
            passwordError.textContent = 'Password must be at least 6 characters';
        }
        isValid = false;
    }

    if (!isValid) {
        showNotification('Please fix the errors', 'error');
        return false;
    }

    // Check credentials (demo only - in real app, send to backend)
    if (adminId === DEMO_CREDENTIALS.id && password === DEMO_CREDENTIALS.password) {
        // Store login data
        StorageHelper.set('admin_logged_in', true);
        StorageHelper.set('admin_user', {
            id: adminId,
            name: 'Administrator'
        });

        if (rememberMe) {
            StorageHelper.set('admin_remember_me', adminId);
        }

        // Show success message
        if (loginSuccess) {
            loginSuccess.textContent = '✓ Login successful! Redirecting...';
            loginSuccess.style.display = 'block';
        }

        showNotification('Login successful!', 'success');

        // Redirect to admin dashboard after 1.5 seconds
        setTimeout(() => {
            window.location.href = 'admin-dashboard.html';
        }, 1500);

        return false;
    } else {
        // Show error message
        if (loginError) {
            loginError.textContent = '❌ Invalid Admin ID or Password';
            loginError.style.display = 'block';
        }
        showNotification('Invalid credentials', 'error');
        
        // Clear password field
        document.getElementById('password').value = '';
        return false;
    }
}

function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.password-toggle');

    if (passwordInput) {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            if (toggleBtn) toggleBtn.textContent = '🙈';
        } else {
            passwordInput.type = 'password';
            if (toggleBtn) toggleBtn.textContent = '👁';
        }
    }
}

// Initialize admin login on page load
document.addEventListener('DOMContentLoaded', function() {
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', validateAdminLogin);
    }

    // Check if user is already logged in
    const isLoggedIn = StorageHelper.get('admin_logged_in');
    if (isLoggedIn) {
        window.location.href = 'admin-dashboard.html';
    }

    // Auto-fill remembered email if available
    const rememberedId = StorageHelper.get('admin_remember_me');
    if (rememberedId) {
        const adminIdField = document.getElementById('adminId');
        if (adminIdField) {
            adminIdField.value = rememberedId;
            adminIdField.focus();
        }
    }

    // Add password field listeners
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                adminLoginForm.dispatchEvent(new Event('submit'));
            }
        });
    }
});

// Export functions
window.validateAdminLogin = validateAdminLogin;
window.togglePasswordVisibility = togglePasswordVisibility;
