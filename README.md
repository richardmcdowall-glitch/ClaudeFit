# ClaudeFit

Personal fitness tracker (single-file React app). **Live app:** https://fat2fit-fab721.gitlab.io

- `src/claudefit-src.html` — the editable source (JSX, compiled by Babel in the browser when opened directly).
- `index.html` — the built app (JSX precompiled, source embedded as inert text). Build: `node tools/build.cjs src/claudefit-src.html index.html`.
- `tools/extract.cjs` — pulls the source back out of any built `index.html`.
- `tests/` — Playwright checks used before each release.
- `.github/workflows/sync-to-gitlab.yml` — on every push that changes `index.html`, copies it to GitLab (`burglar_or_burger/fat2fit`), which serves the app. Needs the `GITLAB_TOKEN` Actions secret. Only `index.html` is replaced on GitLab.

GitHub Pages is switched off for this repo on purpose: the app's data lives in the browser storage of the GitLab address.

## Gym tab (v6.0.0)

Full Body is the default on lift days. Shoulder focus until April/May 2027, in this order:

1. Military Press (barbell, standing): 2–3 × 6–10, stop 1–2 reps short. When all sets reach 10 clean reps, add 2.5 kg. "Brace hard, no leaning back. If lower back is tired, press seated."
2. Bulgarian Split Squat (or Leg Press) + Side plank with top-leg raise
3. Back Extension + Face Pulls (RDL returns as a main lift in the spring leg phase)
4. Weighted Pull-ups + Pull-up ladder
5. Lateral Raises (drop set) as the finisher
6. Dead Bugs

Quick routine: Pull-ups rotate to Military Press or Press-ups. The morning bar routine is unchanged.
