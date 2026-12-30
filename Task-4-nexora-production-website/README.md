# NEXORA — AI & Digital Studio

A polished, responsive, dependency-light studio website built with semantic HTML, modern CSS, and vanilla JavaScript.

## What is included

- Responsive single-page site with mobile navigation
- Accessible landmarks, skip link, visible focus states, and reduced-motion support
- Search and social sharing metadata (Open Graph and Twitter card)
- Lightweight custom SVG favicon and social preview artwork
- Progressive-enhancement scroll reveals
- No framework, build step, external font dependency, tracking script, or required package installation
- Netlify and Vercel static-host configuration files

## Run locally

You can open `index.html` directly, or use a local server for a more realistic test.

**Windows (PowerShell):**

```powershell
cd path\to\nexora-production-site
py -m http.server 8000
```

Then open <http://localhost:8000>.

**macOS / Linux:**

```bash
cd path/to/nexora-production-site
python3 -m http.server 8000
```

## Customize before publishing

1. Replace the NEXORA name, text, and service descriptions with your own brand and offer.
2. Update `hello@nexora.studio` in `index.html` to your real contact email.
3. Replace `assets/og-cover.png` with your preferred social preview if required, and update the Open Graph image URL in `index.html` to its absolute public URL after deployment.
4. Add your real domain to any canonical URL or sitemap you decide to configure. No fake domain is included in this starter.
5. Review the page on a phone, tablet, and desktop before launch.

## Production checklist

- [ ] Replace placeholder brand and contact details.
- [ ] Confirm every link and contact destination.
- [ ] Run the site locally and test the mobile menu, anchor links, and keyboard navigation.
- [ ] Run Lighthouse (Performance, Accessibility, Best Practices, SEO) in Chrome DevTools.
- [ ] Check browser console and network panel for errors or failed assets.
- [ ] Add a real domain and analytics only if needed and with appropriate privacy disclosure.
- [ ] Push the project to a public GitHub repository if the assignment requires a public repo.
- [ ] Deploy the repository with Vercel or Netlify and submit the resulting live URL.

## Deploy to Vercel

1. Create a GitHub repository and push the contents of this folder to its root.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository.
4. Keep the framework preset as **Other**. Leave build command and output directory empty (or use `.` as the output directory if prompted).
5. Deploy. Vercel will provide a public URL.

The included `vercel.json` applies common security headers and cache rules for static assets.

## Deploy to Netlify

1. Push the folder to GitHub.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the repository.
4. Leave the build command empty and set the publish directory to `.`.
5. Deploy. Netlify will provide a public URL.

The included `netlify.toml` applies common security headers.

## Project structure

```text
nexora-production-site/
├── assets/
│   ├── favicon.svg
│   ├── og-cover.svg
│   └── og-cover.png
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── index.html
├── netlify.toml
├── vercel.json
├── .gitignore
└── README.md
```

## Technical notes

- The site has no required runtime dependencies or package installation.
- Typography uses system font stacks, so there are no third-party font requests and the site works offline once the files are local.
- The contact CTA uses `mailto:` and does not pretend to submit data to a backend.
- The project is prepared for hosting, but it is not yet published. A live deployment requires your GitHub and Vercel/Netlify account authorization.

## Final verification notes

A local source audit is included in `AUDIT_REPORT.md`. It checks JavaScript syntax, HTML IDs and internal anchor targets, referenced local assets, stylesheet parsing, and common leftover debug markers. A Lighthouse score and public live URL are intentionally not claimed: those require a browser-based audit against the final deployed URL and your hosting account.
