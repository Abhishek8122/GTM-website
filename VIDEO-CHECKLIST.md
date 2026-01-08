# 🎬 Quick Video Setup Checklist

Fast reference for adding videos to your Groove The Moves website.

---

## Step 1: Add Your Logo
- [ ] Create/export logo as PNG (500x500px)
- [ ] Name it: `logo.png`
- [ ] Place in: `public/logo.png`
- [ ] Test: Refresh website, logo should appear in navigation

---

## Step 2: Add Hero Background Video
- [ ] Record or select your dance studio video
- [ ] Compress to under 10MB (use HandBrake)
- [ ] Format: MP4, 1920x1080, 10-30 seconds
- [ ] Name it: `hero-background.mp4`
- [ ] Place in: `public/videos/hero-background.mp4`
- [ ] Test: Homepage should show looping video background

---

## Step 3: Add Testimonial Videos

### For Each Testimonial:

#### A. Prepare Video
- [ ] Record student testimonial (30-90 seconds)
- [ ] Ensure clear audio and good lighting
- [ ] Compress to under 20MB
- [ ] Format: MP4, 1280x720
- [ ] Name it descriptively: `student-name.mp4`
- [ ] Place in: `public/videos/testimonials/student-name.mp4`

#### B. Create Thumbnail
- [ ] Take screenshot or use photo
- [ ] Resize to 1280x720px
- [ ] Save as: `student-name-thumb.jpg`
- [ ] Place in: `public/images/thumbnails/student-name-thumb.jpg`

#### C. Get Student Photo
- [ ] Get clear headshot photo (400x400px)
- [ ] Save as: `student-name.jpg`
- [ ] Place in: `public/images/students/student-name.jpg`
- [ ] Or use URL from online hosting

#### D. Update Code
- [ ] Open: `src/components/TestimonialsSection.tsx`
- [ ] Find the `testimonials` array (around line 13)
- [ ] Add new entry:

```typescript
{
  id: X, // Next available number
  name: 'Student Name',
  role: 'Type of Dance Student',
  image: '/images/students/student-name.jpg',
  rating: 5, // 1-5 stars
  type: 'video',
  videoUrl: '/videos/testimonials/student-name.mp4',
  thumbnail: '/images/thumbnails/student-name-thumb.jpg',
},
```

- [ ] Save file
- [ ] Test: Check homepage for new testimonial

---

## Step 4: Test Everything

### Desktop Testing
- [ ] Open website in browser
- [ ] Check logo appears in navigation
- [ ] Verify hero video plays and loops
- [ ] Scroll to testimonials section
- [ ] Click video testimonials - should open modal
- [ ] Video should play with controls
- [ ] Close button works
- [ ] All buttons link correctly (Join Now, Learn More)

### Mobile Testing
- [ ] Open on mobile device
- [ ] Logo visible in nav
- [ ] Hero video plays (may need interaction on iOS)
- [ ] Testimonials look good
- [ ] Video testimonials playable
- [ ] Navigation menu works
- [ ] Everything is responsive

### Browser Testing
Test in at least:
- [ ] Chrome
- [ ] Safari
- [ ] Firefox
- [ ] Edge (if possible)

---

## Quick File Structure Reference

```
public/
├── logo.png                                    ← Add your logo
├── videos/
│   ├── hero-background.mp4                    ← Add hero video
│   └── testimonials/
│       ├── student-1.mp4                      ← Add testimonial videos
│       ├── student-2.mp4
│       └── student-3.mp4
├── images/
│   ├── thumbnails/
│   │   ├── student-1-thumb.jpg               ← Add thumbnails
│   │   ├── student-2-thumb.jpg
│   │   └── student-3-thumb.jpg
│   └── students/
│       ├── student-1.jpg                      ← Add photos
│       ├── student-2.jpg
│       └── student-3.jpg
```

---

## Troubleshooting Quick Fixes

**Logo not showing:**
```bash
✅ File must be: public/logo.png (exact name)
✅ Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
✅ Check file format (PNG or JPG)
```

**Video not playing:**
```bash
✅ Verify file path exactly matches code
✅ Ensure MP4 format
✅ Check file size (compress if needed)
✅ Clear cache and refresh
```

**Testimonial not appearing:**
```bash
✅ Check all file paths are correct
✅ Verify code syntax (commas, brackets)
✅ Save all files
✅ Refresh browser
```

---

## Compression Quick Guide

### HandBrake (Recommended)
1. Download from handbrake.fr
2. Open video
3. Select "Fast 1080p30" preset
4. Set Quality: 22-24
5. Click "Start Encode"
6. Result should be under size limit

### Online Tool
1. Go to cloudconvert.com
2. Upload video
3. Choose MP4 format
4. Set quality to 70-80%
5. Download compressed file

---

## File Size Limits

| File Type | Max Size | Recommended |
|-----------|----------|-------------|
| Logo | 200KB | 50-100KB |
| Hero Video | 10MB | 5-8MB |
| Testimonial Video | 20MB | 10-15MB |
| Thumbnails | 500KB | 200-300KB |
| Photos | 500KB | 100-200KB |

---

## Sample Testimonial Code

**Text Testimonial:**
```typescript
{
  id: 1,
  name: 'Sarah Johnson',
  role: 'Contemporary Dancer',
  image: '/images/students/sarah.jpg',
  rating: 5,
  text: 'Amazing experience! The instructors are so supportive.',
  type: 'text',
}
```

**Video Testimonial:**
```typescript
{
  id: 2,
  name: 'Michael Chen',
  role: 'Hip-Hop Student',
  image: '/images/students/michael.jpg',
  rating: 5,
  type: 'video',
  videoUrl: '/videos/testimonials/michael-chen.mp4',
  thumbnail: '/images/thumbnails/michael-thumb.jpg',
}
```

---

## Done! 🎉

Your website now has:
- ✅ Custom logo
- ✅ Dynamic video background
- ✅ Video testimonials
- ✅ Professional appearance

---

**Need more help?** 
- Full guide: `VIDEO-SETUP-GUIDE.md`
- Recent updates: `RECENT-UPDATES.md`
- Main readme: `README.md`
