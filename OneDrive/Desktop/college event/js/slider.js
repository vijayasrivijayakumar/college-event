// ========================================
// Image Slider Functionality
// ========================================

class ImageSlider {
    constructor(containerId = 'slider') {
        this.container = document.getElementById(containerId);
        this.slides = document.querySelectorAll(`#${containerId} .slide`);
        this.dots = document.querySelectorAll('.dot');
        this.currentSlide = 0;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 seconds
        this.init();
    }

    init() {
        if (this.slides.length > 0) {
            this.showSlide(0);
            this.startAutoPlay();
            this.setupDotListeners();
        }
    }

    showSlide(n) {
        if (n >= this.slides.length) {
            this.currentSlide = 0;
        } else if (n < 0) {
            this.currentSlide = this.slides.length - 1;
        } else {
            this.currentSlide = n;
        }

        // Hide all slides
        this.slides.forEach(slide => {
            slide.classList.remove('active');
            slide.style.display = 'none';
        });

        // Show current slide
        if (this.slides[this.currentSlide]) {
            this.slides[this.currentSlide].classList.add('active');
            this.slides[this.currentSlide].style.display = 'block';
        }

        // Update dots
        this.updateDots();
    }

    changeSlide(n) {
        this.stopAutoPlay();
        this.showSlide(this.currentSlide + n);
        this.startAutoPlay();
    }

    currentSlide_manual(n) {
        this.stopAutoPlay();
        this.showSlide(n - 1);
        this.startAutoPlay();
    }

    updateDots() {
        this.dots.forEach((dot, index) => {
            if (index === this.currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    setupDotListeners() {
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.currentSlide_manual(index + 1);
            });
        });
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.showSlide(this.currentSlide + 1);
        }, this.autoPlayDelay);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    setAutoPlayDelay(delay) {
        this.autoPlayDelay = delay;
        this.stopAutoPlay();
        this.startAutoPlay();
    }
}

// Global slider functions (for onclick handlers in HTML)
let imageSlider;

function changeSlide(n) {
    if (imageSlider) {
        imageSlider.changeSlide(n);
    }
}

function currentSlide(n) {
    if (imageSlider) {
        imageSlider.currentSlide_manual(n);
    }
}

// Initialize slider on page load
document.addEventListener('DOMContentLoaded', function() {
    imageSlider = new ImageSlider('slider');

    // Pause autoplay on hover
    const slider = document.getElementById('slider');
    if (slider) {
        slider.addEventListener('mouseenter', () => {
            if (imageSlider) imageSlider.stopAutoPlay();
        });

        slider.addEventListener('mouseleave', () => {
            if (imageSlider) imageSlider.startAutoPlay();
        });
    }

    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            changeSlide(-1);
        } else if (e.key === 'ArrowRight') {
            changeSlide(1);
        }
    });
});

// Add slider styles
const style = document.createElement('style');
style.textContent = `
    .slide {
        display: none;
    }

    .slide.active {
        display: block;
        animation: fadeIn 0.5s;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    .dot.active {
        background-color: #6366f1;
    }

    .prev:focus,
    .next:focus,
    .dot:focus {
        outline: 2px solid #6366f1;
        outline-offset: 2px;
    }
`;
document.head.appendChild(style);

// Export for use in other scripts
window.ImageSlider = ImageSlider;
window.changeSlide = changeSlide;
window.currentSlide = currentSlide;
