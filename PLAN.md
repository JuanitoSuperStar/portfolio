# Portfolio development plan

**Goal** — Publish a bilingual portfolio that introduces Lucas as a full-stack developer, showcases the animated Cochabamba landscape and gives visitors a direct way to explore real work and get in touch.

**Current state** — Local Git repository on `main`, with no commits or remote yet. The portfolio opens in English and switches to Spanish. The day and night scenes, cable car, birds, clouds, pause control and reduced-motion behavior are implemented. The introduction and About copy are provisional. Projects and contact details are pending.

## 1. Technical decisions

| Area | Decision | Reason |
|---|---|---|
| Portfolio | Vanilla HTML, CSS and JavaScript | The current page has three independent controls and a single layout. CSS already handles the animations. |
| Hosting | GitHub Pages from `main` and the repository root | The existing files can be deployed directly. No build command is needed. |
| Language | English by default, Spanish via the existing switch | Keep the interface, document title and image descriptions in sync. |
| Projects | Link to separate repositories and live demos | The portfolio can remain static while individual projects use their own frontend and backend. |

**When to reconsider React** — Revisit the decision if the site grows into several interactive views with shared state, such as a searchable project catalog with filters, saved views and detail pages. Start with one component and compare the maintenance cost. The pixel-art landscape can remain CSS-driven.

**Cancha Libre** — Keep its Python and SQLite server in a separate project. GitHub Pages serves static files. A shared demo needs a separate host that can run the backend and persist data. Until then, link to a documented prototype or a recorded walkthrough. Label the actual status clearly.

## 2. Run and inspect the current template

From the repository root:

~~~sh
cd ~/Documents/git/portfolio
git status --short --branch
node --check portfolio.js
python3 -m http.server 8081 --bind 127.0.0.1
~~~

Open http://127.0.0.1:8081/. If the preview server is already running, reuse it. Python is only needed for the local preview. Node is optional for the syntax check.

| File | Responsibility |
|---|---|
| `index.html` | English content, layout and scene elements |
| `styles.css` | Typography, theme colors and responsive layout |
| `landscape.css` | Art positioning, animations and reduced motion |
| `portfolio.js` | Spanish copy and controls for language, theme and motion |
| `assets/` | Day and night backgrounds, cloud and bird sprites |
| `README.md` | Local setup and customization |
| `PLAN.md` | Milestones, acceptance checks and release steps |

## 3. Milestones and suggested commits

Complete one milestone at a time. Each commit should leave the page usable. The messages below are proposed, not existing history.

### 0 — Save the working baseline

- [ ] Compare the current page with the accepted Cochabamba design.
- [ ] Check the desktop and mobile views, both languages and both themes.
- [ ] Check that the scene pauses and resumes together.
- [ ] Review the files before staging them.

~~~sh
git add README.md assets/ index.html landscape.css portfolio.js styles.css
git diff --cached --stat
git commit -m "feat: add bilingual portfolio with animated Cochabamba landscape"
git add PLAN.md
git commit -m "docs: outline portfolio development and deployment"
~~~

**Done when** — A clean checkout opens locally with the full scene and working controls.

### 1 — Finish the pixel-art foundation

- [ ] Inspect widths of 320, 390, 768, 880, 881, 1024 and 1440 pixels.
- [ ] Check both ends of the cable car route and the full sway cycle. The cabin should remain attached to the cable.
- [ ] Check that the introduction stays legible over the artwork in both themes and languages.
- [ ] Keep the scene aligned with the 480 × 182 artwork. If the background changes, adjust the track and keyframes together.
- [ ] Test keyboard focus, zoom at 200% and reduced motion. Confirm that a user can explicitly start the animation.
- [ ] Keep the four PNG assets local and verify that each loads without error.

Suggested commits, only for changes that are needed:

- `fix: align the landscape and cabin across screen sizes`
- `fix: improve keyboard focus and motion controls`

**Done when** — No horizontal scrolling, clipped controls or overlapping text. The scene is usable with motion disabled.

### 2 — Replace provisional content

- [ ] Write a short introduction about the work Lucas wants to do.
- [ ] Replace the generic About paragraph with a concrete example from previous work. Include the problem, Lucas’s responsibility and the outcome.
- [ ] Add verified links to GitHub and a public contact method. Include a CV only if it is ready to share.
- [ ] Translate the final copy into Spanish. Update document titles, descriptions and accessible labels.
- [ ] Check all links on mobile and desktop. Remove unused placeholders.

Suggested commits:

- `feat: personalize the bilingual introduction and about section`
- `feat: add verified contact and profile links`

**Done when** — A visitor can identify Lucas’s role, understand his experience and contact him in either language.

### 3 — Add selected work

Start with one strong case study. Add more when they have meaningful evidence.

- [ ] Add a Projects section and a navigation link.
- [ ] Include the project name, user problem, personal contribution, technology choices, one technical decision and the result.
- [ ] Provide a screenshot with descriptive alternative text and links to a repository or working demo when available.
- [ ] Show the project status accurately. Translate the case study and its links.
- [ ] For Cancha Libre, demonstrate the last available position, a waiting player and the promotion after cancellation. Explain how the server orders registrations and prevents duplicate entries.
- [ ] Keep the backend and its database outside this repository.

Suggested commits:

- `feat: add a responsive bilingual projects section`
- `feat: document the Cancha Libre registration flow`

**Done when** — The first case study is understandable without opening its source code. Every visible link works. If the project is still in progress, publish the personal landing page first and add the case study later.

### 4 — Prepare the public release

- [ ] Review every tracked file for private data, local database files, credentials and draft material.
- [ ] Add a concise page description, a favicon and a share image if available.
- [ ] Keep asset URLs relative, such as `assets/bird.png`, so they work under `/portfolio/`.
- [ ] Run the acceptance checks below. Review the browser console and Network panel for errors.
- [ ] Update the README with the final file structure and preview instructions.

Suggested commit: `chore: prepare the portfolio for GitHub Pages`.

**Done when** — The site works from a clean checkout and all public content is approved.

## 4. Git workflow

After the first commit, use a short-lived branch for each milestone. Example:

~~~sh
git switch main
git switch -c feat/portfolio-content
git status --short
git add index.html portfolio.js styles.css
git diff --cached
git commit -m "feat: personalize the bilingual introduction and about section"
~~~

Stage only files changed for that task. After connecting GitHub, push the branch and review it in a pull request before merging. Once Pages is active, changes merged into `main` will publish automatically.

## 5. Deploy to GitHub Pages

**Recommended URL** — `https://USERNAME.github.io/portfolio/` for a repository named `portfolio`. Replace `USERNAME` with the actual GitHub account. A repository named `USERNAME.github.io` would serve the site at the account root instead.

1. Create an empty repository named `portfolio` on GitHub. Use a public repository for GitHub Free. Do not initialize it with a second README.
2. Verify the account and the target URL. Run the following after the first commit.

~~~sh
git remote -v
git remote add origin https://github.com/USERNAME/portfolio.git
git remote -v
git push -u origin main
~~~

3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**. Select `main` and `/(root)`, then save.
5. Check the deployment in **Actions** and open the URL shown in **Pages**.
6. Test the live page in a private browser window. Verify the artwork, controls, fonts and links under the actual URL.
7. Add the verified URL to the README and the repository description.

**Recovery** — If a release breaks the site, inspect the deployment logs and browser errors. Revert the specific faulty commit with `git revert COMMIT_ID`, then push the correction. Check the live site again after deployment.

## 6. Acceptance checklist

| Check | Expected result |
|---|---|
| Fresh visit | English title and introduction, day scene and working controls |
| ES → EN | All text and accessibility labels switch back. Theme and motion state remain unchanged. |
| Night → Day | Background and controls update. Birds reappear during the day. |
| Pause → Play | Cabin, birds and clouds stop and resume together. |
| Reduced motion | The first visit starts still. Play starts motion on request. |
| Mobile and desktop | Text remains readable. The cabin follows the cable. |
| Keyboard and zoom | The navigation, controls and links remain reachable. |
| Published subpath | CSS, JavaScript and all four images load under `/portfolio/`. |
| Project and contact links | Each target opens and matches the description. |
| Browser checks | No uncaught JavaScript errors or missing assets. |

## 7. Release order

1. Save the existing template in Git.
2. Finish the landscape and personal copy.
3. Publish the landing page when the contact details are ready.
4. Add project case studies one at a time.
5. Review the live page after every merge.

## References

- [GitHub Pages overview and URL formats](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [Configure a GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Add React to an existing project](https://react.dev/learn/add-react-to-an-existing-project)
