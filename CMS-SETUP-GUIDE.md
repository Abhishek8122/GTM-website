# CMS Setup Guide for Groove The Moves

This document provides instructions for making all content editable through Webflow CMS without developer support.

## 🎯 Overview

The website is currently built with sample/placeholder data. To make it fully CMS-driven, you'll need to:

1. Create CMS Collections in Webflow
2. Add fields to each collection
3. Connect the collections to the website code
4. Replace sample data with CMS data

## 📦 Required CMS Collections

### 1. **Achievements Collection**

**Purpose:** Store competition wins, awards, and milestones

**Fields to Create:**
- `name` (Plain Text) - Achievement title *[Required]*
- `slug` (Plain Text) - URL-friendly identifier *[Auto-generated]*
- `description` (Rich Text) - Detailed description
- `image` (Image) - Achievement photo/banner
- `date` (Date) - When the achievement occurred
- `category` (Option) - Type: Competition, Recognition, Award
- `competition-name` (Plain Text) - Event/competition name
- `location` (Plain Text) - Where it happened

**Usage in Code:**
- File: `src/components/AchievementsGrid.tsx`
- Currently uses: Sample array `achievementsData`
- Replace with: Webflow CMS API calls

---

### 2. **Events Collection**

**Purpose:** Manage past, ongoing, and upcoming events

**Fields to Create:**
- `name` (Plain Text) - Event title *[Required]*
- `slug` (Plain Text) - URL-friendly identifier *[Auto-generated]*
- `description` (Rich Text) - Event details
- `image` (Image) - Event banner/photo
- `date` (Date) - Event date
- `time` (Plain Text) - Event timing (e.g., "7:00 PM - 9:00 PM")
- `location` (Plain Text) - Venue/location
- `status` (Option) - Options: upcoming, ongoing, past
- `category` (Option) - Type: Workshop, Competition, Performance, Recital, Masterclass
- `registration-link` (Link) - URL for registration (optional)

**Usage in Code:**
- File: `src/components/EventsContent.tsx`
- Currently uses: Sample array `eventsData`
- Replace with: Webflow CMS API calls

---

### 3. **Testimonials Collection**

**Purpose:** Student and parent testimonials

**Fields to Create:**
- `name` (Plain Text) - Person's name *[Required]*
- `slug` (Plain Text) - URL-friendly identifier *[Auto-generated]*
- `role` (Plain Text) - e.g., "Contemporary Dance Student"
- `image` (Image) - Profile photo
- `rating` (Number) - Star rating (1-5)
- `testimonial-text` (Rich Text) - The actual testimonial
- `featured` (Toggle) - Show in featured section

**Usage in Code:**
- File: `src/components/TestimonialsContent.tsx`
- Currently uses: Sample array `testimonials`
- Replace with: Webflow CMS API calls

---

### 4. **Dance Batches Collection**

**Purpose:** Class schedules, timings, and fees

**Fields to Create:**
- `name` (Plain Text) - Batch name *[Required]*
- `slug` (Plain Text) - URL-friendly identifier *[Auto-generated]*
- `description` (Rich Text) - Batch details
- `image` (Image) - Related photo
- `timing` (Plain Text) - Schedule (e.g., "Mon, Wed, Fri - 4:00 PM")
- `fee` (Plain Text) - Cost (e.g., "$120/month")
- `age-group` (Plain Text) - Target age range
- `level` (Option) - Options: Beginner, Intermediate, Advanced, All Levels
- `capacity` (Plain Text) - Max students
- `active` (Toggle) - Show/hide batch

**Usage in Code:**
- File: `src/components/JoinContent.tsx`
- Currently uses: Sample array `batches`
- Replace with: Webflow CMS API calls

---

### 5. **Services Collection**

**Purpose:** Dance styles and programs offered

**Fields to Create:**
- `name` (Plain Text) - Service name *[Required]*
- `slug` (Plain Text) - URL-friendly identifier *[Auto-generated]*
- `description` (Rich Text) - Service description
- `image` (Image) - Related photo
- `icon` (Option) - Icon type: Music, Zap, Heart, Users, Star, Sparkles
- `features` (Multi-Reference or Plain Text) - Key features (comma-separated)
- `gradient` (Plain Text) - CSS gradient classes
- `order` (Number) - Display order

**Usage in Code:**
- File: `src/components/ServicesContent.tsx`
- Currently uses: Sample array `services`
- Replace with: Webflow CMS API calls

---

### 6. **Videos Collection**

**Purpose:** Instagram and YouTube video showcases

**Fields to Create:**
- `name` (Plain Text) - Video title *[Required]*
- `slug` (Plain Text) - URL-friendly identifier *[Auto-generated]*
- `thumbnail` (Image) - Video thumbnail
- `platform` (Option) - Options: instagram, youtube
- `video-url` (Link) - Link to the video
- `featured` (Toggle) - Show on homepage

**Usage in Code:**
- File: `src/components/VideoCarousel.tsx`
- Currently uses: Sample array `videos`
- Replace with: Webflow CMS API calls

---

### 7. **Site Settings Collection** (Single Item)

**Purpose:** Global editable content (logo, contact info, social links)

**Fields to Create:**
- `studio-name` (Plain Text) - Default: "Groove The Moves"
- `tagline` (Plain Text) - Hero tagline
- `about-preview` (Rich Text) - Short about section for homepage
- `logo` (Image) - Studio logo
- `phone` (Plain Text) - Contact number
- `email` (Email) - Contact email
- `whatsapp-number` (Plain Text) - WhatsApp number
- `address` (Plain Text) - Studio address
- `instagram-url` (Link) - Instagram profile
- `youtube-url` (Link) - YouTube channel
- `map-embed-url` (Plain Text) - Google Maps embed code

**Usage in Code:**
- Files: `src/components/Footer.tsx`, `src/components/Hero.tsx`, `src/components/LocationContent.tsx`
- Currently uses: Hardcoded values
- Replace with: Webflow CMS API calls

---

## 🔧 Implementation Steps

### Step 1: Create Collections in Webflow

1. Log into your Webflow Designer
2. Go to **CMS Collections**
3. Click **Create New Collection**
4. Add fields as specified above
5. Repeat for all 7 collections

### Step 2: Populate with Real Data

1. Add your actual achievements, events, testimonials, etc.
2. Upload real images
3. Set proper dates and categories
4. Test that all fields are filled correctly

### Step 3: Connect to Code (Requires Development)

To connect the CMS to your website, you'll need to:

1. **Get CMS API Token:**
   - In Webflow, go to Site Settings → Integrations → API Access
   - Generate a CMS API token
   - Add it to your environment variables as `WEBFLOW_CMS_SITE_API_TOKEN`

2. **Update Component Files:**
   Replace sample data arrays with API calls. Example:

   ```typescript
   // Before (Sample Data)
   const achievements = [{ id: 1, title: "Sample" }];

   // After (CMS Data)
   const { data: achievements } = await fetch('/api/cms/achievements');
   ```

3. **Create API Routes:**
   Create server endpoints to fetch CMS data:
   - `src/pages/api/cms/achievements.ts`
   - `src/pages/api/cms/events.ts`
   - `src/pages/api/cms/testimonials.ts`
   - etc.

### Step 4: Update Content Anytime

Once connected to CMS:

1. Go to Webflow CMS
2. Edit/add/delete items in any collection
3. Publish your site
4. Changes appear automatically on the website

---

## 📝 Content Guidelines

### Images
- **Recommended Size:** 1920x1080px for banners, 800x600px for cards
- **Format:** JPG or PNG
- **Max File Size:** 2MB per image
- **Alt Text:** Always add descriptive alt text

### Text Fields
- **Names/Titles:** Keep under 60 characters
- **Descriptions:** 150-300 characters for previews
- **Rich Text:** Use formatting (bold, lists, links)

### Dates & Times
- **Date Format:** Use Webflow's date picker
- **Time Format:** "HH:MM AM/PM" (e.g., "7:00 PM")

### URLs
- **Social Media:** Full URLs (https://instagram.com/yourhandle)
- **Internal Links:** Relative paths (/about, /services)

---

## 🎨 Design Customization

All visual elements can be customized via:

1. **Webflow Designer:** Colors, fonts, spacing
2. **CMS Fields:** Images, text, gradients
3. **CSS Variables:** Located in `generated/webflow.css`

No developer needed for:
- ✅ Changing colors and fonts
- ✅ Adding/removing content
- ✅ Updating images and text
- ✅ Managing schedules and fees
- ✅ Adding social media links

---

## 🆘 Support

If you need help:

1. **Webflow University:** https://university.webflow.com
2. **CMS Documentation:** https://university.webflow.com/lesson/intro-to-cms
3. **Webflow Forum:** https://discourse.webflow.com

---

## ✅ Pre-Launch Checklist

- [ ] All 7 CMS collections created
- [ ] Sample content added to each collection
- [ ] Images uploaded and optimized
- [ ] Contact information updated (phone, email, address)
- [ ] Social media links added
- [ ] Logo uploaded
- [ ] All batches/classes listed with correct timings and fees
- [ ] Test on mobile, tablet, and desktop
- [ ] Verify all links work
- [ ] Check map location is correct
- [ ] Test WhatsApp and call buttons

---

## 🚀 Next Steps

After setting up CMS:

1. Replace sample data with real content
2. Add your branding (logo, colors)
3. Update contact information
4. Add real dance class schedules
5. Populate achievements and events
6. Collect and add testimonials
7. Link social media accounts
8. Test all functionality
9. Launch! 🎉

---

**Note:** This is a development-ready template. To fully connect CMS data, you'll need a developer to implement the API integration. However, once connected, all content can be managed through Webflow CMS without any coding knowledge.
