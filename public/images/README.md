# Images Folder

## Purpose
This folder stores all image files for your website.

---

## Structure

```
public/images/
├── thumbnails/         ← Video thumbnail images
├── students/           ← Student photos (optional)
├── events/            ← Event photos (optional)
└── gallery/           ← Studio gallery (optional)
```

---

## Video Thumbnails

### Location
`public/images/thumbnails/`

### Purpose
Preview images for video testimonials.

### Requirements
- **Format:** JPG or PNG
- **Size:** 1280x720px (16:9 aspect ratio)
- **File Size:** Under 500KB
- **Quality:** Clear, well-lit

### Naming Convention
Match your video file names:
```
michael-chen-thumb.jpg
sarah-johnson-thumb.jpg
priya-sharma-thumb.jpg
```

---

## Creating Thumbnails

### Method 1: Screenshot from Video
1. Play video
2. Pause at good frame
3. Take screenshot
4. Crop to 1280x720px
5. Save as JPG

### Method 2: Use Photo
Use a clear photo of the person instead.

---

## Image Optimization

### Before Uploading
Compress images to reduce file size:

**Online Tools:**
- TinyPNG: https://tinypng.com/
- Squoosh: https://squoosh.app/
- Compressor.io: https://compressor.io/

**Desktop Tools:**
- Photoshop: "Save for Web"
- GIMP: Export with quality 85%

### Target Sizes
- Thumbnails: Under 500KB
- Photos: Under 300KB
- Logos: Under 100KB

---

## Quick Reference

| Image Type | Location | Size | Format |
|-----------|----------|------|--------|
| Logo | `/public/logo.png` | 500x500px | PNG |
| Video Thumbnails | `/thumbnails/` | 1280x720px | JPG |
| Student Photos | `/students/` | 400x400px | JPG |

---

**Need help?** See VIDEO-SETUP-GUIDE.md for complete instructions.
