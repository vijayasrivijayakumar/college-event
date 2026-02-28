// ========================================
// Countdown Timer Functionality
// ========================================

class CountdownTimer {
    constructor(targetDate, elementIds = {}) {
        this.targetDate = targetDate;
        this.elementIds = {
            days: elementIds.days || 'days',
            hours: elementIds.hours || 'hours',
            minutes: elementIds.minutes || 'minutes',
            seconds: elementIds.seconds || 'seconds'
        };
        this.interval = null;
        this.init();
    }

    init() {
        this.startCountdown();
        // Update every second
        this.interval = setInterval(() => this.updateCountdown(), 1000);
    }

    updateCountdown() {
        const now = new Date().getTime();
        const distance = this.targetDate - now;

        if (distance <= 0) {
            this.stop();
            this.onCountdownComplete();
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        this.updateDisplay(days, hours, minutes, seconds);
    }

    updateDisplay(days, hours, minutes, seconds) {
        const daysEl = document.getElementById(this.elementIds.days);
        const hoursEl = document.getElementById(this.elementIds.hours);
        const minutesEl = document.getElementById(this.elementIds.minutes);
        const secondsEl = document.getElementById(this.elementIds.seconds);

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');

        // Add animation pulse when seconds change
        if (secondsEl) {
            secondsEl.style.animation = 'none';
            setTimeout(() => {
                secondsEl.style.animation = 'pulse 0.5s ease';
            }, 10);
        }
    }

    startCountdown() {
        this.updateCountdown();
    }

    stop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }

    onCountdownComplete() {
        showNotification('Event is starting now!', 'success');
        // Add visual effects or redirect if needed
    }

    setTargetDate(newDate) {
        this.targetDate = newDate;
        this.updateCountdown();
    }
}

// Initialize countdown timer on page load
document.addEventListener('DOMContentLoaded', function() {
    const countdownElement = document.getElementById('countdown');
    if (countdownElement) {
        // Set event date (example: 1 week from now)
        // You can modify this to use a specific date from your backend
        const eventDate = new Date();
        eventDate.setDate(eventDate.getDate() + 7); // Event in 7 days
        eventDate.setHours(10, 0, 0, 0); // 10 AM
        
        // Create countdown timer
        window.countdownTimer = new CountdownTimer(eventDate);
    }
});

// Add pulse animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.1);
            color: #ff6b6b;
        }
        100% {
            transform: scale(1);
        }
    }

    @keyframes countdownFlicker {
        0%, 100% {
            opacity: 1;
        }
        50% {
            opacity: 0.7;
        }
    }

    .countdown-item {
        transition: all 0.3s ease;
    }

    .countdown-item:hover {
        transform: scale(1.05);
    }

    .countdown-item.pulse {
        animation: countdownFlicker 0.6s ease;
    }
`;
document.head.appendChild(style);

// Export for use in other scripts
window.CountdownTimer = CountdownTimer;
