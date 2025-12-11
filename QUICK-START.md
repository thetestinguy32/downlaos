# Quick Start Guide

Get your APK download website up and running in 5 minutes!

## ⚡ 5-Minute Setup

### Step 1: Update Basic Information (2 minutes)

#### A. App Name
Replace "Movie Box" with your app name in:
- `index.html` - Line 15, 31
- `download.html` - Line 15, 31

```html
<span class="logo-text">Your App Name</span>
<h1 class="app-name">Your App Name</h1>
```

#### B. Download Link
Update in `download.html` - Lines 51 and 306:

```html
<a href="YOUR_DOWNLOAD_LINK">
```

Replace `YOUR_DOWNLOAD_LINK` with your APK download URL.

#### C. App Size
Update in `download.html` - Line 40:

```html
<span class="meta-value">YOUR_SIZE MB</span>
```

### Step 2: Update Images (1 minute)

Replace placeholder image URLs in both HTML files:

```html
<!-- Logo (50x50) -->
<img src="your-logo-url.png" alt="Your App">

<!-- App Icon (120x120) - download.html -->
<img src="your-icon-url.png" alt="Your App Icon">

<!-- Screenshots (300x600) - download.html -->
<img src="screenshot1.png" alt="Screenshot 1">
```

### Step 3: Customize Colors (1 minute)

Edit `styles.css` - Lines 8-11:

```css
:root {
    --primary-color: #YOUR_COLOR;
    --primary-dark: #YOUR_DARK_COLOR;
}
```

Use a [color picker](https://htmlcolorcodes.com/) to find hex codes.

### Step 4: Test Locally (30 seconds)

```bash
# In project directory
python3 -m http.server 8000
```

Open: `http://localhost:8000`

### Step 5: Deploy (30 seconds)

**Easiest: Netlify**
1. Go to [netlify.com](https://netlify.com)
2. Drag your project folder
3. Done! ✅

---

## 🎯 Most Common Updates

### Change Download Button Text

**File:** `download.html`

```html
<!-- Find and replace text -->
Download APK  →  Get Your App
```

### Update Statistics

**Files:** `index.html` and `download.html`

```html
<!-- Downloads -->
<div class="stat-number">5M+</div>  →  <div class="stat-number">YOUR_COUNT</div>

<!-- Rating -->
<div class="stat-number">4.6</div>  →  <div class="stat-number">YOUR_RATING</div>
```

### Modify Description

**File:** `download.html` - Lines 159-177

Replace paragraphs with your app description.

---

## 📁 File Reference

| File | Purpose | Edit? |
|------|---------|-------|
| `index.html` | Homepage | ✅ Yes - Update text, stats |
| `download.html` | Download page | ✅ Yes - Update everything |
| `styles.css` | Styling | ⚠️ Optional - Colors only |
| `script.js` | Functionality | ❌ No - Works as-is |
| `favicon.svg` | Browser icon | ⚠️ Optional - Replace if needed |

---

## 🆘 Need More Help?

- **Detailed customization:** See [CUSTOMIZATION.md](CUSTOMIZATION.md)
- **Replace images:** See [ASSETS.md](ASSETS.md)
- **Deploy online:** See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Full documentation:** See [README.md](README.md)

---

## ✅ Pre-Launch Checklist

Quick checks before going live:

- [ ] Updated app name everywhere
- [ ] Changed download link to your APK
- [ ] Replaced at least the main logo
- [ ] Updated app size and version
- [ ] Changed at least one color to your brand
- [ ] Tested on your phone
- [ ] Clicked the download button to verify it works

**Ready?** Deploy to Netlify and share your link! 🚀

---

## 🎨 Quick Color Themes

Copy & paste into `styles.css` (lines 8-11):

### Blue (Default)
```css
--primary-color: #6366f1;
--primary-dark: #4f46e5;
```

### Purple
```css
--primary-color: #a855f7;
--primary-dark: #9333ea;
```

### Green
```css
--primary-color: #10b981;
--primary-dark: #059669;
```

### Red
```css
--primary-color: #ef4444;
--primary-dark: #dc2626;
```

### Orange
```css
--primary-color: #f97316;
--primary-dark: #ea580c;
```

### Pink
```css
--primary-color: #ec4899;
--primary-dark: #db2777;
```

---

## 💡 Pro Tips

1. **Start Simple**: Don't customize everything at once. Get the basics working first.

2. **Test Often**: After each change, refresh your browser to see the result.

3. **Mobile First**: Always test on your phone - that's where most users will be.

4. **Use Real Data**: Replace placeholder stats with your actual app statistics.

5. **Good Screenshots**: High-quality screenshots make a huge difference!

---

**Ready to customize more?** Check out the detailed guides:
- [📖 Full README](README.md)
- [🎨 Customization Guide](CUSTOMIZATION.md)
- [🖼️ Assets Guide](ASSETS.md)
- [🚀 Deployment Guide](DEPLOYMENT.md)
