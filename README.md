# IbnMetwaly Portfolio

A bilingual English and Arabic portfolio built with React and Vite. Vercel builds the live site from the GitHub repository.

## Portfolio Studio

The dashboard runs locally on your computer. It edits the website’s project files and does not create a public administration page.

### Start the dashboard

1. Open the website’s GitHub repository folder on your computer.
2. Install the project packages with `pnpm install --frozen-lockfile`.
3. Run `pnpm dashboard`.
4. In Chrome or Edge, choose **Connect website folder** and select the same repository folder. Allow access when prompted.

The dashboard opens at `http://127.0.0.1:5174/dashboard.html`. If the repository is not on your computer yet, clone it from [GitHub](https://github.com/IbnMetwaly/IbnMetwaly-Portfolio_Website) first.

### Editing

- **Site structure** lets you reorder or hide profile and impact sections, change section layouts, and add bilingual text and image sections.
- **Content** includes navigation, contact details, CV downloads, career entries, page text and searchable interface translations.
- **Design** changes colors, fonts, content width, corner radius, hero arrangement and gallery layout.
- **Media library** uploads images and PDFs to `public/media`. Remove uploaded files after replacing any references to them.
- **Testimonials** and **Certificates & awards** let you add, edit, reorder or hide entries and assign uploaded media.
- **Advanced** provides JSON import, export and editing. Exported JSON does not include the uploaded files themselves.

### Save and publish

Select **Save to project** to write the settings and uploaded media into the connected local repository. Use **View saved site** to open the local website in another tab. Refresh that tab after saving.

For the local preview of existing testimonial images, run `pnpm build` once to generate the preview files. The existing build rules determine which testimonial images appear in preview and production.

To publish, review the changed files, commit them to GitHub and push to the branch connected to Vercel. The live site updates after Vercel finishes its build. Files uploaded to `public/media` are included in the public website, so choose files intended for publication.

The dashboard saves locally and does not commit, push or deploy changes automatically. Keep a copy of important files and review the preview before publishing.

## Development checks

- `pnpm dashboard:check` checks dashboard TypeScript.
- `pnpm exec vitest run` runs the automated tests.
- `pnpm build` builds the website and prepares the gallery assets.
