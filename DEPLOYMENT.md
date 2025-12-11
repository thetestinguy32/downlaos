# Deployment Guide

Complete guide to deploying your APK download website to various hosting platforms.

## 🚀 Quick Deployment Options

### 1. Netlify (Recommended - Easiest)

#### Option A: Drag & Drop
1. Go to [Netlify](https://www.netlify.com/)
2. Sign up or log in
3. Drag your project folder to the Netlify dashboard
4. Your site will be live in seconds!
5. Get a URL like: `your-site-name.netlify.app`

#### Option B: Git Integration
1. Push your code to GitHub, GitLab, or Bitbucket
2. Log in to Netlify
3. Click "New site from Git"
4. Connect your repository
5. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: (leave empty or set to root)
6. Click "Deploy site"

**Custom Domain:**
- Go to Site Settings → Domain Management
- Add your custom domain
- Update DNS settings as instructed

**Advantages:**
- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ CDN included
- ✅ Continuous deployment from Git
- ✅ Free custom domain support

### 2. Vercel

1. Go to [Vercel](https://vercel.com/)
2. Sign up with GitHub, GitLab, or Bitbucket
3. Click "New Project"
4. Import your repository
5. Framework Preset: "Other"
6. Click "Deploy"

**Advantages:**
- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ Fast global CDN
- ✅ GitHub integration
- ✅ Instant rollbacks

### 3. GitHub Pages

1. Push your code to a GitHub repository
2. Go to repository Settings
3. Navigate to "Pages" in the left sidebar
4. Source: Select your branch (usually `main`)
5. Folder: Select `/ (root)`
6. Click "Save"
7. Your site will be at: `https://username.github.io/repository-name/`

**Important for GitHub Pages:**
If your site is in a subdirectory, update all asset paths from:
```html
<link rel="stylesheet" href="styles.css">
```
to:
```html
<link rel="stylesheet" href="/repository-name/styles.css">
```

**Advantages:**
- ✅ Free for public repositories
- ✅ Easy integration with Git workflow
- ✅ Custom domain support
- ✅ HTTPS included

### 4. Cloudflare Pages

1. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
2. Sign up or log in
3. Click "Create a project"
4. Connect your Git repository
5. Configure:
   - Build command: (leave empty)
   - Build output directory: (leave empty)
6. Click "Save and Deploy"

**Advantages:**
- ✅ Free tier available
- ✅ Cloudflare CDN
- ✅ Excellent performance
- ✅ Unlimited bandwidth
- ✅ HTTPS included

### 5. Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Initialize Firebase:
```bash
firebase login
firebase init hosting
```

3. Configuration:
   - Public directory: `.` (current directory)
   - Single-page app: `No`
   - Don't overwrite existing files

4. Deploy:
```bash
firebase deploy
```

**Advantages:**
- ✅ Free tier: 10GB storage, 360MB/day transfer
- ✅ Google's CDN
- ✅ Custom domain support
- ✅ HTTPS included

### 6. Surge.sh

1. Install Surge:
```bash
npm install -g surge
```

2. Deploy:
```bash
cd /path/to/your/project
surge
```

3. Follow prompts:
   - Email and password (first time)
   - Confirm project path
   - Choose domain name

**Advantages:**
- ✅ Super simple CLI
- ✅ Free custom subdomains
- ✅ HTTPS support
- ✅ Fast deployment

## 🔧 Pre-Deployment Checklist

### Required Steps
- [ ] Test website locally
- [ ] Replace all placeholder images
- [ ] Update all text content
- [ ] Verify download links work
- [ ] Test on mobile devices
- [ ] Optimize all images
- [ ] Update meta tags and SEO
- [ ] Test all navigation links
- [ ] Verify responsive design
- [ ] Check browser compatibility

### Optional But Recommended
- [ ] Add favicon (✅ Already included as favicon.svg)
- [ ] Add Open Graph tags for social sharing
- [ ] Add analytics (Google Analytics, Plausible, etc.)
- [ ] Set up custom 404 page
- [ ] Add sitemap.xml
- [ ] Add robots.txt
- [ ] Minify CSS and JavaScript
- [ ] Enable gzip compression
- [ ] Test page load speed

## 🌐 Custom Domain Setup

### Step 1: Get a Domain
Purchase from:
- [Namecheap](https://www.namecheap.com/)
- [Google Domains](https://domains.google/)
- [Cloudflare](https://www.cloudflare.com/products/registrar/)
- [GoDaddy](https://www.godaddy.com/)

### Step 2: Configure DNS

#### For Netlify:
```
Type    Name    Value
A       @       75.2.60.5
CNAME   www     your-site.netlify.app
```

#### For Vercel:
```
Type    Name    Value
A       @       76.76.21.21
CNAME   www     cname.vercel-dns.com
```

#### For GitHub Pages:
```
Type    Name    Value
A       @       185.199.108.153
A       @       185.199.109.153
A       @       185.199.110.153
A       @       185.199.111.153
CNAME   www     username.github.io
```

### Step 3: Wait for DNS Propagation
- Can take 1-48 hours
- Check status: [DNS Checker](https://dnschecker.org/)

## 📊 Adding Analytics

### Google Analytics

1. Create account at [Google Analytics](https://analytics.google.com/)
2. Get tracking ID
3. Add to HTML `<head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Plausible Analytics (Privacy-Friendly)

Add to HTML `<head>`:
```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

## 🎯 SEO Optimization

### Add Open Graph Tags

Add to `<head>` in both HTML files:

```html
<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://yoursite.com/">
<meta property="og:title" content="Movie Box - Download APK">
<meta property="og:description" content="Stream and download your favorite movies and TV shows">
<meta property="og:image" content="https://yoursite.com/og-image.jpg">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="https://yoursite.com/">
<meta property="twitter:title" content="Movie Box - Download APK">
<meta property="twitter:description" content="Stream and download your favorite movies and TV shows">
<meta property="twitter:image" content="https://yoursite.com/og-image.jpg">
```

### Create sitemap.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yoursite.com/</loc>
    <lastmod>2024-12-11</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://yoursite.com/download.html</loc>
    <lastmod>2024-12-11</lastmod>
    <priority>0.9</priority>
  </url>
</urlset>
```

### Create robots.txt

```
User-agent: *
Allow: /

Sitemap: https://yoursite.com/sitemap.xml
```

## ⚡ Performance Optimization

### 1. Image Optimization

Use online tools:
- [TinyPNG](https://tinypng.com/)
- [Squoosh](https://squoosh.app/)
- [ImageOptim](https://imageoptim.com/)

### 2. Minify CSS

```bash
# Using online tool or CLI
npx clean-css-cli -o styles.min.css styles.css
```

Update HTML to use minified version:
```html
<link rel="stylesheet" href="styles.min.css">
```

### 3. Minify JavaScript

```bash
npx terser script.js -o script.min.js -c -m
```

Update HTML:
```html
<script src="script.min.js"></script>
```

### 4. Enable Caching

For Netlify, create `netlify.toml`:
```toml
[[headers]]
  for = "/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "*.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
```

## 🔒 Security Headers

For Netlify, add to `netlify.toml`:
```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

## 📱 Progressive Web App (Optional)

### Add manifest.json

```json
{
  "name": "Movie Box APK Download",
  "short_name": "Movie Box",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ],
  "theme_color": "#6366f1",
  "background_color": "#ffffff",
  "display": "standalone"
}
```

Link in HTML:
```html
<link rel="manifest" href="/manifest.json">
```

## 🧪 Testing After Deployment

### Performance Testing
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

### Mobile Testing
- [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- Real device testing
- Browser DevTools device emulation

### SEO Testing
- [Google Search Console](https://search.google.com/search-console)
- [Ahrefs SEO Checker](https://ahrefs.com/seo-checker)

### Accessibility Testing
- [WAVE Web Accessibility](https://wave.webaim.org/)
- [axe DevTools](https://www.deque.com/axe/devtools/)

### Cross-Browser Testing
- Chrome/Edge
- Firefox
- Safari
- Mobile browsers

## 🐛 Troubleshooting

### Images Not Loading
- Check file paths are correct
- Verify images are in the correct directory
- Check image URLs are accessible
- Ensure proper CORS headers if using external CDN

### Styles Not Applying
- Clear browser cache
- Check CSS file path in HTML
- Verify CSS file uploaded correctly
- Check for CSS syntax errors

### Download Button Not Working
- Verify download link is correct
- Check if link is accessible
- Test link in incognito mode
- Check browser console for errors

### Mobile Issues
- Test on real devices, not just emulators
- Check viewport meta tag is present
- Verify touch events work correctly
- Test horizontal scrolling on screenshots

## 📚 Maintenance

### Regular Updates
- Update app version info
- Update screenshots when app UI changes
- Update changelog
- Keep download link current
- Update statistics (downloads, ratings)

### Monitoring
- Set up uptime monitoring (UptimeRobot, Pingdom)
- Monitor analytics regularly
- Check for broken links
- Review performance metrics

---

**Need Help?** Check the documentation for your chosen hosting platform or refer to their community forums.
