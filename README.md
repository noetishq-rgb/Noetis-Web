# NOETIS pre-launch site

A single static page (`index.html`) plus `og.png`, deployed on Vercel. Sign-ups go to Supabase (`first_list` and `first_list_answers` tables, insert-only for visitors). See `docs/BACKEND_SETUP.md`.

## Editing

The page is assembled from `src/` (`style.css`, `body.html`, `app.js`, plus the two base64 logos). After editing, rebuild from the repo root:

```
python3 src/build.py
```

That rewrites `index.html`. Commit and push; Vercel deploys `main` automatically.

## Studio site (preview branch)

On `claude/project-thread-c29kc1`, `index.html` + `assets/` is the new NOETIS studio homepage (plain HTML, CSS and JS, no build step). The pre-launch page is kept unchanged at `prelaunch/index.html`; `src/build.py` now writes there. Nothing on this branch is live until it is merged to `main`.
