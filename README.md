# Majumdar Nahidul Hasan — Data Analyst Portfolio

A responsive, static portfolio built with **HTML5, CSS3 and vanilla JavaScript**. No framework, build step, Node.js or backend is required.

## 1. Folder structure

```text
majumdar-nahidul-portfolio/
├── index.html
├── style.css
├── script.js
├── projects.js
├── README.md
└── assets/
    ├── images/       # Add profile photo, favicon and social preview here
    ├── projects/     # Add project thumbnails and dashboard screenshots here
    └── reports/      # Add downloadable PDF reports here
```

The SVG images currently in `assets/projects/` are original illustrative dashboard placeholders for the demonstration projects.

## 2. Personalise before publishing

Open `index.html` and replace:
- `your.email@example.com` with your professional email address (also update the mailto target in `script.js`).
- `https://www.linkedin.com/in/your-profile/` with your LinkedIn profile.
- `https://github.com/your-username` with your GitHub profile.
- The Open Graph image path if you add a real social preview image.

Review the About section's academic wording and adjust it to match your exact course, institution and current status. The current copy intentionally does not invent an institution, graduation date or qualification.

Update the availability wording in the hero when your project availability changes.

## 3. Add a new project

Open `projects.js` and add one object to the `projects` array. You do not need to edit `index.html` or `script.js`.

Example:

```js
{
  id: "monthly-sales-analysis",
  title: "Monthly Sales Analysis",
  category: ["Python", "Power BI"],
  industry: "E-commerce",
  description: "A concise description of the project and its purpose.",
  thumbnail: "assets/projects/monthly-sales-cover.png",
  tools: ["Python", "Pandas", "Power BI"],
  problem: "Describe the business problem.",
  objectives: ["Objective one", "Objective two"],
  dataset: "Describe the dataset and its source. Do not expose confidential data.",
  methodology: ["Cleaning step", "Analysis step", "Reporting step"],
  techniques: ["Relevant SQL or Python techniques"],
  screenshots: [
    "assets/projects/monthly-sales-dashboard.png",
    "assets/projects/monthly-sales-detail.png"
  ],
  findings: ["Finding one", "Finding two"],
  recommendations: ["Recommendation one", "Recommendation two"],
  github: "https://github.com/your-username/monthly-sales-analysis",
  report: "assets/reports/monthly-sales-report.pdf"
}
```

Keep `id` unique. `category` must be an array and can contain one or more of: `Python`, `SQL`, `Excel`, `Power BI`. The gallery filters by these labels.

## 4. Add images and dashboard screenshots

1. Export a clean screenshot from Power BI, Excel or your notebook.
2. Use PNG, JPG or WebP. Prefer a landscape image around 1200 × 750 pixels.
3. Copy it into `assets/projects/`.
4. Set `thumbnail` to the relative path for the gallery card.
5. Add one or more relative paths to the `screenshots` array for the modal gallery.
6. Use descriptive filenames and meaningful image alt text is generated from the project title.

Do not include private customer, order, financial or business data in public screenshots. Blur or replace sensitive values first.

## 5. Add a PDF report

1. Export the report as a PDF.
2. Copy it into `assets/reports/`.
3. Set the project's `report` property to its relative path, e.g. `assets/reports/monthly-sales-report.pdf`.
4. The project detail modal will show a download link automatically.

If a report is not available, leave `report: ""`; the site displays a non-clickable “not added yet” note.

## 6. Add GitHub links

Set `github` to the full HTTPS URL of the public project repository. Leave it as an empty string if you do not have a public repository yet. The modal will show a placeholder note instead of a broken link.

## 7. Run locally

**Simplest:** double-click `index.html` to open it in a modern browser. Since this is a static site, the core features work without a server.

**Recommended local server (optional):** use the “Live Server” extension in Visual Studio Code, open the project folder, then choose “Open with Live Server”. No Node.js setup is needed.

Test:
- Mobile menu at narrow screen widths.
- Each portfolio filter.
- Project detail modal, screenshot lightbox and close buttons.
- Contact form validation.
- Email, LinkedIn and GitHub links after replacing placeholders.

## 8. Contact form setup

The included form validates the fields and opens the visitor's default email application with a prepared message. It does **not** send or store messages itself.

To receive messages directly from the website, create a form at [Formspree](https://formspree.io/), copy your endpoint and update the form submission code in `script.js` to use that endpoint as described in Formspree's current documentation. Do not publish private API keys in frontend code.

## 9. Publish with GitHub Pages

1. Sign in to GitHub and create a new repository, e.g. `my-data-analyst-portfolio`.
2. Upload the contents of this folder (the files and `assets` directory) to the repository root.
3. Commit the files to the `main` branch.
4. Open the repository **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then save.
7. Wait for GitHub Pages to publish and open the URL shown in the Pages settings.

When you update your site, commit and push the changed files. GitHub Pages republishes the static website.

## 10. Before sharing your portfolio

- Replace all contact and social placeholders.
- Verify your academic background wording.
- Replace demonstration projects with your real work when ready, or keep them clearly labelled as demonstrations.
- Add genuine screenshots, reports and repositories only when they are available.
- Check every link and review the site on mobile.
