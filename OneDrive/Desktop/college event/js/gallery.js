// ========================================
// Gallery Functionality - Filtering & Modals
// ========================================

class GalleryManager {
    constructor() {
        this.galleryGrid = document.getElementById('galleryGrid');
        this.imageModal = document.getElementById('imageModal');
        this.videoModal = document.getElementById('videoModal');
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        if (this.galleryGrid) {
            this.setupEventListeners();
        }
    }

    setupEventListeners() {
        // Modal close buttons
        const closeButtons = document.querySelectorAll('.modal-close');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => this.closeAllModals());
        });

        // Close modal on outside click
        window.addEventListener('click', (e) => {
            if (e.target === this.imageModal || e.target === this.videoModal) {
                this.closeAllModals();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });
    }

    filterGallery(category) {
        this.currentFilter = category;
        const items = this.galleryGrid.querySelectorAll('.gallery-item');
        let visibleCount = 0;

        items.forEach(item => {
            if (category === 'all' || item.classList.contains(category)) {
                item.style.display = 'block';
                item.style.animation = 'fadeIn 0.3s ease';
                visibleCount++;
            } else {
                item.style.display = 'none';
            }
        });

        // Update filter buttons
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');

        if (visibleCount === 0) {
            showNotification('No items found in this category', 'info');
        }
    }

    openImageModal(element) {
        const img = element.querySelector('img');
        const overlay = element.querySelector('.gallery-overlay');
        
        if (img && this.imageModal) {
            const modalImage = document.getElementById('modalImage');
            const modalCaption = document.getElementById('modalCaption');

            modalImage.src = img.src;
            modalImage.alt = img.alt;

            if (overlay) {
                const title = overlay.querySelector('h3');
                const desc = overlay.querySelector('p');
                modalCaption.textContent = (title ? title.textContent + ' - ' : '') +
                                         (desc ? desc.textContent : '');
            }

            this.imageModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }

    openVideoModal(element) {
        const thumbnail = element.querySelector('.video-thumbnail');
        
        if (thumbnail && this.videoModal) {
            const videoElement = document.getElementById('modalVideo');
            
            // In a real implementation, you would set the video source
            // For now, we'll show a placeholder message
            this.videoModal.style.display = 'block';
            document.body.style.overflow = 'hidden';

            showNotification('Video player would open here', 'info');
        }
    }

    closeImageModal() {
        if (this.imageModal) {
            this.imageModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    closeVideoModal() {
        if (this.videoModal) {
            this.videoModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            const video = document.getElementById('modalVideo');
            if (video) video.pause();
        }
    }

    closeAllModals() {
        this.closeImageModal();
        this.closeVideoModal();
    }

    downloadImage(element) {
        const img = element.querySelector('img');
        if (img) {
            const a = document.createElement('a');
            a.href = img.src;
            a.download = g.alt || 'event-image.jpg';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            showNotification('Image download started', 'success');
        }
    }

    shareImage(element) {
        const img = element.querySelector('img');
        if (img && navigator.share) {
            navigator.share({
                title: 'College Event Gallery',
                text: img.alt,
                url: window.location.href
            }).catch(err => console.log('Error sharing:', err));
        } else {
            showNotification('Share feature not available', 'info');
        }
    }

    getImageStats() {
        const stats = {
            total: this.galleryGrid.querySelectorAll('.gallery-item').length,
            photos: this.galleryGrid.querySelectorAll('.photos').length,
            videos: this.galleryGrid.querySelectorAll('.videos').length,
            technical: this.galleryGrid.querySelectorAll('.technical').length,
            nonTechnical: this.galleryGrid.querySelectorAll('.nontechnical').length
        };
        return stats;
    }
}

// Global functions for HTML onclick handlers
let galleryManager;

function filterGallery(category) {
    if (galleryManager) {
        galleryManager.filterGallery(category);
    }
}

function openModal(element) {
    if (galleryManager) {
        galleryManager.openImageModal(element);
    }
}

function closeModal() {
    if (galleryManager) {
        galleryManager.closeImageModal();
    }
}

function openVideoModal(element) {
    if (galleryManager) {
        galleryManager.openVideoModal(element);
    }
}

function closeVideoModal() {
    if (galleryManager) {
        galleryManager.closeVideoModal();
    }
}

// Initialize gallery on page load
document.addEventListener('DOMContentLoaded', function() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (galleryGrid) {
        galleryManager = new GalleryManager();
    }
});

// Add CSS for modal animations
const style = document.createElement('style');
style.textContent = `
    .modal {
        animation: fadeIn 0.3s ease;
    }

    .modal-content {
        animation: zoomIn 0.3s ease;
    }

    @keyframes zoomIn {
        from {
            transform: scale(0.9);
            opacity: 0;
        }
        to {
            transform: scale(1);
            opacity: 1;
        }
    }

    .gallery-item {
        transition: all 0.3s ease;
    }

    .gallery-item:hover {
        transform: scale(1.02);
    }

    #imageModal,
    #videoModal {
        animation: fadeIn 0.2s ease;
    }
`;
document.head.appendChild(style);

// Export for use in other scripts
window.GalleryManager = GalleryManager;
window.filterGallery = filterGallery;
window.openModal = openModal;
window.closeModal = closeModal;
window.openVideoModal = openVideoModal;
window.closeVideoModal = closeVideoModal;
