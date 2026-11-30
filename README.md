# The Last Transmission — 404

A static, interactive 404 experience for the haX.baby Hackathon. The page turns a missing address into a quiet radio-receiver story, with a way home and a guestbook for the next visitor.

## Run locally

For local testing, run `python -m http.server 8000` in this folder, then visit `http://localhost:8000/`. The root redirects to `404.html`; `home.html` is the blank return page with a link back to the transmission.

The shared guestbook uses Supabase for its shared notes. The HTML contains the project URL and browser-safe publishable key. The SQL file is included so the table and permissions can be reproduced.

## Guestbook backend

1. Create a Supabase project.
2. In Supabase **SQL Editor**, run [`supabase/guestbook-setup.sql`](supabase/guestbook-setup.sql).
3. The submitted `404.html` is already configured with its project URL and publishable key. If you create a different Supabase project, replace those two values with that project's URL and publishable key.
4. Never put a Supabase secret or service-role key in this HTML. The SQL enables row-level security and allows visitors to read and add short notes, but not edit or delete them.

## Hosting check

Publish the repository root on the `main` branch in GitHub Pages. Keep `index.html`, `home.html`, `404.html`, `404.css`, `404.js`, and `404-character.png` together at that root. `index.html` redirects visitors to the 404 experience. The page's Home controls open the blank `home.html` page, which has a link back to `404.html`; GitHub Pages also serves `404.html` for missing paths. The project-site base path is `/the-last-transmission-404/`, and the page adjusts its asset and Home links for that path.

## Credits and disclosure

- Built by Harshitha as a solo project.
- AI tools used: ChatGPT supported design and implementation discussions; OpenAI Codex assisted with code editing and review; Gemini supported visual-reference exploration and ideas; VIDA and Manus were used for prompting and idea generation. GitHub Copilot assisted with preparing and pushing the repository files to GitHub.
- Supabase provides the hosted database and REST API for the shared guestbook; it is a project service, not an AI tool or bundled asset.
- The page uses separate HTML, CSS, and JavaScript files, plus SVG and browser-generated audio; it does not load third-party font, audio, or JavaScript library files. The character image is a locally bundled asset. Visual references supplied by the author informed the art direction.

