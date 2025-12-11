# Movie Box APK Download Website

A beautiful, responsive APK downloading webpage built with pure HTML, CSS, and JavaScript. Features a clean, trustable design with smooth animations and modern UI/UX.

## 🎯 Quick Start

### Preview Locally (Test Now)
```bash
# Run this command in the project folder
./preview.sh          # Mac/Linux
preview.bat           # Windows

# Or manually
python3 -m http.server 8000
```
Then open: `http://localhost:8000/`

### Deploy Online (2 Minutes)
1. Go to [Netlify.com](https://www.netlify.com/)
2. Drag your project folder
3. Done! ✅

**📖 Full Guide:** See [HOW-TO-PREVIEW-AND-HOST.md](HOW-TO-PREVIEW-AND-HOST.md)

---

## 🚀 Features

### Homepage
- Clean hero section with call-to-action
- Trust statistics (downloads, ratings, reviews)
- Feature cards showcasing app benefits
- Fully responsive design
- Smooth animations and transitions

### Download Page
- App icon and metadata display (version, size, updated date)
- Prominent download button linking to APK
- Trust badges (Secured App, Android Verified, Play Protect, Top Rated)
- App statistics with ratings and download counts
- Horizontally scrollable screenshot gallery
- Detailed app description
- System requirements (minimum and recommended)
- Step-by-step installation guide
- Version changelog
- FAQ section
- Sticky download button that appears on scroll

## 📱 Responsive Design

The website is fully optimized for all devices:
- **Desktop**: Full-featured layout with animations
- **Tablet** (≤1024px): Optimized grid layouts
- **Mobile** (≤768px): Single-column layouts, touch-friendly
- **Small Mobile** (≤480px): Compact design for small screens

## 🎨 Customization Guide

### Update App Information

#### 1. Change App Name and Icon
**File:** `index.html` and `download.html`

Replace the logo placeholder:
```html
<img src="YOUR_LOGO_URL" alt="Your App Name" class="logo-img">
<span class="logo-text">Your App Name</span>
```

Replace the app icon on download page:
```html
<img src="YOUR_ICON_URL" alt="Your App Icon" class="app-icon">
```

#### 2. Update Download Link
**File:** `download.html`

Find both download buttons and update the href:
```html
<a href="YOUR_DOWNLOAD_LINK" class="btn btn-primary btn-download">
```

Current link: `https://movies-downloader.netlify.app/`

#### 3. Change App Metadata
**File:** `download.html` (lines 34-45)

Update version, size, and date:
```html
<span class="meta-value">Your Version</span>
<span class="meta-value">Your Size</span>
<span class="meta-value">Your Date</span>
```

#### 4. Update Screenshots
**File:** `download.html` (lines 140-154)

Replace placeholder screenshot URLs:
```html
<img src="YOUR_SCREENSHOT_1_URL" alt="Screenshot 1">
<img src="YOUR_SCREENSHOT_2_URL" alt="Screenshot 2">
<img src="YOUR_SCREENSHOT_3_URL" alt="Screenshot 3">
<img src="YOUR_SCREENSHOT_4_URL" alt="Screenshot 4">
```

Add more screenshots by copying the screenshot-item div:
```html
<div class="screenshot-item">
    <img src="YOUR_SCREENSHOT_URL" alt="Screenshot N" class="screenshot-img">
</div>
```

#### 5. Customize Colors
**File:** `styles.css` (lines 11-24)

Update CSS variables:
```css
:root {
    --primary-color: #6366f1;        /* Main brand color */
    --primary-dark: #4f46e5;         /* Darker shade */
    --primary-light: #818cf8;        /* Lighter shade */
    --secondary-color: #10b981;      /* Accent color */
    /* ... other variables */
}
```

#### 6. Update App Description
**File:** `download.html` (lines 158-180)

Edit the description paragraphs and feature list to match your app.

#### 7. Modify System Requirements
**File:** `download.html` (lines 185-221)

Update the minimum and recommended specifications.

#### 8. Edit FAQ Section
**File:** `download.html` (lines 281-300)

Add or modify questions and answers:
```html
<div class="faq-item">
    <div class="faq-question">Your Question?</div>
    <div class="faq-answer">Your Answer</div>
</div>
```

## 🛠️ Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript**: No frameworks or dependencies
- **SVG Icons**: Scalable vector graphics for crisp icons

## 📂 File Structure

```
project/
├── index.html          # Homepage
├── download.html       # Download/App detail page
├── styles.css          # All styling
├── script.js          # JavaScript functionality
├── .gitignore         # Git ignore rules
├── README.md          # This file
└── Movie Box.apk      # APK file (example)
```

## ⚡ JavaScript Features

- **Sticky Download Button**: Appears when scrolling past main download button
- **Smooth Screenshot Scrolling**: Mouse drag and touch swipe support
- **Scroll Animations**: Elements fade in as they enter viewport
- **Active Navigation**: Highlights current page in navigation
- **Responsive Header**: Hides on scroll down, shows on scroll up
- **Intersection Observer**: Performance-optimized animations
- **Touch Support**: Full touch gesture support for mobile devices

## 🎯 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 SEO Optimized

- Semantic HTML5 elements
- Meta descriptions
- Proper heading hierarchy
- Alt text for images
- Mobile-friendly design

## 🚀 Deployment

### Option 1: GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select branch and root folder

### Option 2: Netlify
1. Drag and drop the folder to Netlify
2. Or connect your Git repository
3. Deploy automatically

### Option 3: Any Static Host
Upload all files to your web hosting provider:
- index.html
- download.html
- styles.css
- script.js

## 📊 Performance Features

- Optimized animations with CSS transforms
- Lazy loading with Intersection Observer
- Minimal JavaScript footprint
- No external dependencies
- Reduced motion support for accessibility

## 🎨 Design Principles

- **Clean & Trustable**: Professional appearance builds user trust
- **Mobile-First**: Designed for mobile, enhanced for desktop
- **Smooth Animations**: Subtle transitions enhance user experience
- **Accessibility**: Supports reduced motion preferences
- **Performance**: Optimized for fast loading

## 📱 Testing

Test the website on multiple devices:
1. Desktop browsers (Chrome, Firefox, Safari)
2. Tablet (iPad, Android tablets)
3. Mobile phones (iOS, Android)
4. Test horizontal scrolling on screenshot section
5. Test sticky download button appearance
6. Verify all links work correctly

## 🔧 Development

To run locally:
```bash
# Using Python
python3 -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📄 License

Free to use and modify for your projects.

## 🤝 Credits

- Design: Modern, clean APK download page
- Icons: SVG icons for trust badges and UI elements
- Fonts: System fonts for best performance

---

**Need Help?** Check the customization guide above or modify the code to fit your needs. The code is well-commented and organized for easy editing.
