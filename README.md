## Portfolio Website

Static single-page portfolio for a fresher passionate about web development and data science.

### Preview
Open `index.html` in any modern browser (double-click or drag into the browser window).

### Structure
- `index.html` – page markup with sections: hero, about, skills, projects, contact.
- `styles.css` – styling, responsive layout, light/dark theme tokens.
- `script.js` – dark-mode toggle (saved to `localStorage`), footer year stamp, project modal logic,
  and local-preview fallback for the contact form.

### Customize
1. Replace placeholder text (`Your Name`, email, links, education, etc.).
2. Swap initials in the hero avatar and add a real photo if desired.
3. Update skills/projects arrays so they reflect your real work (use links in `project-links`).
4. Adjust colors or typography in `styles.css` (edit CSS variables at the top).
5. Contact form currently posts to FormSubmit (`https://formsubmit.co`). Update the `action`
   attribute in `index.html` with your email or switch to another provider/backend if you prefer
   more control. Replace the `_next` URL with a real thank-you page if you have one.
6. Replace `assets/Smriti_Shete_Resume.pdf` with your actual résumé file (keep the same path or
   update the hero button link).
7. Each project card now has a “View Case Study” modal. Update the `data-*` attributes on the
   buttons (title, dates, tech stack, summary, learning outcome, live URL) to keep the modal
   synchronized with your real project details.

### Deploy
- GitHub Pages: push to a repo and enable Pages on the `main` branch, `/` root.
- Netlify/Vercel: drag & drop the folder or link the repo.

### Notes
- Files use vanilla HTML/CSS/JS; no build steps required.
- Works offline once assets are cached (fonts load online).
- For more sections (blog, certifications), duplicate the section pattern in `index.html`.


