# Maglev docs site

This is a [Docusaurus](https://docusaurus.io/) site of learning notes on the
Maglev codebase. It lives on the `docs/base` branch of the fork
`soumajitgh/maglev`, and it is published at
https://soumajitgh.github.io/maglev/.

## Local development

```bash
cd website
npm ci          # install the exact versions in package-lock.json
npm start       # dev server at http://localhost:3000/maglev/
npm run build   # production build into build/ (fails on broken links)
npm run serve   # serve the production build locally
```

## Writing docs

- Pages are Markdown or MDX files in `docs/`. The sidebar is built from the
  folder structure.
- Order pages with `sidebar_position` in front matter. Group pages into a
  folder, and add a `_category_.json` to label it.
- Images go in `static/img/` and are referenced as `/img/<name>`.

## Deployment

`.github/workflows/deploy-docs.yml` builds the site and deploys it to GitHub
Pages on every push to `docs/base` that changes `website/`. You can also run
it by hand from the Actions tab. Do not use `docusaurus deploy` (the
`gh-pages` branch flow): this site deploys through GitHub Actions.
