# The Last Transmission — 404

A haunted, interactive 404 experience by Harshi (Harshitha), built for the haX.baby hackathon. A missing address becomes a quiet longwave station: visitors tune the receiver, recover fragments, and find a way out.

**Published 404 experience:** [Open the live 404 page](https://harshi20070521-hue.github.io/the-last-transmission-404/404.html)

## Hackathon problem

Turn a missing-page dead end into an original, memorable detour. The page must explain what went wrong, serve a real HTTP 404 for unknown routes, offer something worth discovering, and give visitors a clear escape route.

## The concept

The project follows the **Haunted** world. At Array N-7, one radio receiver is still listening after the station went quiet. The visitor can search the dial for the last carrier and uncover the operator’s message.

## story
The Quiet Array is a forgotten radio station in the Haunted world. Each missing URL is a lost frequency, and at Array N-7, one receiver still carries fragments from the night operator. Visitors tune the dial to recover the final transmission and discover that the operator left the signal on to help the next lost traveler find a way home. I built the experience solo with HTML, CSS, and JavaScript, with Supabase powering the shared guestbook.

## What visitors can do

- Tune a longwave receiver to find three recorded signal fragments.
- Tap the tower light or the signal bearer for messages.
- Discover a hidden operator note by exploring the station controls.
- Play the 25-second Paper Toss wind challenge.
- Leave a short note in the shared guestbook.
- Switch between English, Hindi, and Telugu.

Audio starts off. Visitors can turn it on or off, and the page respects reduced-motion settings.

## Built with

- HTML, CSS, and vanilla JavaScript
- GitHub Pages for static hosting and custom 404 routing
- Supabase for the shared guestbook, with setup SQL in [`supabase/guestbook-setup.sql`](supabase/guestbook-setup.sql)
- A locally bundled character image (`404-character.png`); SVG artwork and audio are rendered in the browser

No external JavaScript library, font, or audio files are loaded.

## Run locally

From the repository root, start a simple static server:

```sh
python -m http.server 8000
```

Open [`http://localhost:8000/`](http://localhost:8000/) to preview the 404 experience; `index.html` redirects the root to `404.html`. The Home page at [`http://localhost:8000/home.html`](http://localhost:8000/home.html) is intentionally blank. Python’s simple server does not reproduce GitHub Pages’ custom 404 routing; verify missing-route status on the deployed site.

## Routes and GitHub Pages

Publish the repository root from the `main` branch in **GitHub Pages**. Keep these files together at the published root:

- `index.html` — redirects `/` to `404.html`
- `404.html` — the custom page GitHub Pages serves for missing routes
- `404.css`, `404.js`, and `404-character.png` — page assets
- `home.html` — intentionally blank page opened by the Return Home links
- `supabase/guestbook-setup.sql` — database setup

The 404 page sets its base path for the project site (`/the-last-transmission-404/`) so its CSS, JavaScript, and image also load for nested missing URLs. Do not add a wildcard SPA fallback such as `/* /index.html 200`; it would make missing routes return the wrong status.

After publishing, check both a shallow and nested missing route. Each should show this page and return HTTP 404:

```sh
curl -I https://harshi20070521-hue.github.io/the-last-transmission-404/this-route-does-not-exist
curl -I https://harshi20070521-hue.github.io/the-last-transmission-404/deep/lost/page
```

## Guestbook setup

1. Create a Supabase project.
2. In its **SQL Editor**, run [`supabase/guestbook-setup.sql`](supabase/guestbook-setup.sql).
3. The current `404.html` is configured with the project URL and browser-safe publishable key. If you use a different Supabase project, replace those values with its URL and publishable key.
4. Never put a Supabase secret or service-role key in client-side HTML. The included SQL enables row-level security and lets visitors read and add short notes, but not edit or delete them.

## Credits and disclosure

- Built solo by Harshi (Harshitha).
- ChatGPT supported design and implementation discussions.
- OpenAI Codex assisted with code editing and review.
- GitHub Copilot assisted with preparing and pushing the repository files to GitHub.
- Gemini supported visual-reference exploration and ideas.
- VIDA and Manus were used for prompting and idea generation.
- Supabase hosts the shared guestbook. It is a project service, not an AI tool or bundled asset.
- The character image is bundled locally. The page uses inline SVG/CSS artwork and browser-generated audio; it loads no third-party art, fonts, JavaScript libraries, or audio files.

## Hackathon readiness checks

The live page has been checked for top-level and nested HTTP 404 responses, the 360px layout, keyboard focus, accessibility-tree labels, nested asset loading, and browser console errors. The root opens the 404 experience, while Return Home links open the blank `home.html`; verify both routes after each deployment.
