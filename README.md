HEAD
# Happy Birthday, Gwyneth

A small, mobile-first birthday website built with plain HTML, CSS, and vanilla JavaScript. No frameworks or build tools are required.

## Files

- `index.html`: Semantic structure, shared paper-cut `<symbol>` SVG illustrations (yellow tulips, white snowdrops, pink lilies, sitting dogs and cats, bees/ladybugs/bluebirds, wrapped bouquet, and custom UI icons), and the envelope/letter layout.
- `style.css`: Design tokens (CSS variables), responsive layouts (`360px` to `1280px`), 3D envelope animation, and reduced-motion rules.
- `script.js`: Customization settings (`SITE_CONFIG`), single-pick garden logic with stem visitors, completed bouquet reveal with confetti, pet reactions, accessible letter modal, and optional music toggle.

## How to Run Locally

1. Open `index.html` directly in any web browser (double-click the file or drag it into Chrome, Safari, Firefox, or Edge).
2. Optional local server (recommended if you add a custom `.mp3` file):
   ```bash
   npx serve .
   ```
   Then visit the printed `http://localhost:...` URL.

## How to Customize

### 1. Name, Sender, Letter Text, and Music
Open `script.js` and edit `SITE_CONFIG` at the top of the file:

- `recipientName`: `"Gwyneth"`
- `senderName`: `"Kriswald"`
- `signaturePrefix`: `"From "`
- `letterText`: Replace `"[YOUR LETTER HERE]"` with your message. Separate paragraphs with a blank line (`\n\n`).
- `customAudioPath`: Leave `""` to use the built-in gentle Web Audio music-box melody, or set it to `"assets/birthday-song.mp3"` after placing your own audio file in `assets/`.

### 2. Colors and Fonts
Open `style.css` and edit the CSS custom properties inside `:root` at the top of the file (`--bg-cream`, `--sky-top`, `--blue-periwinkle`, `--blue-accent`, `--navy-ink`, `--meadow-back`, `--tulip-yellow`, `--lily-pink`, etc.).

## How to Deploy for Free

### Option A: Netlify Drop (Fastest)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop this project folder onto the page.
3. Netlify publishes the site immediately and gives you a shareable HTTPS link.

### Option B: GitHub Pages
1. Create a new repository on GitHub and push `index.html`, `style.css`, and `script.js` (plus `assets/` if you add custom audio) to the `main` branch.
2. Open the repository **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site will go live at `https://<your-username>.github.io/<repo-name>/`.
=======
# happy-gwy-day
bf8aa2fbe2d7b716e198bad561cafa3921cc38ea
