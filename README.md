## Thailand Trip Countdown — Oct 8, 2025

A single-page site with a modern, vacation vibe:

- Countdown to the trip date
- Photo inspiration gallery
- Editable itinerary (saved to your browser)
- Packing checklist with localStorage persistence
- Handy travel links and info

### Run locally

Just open `index.html` in your browser. No build step needed.

### Customize

- Change the target date in `index.html`:

  ```html
  <script>
    window.TRIP_TARGET_DATE = "2025-10-08T00:00:00";
  </script>
  ```

- Replace gallery images (they use Unsplash URLs by default) or add your own images to the project and update the `src` attributes.
- Edit the itinerary directly on the page; it's content‑editable and saved to localStorage.

### Free hosting options

- GitHub Pages (free for public repositories)
- Netlify (free tier)
- Vercel (free tier)
- Cloudflare Pages (free tier)

Below are quick guides for two popular options.

#### Option A: Deploy with GitHub Pages

1. Create a new public repository on GitHub (e.g., `thailand-countdown`).
2. Initialize and push your code:

   ```bash
   cd /Users/yyakovskind/IdeaProjects/countdown
   git init
   git add .
   git commit -m "Initial commit: Thailand countdown"
   git branch -M main
   git remote add origin https://github.com/<your-username>/thailand-countdown.git
   git push -u origin main
   ```

3. In the GitHub repo: Settings → Pages → Build and deployment → Source: `Deploy from a branch`.
4. Select branch `main`, folder `/root` and save.
5. Your site will be available at `https://<your-username>.github.io/thailand-countdown/` in a minute or two.

#### Option B: Deploy with Netlify

1. Go to `https://app.netlify.com/` and sign in.
2. Click "New site from Git" → choose your GitHub repo.
3. Build settings: no build command, publish directory is `/` (root).
4. Deploy. Netlify will give you a free `.netlify.app` URL. You can rename it.

#### Option C: Deploy with Cloudflare Pages

1. Go to `https://dash.cloudflare.com/` → Pages → Create a project.
2. Connect to your GitHub repo and select it.
3. Framework preset: None; Build command: None; Output directory: `/`.
4. Deploy. You'll get a free `*.pages.dev` URL.

### Optional: Custom domain

All three providers support custom domains for free. Add your domain and follow their DNS instructions.


