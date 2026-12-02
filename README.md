# Kast Gebremariam — Portfolio

A plain HTML/CSS/JS site. No build step, so you can open `index.html` straight in a browser to preview it.

## Add or edit a project
1. Put the screenshots in a new folder, e.g. `images/my-project/`.
2. Open `data.js`, copy the template at the bottom of `PROJECTS`, fill it in, and point `images` to your files.
3. Save, then commit and push. The site redeploys automatically.

Your name, headline, about text, skills and contact links are in `PROFILE` at the top of `data.js`.

## Deploy (one time)
1. Create a **public** GitHub repo, e.g. `portfolio`, and upload these files to it.
2. Go to vercel.com → sign in with GitHub → **Add New → Project** → pick the repo → **Deploy**.
   (No settings needed. It's a static site.)
3. You get a link like `portfolio-xxxx.vercel.app`. Every push after that updates it automatically.

Alternative: GitHub repo → Settings → Pages → Deploy from branch `main` / root.
