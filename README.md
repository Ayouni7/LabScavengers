# LabScavengers – Lab Ordering Companion

This is a small, self-contained website that helps researchers in a lab quickly:

- Search for common consumables (petri dishes, serological pipettes, microcentrifuge tubes, etc.)
- Compare vendor options side by side, including price per unit
- Click through to the actual vendor page to place the order
- Save favorite item+vendor combinations into custom categories (for fast reordering later)

All data is local to your browser – favorites are stored in `localStorage` so they persist across sessions on the same machine.

## Running the site

You have two simple options:

### 1. Open directly in your browser

1. Navigate to this folder: `LabScavengers`
2. Double-click `index.html` (or right‑click and use “Open With” → your browser)

This is the simplest option and is sufficient for local use.

### 2. Run a tiny static server (optional)

If you prefer to run a local server:

1. Open a terminal in this folder
2. Run:

   ```bash
   npm install serve --global
   serve .
   ```

3. Open the URL it prints (typically `http://localhost:3000`) in your browser

Alternatively, you can use the script defined in `package.json`:

```bash
npm start
```

This will use `npx serve .` to start a static server for you.

## How to use the app

- **Search tab**
  - Use the search bar to look for items like “petri”, “pipette”, or “tube”
  - The app shows each vendor option, with price per unit and a link to the vendor site
  - Click **“Open vendor page”** to go straight to the vendor’s website and order
  - Click **“Save to favorites”** to store that exact item+vendor in a custom category

- **Favorites tab**
  - Switch to the `Favorites` view from the top navigation
  - Favorites are grouped by **your own categories** (e.g. “Cell Culture”, “Molecular Biology”, “General Plastics”)
  - From here, click **“Open vendor page”** to quickly re‑order, or **“Remove”** to clean up a category

Note: the catalog of items and vendors in this demo is intentionally small and static – it is meant as a workflow prototype. In a real deployment, you would likely replace the catalog with a live API or database of items and vendor pricing.

