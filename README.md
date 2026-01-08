# 🎭 Groove The Moves - Dance Studio Website

A modern, fully responsive dance studio website built with Astro, React, and Tailwind CSS. Designed to be CMS-driven for easy content management without developer support.

## 🆕 Latest Updates (Jan 8, 2026)

### ✅ Fixed
- **Homepage Buttons** - "Join Now" and "Learn More" buttons now work correctly
- **Navigation** - Added logo support and removed Testimonials from nav bar
- **Video Integration** - Hero background video and testimonial videos now supported

### 🎥 New Features
- **Logo in Navigation** - Studio logo displays in header (left side)
- **Video Background** - Homepage hero with looping background video
- **Video Testimonials** - Testimonials section with text and video support
- **Testimonials on Homepage** - Moved from separate page to featured section

👉 **See [RECENT-UPDATES.md](./RECENT-UPDATES.md) for complete details**  
👉 **See [VIDEO-SETUP-GUIDE.md](./VIDEO-SETUP-GUIDE.md) for video setup instructions**

---

## ✨ Features

### 🎨 Modern Design
- **Sleek & Professional:** Dance-inspired UI with elegant typography and bold visuals
- **Smooth Animations:** Hover effects, sliding carousels, and scroll animations
- **Fully Responsive:** Optimized for mobile, tablet, and desktop devices
- **Dark Theme:** Modern dark mode design with customizable color schemes
- **Video Backgrounds:** Dynamic hero section with looping video

### 📱 Complete Pages
1. **Home** - Hero with video background, featured content, testimonials, video carousel, CTAs
2. **About Us** - Studio story, mission, vision, team preview
3. **Achievements** - Filterable grid of awards and competition wins
4. **Events** - Past, ongoing, and upcoming events with categories
5. **Services** - Dance styles and training programs offered
6. **Testimonials** - Full testimonials page (also featured on homepage)
7. **Join/Enquiry** - Dance batches with timings, fees, and WhatsApp/Call integration
8. **Location** - Interactive map with directions (iOS/Android compatible)
9. **Contact** - Contact form, multiple contact methods, FAQ, social media

### 🎯 Key Functionality
- ✅ Sticky navigation with logo and mobile menu
- ✅ Floating social media widget (WhatsApp, Phone, Instagram, YouTube)
- ✅ Video carousel for Instagram & YouTube content
- ✅ **NEW:** Video testimonials with modal player
- ✅ **NEW:** Hero background video (auto-play, looping)
- ✅ Click-to-call and click-to-WhatsApp functionality
- ✅ Smart map integration (Google Maps for Android/Desktop, Apple Maps for iOS)
- ✅ Contact form with validation
- ✅ Category filtering for achievements and events
- ✅ Animated statistics and counters
- ✅ Social media integration throughout

### 🎬 Video Features
- **Hero Background Video:** Looping background on homepage
- **Video Testimonials:** Student testimonials with play button
- **Video Modal:** Full-screen video player with controls
- **Mixed Content:** Combine text and video testimonials
- **Responsive:** Optimized video playback on all devices

### 🔧 CMS-Ready Architecture
All content is designed to be CMS-driven:
- Achievements
- Events
- Testimonials (text and video)
- Dance Batches
- Services
- Videos
- Site Settings (logo, contact info, social links)

See **[CMS-SETUP-GUIDE.md](./CMS-SETUP-GUIDE.md)** for detailed instructions.

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Add Your Content

1. **Add Logo** → `public/logo.png` (500x500px PNG)
2. **Add Hero Video** → `public/videos/hero-background.mp4` (1920x1080, <10MB)
3. **Add Testimonial Videos** → `public/videos/testimonials/`
4. **Update Contact Info** → See customization section below

📖 **Full video setup guide:** [VIDEO-SETUP-GUIDE.md](./VIDEO-SETUP-GUIDE.md)

## 🚀 Tech Stack

- **Framework:** Astro 5.x
- **UI Library:** React 19
- **Styling:** Tailwind CSS 4.x
- **Components:** shadcn/ui (pre-installed)
- **Deployment:** Cloudflare Workers
- **CMS Integration:** Webflow CMS (API ready)

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   ├── Navigation.tsx  # Main navigation (with logo)
│   ├── Footer.tsx      # Footer with links
│   ├── Hero.tsx        # Homepage hero (with video)
│   ├── TestimonialsSection.tsx  # Testimonials (NEW!)
│   ├── FloatingSocial.tsx  # Floating social widget
│   └── ...             # Page-specific components
├── layouts/
│   └── main.astro      # Main layout wrapper
├── pages/              # File-based routing
│   ├── index.astro     # Homepage (updated)
│   ├── about.astro     # About page
│   ├── achievements.astro
│   ├── events.astro
│   ├── services.astro
│   ├── testimonials.astro
│   ├── join.astro
│   ├── location.astro
│   └── contact.astro
├── site-components/    # Webflow Devlink components
├── styles/
│   └── global.css      # Global styles
└── lib/
    └── base-url.ts     # Base URL helper

public/
├── logo.png            # Your studio logo (ADD THIS)
├── videos/
│   ├── hero-background.mp4      # Homepage video (ADD THIS)
│   └── testimonials/            # Testimonial videos (ADD THESE)
│       ├── student-1.mp4
│       └── student-2.mp4
└── images/
    └── thumbnails/              # Video preview images
```

## 🎨 Customization

### 1. Add Your Logo

**File:** `public/logo.png`

```bash
# Specifications
Format: PNG (transparent background)
Size: 500x500px (or your aspect ratio)
File size: Under 200KB
```

Logo appears in:
- Navigation bar (left side)
- Mobile menu
- Footer

### 2. Add Hero Background Video

**File:** `public/videos/hero-background.mp4`

```bash
# Specifications
Format: MP4 (H.264 codec)
Resolution: 1920x1080 (Full HD) or 1280x720 (HD)
Duration: 10-30 seconds (loops automatically)
File size: Under 10MB
Aspect ratio: 16:9
```

**What makes a good hero video:**
- Dance classes in action
- Performance highlights
- Studio tour
- Dynamic movements
- Good lighting and quality

### 3. Add Testimonial Videos

**Folder:** `public/videos/testimonials/`

```bash
# Specifications per video
Format: MP4 (H.264 codec)
Resolution: 1280x720 (HD)
Duration: 30-90 seconds
File size: Under 20MB
Audio: Clear and professional
```

**Update testimonials in:** `src/components/TestimonialsSection.tsx`

```typescript
const testimonials = [
  {
    id: 1,
    name: 'Student Name',
    role: 'Contemporary Dancer',
    image: '/images/student-photo.jpg',
    rating: 5,
    type: 'video', // or 'text'
    videoUrl: '/videos/testimonials/student-name.mp4',
    thumbnail: '/images/thumbnails/student-thumb.jpg',
  },
  // Add more...
];
```

### 4. Colors & Branding

Customize colors in `generated/webflow.css`:
```css
:root {
  --_apps---colors--primary: #9F77F9; /* Purple */
  --_apps---colors--accent: oklch(0.97 0 0);
  /* ... more variables */
}
```

### 5. Contact Information

Update these files:
- `src/components/Footer.tsx` - Phone, email, address
- `src/components/LocationContent.tsx` - Studio address, map coordinates
- `src/components/ContactContent.tsx` - Contact methods
- `src/components/JoinContent.tsx` - WhatsApp number
- `src/components/FloatingSocial.tsx` - Social media links

**Quick find & replace:**
```
+1 (555) 123-4567  → Your phone number
info@groovethemoves.com → Your email
123 Dance Street, Los Angeles, CA 90001 → Your address
```

## 📱 Social Media Integration

The website includes multiple touchpoints for social engagement:

### Floating Widget
- WhatsApp chat button
- Click-to-call button
- Instagram link
- YouTube link

### Footer
- All social media links
- Contact information
- Quick navigation

### Contact Page
- Direct links to all platforms
- Social media handles displayed

## 🗺️ Map Integration

The location page automatically detects device type:
- **iOS:** Opens Apple Maps
- **Android/Desktop:** Opens Google Maps

Update map coordinates in `src/components/LocationContent.tsx`:
```typescript
const coordinates = { lat: YOUR_LAT, lng: YOUR_LNG };
```

## 📞 Contact Features

### Click-to-Call
Automatically formatted for mobile:
```html
<a href="tel:+1234567890">Call Us</a>
```

### WhatsApp Integration
Direct chat with pre-filled message:
```typescript
const message = encodeURIComponent('Hi! I want to join...');
window.open(`https://wa.me/1234567890?text=${message}`);
```

### Email
Opens default email client:
```html
<a href="mailto:info@groovethemoves.com">Email Us</a>
```

## 🎯 SEO & Performance

- ✅ Semantic HTML structure
- ✅ Meta tags for social sharing
- ✅ Optimized images with lazy loading
- ✅ Optimized video delivery
- ✅ Fast page loads with Astro
- ✅ Mobile-first responsive design
- ✅ Smooth scroll behavior

## 📝 Content Guidelines

### Images
- **Hero/Banners:** 1920x1080px
- **Cards/Thumbnails:** 800x600px
- **Profile Photos:** 400x400px
- **Video Thumbnails:** 1280x720px
- **Format:** JPG (photos), PNG (graphics)
- **Max Size:** 2MB per image

### Videos
- **Hero Background:** 1920x1080, <10MB, 10-30 seconds
- **Testimonials:** 1280x720, <20MB, 30-90 seconds
- **Format:** MP4 (H.264 codec)
- **Frame Rate:** 24-30 fps

### Text
- **Headings:** Clear, concise, action-oriented
- **Body Copy:** 150-300 characters for previews
- **CTAs:** Action verbs (Join, Explore, Learn, etc.)

## 🌐 Deployment

### Webflow Cloud
This project is configured for Webflow Cloud deployment:
```bash
npm run build
```

### Custom Deployment
Can also be deployed to:
- Cloudflare Pages
- Vercel
- Netlify
- Any static hosting

## 📚 Documentation

- **[Recent Updates](./RECENT-UPDATES.md)** - Latest changes and fixes
- **[Video Setup Guide](./VIDEO-SETUP-GUIDE.md)** - Complete video instructions
- **[CMS Setup Guide](./CMS-SETUP-GUIDE.md)** - CMS integration
- **[Quick Start](./QUICK-START.md)** - Getting started guide
- **[Astro Docs](https://docs.astro.build)** - Framework documentation
- **[shadcn/ui](https://ui.shadcn.com)** - Component library
- **[Tailwind CSS](https://tailwindcss.com)** - Styling framework

## 🎓 Learning Resources

- **Webflow University:** https://university.webflow.com
- **Astro Tutorial:** https://docs.astro.build/en/tutorial/0-introduction/
- **React Docs:** https://react.dev
- **Video Optimization:** HandBrake (handbrake.fr)

## ✅ Pre-Launch Checklist

### Content
- [ ] Add studio logo (`public/logo.png`)
- [ ] Add hero background video (`public/videos/hero-background.mp4`)
- [ ] Add testimonial videos (`public/videos/testimonials/`)
- [ ] Update all contact information (phone, email, address)
- [ ] Replace sample images with real studio photos
- [ ] Add actual dance class schedules and fees
- [ ] Update social media links
- [ ] Add real achievements and events
- [ ] Collect and add testimonials
- [ ] Update map location coordinates

### Testing
- [ ] Test on mobile, tablet, and desktop
- [ ] Verify all buttons work correctly (Join Now, Learn More, etc.)
- [ ] Check video playback (hero and testimonials)
- [ ] Test WhatsApp and call buttons
- [ ] Confirm map location is accurate
- [ ] Test contact form submission
- [ ] Verify logo displays correctly
- [ ] Check all links work
- [ ] Test on multiple browsers (Chrome, Safari, Firefox, Edge)

### Optimization
- [ ] Compress all images
- [ ] Compress all videos (under size limits)
- [ ] Review all text content for accuracy
- [ ] Test page load speed
- [ ] Check mobile responsiveness
- [ ] Verify SEO meta tags
- [ ] Set up Google Analytics (optional)

## 🛠️ Video Compression Tools

**Desktop (Free):**
- [HandBrake](https://handbrake.fr/) - Best for video compression
- [Shotcut](https://shotcut.org/) - Video editor with export

**Online:**
- [CloudConvert](https://cloudconvert.com/) - Video converter
- [TinyPNG](https://tinypng.com/) - Image compression

## 🆘 Troubleshooting

### Logo Not Showing?
1. Check file is at `public/logo.png`
2. Verify PNG or JPG format
3. Clear browser cache
4. Check browser console for errors

### Video Not Playing?
1. Verify file path is correct
2. Ensure MP4 format
3. Check file size (compress if >20MB)
4. Clear cache and refresh
5. Test in different browser

### Buttons Not Working?
1. Clear browser cache
2. Check browser console
3. Verify baseUrl is imported correctly
4. Test in production build

## 🆘 Support & Help

For technical issues or questions:
1. Check [RECENT-UPDATES.md](./RECENT-UPDATES.md)
2. Review [VIDEO-SETUP-GUIDE.md](./VIDEO-SETUP-GUIDE.md)
3. Check [CMS Setup Guide](./CMS-SETUP-GUIDE.md)
4. Review Astro documentation
5. Check Webflow University for CMS help

## 📄 License

This project is part of Webflow Cloud and follows Webflow's terms of service.

## 🎉 Credits

Built with:
- [Astro](https://astro.build)
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Lucide Icons](https://lucide.dev)

Design inspired by modern dance studio aesthetics with a focus on user experience and accessibility.

---

## 🎬 What's New in This Version?

### ✅ Fixed Issues
1. Homepage buttons (Join Now, Learn More) now work correctly
2. Navigation updated with logo support
3. All page links properly configured

### 🆕 New Features
1. **Logo in Navigation** - Studio branding in header
2. **Video Hero Background** - Dynamic homepage with looping video
3. **Video Testimonials** - Students can share video testimonials
4. **Testimonials on Homepage** - Featured section with carousel
5. **Comprehensive Documentation** - Video setup guides and instructions

### 📖 New Documentation
- `RECENT-UPDATES.md` - Summary of recent changes
- `VIDEO-SETUP-GUIDE.md` - Complete video setup instructions
- `public/videos/README.md` - Quick video specifications
- `public/images/README.md` - Image guidelines

---

**Ready to groove?** 🎵 Start by:
1. Adding your logo (`public/logo.png`)
2. Adding your hero video (`public/videos/hero-background.mp4`)
3. Updating contact information
4. Testing everything!

**Your dance studio website is ready to launch! 🚀✨**
