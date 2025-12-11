# Quick Reference Card

Your cheat sheet for common tasks and updates.

## 🔗 Important File Locations

### Download Links (Update these first!)
```
File: download.html
Lines: 51, 306
Current: https://movies-downloader.netlify.app/
```

### App Name
```
Files: index.html, download.html
Search: "Movie Box"
Replace: Your App Name
```

### App Icon/Logo
```
index.html - Line 14
download.html - Lines 14, 28, 306
```

### App Version & Size
```
File: download.html
Lines: 36 (version), 40 (size), 44 (date)
```

## 🎨 Colors (CSS Variables)

### Quick Color Change
**File:** `styles.css` (Lines 8-11)

```css
--primary-color: #6366f1;    /* Main brand color */
--primary-dark: #4f46e5;     /* Darker shade */
--secondary-color: #10b981;  /* Success green */
```

### Popular Color Schemes

**Blue (Current)**
```css
--primary-color: #6366f1;
--primary-dark: #4f46e5;
```

**Purple**
```css
--primary-color: #a855f7;
--primary-dark: #9333ea;
```

**Green**
```css
--primary-color: #10b981;
--primary-dark: #059669;
```

**Red**
```css
--primary-color: #ef4444;
--primary-dark: #dc2626;
```

## 📊 Statistics & Numbers

### Homepage Stats
**File:** `index.html` (Lines 68-78)
```html
<div class="stat-number">5M+</div>  <!-- Downloads -->
<div class="stat-number">4.6</div>  <!-- Rating -->
<div class="stat-number">100K+</div> <!-- Reviews -->
```

### Download Page Stats
**File:** `download.html` (Lines 110-129)
```html
<div class="stat-title">4.6</div>         <!-- Rating -->
<div class="stat-subtitle">102,456 reviews</div>
<div class="stat-title">5M+</div>         <!-- Downloads -->
```

## 🖼️ Image Placeholders

### Sizes & Locations

| Image Type | Size | Location |
|------------|------|----------|
| Logo | 50x50 | Both HTML files, line 14 |
| App Icon | 120x120 | download.html, line 28 |
| Phone Mockup | 300x600 | index.html, line 57 |
| Screenshots | 300x600 | download.html, lines 140-154 |
| Sticky Icon | 50x50 | download.html, line 306 |

### Replace Pattern
```html
<!-- Old -->
<img src="https://via.placeholder.com/..." alt="...">

<!-- New -->
<img src="your-image-url.png" alt="...">
```

## 📝 Content Updates

### Hero Title
**File:** `index.html` (Line 28)
```html
<h1 class="hero-title">Your Main Headline Here</h1>
```

### App Description
**File:** `download.html` (Lines 159-177)
- Replace main paragraphs
- Update feature list

### FAQ Items
**File:** `download.html` (Lines 285-300)
```html
<div class="faq-item">
    <div class="faq-question">Your Question?</div>
    <div class="faq-answer">Your Answer.</div>
</div>
```

## 🛠️ Common Tasks

### Add Screenshot
**File:** `download.html` (After line 153)
```html
<div class="screenshot-item">
    <img src="new-screenshot.png" alt="Description" class="screenshot-img">
</div>
```

### Add FAQ
**File:** `download.html` (After line 299)
```html
<div class="faq-item">
    <div class="faq-question">New Question?</div>
    <div class="faq-answer">Answer here.</div>
</div>
```

### Add Feature Card
**File:** `index.html` (After line 106)
```html
<div class="feature-card">
    <div class="feature-card-icon">🎯</div>
    <h3 class="feature-card-title">Feature Name</h3>
    <p class="feature-card-description">Description here</p>
</div>
```

### Change Button Text
**File:** `download.html` (Lines 56, 312)
```html
Download APK  →  Get Your App
```

## 🧪 Testing Commands

### Run Local Server
```bash
cd /path/to/project
python3 -m http.server 8000
# Open: http://localhost:8000
```

### Test Mobile View
- Open DevTools (F12)
- Click device toggle (Ctrl+Shift+M)
- Select device or resize

## 🚀 Deploy Commands

### Netlify CLI
```bash
npm install -g netlify-cli
netlify deploy
```

### Surge
```bash
npm install -g surge
surge
```

### Git Push
```bash
git add .
git commit -m "Update APK download page"
git push
```

## 📱 Responsive Breakpoints

```
Desktop:       > 1024px
Tablet:        ≤ 1024px
Mobile:        ≤ 768px
Small Mobile:  ≤ 480px
```

## 🔍 Find & Replace Guide

### Global Updates

**App Name:**
- Find: `Movie Box`
- Replace: `Your App Name`
- Files: All HTML

**Download Link:**
- Find: `https://movies-downloader.netlify.app/`
- Replace: Your download URL
- File: `download.html`

**Version:**
- Find: `2.5.1`
- Replace: Your version
- File: `download.html`

**File Size:**
- Find: `16.1 MB`
- Replace: Your size
- File: `download.html`

## 🎯 Launch Checklist

### Must Do
- [ ] Update app name everywhere
- [ ] Change download button link
- [ ] Update app version and size
- [ ] Replace at least logo image
- [ ] Update primary color

### Should Do
- [ ] Replace all placeholder images
- [ ] Update all statistics
- [ ] Customize description
- [ ] Add real screenshots
- [ ] Update FAQ

### Nice to Have
- [ ] Add Google Analytics
- [ ] Create custom favicon
- [ ] Add Open Graph tags
- [ ] Optimize all images
- [ ] Add sitemap.xml

## 📚 Documentation Files

### Quick Access

| Need to... | Read this |
|------------|-----------|
| Get started fast | QUICK-START.md |
| Change colors, text | CUSTOMIZATION.md |
| Replace images | ASSETS.md |
| Deploy online | DEPLOYMENT.md |
| See all features | FEATURES.md |
| Overview | README.md |
| This card | QUICK-REFERENCE.md |

## 💡 Tips & Tricks

### Tip 1: Test Locally First
Always test changes locally before deploying.

### Tip 2: One Change at a Time
Make one change, test, then make another.

### Tip 3: Keep Backups
Save a copy before major changes.

### Tip 4: Use Real Data
Real stats and images build more trust.

### Tip 5: Mobile First
Most users will be on mobile - test there!

## 🐛 Quick Fixes

### Images Not Showing
1. Check file path is correct
2. Check image URL is accessible
3. Clear browser cache (Ctrl+F5)

### Styles Not Applied
1. Check CSS file path in HTML
2. Clear browser cache
3. Check for CSS syntax errors

### Button Not Working
1. Verify href attribute has URL
2. Check link is accessible
3. Test in incognito mode

### Mobile Layout Broken
1. Check viewport meta tag exists
2. Test on real device
3. Check media queries in CSS

## 🎨 Emoji Reference

For features and changelog:
- ✨ New features
- 🚀 Performance
- 🐛 Bug fixes
- 🔒 Security
- 📱 Mobile updates
- ⚡ Speed improvements
- 🎨 UI changes
- 📚 Documentation
- 🌐 i18n/translations

## 📞 Getting Help

### In Order:
1. Check this Quick Reference
2. Check QUICK-START.md
3. Check relevant guide (CUSTOMIZATION, ASSETS, DEPLOYMENT)
4. Check README.md
5. Search online for HTML/CSS help

---

**🔖 Bookmark this page for quick reference while working!**

**Pro Tip:** Keep this file open in a second editor window while you work.
