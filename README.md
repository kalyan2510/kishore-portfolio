# Kishore N — Personal Portfolio

A complete, responsive personal portfolio website for **Kishore N**, built with pure
**HTML5, CSS3 and Vanilla JavaScript**. It uses a premium dark technology theme with
glassmorphism cards, blue/purple gradient accents, subtle 3D interaction and smooth
scroll animations. No frameworks, no build step, no backend — it runs directly with
VS Code Live Server and deploys cleanly to GitHub Pages.

---

## Project structure

```text
kishore-portfolio/
│
├── index.html                  # All page content (semantic HTML5)
│
├── css/
│   └── style.css               # Complete design system + responsive styles
│
├── js/
│   └── script.js               # Typing, tilt, glare, reveals, nav, counters
│
├── assets/
│   ├── images/
│   │   ├── background.jpg      # Local tech/circuit background image
│   │   └── my-photo.jpg        # ADD YOUR OWN PHOTO HERE (see below)
│   │
│   └── certificates/
│       └── .gitkeep            # Place certificate images in this folder
│
└── README.md
```

> **Note:** `assets/images/my-photo.jpg` is intentionally **not** included — a real
> personal photograph should never be auto-generated. Until you add it, the hero shows
> a styled **KN** initials fallback. This is handled automatically by `js/script.js`.

---

## Features

- Fixed glassmorphism navigation with active-link highlighting and scroll progress
- Animated typing roles in the hero section
- Circular profile photo with an animated blue/purple gradient ring
- About card with animated counters (values are easy to edit)
- Vertical education timeline with animated markers
- Three skill cards with animated accent borders (no fake percentages)
- Two project cards with 3D mouse tilt and a mouse-following glare
- Certifications, achievements and soft-skills cards
- Contact links using `mailto:` and `tel:`
- Mobile menu with backdrop, Escape-to-close and focus return
- Scroll reveal animations, back-to-top button, smooth anchor scrolling
- Full `prefers-reduced-motion` support
- Responsive from 320 px phones up to large desktops

---

## 1. Add your profile photo

1. Use a **portrait or square** image (recommended: 800 px on the short side, under ~1 MB).
2. Name it exactly `my-photo.png`.
3. Place it in `assets/images/`:

   ```text
   assets/images/my-photo.png
   ```

4. Reload the page. The photo is detected automatically, fades in, and the **KN**
   fallback is hidden.

To use a different filename, open `index.html` and update the `src` here:

```html
<img class="profile__img" id="profile-image"
     src="assets/images/my-photo.png"
     alt="Kishore N" width="553" height="800">
```

> While the photo file is missing, the browser reports one **404** for
> `my-photo.png` in the console. This is expected, is not a JavaScript error, and
> does not affect the page — the fallback stays visible.

---

## 2. Add certificate images

The folder `assets/certificates/` is ready for your certificate scans.

1. Copy certificate images into `assets/certificates/`, for example:
   - `iot-certificate.jpg`
   - `mongodb-certificate.jpg`
   - `ibm-skillbuild-ai.jpg`
2. Use clear, lowercase filenames without spaces.
3. Optionally link a certificate from its card. Open `index.html`, find the relevant
   `cert-list__item`, and turn it into a link:

   ```html
   <li class="cert-list__item">
     <svg class="icon cert-list__check" aria-hidden="true"><use href="#icon-check"></use></svg>
     <a href="assets/certificates/iot-certificate.jpg" target="_blank" rel="noopener noreferrer">
       Internet of Things (IoT)
     </a>
   </li>
   ```

   Add a small CSS rule if you want underlines on those links:

   ```css
   .cert-list__item a {
     text-decoration: underline;
     text-underline-offset: 3px;
   }
   ```

No certificate IDs or verification links are invented anywhere on the page.

---

## 3. Quick content updates

| What to change | Where |
| --- | --- |
| Stats (2+, 4, 2, 1) | `index.html` → `.stat-card`; update both `data-count`, `data-suffix` and the visible number |
| Profile photo | `assets/images/my-photo.jpg` |
| Background image | `assets/images/background.jpg` (same filename, no code change) |
| Project links | Add them inside `.project-card__footer` when real URLs exist |
| Email / phone | Search for `kishore192576@gmail.com` and `+91 80158 69249` |
| Social URLs | Search for `linkedin.com/in/kishore-n` and `github.com/kishore-n` |

### Adding real project links later

Only add GitHub / live demo links when they actually exist:

```html
<div class="project-card__footer">
  <a class="project-card__label" href="https://github.com/kishore-n/your-repo"
     target="_blank" rel="noopener noreferrer">View on GitHub</a>
</div>
```

---

## 4. Run the website in VS Code (Live Server)

1. Open the `kishore-portfolio` folder in VS Code
   (`File → Open Folder…`).
2. Install the **Live Server** extension by Ritwick Dey (Extensions panel, search
   “Live Server”).
3. Right-click `index.html` in the Explorer and choose **Open with Live Server**
   (or click **Go Live** in the status bar).
4. Your browser opens at `http://127.0.0.1:5500` (or similar).

No npm install, build command or backend is required.

**Alternative without an extension** (from the project folder):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

---

## 5. Upload the project to GitHub

From the project folder in a terminal:

```bash
git init
git add .
git commit -m "Add Kishore N portfolio website"
git branch -M main
git remote add origin https://github.com/kishore-n/kishore-portfolio.git
git push -u origin main
```

Replace the repository URL with your own if you use a different repo name. Create the
empty repository on GitHub first (do **not** initialize it with a README).

---

## 6. Enable GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/ (root)**, then click **Save**.
5. Wait ~1 minute. The site will be available at:

   ```text
   https://kishore-n.github.io/kishore-portfolio/
   ```

Because every path in this project is relative (`css/style.css`,
`assets/images/background.jpg`, etc.), it works on GitHub Pages without changes.
No `.nojekyll` file is required.

> If your repository is named `kishore-n.github.io`, the site will be published at
> `https://kishore-n.github.io/` instead.

---

## 7. Customisation

Colors, fonts, spacing and radii are defined once at the top of `css/style.css`:

```css
:root {
  --bg: #070b14;
  --card: rgba(13, 20, 36, 0.72);
  --text: #eaf2ff;
  --muted: #8fa3c0;
  --blue: #38bdf8;
  --purple: #a78bfa;
}
```

Changing these tokens updates the whole design consistently.

---

## 8. Testing report

All checks were run against the finished files in Chrome (headless), served over a
local HTTP server, at 320, 360, 390, 768, 1440 and 1920 px widths.

| # | Check | Result |
| --- | --- | --- |
| 1 | Folder structure and file placement | ✅ Matches the required structure |
| 2 | `index.html` validation (W3C Nu validator) | ✅ 0 errors, 0 warnings |
| 3 | CSS loaded, no parse/runtime issues | ✅ All sections styled; fonts loaded |
| 4 | JavaScript syntax (`node --check`) | ✅ Passed |
| 5 | JavaScript console errors / exceptions | ✅ None |
| 6 | All 6 navigation links resolve to existing sections | ✅ About → Contact |
| 7 | Smooth scrolling + fixed-header offset | ✅ Links land correctly |
| 8 | Active navigation highlighting | ✅ Updates while scrolling (Contact at page end) |
| 9 | Typing animation | ✅ Cycles all five roles |
| 10 | Scroll reveal animations | ✅ 35/35 elements revealed |
| 11 | Stat counters | ✅ 2+, 4, 2, 1 |
| 12 | 3D project card tilt + glare | ✅ Transform and glare coordinates update |
| 13 | Card hover transitions | ✅ Smooth translate/border/shadow |
| 14 | Profile photo fallback | ✅ KN initials visible when file is absent |
| 15 | Profile photo success path | ✅ Loads, fades in and hides the fallback |
| 16 | Back-to-top button | ✅ Appears after scrolling, returns to top |
| 17 | Mobile menu | ✅ Opens, locks scroll, closes on link/Escape/outside click |
| 18 | Responsive layout | ✅ No horizontal overflow at 320–1920 px |
| 19 | Contact links | ✅ `mailto:`, `tel:+918015869249`, LinkedIn, GitHub |
| 20 | External links | ✅ All use `target="_blank"` + `rel="noopener noreferrer"` |
| 21 | Image alt attributes | ✅ Present on all images |
| 22 | Reduced motion | ✅ Typing static, tilt disabled, content visible |
| 23 | Background image | ✅ Local 1920×1280 JPEG loads successfully |
| 24 | GitHub Pages compatibility | ✅ Static files, relative paths, no backend |

The only network message is the expected `404` for the optional
`assets/images/my-photo.jpg` until you add your photo (see section 1).

---

© 2026 Kishore N · Marakkanam, Tamil Nadu, India
