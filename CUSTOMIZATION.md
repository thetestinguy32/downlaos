# Customization Guide

Complete guide to customizing your APK download website to match your brand and app.

## 🎨 Color Customization

### Primary Colors

**File:** `styles.css` (Lines 7-27)

```css
:root {
    --primary-color: #6366f1;        /* Main brand color - buttons, links */
    --primary-dark: #4f46e5;         /* Darker shade - gradients, hover states */
    --primary-light: #818cf8;        /* Lighter shade - accents */
    --secondary-color: #10b981;      /* Success/trust badges - green */
}
```

**How to Change:**
1. Choose your brand colors
2. Replace hex values in CSS variables
3. Keep contrast ratio for accessibility (test on [WebAIM](https://webaim.org/resources/contrastchecker/))

**Example - Blue to Red Theme:**
```css
:root {
    --primary-color: #ef4444;        /* Red */
    --primary-dark: #dc2626;         /* Dark red */
    --primary-light: #f87171;        /* Light red */
    --secondary-color: #10b981;      /* Keep green for trust badges */
}
```

### Background Colors

```css
:root {
    --bg-primary: #ffffff;           /* Main background - white */
    --bg-secondary: #f8fafc;         /* Page background - light gray */
    --bg-tertiary: #f1f5f9;          /* Cards/sections - lighter gray */
}
```

**Dark Theme Example:**
```css
:root {
    --bg-primary: #1e293b;           /* Dark background */
    --bg-secondary: #0f172a;         /* Darker background */
    --bg-tertiary: #334155;          /* Card background */
    --text-primary: #f1f5f9;         /* Light text */
    --text-secondary: #cbd5e1;       /* Secondary light text */
}
```

### Text Colors

```css
:root {
    --text-primary: #1e293b;         /* Main text color */
    --text-secondary: #64748b;       /* Secondary text */
    --text-light: #94a3b8;           /* Light/disabled text */
}
```

## 📝 Content Customization

### App Information

#### Basic Details
**File:** `download.html` (Lines 31-46)

```html
<h1 class="app-name">Your App Name</h1>
<p class="app-tagline">Your App Tagline</p>

<!-- Version Info -->
<span class="meta-value">3.0.1</span>  <!-- Your version -->
<span class="meta-value">25.5 MB</span>  <!-- Your file size -->
<span class="meta-value">Jan 15, 2024</span>  <!-- Your date -->
```

#### App Statistics
**File:** `download.html` (Lines 106-130)

```html
<!-- Update these values to match your app -->
<div class="stat-title">4.8</div>  <!-- Your rating -->
<div class="stat-subtitle">250,000 reviews</div>  <!-- Your review count -->

<div class="stat-title">10M+</div>  <!-- Your download count -->
<div class="stat-subtitle">Downloads</div>

<div class="stat-title">Jan 15</div>  <!-- Your update date -->
<div class="stat-subtitle">Last Updated</div>
```

### Download Button Link

**File:** `download.html` (Lines 51 and 306)

Both locations need to be updated:

```html
<!-- Main download button -->
<a href="YOUR_APK_DOWNLOAD_LINK" class="btn btn-primary btn-download" id="mainDownloadBtn">
    <!-- ... -->
    Download APK
</a>

<!-- Sticky download button -->
<a href="YOUR_APK_DOWNLOAD_LINK" class="btn btn-primary btn-sticky">
    Download APK
</a>
```

**Options for download link:**
- Direct APK file: `./your-app.apk`
- External CDN: `https://cdn.example.com/your-app.apk`
- Download page: `https://example.com/download`
- File hosting: `https://your-netlify-site.netlify.app/`

### App Description

**File:** `download.html` (Lines 158-180)

```html
<div class="description-content">
    <p>Replace this with your app's main description. Explain what your app does and why users should download it.</p>
    
    <p>Add a second paragraph with more details about features and benefits.</p>
    
    <h3 class="description-subtitle">Key Features:</h3>
    <ul class="feature-list">
        <li>🎯 Your Feature 1</li>
        <li>📱 Your Feature 2</li>
        <li>⚡ Your Feature 3</li>
        <li>🔒 Your Feature 4</li>
        <!-- Add more features -->
    </ul>
</div>
```

### System Requirements

**File:** `download.html` (Lines 185-221)

#### Minimum Requirements
```html
<li>
    <span class="spec-label">Android Version</span>
    <span class="spec-value">6.0 or higher</span>
</li>
<li>
    <span class="spec-label">RAM</span>
    <span class="spec-value">3 GB</span>
</li>
<li>
    <span class="spec-label">Storage</span>
    <span class="spec-value">100 MB free space</span>
</li>
<li>
    <span class="spec-label">Processor</span>
    <span class="spec-value">Quad-core 1.5 GHz</span>
</li>
```

#### Recommended Requirements
Update the same way in the recommended section.

### Changelog/What's New

**File:** `download.html` (Lines 268-279)

```html
<ul class="changelog-list">
    <li>✨ Your new feature or improvement</li>
    <li>🚀 Performance enhancement you added</li>
    <li>🐛 Bug you fixed</li>
    <li>🔒 Security improvement</li>
    <!-- Add more items -->
</ul>
```

**Emoji Guide for Changelog:**
- ✨ New features
- 🚀 Performance improvements
- 🐛 Bug fixes
- 🔒 Security updates
- 📱 UI/UX improvements
- ⚡ Speed improvements
- 🌐 New language support

### FAQ Section

**File:** `download.html` (Lines 284-300)

```html
<div class="faq-item">
    <div class="faq-question">Your Question Here?</div>
    <div class="faq-answer">Your answer to the question.</div>
</div>
```

**Add More FAQs:**
```html
<div class="faq-item">
    <div class="faq-question">How do I update the app?</div>
    <div class="faq-answer">Download the latest version and install it over the existing app.</div>
</div>

<div class="faq-item">
    <div class="faq-question">Does it work offline?</div>
    <div class="faq-answer">Yes, you can use many features offline after initial setup.</div>
</div>
```

## 🏠 Homepage Customization

### Hero Section

**File:** `index.html` (Lines 28-53)

```html
<h1 class="hero-title">Your Main Headline</h1>
<p class="hero-description">
    Your compelling description that explains what your app does 
    and why users should download it.
</p>
```

### Hero Features
```html
<div class="feature-item">
    <span class="feature-icon">✓</span>
    <span>Your Feature 1</span>
</div>
<div class="feature-item">
    <span class="feature-icon">✓</span>
    <span>Your Feature 2</span>
</div>
```

### Trust Statistics

**File:** `index.html` (Lines 67-78)

```html
<div class="stat-number">10M+</div>  <!-- Your downloads -->
<div class="stat-label">Downloads</div>

<div class="stat-number">4.8</div>  <!-- Your rating -->
<div class="stat-label">Rating</div>

<div class="stat-number">250K+</div>  <!-- Your reviews -->
<div class="stat-label">Reviews</div>
```

### Feature Cards

**File:** `index.html` (Lines 87-106)

```html
<div class="feature-card">
    <div class="feature-card-icon">🎯</div>  <!-- Your emoji/icon -->
    <h3 class="feature-card-title">Your Feature Title</h3>
    <p class="feature-card-description">Description of this feature</p>
</div>
```

**Add More Cards:**
Just duplicate the `feature-card` div and update content.

## 🎭 Typography Customization

### Font Family

**File:** `styles.css` (Line 31)

```css
body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}
```

**Use Google Fonts:**
1. Add to HTML `<head>`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

2. Update CSS:
```css
body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### Font Sizes

**File:** `styles.css`

```css
/* Hero Title */
.hero-title {
    font-size: 48px;  /* Adjust as needed */
}

/* Section Titles */
.section-title {
    font-size: 32px;  /* Adjust as needed */
}

/* Body Text */
body {
    font-size: 16px;  /* Base size */
}
```

## 🔘 Button Customization

### Button Styles

**File:** `styles.css` (Lines 80-100)

```css
.btn-primary {
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
    color: white;
    box-shadow: var(--shadow-md);
    padding: 12px 24px;  /* Adjust padding */
    border-radius: 12px;  /* Adjust roundness */
}
```

**Solid Color Instead of Gradient:**
```css
.btn-primary {
    background: var(--primary-color);  /* Solid color */
    color: white;
}
```

**More Rounded Buttons:**
```css
.btn {
    border-radius: 24px;  /* Very rounded */
}
```

## 📱 Mobile Customization

### Breakpoints

**File:** `styles.css` (Lines 844-1058)

Current breakpoints:
- 1024px - Tablet
- 768px - Mobile
- 480px - Small mobile

**Add Custom Breakpoint:**
```css
@media (max-width: 600px) {
    /* Your custom styles */
    .hero-title {
        font-size: 24px;
    }
}
```

## 🔧 Advanced Customization

### Animation Speed

**File:** `styles.css` (Line 27)

```css
:root {
    --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

**Make faster:**
```css
--transition: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);
```

**Make slower:**
```css
--transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
```

### Border Radius

**File:** `styles.css` (Lines 23-26)

```css
:root {
    --radius-sm: 8px;   /* Small elements */
    --radius-md: 12px;  /* Medium elements */
    --radius-lg: 16px;  /* Large cards */
    --radius-xl: 24px;  /* Extra large */
}
```

**More Angular Design:**
```css
:root {
    --radius-sm: 4px;
    --radius-md: 6px;
    --radius-lg: 8px;
    --radius-xl: 12px;
}
```

**Very Rounded Design:**
```css
:root {
    --radius-sm: 12px;
    --radius-md: 16px;
    --radius-lg: 24px;
    --radius-xl: 32px;
}
```

### Shadows

**File:** `styles.css` (Lines 19-22)

```css
:root {
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
    --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07);
    --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
    --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);
}
```

**Softer Shadows:**
```css
:root {
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.03);
    --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.04);
    --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.06);
    --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.08);
}
```

**Stronger Shadows:**
```css
:root {
    --shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.1);
    --shadow-md: 0 6px 12px rgba(0, 0, 0, 0.15);
    --shadow-lg: 0 15px 25px rgba(0, 0, 0, 0.2);
    --shadow-xl: 0 25px 35px rgba(0, 0, 0, 0.25);
}
```

## 🎯 Trust Badge Customization

### Badge Colors

**File:** `download.html` (Lines 60-103)

Trust badges use SVG icons. To change colors, update the `stroke` attribute:

```html
<!-- Green badges (current) -->
<path ... stroke="#10b981" />

<!-- Change to blue -->
<path ... stroke="#3b82f6" />

<!-- Change to your brand color -->
<path ... stroke="var(--primary-color)" />
```

### Add More Badges

```html
<div class="badge-item">
    <div class="badge-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <!-- Your SVG icon -->
        </svg>
    </div>
    <div class="badge-text">
        <div class="badge-title">Your Badge Title</div>
        <div class="badge-subtitle">Subtitle</div>
    </div>
</div>
```

## 🚀 Performance Optimization

### Image Lazy Loading

Add to images below the fold:
```html
<img src="image.jpg" loading="lazy" alt="Description">
```

### Minify CSS

Use tools like:
- [CSS Minifier](https://cssminifier.com/)
- [Clean CSS](https://www.cleancss.com/)

### Minify JavaScript

Use tools like:
- [JavaScript Minifier](https://javascript-minifier.com/)
- [UglifyJS](https://github.com/mishoo/UglifyJS)

## 📋 Customization Checklist

- [ ] Update all app names and text content
- [ ] Change primary brand colors
- [ ] Replace all placeholder images
- [ ] Update download button links
- [ ] Customize app statistics and metrics
- [ ] Update app description and features
- [ ] Modify system requirements
- [ ] Update changelog/what's new
- [ ] Customize FAQ section
- [ ] Update metadata and SEO tags
- [ ] Test on multiple devices
- [ ] Optimize images
- [ ] Test all links
- [ ] Verify responsive design

---

**Pro Tip:** Make one change at a time and test to ensure everything still works correctly!
