// ========================================
// Contact Form Functionality
// ========================================

function submitContactForm(event) {
    event.preventDefault();

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();

    // Validate inputs
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all required fields', 'error');
        return false;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }

    // Store contact message in localStorage (in real app, would send to server)
    const contactData = {
        name,
        email,
        phone,
        subject,
        message,
        timestamp: new Date().toISOString()
    };

    // Get existing messages
    let messages = StorageHelper.get('contact_messages') || [];
    messages.push(contactData);
    StorageHelper.set('contact_messages', messages);

    // Show success message
    const successElement = document.getElementById('contactSuccess');
    if (successElement) {
        successElement.style.display = 'block';
        showNotification('Message sent successfully! We will get back to you soon.', 'success');
    }

    // Reset form
    document.getElementById('contactForm').reset();

    // Hide success message after 5 seconds
    setTimeout(() => {
        if (successElement) {
            successElement.style.display = 'none';
        }
    }, 5000);

    return false;
}

// Initialize contact form on page load
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', submitContactForm);
    }
});

// Export function
window.submitContactForm = submitContactForm;
