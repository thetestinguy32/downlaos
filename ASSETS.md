# Assets Guide

This guide explains how to replace placeholder images and customize visual assets for your APK download website.

## 📸 Image Assets Needed

### 1. App Logo (Header)
- **Location**: `index.html` and `download.html`
- **Current**: `https://via.placeholder.com/50x50/6366f1/ffffff?text=MB`
- **Recommended Size**: 50x50px (or up to 100x100px for retina displays)
- **Format**: PNG, SVG, or WebP
- **Usage**: Appears in the header navigation

**How to Replace:**
```html
<!-- Find this in both HTML files -->
<img src="YOUR_LOGO_URL_HERE" alt="Your App Name Logo" class="logo-img">
```

### 2. App Icon (Download Page)
- **Location**: `download.html`
- **Current**: `https://via.placeholder.com/120x120/6366f1/ffffff?text=MB`
- **Recommended Size**: 120x120px (or 240x240px for retina)
- **Format**: PNG with transparency or SVG
- **Usage**: Large app icon on download page header

**How to Replace:**
```html
<img src="YOUR_APP_ICON_URL" alt="Your App Icon" class="app-icon">
```

### 3. Sticky Download Icon
- **Location**: `download.html` (sticky button section)
- **Current**: `https://via.placeholder.com/50x50/6366f1/ffffff?text=MB`
- **Recommended Size**: 50x50px
- **Format**: PNG or SVG
- **Usage**: Small icon in sticky download bar

**How to Replace:**
```html
<img src="YOUR_ICON_URL" alt="Your App" class="sticky-icon">
```

### 4. Hero Phone Mockup
- **Location**: `index.html`
- **Current**: `https://via.placeholder.com/300x600/1e293b/ffffff?text=Movie+Box+App`
- **Recommended Size**: 300x600px (phone screen ratio 1:2)
- **Format**: PNG with transparency
- **Usage**: Animated phone mockup on homepage

**How to Replace:**
```html
<img src="YOUR_PHONE_MOCKUP_URL" alt="Your App Screenshot">
```

**Tips for Phone Mockup:**
- Use actual app screenshot inside a phone frame
- Maintain 1:2 aspect ratio (e.g., 400x800, 500x1000)
- Add transparency around the phone frame for best effect
- Consider using tools like [MockUPhone](https://mockuphone.com/) or [Smartmockups](https://smartmockups.com/)

### 5. App Screenshots (Gallery)
- **Location**: `download.html` - Screenshots Section
- **Current**: 4 placeholder images
- **Recommended Size**: 300x600px each (mobile screenshot size)
- **Format**: PNG or WebP
- **Usage**: Horizontally scrollable screenshot gallery

**Current Placeholders:**
1. `https://via.placeholder.com/300x600/1e293b/ffffff?text=Home+Screen`
2. `https://via.placeholder.com/300x600/1e293b/ffffff?text=Browse+Movies`
3. `https://via.placeholder.com/300x600/1e293b/ffffff?text=Movie+Details`
4. `https://via.placeholder.com/300x600/1e293b/ffffff?text=Player+View`

**How to Replace:**
```html
<div class="screenshot-item">
    <img src="screenshots/screenshot1.png" alt="Home Screen" class="screenshot-img">
</div>
<div class="screenshot-item">
    <img src="screenshots/screenshot2.png" alt="Browse Movies" class="screenshot-img">
</div>
<!-- Add more screenshots as needed -->
```

## 🎨 Asset Organization

### Recommended Folder Structure

```
project/
├── assets/
│   ├── icons/
│   │   ├── logo.png          (50x50 or 100x100)
│   │   ├── app-icon.png      (120x120 or 240x240)
│   │   └── favicon.svg       (existing)
│   ├── screenshots/
│   │   ├── screenshot1.png   (300x600)
│   │   ├── screenshot2.png   (300x600)
│   │   ├── screenshot3.png   (300x600)
│   │   └── screenshot4.png   (300x600)
│   └── hero/
│       └── phone-mockup.png  (300x600)
├── index.html
├── download.html
├── styles.css
└── script.js
```

## 📐 Image Specifications

### Logo Requirements
- **Dimensions**: 50x50px to 100x100px
- **File Size**: < 50KB
- **Formats**: PNG (with transparency), SVG (preferred)
- **Background**: Transparent or solid color

### App Icon Requirements
- **Dimensions**: 120x120px to 240x240px (2x for retina)
- **File Size**: < 100KB
- **Formats**: PNG (with transparency), SVG
- **Style**: Rounded corners applied via CSS (don't pre-round)

### Screenshot Requirements
- **Dimensions**: 300x600px (or any 1:2 ratio)
- **File Size**: < 200KB each
- **Format**: PNG (best quality) or WebP (best compression)
- **Content**: 
  - Capture actual app screens
  - Use clean, representative screens
  - Avoid cluttered or confusing screens
  - Show key features and UI

### Phone Mockup Requirements
- **Dimensions**: 300x600px to 400x800px
- **File Size**: < 300KB
- **Format**: PNG with transparency
- **Style**: Modern phone frame with screen content
- **Tip**: Use mockup generators for professional look

## 🖼️ Creating Quality Screenshots

### Using Android Device/Emulator
1. Open your app
2. Navigate to key screens
3. Take screenshots (Power + Volume Down on most Android devices)
4. Transfer to computer
5. Resize if needed (use tools like Photoshop, GIMP, or online tools)

### Screenshot Best Practices
- Use a clean, fresh install of the app
- Choose screens that highlight main features
- Ensure text is readable
- Show variety (home, browse, detail, player views)
- Keep UI elements visible and clear

### Optimization Tools
- **TinyPNG**: Compress PNG files - https://tinypng.com/
- **Squoosh**: Advanced image optimization - https://squoosh.app/
- **ImageOptim**: Mac app for image optimization
- **GIMP**: Free photo editing - https://www.gimp.org/

## 🔄 Batch Replace Guide

### Using Local Files

1. Create an `assets` folder in your project
2. Add all your images to appropriate subfolders
3. Update all image sources:

```html
<!-- Instead of -->
<img src="https://via.placeholder.com/..." alt="...">

<!-- Use -->
<img src="assets/icons/logo.png" alt="...">
```

### Using External CDN

If hosting images separately:

```html
<img src="https://your-cdn.com/images/logo.png" alt="...">
```

### Using Cloud Storage

Popular options:
- **Cloudinary**: Image hosting with optimization
- **Imgur**: Simple image hosting
- **AWS S3**: Professional cloud storage
- **Google Cloud Storage**: Scalable image hosting

## 🎯 Quick Replacement Checklist

- [ ] Replace header logo (2 locations: index.html, download.html)
- [ ] Replace app icon on download page
- [ ] Replace sticky download icon
- [ ] Replace hero phone mockup on homepage
- [ ] Replace 4 screenshot images in gallery
- [ ] Add more screenshots if desired
- [ ] Update all alt texts to match your app
- [ ] Test all images load correctly
- [ ] Optimize image file sizes
- [ ] Test on mobile devices

## 💡 Pro Tips

### Image Optimization
- Always compress images before uploading
- Use WebP format for better compression (with PNG fallback)
- Consider lazy loading for screenshots
- Use appropriate image dimensions (don't serve 2000px images scaled to 300px)

### Alt Text Guidelines
- Be descriptive: "Movie Box home screen showing featured movies"
- Not just: "Screenshot"
- Helps with SEO and accessibility

### Retina Displays
Consider serving 2x images for high-DPI screens:
```html
<img src="icon.png" srcset="icon.png 1x, icon@2x.png 2x" alt="Icon">
```

### Testing
After replacing images:
1. Test on desktop browsers
2. Test on mobile devices
3. Check loading times
4. Verify images look crisp on retina displays
5. Test horizontal scrolling on screenshots

## 📝 SVG vs PNG

### Use SVG for:
- Logos
- Icons
- Simple graphics
- When you need infinite scalability

### Use PNG for:
- Screenshots
- Photos
- Complex images
- When you need transparency with photos

### Use WebP for:
- Screenshots (modern browsers)
- Better compression than PNG
- Smaller file sizes

---

**Need Help?** 
- Visit [PlaceIMG](https://placeimg.com/) for testing with different placeholder images
- Use [Lorem Picsum](https://picsum.photos/) for random test images
- Check [Unsplash](https://unsplash.com/) for free stock photos
