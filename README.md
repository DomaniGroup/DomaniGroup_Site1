# Domani Group website

**The website is ready in `docs/`.** It includes the homepage, Deleg8, Company, Past Performance, the interactive sample drill, both PDFs, the captioned video and all local assets. Extract the ZIP before uploading.

## 1. Pick the upload location

In your repository, check **Settings → Pages** first. If the repository already publishes a live site, record the current commit, Pages source and custom domain. Use a separate branch for review before merging changes into the publishing branch.

| Existing setup | What to upload |
| --- | --- |
| New Pages site | Upload the **`docs` folder** to the repository root. Confirm the homepage is at `docs/index.html`. |
| Branch publishing from `/docs` | Update the existing `docs` folder. Avoid an extra `docs/docs` level. |
| Branch publishing from `/ (root)` | Upload the **contents** of `docs` at the repository root. Keep `index.html`, `assets/`, `company/`, `deleg8/` and `past-performance/` together. |
| GitHub Actions | See the optional workflow below. Check any existing publishing workflow before installing a second one. |

Leave any existing `CNAME`, domain verification files and unrelated repository files in place. This package includes no custom-domain assignment.

## 2. Publish from a branch

1. Open the repository on GitHub. Choose **Add file → Upload files** or use the upload link in an empty repository.
2. Drag the folder or files from the table above into the upload area. Keep the subfolders intact. Commit to the selected branch or complete the pull request.
3. For a new site, go to **Settings → Pages → Build and deployment**. Set **Source** to **Deploy from a branch**, choose `main` (or your actual publishing branch), choose `/docs`, and save. Existing sites can keep their current branch and folder.
4. Wait for the Pages deployment to succeed in **Actions**, then open the site from **Settings → Pages**.

Publishing can make the website publicly accessible. Changes on a branch already configured for Pages can go live immediately. Use only the public website files in the publishing folder.

## 3. Check the release

- Select **Explore Deleg8** on the homepage, then **Try a sample drill**. Add a question and choose **Ask all teams**. Check that the training response appears and reset the demo.
- Play **Watch overview** with captions. Open the product brochure and capability statement. Check the company portrait, navigation and footer on a phone.
- Select **Request a demo**. The form prepares a draft addressed to **info@domanigroup.ai**. The visitor sends it in their email app or copies the message. No form database or email service is required.
- If the site was already live, confirm that the custom domain and HTTPS still work. To roll back, revert the release commit and let Pages republish. For Actions, run the workflow again after reverting.

## Domain and search settings

The supplied build uses **https://domanigroup.ai** for canonical links, social images, the sitemap and the two recovery links on the standalone 404 page. Navigation, fonts and assets on the four main pages are relative, so the site also works under a repository path.

For a new domain connection, verify the Pages deployment first. Add the domain in **Settings → Pages** before changing DNS. Preserve existing email records. Enable HTTPS when GitHub makes it available. If your site is already published at DomaniGroup.ai, keep its current domain settings.

## Optional workflow for source-based releases

Choose this route if you want GitHub to rebuild from the source and use the Pages address for site metadata and 404 links. It can also be used with a project address such as `https://OWNER.github.io/REPOSITORY/`.

1. Put `docs/`, `src/` and `.github/workflows/pages.yml` at the repository root on the default branch. Git or GitHub Desktop can include the hidden `.github` folder. Check that the workflow appears on GitHub.
2. In **Settings → Pages**, choose **GitHub Actions** as the publishing source.
3. Go to **Actions → Publish Domani Group → Run workflow**. Choose the default branch. The workflow builds, checks and publishes only `docs/`. Start it manually for each release, including after a domain change. It does not run on push.

## Editing and local checks

Keep the entire package for future edits. The page generator reads files from both `src/` and `docs/`. Keep the CSS, JavaScript and media in `docs/` when rebuilding.

| Change | Edit |
| --- | --- |
| Homepage and sample drill introduction | `src/home.mjs` |
| Deleg8, Company and Past Performance | `src/pages.mjs` |
| Navigation, footer and email dialogs | `src/components.mjs` |
| Tagline, default domain and metadata | `src/brand.mjs` and `src/build.mjs` |
| Colors and layout | `docs/styles.css` |
| Demo interactions and email drafts | `docs/main.js` |
| Logos, photos, documents, fonts and video | `docs/assets/` |

From the repository root, using Node.js 24, run these commands. No npm installation is needed.

```sh
node src/build.mjs
node src/check.mjs
```

To build for a different permanent address, set the environment variable `SITE_URL` to the full address before both commands. The Actions workflow does this automatically. A build regenerates HTML, the sitemap and crawler metadata. It leaves the embedded content of PDFs and the video unchanged. For branch publishing, commit the rebuilt site files as well as any source edits.

For a local preview with Python 3, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and open [the local site](http://127.0.0.1:8000/).

## GitHub references

[Upload files or folders](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Run a workflow](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)
