# Duggisetty Charan Kumar — Personal Portfolio

Static, zero-build personal portfolio website ready to deploy directly on Vercel.

## Folder Structure

```text
portfolio/
├── index.html              # Semantic page structure
├── styles.css              # Design system, layout, responsive styles & themes
├── data.js                 # Single source of truth for all portfolio content
├── app.js                  # Dynamic rendering, drawer, modal, form & interactions
├── vercel.json             # Vercel headers, clean URLs & asset caching
├── profile-photo.jpg       # Compressed portrait fallback (720×900)
├── resume.pdf              # Downloadable resume
├── assets/
│   ├── favicon.svg         # Browser tab icon
│   ├── profile-photo.webp  # Compressed portrait WebP
│   ├── funverse-preview.jpg
│   └── funverse-preview.webp
├── .gitignore
├── .vercelignore
└── README.md
```

## Editing Content

Update only **`data.js`** to change your bio, education, skills, projects, links, or certifications.

### Adding Certificates Later

1. Put the PDF or image inside `assets/certificates/` (for example, `assets/certificates/java-cert.pdf`).
2. In `data.js`, find `certifications` and replace the `TODO` item (and remove `todo: true`):

```js
certifications: [
  {
    title: "Certificate Name",
    issuer: "Issuing Organization",
    date: "2026",
    fileUrl: "assets/certificates/java-cert.pdf",
    fileType: "pdf", // or "image"
  },
],
```

The **Certifications** nav link, section, **Preview** popup, **Open** (new tab), and **Download** buttons appear automatically.

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) (or connect this folder to a GitHub repository first).
2. Import the repository/folder containing these files.
3. Use these settings:
   - **Framework Preset:** `Other`
   - **Build Command:** *(leave blank)*
   - **Output Directory:** `./`
4. Click **Deploy**.
