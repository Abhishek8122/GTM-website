# 🚀 Quick Start Guide - Groove The Moves

Get your dance studio website up and running in minutes!

## ⚡ Immediate Setup (5 Minutes)

### Step 1: Update Contact Information

Replace these placeholder values with your real information:

#### 📞 Phone Number
**Current:** +1234567890  
**Files to update:**
- `src/components/Footer.tsx` (line 27)
- `src/components/LocationContent.tsx` (line 86 & 185)
- `src/components/ContactContent.tsx` (line 17 & 185)
- `src/components/JoinContent.tsx` (line 107 & 182)
- `src/components/FloatingSocial.tsx` (line 13 & 18)

**Find & Replace:** Search for `1234567890` and replace with your number (digits only, no spaces)

#### 📧 Email Address
**Current:** info@groovethemoves.com  
**Files to update:**
- `src/components/Footer.tsx` (line 105)
- `src/components/LocationContent.tsx` (line 95)
- `src/components/ContactContent.tsx` (line 23)

**Find & Replace:** Search for `info@groovethemoves.com` and replace with your email

#### 📍 Studio Address
**Current:** 123 Dance Street, Studio City, ST 12345  
**Files to update:**
- `src/components/Footer.tsx` (line 102)
- `src/components/LocationContent.tsx` (line 7 & throughout)

**Update:** Replace with your actual address

#### 🗺️ Map Location
**File:** `src/components/LocationContent.tsx` (line 8)  
**Current:** `{ lat: 34.0522, lng: -118.2437 }`

1. Go to [Google Maps](https://maps.google.com)
2. Search for your studio address
3. Right-click on the location marker
4. Click "Copy coordinates"
5. Replace the lat/lng values

---

### Step 2: Update Social Media Links

#### Instagram
**Current:** https://instagram.com  
**Update to:** https://instagram.com/YourHandle

**Files:**
- `src/components/Footer.tsx` (line 21)
- `src/components/FloatingSocial.tsx` (line 23)
- `src/components/ContactContent.tsx` (line 84)

#### YouTube
**Current:** https://youtube.com  
**Update to:** https://youtube.com/@YourChannel

**Files:**
- `src/components/Footer.tsx` (line 27)
- `src/components/FloatingSocial.tsx` (line 28)
- `src/components/ContactContent.tsx` (line 90)

#### WhatsApp
**Files:**
- `src/components/Footer.tsx` (line 33)
- `src/components/FloatingSocial.tsx` (line 13)
- Multiple contact pages

**Update:** Replace `1234567890` with your WhatsApp number

---

### Step 3: Update Studio Name & Branding

#### Studio Name
**Current:** Groove The Moves  
**Files:** Search globally if you want to change it

#### Logo
**Current:** Text-based logo  
**To add image logo:**

1. Place your logo in `public/` folder (e.g., `public/logo.png`)
2. Update `src/components/Navigation.tsx` (line 38-41):

```tsx
// Replace this:
<div className="text-2xl font-bold...">
  Groove The Moves
</div>

// With this:
<img src="/logo.png" alt="Groove The Moves" className="h-12" />
```

3. Update footer logo similarly in `src/components/Footer.tsx`

---

## 🎨 Customization (10 Minutes)

### Colors
**File:** `generated/webflow.css`

Update these CSS variables:
```css
:root {
  --_apps---colors--primary: oklch(0.205 0 0);      /* Main brand color */
  --_apps---colors--accent: oklch(0.97 0 0);        /* Accent color */
  --_apps---colors--secondary: oklch(0.97 0 0);     /* Secondary color */
}
```

**Tip:** Use [oklch.com](https://oklch.com) to pick colors

### Fonts
**File:** `generated/webflow.css`

Current fonts are from Webflow. To change:
1. Add font files to `generated/fonts.css`
2. Update font family variables in `webflow.css`

---

## 📝 Content Updates (30 Minutes)

### Homepage Hero
**File:** `src/components/Hero.tsx`

Update:
- Title (line 21-25)
- Tagline (line 27-31)
- Description (line 33-37)

### About Section Preview
**File:** `src/components/FeaturedSections.tsx`

Update about text (lines 63-68)

### Services
**File:** `src/components/ServicesContent.tsx`

Update the `services` array (lines 8-60) with your actual dance styles

### Dance Batches
**File:** `src/components/JoinContent.tsx`

Update the `batches` array (lines 5-62) with your actual classes:
- Batch name
- Timings
- Fees
- Description
- Age group
- Level

### Studio Hours
**File:** `src/components/LocationContent.tsx`

Update hours section (lines 103-124)

---

## 🖼️ Image Updates

### Replace Placeholder Images

All images currently use Unsplash placeholders. Replace with your photos:

#### Where to place images:
```
public/
  images/
    hero-bg.jpg           (1920x1080)
    about-studio.jpg      (800x600)
    dance-classes/
      contemporary.jpg    (800x600)
      hip-hop.jpg        (800x600)
      ballet.jpg         (800x600)
      bollywood.jpg      (800x600)
      jazz.jpg           (800x600)
      latin.jpg          (800x600)
```

#### Update image paths:
Search for `images.unsplash.com` and replace with `/images/your-file.jpg`

**Files with images:**
- `src/components/AboutContent.tsx`
- `src/components/AchievementsGrid.tsx`
- `src/components/EventsContent.tsx`
- `src/components/ServicesContent.tsx`
- `src/components/TestimonialsContent.tsx`
- `src/components/JoinContent.tsx`
- `src/components/VideoCarousel.tsx`

---

## 🎥 Video Updates

### Video Carousel
**File:** `src/components/VideoCarousel.tsx`

Update the `videos` array (lines 11-49):
```typescript
{
  id: 1,
  platform: 'instagram', // or 'youtube'
  thumbnail: '/images/video-thumb-1.jpg',
  title: 'Your Video Title',
  url: 'https://instagram.com/p/YOUR_POST_ID',
}
```

---

## 📱 Testing Checklist

Before launch, test these features:

### Desktop (Chrome, Firefox, Safari)
- [ ] All pages load correctly
- [ ] Navigation works
- [ ] Images display properly
- [ ] Forms work
- [ ] Links open correctly

### Mobile (iOS & Android)
- [ ] Mobile menu works
- [ ] Tap-to-call works
- [ ] WhatsApp button works
- [ ] Map opens correctly (Apple Maps on iOS, Google Maps on Android)
- [ ] All text is readable
- [ ] Images fit screen
- [ ] Forms are usable

### Functionality
- [ ] Contact form submits
- [ ] All phone links work
- [ ] All email links work
- [ ] All WhatsApp links work
- [ ] Social media links work
- [ ] Navigation scrolls smoothly
- [ ] Animations play correctly
- [ ] Carousels slide
- [ ] Filters work (Achievements, Events)

---

## 🚀 Launch Steps

### Pre-Launch
1. ✅ Update all contact information
2. ✅ Replace all images
3. ✅ Update content (text)
4. ✅ Add your logo
5. ✅ Test on mobile & desktop
6. ✅ Verify all links work
7. ✅ Check map location
8. ✅ Test contact form

### Launch Day
1. **Build the site:**
   ```bash
   npm run build
   ```

2. **Test locally:**
   ```bash
   npm run preview
   ```

3. **Deploy to Webflow Cloud:**
   - Push to your Webflow repository
   - Or deploy via Webflow interface

4. **Test live site:**
   - Check all pages
   - Test all contact methods
   - Verify on mobile

5. **Announce:**
   - Share on social media
   - Update Google Business
   - Tell your students!

---

## 📊 Post-Launch

### Add Analytics (Optional)
**File:** `src/layouts/main.astro`

Add Google Analytics in the `<head>` section:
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

### Monitor
- Check contact form submissions
- Monitor WhatsApp inquiries
- Track phone calls
- Watch social media engagement

---

## 🆘 Common Issues & Solutions

### Issue: Phone number doesn't work on mobile
**Solution:** Make sure format is `tel:+1234567890` (no spaces or dashes)

### Issue: WhatsApp doesn't open
**Solution:** 
1. Check format: `https://wa.me/1234567890`
2. Number must include country code
3. No + or - symbols in the number

### Issue: Map doesn't open
**Solution:**
1. Check address is correct
2. Ensure coordinates are updated
3. Test on actual device (not simulator)

### Issue: Images don't load
**Solution:**
1. Check file path is correct
2. Images must be in `public/` folder
3. Use forward slashes: `/images/photo.jpg`

### Issue: Contact form doesn't submit
**Solution:**
1. Check all required fields are filled
2. Verify email field has valid format
3. Check browser console for errors

---

## 💡 Pro Tips

### Performance
- Optimize images before uploading (use [TinyPNG](https://tinypng.com))
- Keep images under 500KB
- Use JPG for photos, PNG for graphics

### SEO
- Add descriptive alt text to all images
- Update page titles and meta descriptions
- Create a sitemap.xml
- Submit to Google Search Console

### User Experience
- Keep most important info "above the fold"
- Make CTAs prominent
- Use high-quality photos of your actual studio
- Show real testimonials from students

### Content
- Update regularly (new achievements, events)
- Post fresh videos monthly
- Keep class schedules current
- Respond quickly to inquiries

---

## 📞 Need Help?

### Resources
- **Webflow University:** https://university.webflow.com
- **Astro Docs:** https://docs.astro.build
- **This Project:**
  - README.md - Full documentation
  - CMS-SETUP-GUIDE.md - CMS integration
  - IMPLEMENTATION-SUMMARY.md - What's included

### Quick Commands
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for errors
npm run astro check
```

---

## ✨ You're Ready!

Your dance studio website is now customized and ready to launch. Remember:

1. **Start simple** - Update contact info first
2. **Test everything** - Especially on mobile
3. **Launch** - Don't wait for perfection
4. **Iterate** - Update content regularly
5. **Engage** - Respond to inquiries quickly

**Good luck with your launch! 🎉💃🕺**

---

*Questions? Check the documentation files or refer to the inline code comments.*
