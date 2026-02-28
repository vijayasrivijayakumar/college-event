// ========================================
// Dark Mode Toggle Functionality
// ========================================

class ThemeManager {
    constructor() {
        this.THEME_KEY = 'college_event_theme';
        this.DARK_MODE_CLASS = 'dark-mode';
        this.init();
    }

    init() {
        // Get saved theme preference or system preference
        const savedTheme = localStorage.getItem(this.THEME_KEY);
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme) {
            this.setTheme(savedTheme);
        } else if (prefersDark) {
            this.setTheme('dark');
        } else {
            this.setTheme('light');
        }

        this.setupToggleButton();
        this.watchSystemThemePreference();
    }

    setupToggleButton() {
        const toggleBtn = document.getElementById('dark-mode-toggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggleTheme());
            this.updateButtonText();
        }
    }

    toggleTheme() {
        const isDarkMode = document.body.classList.contains(this.DARK_MODE_CLASS);
        this.setTheme(isDarkMode ? 'light' : 'dark');
    }

    setTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add(this.DARK_MODE_CLASS);
            localStorage.setItem(this.THEME_KEY, 'dark');
            this.updateMetaThemeColor('#0f172a');
        } else {
            document.body.classList.remove(this.DARK_MODE_CLASS);
            localStorage.setItem(this.THEME_KEY, 'light');
            this.updateMetaThemeColor('#ffffff');
        }
        this.updateButtonText();
        this.dispatchThemeChangeEvent(theme);
    }

    updateButtonText() {
        const toggleBtn = document.getElementById('dark-mode-toggle');
        if (toggleBtn) {
            const isDarkMode = document.body.classList.contains(this.DARK_MODE_CLASS);
            toggleBtn.textContent = isDarkMode ? '☀️ Light' : '🌙 Dark';
        }
    }

    updateMetaThemeColor(color) {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        metaThemeColor.content = color;
    }

    watchSystemThemePreference() {
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
                if (!localStorage.getItem(this.THEME_KEY)) {
                    this.setTheme(e.matches ? 'dark' : 'light');
                }
            });
        }
    }

    dispatchThemeChangeEvent(theme) {
        const event = new CustomEvent('themechange', { detail: { theme } });
        window.dispatchEvent(event);
    }

    getCurrentTheme() {
        return document.body.classList.contains(this.DARK_MODE_CLASS) ? 'dark' : 'light';
    }
}

// Initialize theme manager
let themeManager;
document.addEventListener('DOMContentLoaded', function() {
    themeManager = new ThemeManager();
});

// Allow external access
window.ThemeManager = ThemeManager;
window.getTheme = () => themeManager ? themeManager.getCurrentTheme() : 'light';
window.setTheme = (theme) => themeManager ? themeManager.setTheme(theme) : null;

// CSS Variables for theme-aware colors
const updateThemeVariables = () => {
    const isDarkMode = document.body.classList.contains('dark-mode');
    const root = document.documentElement;
    
    if (isDarkMode) {
        root.style.setProperty('--light-bg', '#0f172a');
        root.style.setProperty('--light-text', '#f3f4f6');
    } else {
        root.style.setProperty('--light-bg', '#ffffff');
        root.style.setProperty('--light-text', '#1f2937');
    }
};

// Listen for theme changes and update variables
window.addEventListener('themechange', updateThemeVariables);

// Initial update
document.addEventListener('DOMContentLoaded', updateThemeVariables);
