# Video Setup Guide

## 📹 Adding Videos to Your Website

This folder is where you'll place all video files for your website.

---

## Required Videos

### 1. Hero Background Video
**Location:** `public/videos/hero-background.mp4`  
**Purpose:** Looping background video on the homepage hero section  
**Specifications:**
- **Format:** MP4 (H.264 codec recommended)
- **Resolution:** 1920x1080 (Full HD) or 1280x720 (HD)
- **Duration:** 10-30 seconds (will loop)
- **File Size:** Keep under 10MB for fast loading
- **Aspect Ratio:** 16:9
- **Frame Rate:** 24-30 fps

**Tips:**
- Choose a video that showcases your dance studio in action
- Keep it dynamic but not too distracting
- Ensure good lighting and quality
- Consider adding a subtle slow-motion effect for elegance

---

### 2. Testimonial Videos
**Location:** `public/videos/testimonials/`  
**Purpose:** Student/parent testimonial videos on homepage  

**File Naming Convention:**
```
public/videos/testimonials/student-name.mp4
```

**Examples:**
- `public/videos/testimonials/sarah-johnson.mp4`
- `public/videos/testimonials/michael-chen.mp4`
- `public/videos/testimonials/priya-sharma.mp4`

**Specifications:**
- **Format:** MP4 (H.264 codec)
- **Resolution:** 1280x720 (HD) or 1920x1080 (Full HD)
- **Duration:** 30-90 seconds
- **File Size:** Keep under 20MB each
- **Aspect Ratio:** 16:9 (landscape) or 9:16 (vertical/mobile)
- **Audio:** Clear audio is essential!

**Tips:**
- Film horizontally (landscape) for best results
- Ensure good lighting and clear audio
- Keep background simple and professional
- Have students speak naturally about their experience
- Include their name and what they study

---

## Video Optimization

### Before Uploading

1. **Compress Videos:**
   - Use [HandBrake](https://handbrake.fr/) (free)
   - Use [CloudConvert](https://cloudconvert.com/) (online)
   - Or use [Adobe Media Encoder](https://www.adobe.com/products/media-encoder.html)

2. **Recommended Settings:**
   - Codec: H.264
   - Quality: Medium-High (not maximum)
   - Audio: AAC, 128 kbps
   - Bitrate: 2-5 Mbps for HD

3. **Test Loading:**
   - Always test video playback before going live
   - Check on mobile devices
   - Ensure videos load quickly

---

## Adding Videos to Your Website

### Hero Background Video

1. Place your video file at:
   ```
   public/videos/hero-background.mp4
   ```

2. The video will automatically play on the homepage
3. It will loop continuously
4. It's muted by default (for better user experience)

**No code changes needed** - just place the file!

---

### Testimonial Videos

#### Option 1: Simple Update (Recommended)

1. Place your video files in:
   ```
   public/videos/testimonials/
   ```

2. Edit `src/components/TestimonialsSection.tsx`

3. Update the testimonials array (around line 13):

```typescript
const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Contemporary Dance Student',
    image: '/path-to-photo.jpg', // Student photo
    rating: 5,
    text: 'Amazing experience at GTM!',
    type: 'text', // Text testimonial
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Hip-Hop Student',
    image: '/path-to-photo.jpg',
    rating: 5,
    type: 'video', // Video testimonial
    videoUrl: '/videos/testimonials/michael-chen.mp4', // Your video
    thumbnail: '/path-to-thumbnail.jpg', // Video preview image
  },
  // Add more testimonials...
];
```

#### Option 2: CMS Integration (Advanced)

For easy management without code editing, set up Webflow CMS:
1. Create a Testimonials collection
2. Add fields: name, role, image, rating, type (text/video), text, videoUrl, thumbnail
3. Connect to the component via API

---

## Video Thumbnail Images

For video testimonials, you need a thumbnail image:

**Location:** `public/images/thumbnails/`

**Create Thumbnails:**
1. Take a screenshot from the video
2. Or use a video editing tool to export a frame
3. Save as JPG
4. Recommended size: 1280x720 pixels

**Example:**
```
public/images/thumbnails/michael-chen-thumb.jpg
```

Then reference it in the code:
```typescript
thumbnail: '/images/thumbnails/michael-chen-thumb.jpg'
```

---

## File Structure

Your videos folder should look like this:

```
public/
└── videos/
    ├── README.md (this file)
    ├── hero-background.mp4        ← Your homepage video
    └── testimonials/
        ├── sarah-johnson.mp4      ← Testimonial videos
        ├── michael-chen.mp4
        ├── priya-sharma.mp4
        └── david-martinez.mp4
```

---

## Troubleshooting

### Video Not Playing?

**Check:**
1. ✅ File is in correct location (`public/videos/`)
2. ✅ File name matches exactly (case-sensitive)
3. ✅ File format is MP4
4. ✅ File size is reasonable (< 20MB)
5. ✅ Clear browser cache and refresh

### Video Loading Slowly?

**Solutions:**
1. Compress the video more
2. Reduce resolution (720p instead of 1080p)
3. Shorten the video duration
4. Use a video hosting service (YouTube, Vimeo) for large files

### Video Not Looping?

The hero video has the `loop` attribute and will automatically loop.
If it's not looping, check the browser console for errors.

---

## Best Practices

### Performance
✅ Compress videos before uploading  
✅ Use appropriate resolution (1080p max)  
✅ Keep file sizes under 10-20MB  
✅ Test on mobile devices  

### Quality
✅ Good lighting  
✅ Clear audio (for testimonials)  
✅ Stable camera/no shaky footage  
✅ Professional appearance  

### User Experience
✅ Hero video should be subtle, not distracting  
✅ Mute background videos by default  
✅ Include captions for accessibility  
✅ Provide play/pause controls for testimonials  

---

## Need Help?

### Free Video Tools

**Compression:**
- [HandBrake](https://handbrake.fr/) - Desktop app
- [CloudConvert](https://cloudconvert.com/) - Online converter

**Editing:**
- [DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve) - Free, professional
- [OpenShot](https://www.openshot.org/) - Simple, free
- [Shotcut](https://shotcut.org/) - Free, open-source

**Recording:**
- Your smartphone camera (often best quality)
- [OBS Studio](https://obsproject.com/) - Screen recording
- Professional camera if available

---

## Quick Checklist

Before launching:

- [ ] Hero background video uploaded to `public/videos/hero-background.mp4`
- [ ] Video is compressed and under 10MB
- [ ] Video plays correctly in browser
- [ ] Video looks good on mobile
- [ ] Testimonial videos uploaded to `public/videos/testimonials/`
- [ ] All testimonial videos have thumbnails
- [ ] All videos are MP4 format
- [ ] Audio is clear (for testimonial videos)
- [ ] Tested on different browsers
- [ ] Tested on different devices

---

**Ready to add your videos! 🎥✨**

Place your video files in the correct folders and they'll automatically appear on your website.
