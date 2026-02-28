# College Event Website

A responsive and interactive college event website for the Department of Information Technology at Vivekanandha College of Technology for Women.

## Project Overview

This website provides:
- Complete event information (technical & non-technical)
- Online event registration system
- Event schedules and results display
- Interactive UI with animations
- Dark mode toggle
- Admin panel for event management
- Responsive design for all devices

## Project Structure

```
college event/
├── index.html                 # Homepage
├── events.html               # Events listing page
├── registration.html         # Registration form page
├── gallery.html             # Gallery page with filters
├── contact.html             # Contact page
├── admin-login.html         # Admin login page
│
├── admin/
│   └── admin-dashboard.html # Admin panel dashboard
│
├── css/
│   ├── style.css           # Main stylesheet
│   ├── responsive.css      # Responsive design styles
│   └── admin.css           # Admin panel styles
│
├── js/
│   ├── main.js             # Core functionality
│   ├── theme.js            # Dark mode toggle
│   ├── countdown.js        # Countdown timer
│   ├── slider.js           # Image slider/carousel
│   ├── form-validation.js  # Form validation
│   ├── gallery.js          # Gallery filtering
│   ├── contact.js          # Contact form
│   ├── admin-login.js      # Admin login validation
│   └── admin-dashboard.js  # Admin panel functionality
│
└── assets/
    ├── images/             # Event images
    └── videos/             # Event videos
```

## Features Implemented

### 1. **Home Page (index.html)**
- Hero section with gradient background
- Countdown timer to event date
- Scrolling announcements banner
- Event categories overview with cards
- Image slider/carousel
- About section
- Responsive footer

### 2. **Events Page (events.html)**
- Technical events listing
- Non-technical events listing
- Workshop sections
- Event details including:
  - Date, time, and venue
  - Event description
  - Rules & regulations
  - Coordinator information
  - "Register Now" buttons

### 3. **Registration Page (registration.html)**
- Comprehensive registration form with:
  - Personal information fields
  - College information
  - Event selection (multiple)
  - Additional preferences
  - Form validation using JavaScript
  - Terms & Conditions checkbox
  - CAPTCHA verification
- Success notification on submission
- LocalStorage integration for data persistence

### 4. **Gallery Page (gallery.html)**
- Image gallery with:
  - Filter options (All, Photos, Videos, Technical, Non-Technical)
  - Lightbox modal for full-size viewing
  - Hover effects and overlays
  - Media categorization
- Video support with play button overlay

### 5. **Contact Page (contact.html)**
- Contact form with validation
- Contact information display
- Google Maps integration
- FAQ section
- Social media links

### 6. **Admin Portal**
- **Admin Login (admin-login.html)**
  - Secure login form
  - Password visibility toggle
  - Remember me functionality
  - Demo credentials: admin@vit.edu.in / demo1234

- **Admin Dashboard (admin/admin-dashboard.html)**
  - Dashboard with statistics
  - Event management (Add, Edit, Delete)
  - Registration management (Approve, Reject)
  - Results upload system
  - Announcement posting
  - Gallery management
  - User management
  - Settings configuration

## Technology Stack

- **Frontend**: HTML, CSS, JavaScript
- **Styling**: CSS3 with Glassmorphism design
- **Storage**: LocalStorage for demo data
- **Responsive**: Mobile-first approach
- **Accessibility**: WCAG compliant

## Key Technologies & Techniques

### 1. **Dark Mode Implementation**
- Theme persistence using LocalStorage
- System preference detection
- CSS variables for theme switching
- Toggle button on all pages

### 2. **Form Validation**
- Real-time validation feedback
- Email, phone, and text validation
- Custom error messages
- Multiple form support

### 3. **Responsive Design**
- Mobile-first approach
- Breakpoints: 320px, 480px, 768px, 1024px
- Flexible grid layouts
- Touch-friendly interface

### 4. **Interactive Features**
- Countdown timer with auto-update
- Image carousel/slider with navigation
- Gallery filtering system
- Smooth scroll animations
- Hover effects and transitions

### 5. **Admin Panel**
- Section-based navigation
- Data management tables
- Modal dialogs
- Form submissions
- Session management

## How to Use

### Setup
1. Extract all files to a web server directory
2. Open `index.html` in a web browser
3. No backend setup required (uses LocalStorage)

### Navigation
- Use the top navigation bar to access different sections
- Hamburger menu available on mobile devices
- Dark mode toggle in the top-right corner

### Registration
1. Click "Register Now" button
2. Fill in all required fields
3. Select desired events
4. Accept Terms & Conditions
5. Submit the form
6. Confirmation message appears

### Admin Access
1. Navigate to admin-login.html
2. Use demo credentials:
   - Email: admin@vit.edu.in
   - Password: demo1234
3. Access dashboard to manage events and registrations

## Form Validation Rules

### Registration Form
- Full Name: Minimum 2 characters
- Email: Valid email format (user@example.com)
- Phone: 10-digit number
- College Name: Minimum 3 characters
- Events: At least one event selected
- Terms: Must be accepted

### Contact Form
- Name: Required
- Email: Valid format required
- Subject: Required dropdown selection
- Message: Minimum 10 characters

### Admin Login
- Admin ID: Required email format
- Password: Minimum 6 characters

## Responsive Breakpoints

- **Mobile**: 320px - 480px
- **Tablet**: 481px - 1024px
- **Desktop**: 1025px and above

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Features by Page

### index.html
- ✓ Animated navigation
- ✓ Hero section with particles
- ✓ Countdown timer
- ✓ Event cards with hover effects
- ✓ Image slider with dots and arrows
- ✓ Scrolling announcements
- ✓ Responsive layout

### events.html
- ✓ Multiple event categories
- ✓ Event details with rules
- ✓ Coordinator information
- ✓ Quick registration links

### registration.html
- ✓ Multi-section form
- ✓ Real-time validation
- ✓ Error messages
- ✓ Success notification
- ✓ Form data persistence

### gallery.html
- ✓ Dynamic filtering
- ✓ Lightbox modals
- ✓ Image overlays
- ✓ Video support

### contact.html
- ✓ Contact form
- ✓ Google Maps
- ✓ FAQ section
- ✓ Social links

### admin-dashboard.html
- ✓ Dashboard statistics
- ✓ Event management
- ✓ Registration approvals
- ✓ Results upload
- ✓ Announcements
- ✓ Gallery management
- ✓ User management

## Customization Guide

### Change Event Dates
In `js/countdown.js`, modify the event date:
```javascript
const eventDate = new Date();
eventDate.setDate(eventDate.getDate() + 7); // Change number of days
```

### Modify Colors
In `css/style.css`, update CSS variables:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    /* Change as needed */
}
```

### Add Events
Edit `events.html` and add new event items following the existing structure.

### Customize Admin Credentials
In `js/admin-login.js`, modify:
```javascript
const DEMO_CREDENTIALS = {
    id: 'admin@vit.edu.in',
    password: 'demo1234'
};
```

## Local Storage Data

The application uses LocalStorage to store:
- Theme preference (light/dark mode)
- Registration form data
- Contact messages
- Admin login status
- Announcements

## Future Enhancements

- Backend API integration (Node.js/PHP)
- Database setup (MySQL)
- Online payment gateway
- QR-based entry system
- AI chatbot support
- Live streaming integration
- Email notifications
- SMS alerts

## Performance Optimization

- Minified CSS and JavaScript
- Image optimization
- Lazy loading for images
- Efficient animations
- Debounced scroll events
- LocalStorage caching

## Accessibility Features

- WCAG color contrast compliance
- Keyboard navigation support
- Screen reader friendly
- Semantic HTML structure
- ARIA labels where needed
- Reduced motion preferences
- High contrast mode support

## Support

For issues or questions:
- Email: events@vit.edu.in
- Phone: +91-9876543210
- Contact form on contact.html

## License

© 2026 Department of IT, Vivekanandha College of Technology for Women. All rights reserved.

---

**Last Updated**: February 26, 2026
**Version**: 1.0
