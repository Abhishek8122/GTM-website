# 🎥 Video & Logo Setup Guide

Complete guide for adding videos and logo to your Groove The Moves website.

---

## 📋 Quick Setup Checklist

- [ ] Add your studio logo (`public/logo.png`)
- [ ] Add hero background video (`public/videos/hero-background.mp4`)
- [ ] Add testimonial videos (`public/videos/testimonials/`)
- [ ] Update testimonials in code or via CMS
- [ ] Test on desktop and mobile

---

## 🎨 Logo Setup

### Where to Place Your Logo

**File Path:** `public/logo.png`

### Logo Specifications

- **Format:** PNG (transparent background) or JPG
- **Dimensions:** 500x500px recommended (square or your aspect ratio)
- **File Size:** Under 200KB
- **Background:** Transparent preferred

### Logo Appears In:
1. ✅ Navigation bar (left side, next to "Groove The Moves")
2. ✅ Mobile menu
3. ✅ Footer

### Fallback
If no logo is provided, the site will display "GTM" initials in a purple badge.

---

## 🎬 Hero Background Video

### What It Does
The hero video creates a dynamic, eye-catching homepage with your dance studio in action. It loops continuously in the background.

### Video Location
**File Path:** `public/videos/hero-background.mp4`

### Video Requirements

| Specification | Recommended | Notes |
|--------------|-------------|-------|
| **Format** | MP4 (H.264) | Most compatible |
| **Resolution** | 1920x1080 (Full HD) | Or 1280x720 for smaller file |
| **Duration** | 10-30 seconds | Will loop automatically |
| **File Size** | Under 10MB | Critical for fast loading |
| **Aspect Ratio** | 16:9 | Standard widescreen |
| **Frame Rate** | 24-30 fps | Standard video |
| **Audio** | Not needed | Video is muted |

### What Makes a Good Hero Video?

✅ **Great Choices:**
- Dance class in action (group choreography)
- Studio tour with dancers
- Performance highlights
- Dynamic movements and energy
- Good lighting and professional quality

❌ **Avoid:**
- Shaky footage
- Poor lighting
- Too busy/distracting
- Very long duration
- Large file sizes

### Example Hero Videos Ideas

1. **Class Montage** - Quick cuts of different classes in progress
2. **Performance Clip** - Highlights from a recital or show
3. **Studio Tour** - Smooth walkthrough showing facilities and dancers
4. **Choreography Showcase** - One dance routine from multiple angles
5. **Energy Reel** - Fast-paced compilation of studio life

---

## 🎤 Testimonial Videos

### What They Do
Video testimonials show real students sharing their experiences, building trust and authenticity.

### Video Locations
**Folder:** `public/videos/testimonials/`

**File Names:**
- `sarah-johnson.mp4`
- `michael-chen.mp4`
- `priya-sharma.mp4`
- etc.

### Video Requirements

| Specification | Recommended | Notes |
|--------------|-------------|-------|
| **Format** | MP4 (H.264) | Most compatible |
| **Resolution** | 1280x720 (HD) | Or 1920x1080 |
| **Duration** | 30-90 seconds | Keep concise |
| **File Size** | Under 20MB each | Compress if larger |
| **Aspect Ratio** | 16:9 (landscape) | Or 9:16 for mobile |
| **Audio** | Clear, professional | Very important! |

### Recording Tips

✅ **For Best Results:**
1. **Lighting:** Natural light or soft studio lighting
2. **Background:** Clean, simple (studio wall, logo backdrop)
3. **Audio:** Quiet room, clear voice
4. **Camera:** Smartphone is fine! Hold steady or use tripod
5. **Framing:** Medium shot (shoulders up) or full body
6. **Orientation:** Horizontal (landscape) preferred

### What to Ask Students

Good prompts for testimonials:
- "How long have you been dancing at GTM?"
- "What's your favorite thing about the studio?"
- "How has dance impacted your life?"
- "What would you tell someone considering joining?"
- "Describe the community and instructors"

Keep responses natural and authentic!

---

## 🖼️ Thumbnail Images for Videos

Each video testimonial needs a thumbnail (preview image).

### Thumbnail Location
**Folder:** `public/images/thumbnails/`

### Creating Thumbnails

**Option 1: Screenshot from Video**
1. Play the video
2. Pause at a good frame
3. Take screenshot
4. Save as JPG

**Option 2: Video Editor**
1. Import video to editor
2. Export a single frame
3. Save at 1280x720px

**Option 3: Photo**
Use a photo of the person instead of video frame.

### Thumbnail Specifications
- Format: JPG or PNG
- Size: 1280x720px
- File size: Under 500KB
- Clear, well-lit image

---

## 📁 Complete File Structure

```
public/
├── logo.png                              ← Your studio logo
├── videos/
│   ├── hero-background.mp4              ← Homepage background video
│   └── testimonials/
│       ├── sarah-johnson.mp4            ← Student testimonials
│       ├── michael-chen.mp4
│       ├── priya-sharma.mp4
│       └── david-martinez.mp4
└── images/
    └── thumbnails/
        ├── sarah-johnson-thumb.jpg      ← Video preview images
        ├── michael-chen-thumb.jpg
        ├── priya-sharma-thumb.jpg
        └── david-martinez-thumb.jpg
```

---

## ⚙️ Updating Testimonials in Code

### Location
`src/components/TestimonialsSection.tsx`

### Edit the Array

Find this section (around line 13):

```typescript
const testimonials = [
  // TEXT TESTIMONIAL EXAMPLE
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Contemporary Dance Student',
    image: 'https://example.com/photo.jpg', // or '/images/sarah.jpg'
    rating: 5,
    text: 'Your testimonial text here...',
    type: 'text',
  },
  
  // VIDEO TESTIMONIAL EXAMPLE
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Hip-Hop Enthusiast',
    image: 'https://example.com/photo.jpg',
    rating: 5,
    type: 'video',
    videoUrl: '/videos/testimonials/michael-chen.mp4',
    thumbnail: '/images/thumbnails/michael-chen-thumb.jpg',
  },
  
  // Add more testimonials...
];
```

### Adding New Testimonials

**Text Testimonial:**
```typescript
{
  id: 6, // Increment ID
  name: 'Student Name',
  role: 'What they study',
  image: '/images/student-photo.jpg',
  rating: 5, // 1-5 stars
  text: 'Their testimonial quote...',
  type: 'text',
}
```

**Video Testimonial:**
```typescript
{
  id: 7, // Increment ID
  name: 'Student Name',
  role: 'What they study',
  image: '/images/student-photo.jpg',
  rating: 5,
  type: 'video',
  videoUrl: '/videos/testimonials/student-name.mp4',
  thumbnail: '/images/thumbnails/student-name-thumb.jpg',
}
```

---

## 🛠️ Video Compression Tools

### Desktop Apps (Free)

**HandBrake** (Recommended)
- Download: https://handbrake.fr/
- Platform: Windows, Mac, Linux
- Preset: "Fast 1080p30" or "Fast 720p30"

**Shotcut**
- Download: https://shotcut.org/
- Full video editor with export options

### Online Tools

**CloudConvert**
- URL: https://cloudconvert.com/
- Upload and compress videos
- Choose MP4 with quality reduction

**Online-Convert**
- URL: https://www.online-convert.com/
- Simple video compression

### Compression Settings

**For HandBrake:**
1. Open video
2. Select "Fast 1080p30" preset
3. Change Quality to 22-24 (lower = bigger file, higher quality)
4. Click "Start Encode"

**Target File Sizes:**
- Hero video: 5-10MB
- Testimonials: 10-20MB each

---

## 📱 Testing Your Videos

### Browser Testing

Test in these browsers:
- [ ] Chrome
- [ ] Safari
- [ ] Firefox
- [ ] Edge

### Device Testing

- [ ] Desktop/laptop
- [ ] Tablet
- [ ] iPhone
- [ ] Android phone

### What to Check

✅ Video loads without errors  
✅ Hero video auto-plays and loops  
✅ Testimonial videos play when clicked  
✅ Videos look good on mobile  
✅ Page loads reasonably fast  
✅ No audio issues (testimonials)  

---

## 🚨 Troubleshooting

### Video Not Showing?

**Check:**
1. File is exactly at `public/videos/hero-background.mp4`
2. File name is correct (case-sensitive)
3. File format is MP4
4. Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)

### Video Too Slow to Load?

**Solutions:**
1. Compress the video more
2. Reduce resolution (1080p → 720p)
3. Shorten duration
4. Use a CDN or video hosting service

### Logo Not Showing?

**Check:**
1. File is at `public/logo.png` (exact name)
2. Image format is PNG or JPG
3. Clear browser cache
4. Check browser console for errors

### Testimonial Video Won't Play?

**Check:**
1. File path matches code exactly
2. File is MP4 format
3. File isn't corrupted
4. File size isn't too large

---

## 🎯 Best Practices

### Performance
- ✅ Compress all videos before uploading
- ✅ Use appropriate resolutions (don't use 4K)
- ✅ Test load times on slow connections
- ✅ Monitor file sizes

### Quality
- ✅ Good lighting in all videos
- ✅ Clear audio for testimonials
- ✅ Stable camera work
- ✅ Professional appearance

### User Experience
- ✅ Hero video enhances, doesn't distract
- ✅ Videos load quickly
- ✅ Mobile experience is smooth
- ✅ Controls work properly

---

## 📞 Need More Help?

### Resources

**Video Editing:**
- DaVinci Resolve (Free): https://www.blackmagicdesign.com/products/davinciresolve
- OpenShot (Free): https://www.openshot.org/

**Stock Videos (if needed):**
- Pexels: https://www.pexels.com/videos/
- Pixabay: https://pixabay.com/videos/

**Compression Guides:**
- HandBrake Guide: https://handbrake.fr/docs/
- Video Optimization: Search "optimize video for web"

---

## ✅ Final Checklist

Before going live:

### Logo
- [ ] Logo added to `public/logo.png`
- [ ] Logo displays correctly in navigation
- [ ] Logo looks good on mobile

### Hero Video
- [ ] Video added to `public/videos/hero-background.mp4`
- [ ] Video is compressed (under 10MB)
- [ ] Video auto-plays on homepage
- [ ] Video loops continuously
- [ ] Looks good on mobile

### Testimonials
- [ ] Videos added to `public/videos/testimonials/`
- [ ] Thumbnails added to `public/images/thumbnails/`
- [ ] Code updated with correct names and paths
- [ ] Videos play when clicked
- [ ] Modal closes properly
- [ ] All testimonials display correctly

### Testing
- [ ] Tested on multiple browsers
- [ ] Tested on mobile devices
- [ ] Page loads quickly
- [ ] No console errors
- [ ] All links work

---

**You're ready to launch! 🚀✨**

Your dance studio website now has:
- ✅ Custom logo in navigation
- ✅ Dynamic video background
- ✅ Video testimonials section
- ✅ Professional appearance

Good luck with Groove The Moves! 💃🕺
