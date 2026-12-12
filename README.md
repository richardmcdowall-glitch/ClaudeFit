# ClaudeFit

Personal fitness tracker (single-file React app). **Live app:** https://fat2fit-fab721.gitlab.io

- `src/claudefit-src.html` — the editable source (JSX, compiled by Babel in the browser when opened directly).
- `index.html` — the built app (JSX precompiled, source embedded as inert text). Build: `node tools/build.cjs src/claudefit-src.html index.html`.
- `tools/extract.cjs` — pulls the source back out of any built `index.html`.
- `tests/` — Playwright checks used before each release.
- `.github/workflows/sync-to-gitlab.yml` — on every push that changes `index.html`, copies it to GitLab (`burglar_or_burger/fat2fit`), which serves the app. Needs the `GITLAB_TOKEN` Actions secret. Only `index.html` is replaced on GitLab.

GitHub Pages is switched off for this repo on purpose: the app's data lives in the browser storage of the GitLab address.
