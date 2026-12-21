# LegendofICT – Teacher Website

A modern, responsive website for an Advanced Level ICT teacher.

**Theme color:** `#67FA11` (bright lime green)

## Features

- Clean dark theme with vibrant green accents
- Fully responsive (mobile, tablet, desktop)
- Photo slideshow in the About section
- Small photo slideshow on the Home (hero) screen
- Tabbed Resources section for:
  - A/L Model Papers
  - A/L Past Papers
  - A/L Marking Schemes
  - O/L Model Papers
  - O/L Past Papers
- YouTube video lessons with thumbnails that play **on the website** (modal player)
- Contact form
- Smooth scrolling navigation

## File Structure

```
ict-teacher-website/
├── index.html      ← Main page
├── styles.css      ← All styles
├── script.js       ← Interactivity
└── README.md       ← This file
```

## How to Customize

### 1. About Me / Personal Info

Edit the text in the **About** section of `index.html`.

### 2. Photo Slideshow

Replace the image URLs in the slideshow with your own photos:

```html
<img src="path/to/your-photo.jpg" alt="Description">
```

You can add or remove slides. The JavaScript will automatically handle the dots and navigation.

### 3. Downloadable Papers

1. Create a folder called `papers/` next to `index.html`.
2. Upload your PDF/ZIP files into that folder.
3. Update the download links:

```html
<a href="papers/your-file-name.pdf" class="btn btn-sm btn-primary download-btn" ...>
```

Also update the titles, descriptions and meta info on each card.

### 4. YouTube Video Lessons

For each video card:

1. Get the **YouTube video ID** (the part after `v=` in the URL).
2. Update:

```html
<div class="video-thumbnail" data-video-id="YOUR_VIDEO_ID">
    <img src="https://img.youtube.com/vi/YOUR_VIDEO_ID/hqdefault.jpg" alt="...">
```

3. Update the title, description and category tags.

Categories used for filtering: `al`, `ol`, `programming`, `database`. You can combine them (e.g. `al programming`).

### 5. Contact Details

Update email, phone, location and social media links in the Contact and Footer sections.

### 6. Contact Form

The form currently shows a demo alert. To receive real messages you can:

- Use **Formspree** (free tier available)
- Use **EmailJS**
- Or connect it to your own backend

## How to Run / Host

### Locally
Just open `index.html` in any modern browser.

### Free Hosting Options
- **GitHub Pages** – push the folder to a repository and enable Pages
- **Netlify** – drag & drop the folder
- **Vercel** – same as Netlify
- Any web hosting that supports static HTML/CSS/JS

## Theme Color

Primary color is defined in `styles.css` as a CSS variable:

```css
--primary: #67FA11;
```

You can change it in one place and the whole site will update.

---

Built for ICT teachers who want a professional online presence for sharing resources and video lessons with students.
