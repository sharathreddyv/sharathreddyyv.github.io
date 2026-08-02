# Sharath — Software Engineer Portfolio

A static personal portfolio focused on production engineering, machine learning and AI systems, data pipelines, and full-stack product work.

The site uses plain HTML, CSS, and JavaScript. It does not require a package manager, build command, server runtime, database, or frontend framework. It can be published directly with GitHub Pages.

## Live site

After deployment, use one of these URL formats:

- **Recommended user site:** `https://sharathreddyyv.github.io/`
- **Project site:** `https://sharathreddyyv.github.io/<repository-name>/`

Replace `<repository-name>` with the repository name when using the project-site option.

## What is included

- Responsive portfolio layout
- Production-work case studies with accordions and tabs
- Interactive workflow-builder walkthrough
- Static “Ask about Sharath” assistant
- Contact note that opens the visitor's email application
- Reduced-motion support
- Keyboard-accessible dialog, accordions, and tabs
- Contrast-safe custom cursor on fine-pointer devices
- GitHub Pages-ready relative asset paths
- `.nojekyll` file for direct static publishing

## Project structure

```text
.
├── index.html
├── README.md
├── UI_REVIEW.md
├── .nojekyll
└── assets
    ├── css
    │   └── styles.css
    └── js
        └── main.js
```

## Run locally

Opening `index.html` directly works for most of the page. A local HTTP server more closely matches GitHub Pages and avoids browser restrictions around local files.

### Python

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000
```

On Windows, this command may be required instead:

```bash
py -m http.server 8000
```

Stop the server with `Ctrl+C`.

## Customize the site

### Personal content

Edit `index.html` to update:

- Current role and location
- Introduction
- Employment history
- Case studies
- Project descriptions
- Skills and certifications
- Contact links

### Colors and typography

Edit the variables at the beginning of `assets/css/styles.css`:

```css
:root {
  --paper: #E7E9E3;
  --ink: #151B19;
  --petrol: #1D4E5B;
  --mustard: #A8781F;
  --brick: #8E4433;
}
```

### Contact email

The email currently appears in two places:

1. Contact links in `index.html`
2. The `EMAIL` constant near the beginning of `assets/js/main.js`

Update both when changing the email address.

### Assistant answers

The assistant is static and does not call an AI API. Its answers are stored in the `KB` array inside `assets/js/main.js`.

Each entry contains:

- `id`: internal answer name
- `tags`: words used to match a visitor's question
- `a`: HTML response displayed in the chat

Keep response HTML trusted and hand-authored. Visitor messages are rendered as text rather than injected as HTML.

## Deploy to GitHub Pages

### Recommended option: personal root site

Use this when the preferred address is:

```text
https://sharathreddyyv.github.io/
```

1. Sign in to GitHub.
2. Create a new repository named exactly:

   ```text
   sharathreddyyv.github.io
   ```

3. Keep the repository public when using GitHub Free.
4. Do not initialize it with unrelated starter files when uploading this project through Git.
5. From the project directory, run:

   ```bash
   git init
   git add .
   git commit -m "Publish portfolio"
   git branch -M main
   git remote add origin https://github.com/sharathreddyyv/sharathreddyyv.github.io.git
   git push -u origin main
   ```

6. Open the repository on GitHub.
7. Go to **Settings → Pages**.
8. Under **Build and deployment**, choose **Deploy from a branch**.
9. Select the `main` branch and the `/(root)` folder.
10. Select **Save**.
11. Check the Pages section or the repository's Actions tab for the deployment result.
12. Open:

    ```text
    https://sharathreddyyv.github.io/
    ```

### Alternative option: project site

Use this when the repository has a normal name such as `portfolio`.

1. Create a repository, for example:

   ```text
   portfolio
   ```

2. Push the files:

   ```bash
   git init
   git add .
   git commit -m "Publish portfolio"
   git branch -M main
   git remote add origin https://github.com/sharathreddyyv/portfolio.git
   git push -u origin main
   ```

3. Go to **Settings → Pages**.
4. Select **Deploy from a branch**.
5. Select `main` and `/(root)`.
6. Select **Save**.
7. Open:

   ```text
   https://sharathreddyyv.github.io/portfolio/
   ```

All project assets use relative paths such as `./assets/css/styles.css`, so they work under the `/portfolio/` path without changes.

## Update the deployed site

After editing locally:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

Pushing to the configured publishing branch starts a new Pages deployment.

## Add a social preview and canonical URL

After the final public URL is known, add these tags inside the `<head>` of `index.html`.

For a root user site:

```html
<link rel="canonical" href="https://sharathreddyyv.github.io/" />
<meta property="og:url" content="https://sharathreddyyv.github.io/" />
<meta property="og:image" content="https://sharathreddyyv.github.io/social-preview.png" />
<meta name="twitter:card" content="summary_large_image" />
```

For a project site named `portfolio`:

```html
<link rel="canonical" href="https://sharathreddyyv.github.io/portfolio/" />
<meta property="og:url" content="https://sharathreddyyv.github.io/portfolio/" />
<meta property="og:image" content="https://sharathreddyyv.github.io/portfolio/social-preview.png" />
<meta name="twitter:card" content="summary_large_image" />
```

Place `social-preview.png` in the repository root. A common social-card size is 1200 × 630 pixels.

## Optional custom domain

1. Add the custom domain in **Settings → Pages** before changing DNS.
2. Configure the matching DNS records with the domain provider.
3. Verify the domain in GitHub account settings to reduce takeover risk.
4. Enable **Enforce HTTPS** when GitHub makes the option available.
5. Do not use wildcard DNS records for the Pages site.

When publishing from a branch, GitHub can create a `CNAME` file after saving the custom domain in repository settings. Keep that file committed.

## Troubleshooting

### The site returns 404

Check that:

- `index.html` is in the selected publishing folder.
- Pages is configured for the correct branch and `/(root)` folder.
- The latest commit was pushed to that branch.
- The repository name is exactly `sharathreddyyv.github.io` for a root user site.
- The repository is public when required by the GitHub plan.
- The Pages deployment did not fail in the Actions tab.

### CSS or JavaScript is missing

- Keep `assets/css/styles.css` and `assets/js/main.js` in their existing folders.
- Preserve relative paths beginning with `./`.
- Remember that GitHub Pages paths are case-sensitive.
- Avoid root paths such as `/assets/css/styles.css` on a project site, because `/` points to the account domain root rather than the repository subpath.

### Changes do not appear

- Confirm the new commit exists on GitHub.
- Confirm the Pages deployment completed successfully.
- Hard-refresh the browser or test in a private window.
- Check that the browser is loading the correct root-site or project-site URL.

### The contact button does not send automatically

The site uses a `mailto:` link. It opens the visitor's configured email application and prepares the message; the visitor must still send it. This is intentional because the site has no backend and stores no form data.

### Google Fonts do not load

The site falls back to system fonts. Some networks block Google Fonts, but the page remains usable.

## Pre-publish checklist

- [ ] Confirm job titles, dates, metrics, and location are current.
- [ ] Test every external link.
- [ ] Test the contact flow on desktop and mobile.
- [ ] Test the assistant open, close, Escape key, and Tab navigation.
- [ ] Test accordions and tabs using only the keyboard.
- [ ] Test at approximately 390 px, 768 px, and 1440 px widths.
- [ ] Add canonical and Open Graph URLs after deployment.
- [ ] Add a social preview image.
- [ ] Run Lighthouse or another accessibility/performance audit.
- [ ] Remove any private or employer-confidential information.

## Official GitHub references

- GitHub Pages overview: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- Create a GitHub Pages site: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- Configure a publishing source: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Manage a custom domain: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- Troubleshoot Pages 404 errors: https://docs.github.com/en/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites
