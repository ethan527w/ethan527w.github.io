# Ethan Wu · Engineering & Writing

[Website](https://ethan527w.github.io/) · [中文](https://ethan527w.github.io/zh-index.html) · [Academic CV](https://ethan527w.github.io/assets/Ethan_Wu_Academic_CV.pdf)

This bilingual portfolio is a static site. The default branch builds only this directory. The older Academic Pages files at the repository root are separate.

## Run locally

From this directory with Node 22 and Python 3, run

```sh
npm run build
npm run check
npm run dev
```

Open http://127.0.0.1:4173/ or open dist/index.html directly. No package installation is needed. Each build replaces dist/. Fonts and their licenses are included. The illustrations are conceptual.

## Edit

- Edit the profile, projects and research in site/content.mjs. English comes first in each pair of translations. The first three projects appear on the home page.
- Keep public essays and excerpts in site/writing.mjs. Preserve their original language and supply a short introduction for readers of the other language.
- Update scripts/build.mjs for page layouts and legacy routes. The timing explorer lives on the MOSAIC page. The old lab route points there. The build generates a sitemap, canonical links and a custom 404 page.
- The [TickFlow capture](https://github.com/ethan527w/TickFlow-v2/blob/master/docs/data/ax7103b/2026-12-28-reset/events.csv) is stored in site/assets/events.csv. The graph displays the first 1,600 samples. The full 4,096-sample comparison comes from the [board report](https://github.com/ethan527w/TickFlow-v2/blob/master/docs/closeout.md). Keep separate measurements labeled with their clock, stimulus and endpoints.
- The [gait validation report](https://github.com/ethan527w/FOG_Algorithm_Comparison_LOSOCV/blob/main/report_LOSOCV) lists mean scores across participant folds.
- To edit the academic CV, update scripts/cv.py and run `python3 scripts/cv.py` with python-docx installed. Open build/Ethan_Wu_Academic_CV.docx, check its layout on US Letter, and export to site/assets/Ethan_Wu_Academic_CV.pdf with links intact. Only the PDF goes to Pages. Its layout follows the [MIT CAPD undergraduate sample with projects](https://capd.mit.edu/resources/sample-resumes/).
- Review project evidence and writing monthly. Check degree status, publications, public contact details and external links each quarter.

## Deployment

Run the build and checks before pushing. The repository workflow .github/workflows/personal-site.yml runs the same checks for pull requests and publishes personal-site/dist only after a push to master. Check the Pages deployment result and open the live English and Chinese pages, PDF and old project links.
