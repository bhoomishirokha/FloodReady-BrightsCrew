# 🌊 FloodReady — Offline Emergency & Evacuation Assistant

Offline-first web app. Works without internet once opened one time.

## File Structure
```
floodready/
├── index.html          → Home page
├── risk.html            → Flood risk check
├── map.html             → Map & shelters (Leaflet)
├── help.html            → Get Help request form
├── ngo.html              → NGO contacts
├── emergency.html       → Emergency instructions
├── data.json             → All app data (areas, shelters, NGOs, instructions)
├── service-worker.js    → Makes app work offline
├── manifest.json        → Makes app installable on phone
├── css/style.css        → All styling
└── js/app.js             → Shared logic (data loading, offline banner, SW registration)
```

## How to run locally (important — do NOT just double-click index.html)
Service workers do not work on `file://` links, you need a local server.

**Option A — VS Code Live Server extension (easiest)**
1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

**Option B — Python (if installed)**
```
cd floodready
python -m http.server 5500
```
Then open `http://localhost:5500` in browser.

## How to test the offline feature (your demo trick)
1. Open the app once with internet ON (this caches everything + loads data.json)
2. Turn off WiFi / mobile data
3. Refresh the page or navigate between pages — everything still works
4. This is your "wow moment" for judges

## GitHub Workflow for 6 members
1. One person creates the repo, pushes this base structure first
2. Everyone else: `git clone <repo-url>`
3. Each member works on their OWN file/page on a separate branch:
   ```
   git checkout -b feature/ngo-page
   ```
4. Commit + push regularly:
   ```
   git add .
   git commit -m "Added NGO contacts page"
   git push origin feature/ngo-page
   ```
5. Open a Pull Request on GitHub → merge into `main`
6. Whoever is doing final integration pulls latest `main` frequently to avoid big merge conflicts

## Suggested role split
| Member | File(s) | Task |
|---|---|---|
| 1 | index.html, css/style.css | Home page + overall design |
| 2 | risk.html, data.json (areas) | Flood risk page + expand area data |
| 3 | map.html | Leaflet map integration |
| 4 | help.html | Get Help form + localStorage saving |
| 5 | ngo.html, data.json (ngos) | NGO Contacts page + expand NGO list |
| 6 | emergency.html, service-worker.js, README, PPT | Emergency page + offline setup + testing + demo prep |

## To add more areas/NGOs later
Just edit `data.json` — no code changes needed elsewhere, pages auto-read from it.

## Known limitations (mention honestly in demo if asked)
- Map tiles need internet on first load (standard Leaflet limitation); already-viewed areas' tiles stay cached
- Data is dummy/sample for demo — real deployment would connect to verified government/NGO APIs
- Help requests currently save locally only; production version would sync to a server when internet returns
