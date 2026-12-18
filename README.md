# The Pinky Promise 🎀

A Pinterest-inspired, girly coquette ragebait web experience built for the **Beauty and the Bug** college web design competition.

## Project Structure

```text
├── index.html                        # Entry HTML, metadata, and Google Fonts
├── metadata.json                     # App metadata
├── package.json                      # Scripts and dependencies
├── vite.config.ts                    # Vite + Tailwind configuration
└── src/
    ├── assets/images/                # Custom coquette sticker illustrations
    ├── components/
    │   ├── CelebrationScreen.tsx     # Confetti shower + Official Pinky Promise Certificate
    │   ├── ConfettiShower.tsx        # 60fps HTML5 canvas pink confetti & hearts
    │   ├── CursorSparkles.tsx        # Subtle pointer sparkle/heart trail
    │   ├── Decorations.tsx           # Floating backdrop, washi tape, SVG doodles, stickers
    │   ├── LandingScreen.tsx         # Opening "HEY POOKIE! 🎀" screen
    │   ├── ProcrastinationDetector.tsx # Floating "Check my productivity 💗" popup
    │   └── QuestionScreen.tsx        # Bounded evasive NO button & escalating chaos
    ├── utils/
    │   └── sound.ts                  # Synthesized Web Audio API chimes (OFF by default)
    ├── App.tsx                       # Main application state & sound toggle
    ├── index.css                     # Coquette palette, scrapbook backdrop & animations
    └── main.tsx                      # React root mount
```

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server on port 3000:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

## Build for Production

```bash
npm run build
```

The production-ready static bundle will be output to `dist/`. You can preview it locally with:

```bash
npm run preview
```

## Deploy to Vercel or Netlify

### Vercel
1. Push your repository to GitHub/GitLab/Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/).
3. Framework preset: **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.

### Netlify
1. Push your repository to GitHub/GitLab/Bitbucket.
2. Create a new site from Git in [Netlify](https://www.netlify.com/).
3. Set Build Command to `npm run build` and Publish Directory to `dist`.
4. Click **Deploy site**.
