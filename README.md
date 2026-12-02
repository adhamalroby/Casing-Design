# Casing Design Suite

Desktop app (Electron) combining:
- **Theoretical Method** → `app/apps/theoretical.html` (Casing_Design_Calculator_v13, unchanged)
- **Graphical Method** → `app/apps/graphical.html` (index.html, unchanged)

## Build on GitHub
1. Create a new repo and upload all these files (keep the `.github` folder).
2. Go to **Actions → Build Desktop App → Run workflow** (or push a tag like `v1.0.0` to get a Release).
3. Download the installers from the run's **Artifacts** (Windows .exe / macOS .dmg / Linux AppImage).

## Run locally
    npm install
    npm start
