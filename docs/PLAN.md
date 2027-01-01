# Portfolio development plan

**Goal** — Publish a bilingual portfolio that introduces Lucas as a full-stack developer, showcases the animated Cochabamba landscape and gives visitors a direct way to explore real work and get in touch.

**Current state** — The [portfolio](https://juanitosuperstar.github.io/portfolio/) is live on GitHub Pages. It includes professional experience, four university projects, education and contact links in English and Spanish. The public repository deploys from the root of main.

## 1. Technical decisions

| Area | Decision | Reason |
|---|---|---|
| Portfolio | Vanilla HTML, CSS and JavaScript | The current page has three independent controls and a single layout. CSS already handles the animations. |
| Hosting | GitHub Pages from `main` and the repository root | The existing files can be deployed directly. No build command is needed. |
| Language | English by default, Spanish via the existing switch | Keep the interface, document title and image descriptions in sync. |
| Projects | Link to separate repositories and live demos | The portfolio can remain static while individual projects use their own frontend and backend. |

**When to reconsider React** — Revisit the decision if the site grows into several interactive views with shared state, such as a searchable project catalog with filters, saved views and detail pages. Start with one component and compare the maintenance cost. The pixel-art landscape can remain CSS-driven.

**Cancha Libre** — Keep its Python and SQLite server in a separate project. GitHub Pages serves static files. A shared demo needs a separate host that can run the backend and persist data. Until then, link to a documented prototype or a recorded walkthrough. Label the actual status clearly.

## 2. Roadmap

- [x] Implement the animated landscape, bilingual controls and reduced-motion support.
- [x] Replace the template with Lucas’s experience, skills and education.
- [x] Publish the portfolio on GitHub Pages and verify the production assets.
- [ ] Add a verified LinkedIn profile link to the contact section.
- [ ] Add repository and demo links to projects when their public URLs are available.
- [ ] Expand one project into a case study. Describe the problem, the technical decision, the contribution and the result. Include a screenshot with alternative text and translate the case study.
- [ ] Introduce Cancha Libre when its independent demo or walkthrough is ready. Show how a cancellation moves the next player off the waiting list.

## 3. Development workflow

Follow the [README](../README.md) for local setup and the file layout. Use one branch per change and check the diff before committing. For example, for a contact link, use the following commands after editing the footer.

~~~sh
git switch main
git pull --ff-only
git switch -c feat/contact-links
git add index.html
git diff --cached
git commit -m "feat: add LinkedIn profile to contact links"
git push -u origin feat/contact-links
~~~

Review the change before merging. GitHub Pages publishes updates to main automatically.

## 4. Release checks

| Check | Expected result |
|---|---|
| Fresh visit | English title and introduction, day scene and working controls |
| ES → EN | All text and accessibility labels switch back. Theme and motion state remain unchanged. |
| Night → Day | Background and controls update. Birds reappear during the day. |
| Pause → Play | Cabin, birds and clouds stop and resume together. |
| Reduced motion | The first visit starts still. Play starts motion on request. |
| Mobile and desktop | Text remains readable. The cabin follows the cable. |
| Keyboard and zoom | The navigation, controls and links remain reachable. |
| Published subpath | CSS, JavaScript and all ten images load under `/portfolio/`. |
| Project and contact links | Each target opens and matches the description. |
| Browser checks | No uncaught JavaScript errors or missing assets. |


Test the layout at 320, 390, 768, 880, 881, 1024 and 1440 pixels. Verify the route endpoints, keyboard focus and 200% zoom. Check the [deployment](https://github.com/JuanitoSuperStar/portfolio/actions) and inspect the published page for missing assets.

## 5. Recovery

If a deployment fails, inspect the Actions logs. For a broken release, revert the faulty commit with `git revert COMMIT_ID` and push the correction to main. Verify the live page once the deployment finishes.

## References

- [GitHub Pages overview and URL formats](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [Configure a GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Add React to an existing project](https://react.dev/learn/add-react-to-an-existing-project)
