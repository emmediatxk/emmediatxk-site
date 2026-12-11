# emmediatxk.com (EM Media Co.)

Static site served by GitHub Pages (custom domain in `CNAME`).

- `index.html` is the homepage (2026-12 redesign). Built from `source/` (page.html + style.css + app.js + map.py via build.py).
  The audit form posts to `https://formsubmit.co/collin@emmediatxk.com` (same endpoint as before; sends `_subject`, `_template`, `_captcha`, `_next`, `_honey`, `sms_consent`).
- `assets/style.css`, `assets/app.js`, `assets/img/`, `assets/fonts/` belong to the new homepage.
- `assets/index-*.js|css` and the Geist/Oswald fonts belong to the older React-built inner pages (`/services/*`, `/areas/*`, `/privacy/`, `/terms/`, `/sms/`, `/sms-terms/`, `/text-signup/`, `/audit-received/`). Keep them.
- Keep on every page: the Google tag `G-KP9W4QYB6Z`, and the A2P links (Privacy, Terms, SMS Opt-In, SMS Terms, Text Sign-Up).
- `source/build.py` expects the workspace layout (`src/` and `site/`); copy `source/*` into `src/` of a build folder to rebuild.
