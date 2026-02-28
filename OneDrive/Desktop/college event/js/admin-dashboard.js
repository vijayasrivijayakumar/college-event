// ========================================
// Admin Dashboard Functionality
// ========================================

class AdminDashboard {
    constructor() {
        this.checkAdminAccess();
        this.setupNavigation();
        this.loadAdminData();
    }

    checkAdminAccess() {
        const isLoggedIn = StorageHelper.get('admin_logged_in');
        if (!isLoggedIn) {
            window.location.href = 'admin-login.html';
            return;
        }

        // Set admin name
        const adminUser = StorageHelper.get('admin_user');
        if (adminUser) {
            const adminNameEl = document.getElementById('adminName');
            if (adminNameEl) {
                adminNameEl.textContent = adminUser.name || 'Admin User';
            }
        }
    }

    setupNavigation() {
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const sectionId = item.getAttribute('href').substring(1);
                this.showSection(sectionId);
            });
        });
    }

    showSection(sectionId) {
        // Hide all sections
        const sections = document.querySelectorAll('.content-section');
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Show selected section
        const selectedSection = document.getElementById(sectionId);
        if (selectedSection) {
            selectedSection.classList.add('active');
        }

        // Update menu items
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            item.classList.remove('active');
        });
        const activeItem = document.querySelector(`.menu-item[href="#${sectionId}"]`);
        if (activeItem) {
            activeItem.classList.add('active');
        }
    }

    loadAdminData() {
        // This would load data from backend
        // For demo, we'll use sample data
        this.loadDashboardStats();
    }

    loadDashboardStats() {
        const stats = {
            totalEvents: 8,
            totalRegistrations: 245,
            pendingApprovals: 12,
            eventsCompleted: 3
        };

        // You could update the DOM here with actual data
    }
}

// Global functions for admin panel

function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Update menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.classList.remove('active');
    });
    const activeItem = document.querySelector(`.menu-item[href="#${sectionId}"]`);
    if (activeItem) {
        activeItem.classList.add('active');
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        StorageHelper.remove('admin_logged_in');
        StorageHelper.remove('admin_user');
        StorageHelper.remove('admin_remember_me');
        window.location.href = 'admin-login.html';
    }
}

// Event Management Functions
function openEventModal() {
    showNotification('Event modal would open here', 'info');
}

function editEvent(eventId) {
    showNotification(`Edit event ${eventId}`, 'info');
}

function deleteEvent(eventId) {
    if (confirm('Are you sure you want to delete this event?')) {
        showNotification(`Event ${eventId} deleted`, 'success');
    }
}

// Registration Management Functions
function approveRegistration(registrationId) {
    showNotification(`Registration ${registrationId} approved`, 'success');
}

function rejectRegistration(registrationId) {
    if (confirm('Are you sure you want to reject this registration?')) {
        showNotification(`Registration ${registrationId} rejected`, 'warning');
    }
}

function viewDetails(registrationId) {
    showNotification(`View details for registration ${registrationId}`, 'info');
}

function downloadCertificate(registrationId) {
    showNotification(`Downloaded certificate for registration ${registrationId}`, 'success');
}

// Results Management Functions
function uploadResults(event) {
    event.preventDefault();
    showNotification('Results uploaded successfully', 'success');
    return false;
}

function viewResults(resultId) {
    showNotification(`View results ${resultId}`, 'info');
}

function downloadResults(resultId) {
    showNotification(`Downloaded results ${resultId}`, 'success');
}

// Filter Functions
function filterRegistrations(status) {
    if (status) {
        showNotification(`Filter by ${status}`, 'info');
    }
}

// Announcement Functions
function postAnnouncement(event) {
    event.preventDefault();
    const title = document.getElementById('announcementTitle').value;
    const content = document.getElementById('announcementContent').value;

    if (!title || !content) {
        showNotification('Please fill in all fields', 'error');
        return false;
    }

    const announcement = {
        title,
        content,
        date: new Date().toLocaleDateString()
    };

    let announcements = StorageHelper.get('announcements') || [];
    announcements.unshift(announcement);
    StorageHelper.set('announcements', announcements);

    showNotification('Announcement posted successfully', 'success');

    // Reset form
    document.getElementById('announcementTitle').value = '';
    document.getElementById('announcementContent').value = '';

    return false;
}

// Gallery Management Functions
function openGalleryUpload() {
    showNotification('Gallery upload modal would open here', 'info');
}

function deleteGalleryItem(itemId) {
    if (confirm('Are you sure you want to delete this image?')) {
        showNotification(`Gallery item ${itemId} deleted`, 'success');
    }
}

// User Management Functions
function openUserModal() {
    showNotification('User modal would open here', 'info');
}

function editUser(userId) {
    showNotification(`Edit user ${userId}`, 'info');
}

// Settings Functions
function saveSettings(event) {
    event.preventDefault();
    showNotification('Settings saved successfully', 'success');
    return false;
}

// Initialize admin dashboard on page load
let adminDashboard;
document.addEventListener('DOMContentLoaded', function() {
    const adminWrapper = document.querySelector('.admin-wrapper');
    if (adminWrapper) {
        adminDashboard = new AdminDashboard();
        // Show dashboard by default
        showSection('dashboard');
    }
});

// Export functions
window.showSection = showSection;
window.logout = logout;
window.openEventModal = openEventModal;
window.editEvent = editEvent;
window.deleteEvent = deleteEvent;
window.approveRegistration = approveRegistration;
window.rejectRegistration = rejectRegistration;
window.viewDetails = viewDetails;
window.downloadCertificate = downloadCertificate;
window.uploadResults = uploadResults;
window.viewResults = viewResults;
window.downloadResults = downloadResults;
window.filterRegistrations = filterRegistrations;
window.postAnnouncement = postAnnouncement;
window.openGalleryUpload = openGalleryUpload;
window.deleteGalleryItem = deleteGalleryItem;
window.openUserModal = openUserModal;
window.editUser = editUser;
window.saveSettings = saveSettings;
window.AdminDashboard = AdminDashboard;
