# Ruchika Singh — Portfolio

Personal portfolio website built with Hugo and deployed on Netlify.

## Tech Stack
- **Generator**: Hugo Extended v0.147.1
- **Theme**: Custom "nova" theme
- **Deployment**: Netlify (auto-deploy from `main` branch)
- **PWA**: Service Worker + Web App Manifest

## Local Development

```bash
# Install Hugo Extended (macOS)
brew install hugo

# Run dev server
hugo server --buildDrafts

# Build for production
hugo --minify
```

## Adding Content

### Blog post
```bash
hugo new content blog/my-post-title.md
```

### Project
Add a card in `themes/nova/layouts/partials/projects.html`.

### Profile photo
Replace `static/images/profile-placeholder.svg` with your actual photo (JPG/PNG/WebP).
Update the `profileImage` path in `hugo.toml` if the filename changes.

## Deployment

Push to the `main` branch on GitHub — Netlify auto-deploys via `netlify.toml`.

1. Connect the repo to Netlify
2. Build command: `hugo --minify`
3. Publish directory: `public`
4. Hugo version: set `HUGO_VERSION=0.147.1` in Netlify environment variables
