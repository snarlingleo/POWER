# ⚡ APEX COACH OS

**APEX COACH OS** is a 100% local, offline-first Progressive Web App (PWA) built for iOS (optimized for iPhone 18 Pro Max OLED displays) and Android. It unifies strength training, Halal-compliant nutrition, smart E.Leclerc grocery budgeting, and wearable recovery tracking into a single zero-backend system.

---

## Key Features

1. **Adaptive Strength Coaching**
   - Automated Full-Body & Upper/Lower program generation (Gym or Home).
   - **Double Progression Engine:** Automatically calculates target weights and reps based on historical performance.
   - **Thumb-Zone Live Session UI:** Bottom-anchored controls, plate calculator, instant exercise substitutions (*"Machine taken"*), and Web Audio rest timer that chimes without pausing Apple Music or Spotify.
   - **Screen Wake Lock:** Keeps the display active throughout active sets.

2. **100% Halal Nutrition & Ramadan Mode**
   - Mifflin-St Jeor macro & hydration calculator tailored to your goal (Cut, Recomp, Bulk).
   - **Ramadan Split Toggle:** Adjusts meal timing guidance for Iftar (60%) and Suhoor (40%).
   - **OpenFoodFacts Scanner & Halal Filter:** Scans French supermarket barcodes/products and flags pork, gelatin, alcohol, or non-Halal additives (`E120`, `E471`).
   - **Fridge Inventory & <10-Minute Recipes:** Filter express meals using ingredients currently in stock.

3. **Smart E.Leclerc Shopping List**
   - Auto-generates an affordable student/athlete grocery list sorted by supermarket aisles (*Rayons*).
   - Computes a **Protein Cost Score (€ / 100g protein)** for every item.
   - Checking off an item automatically transfers it to your local fridge inventory.

4. **Wearable Readiness & Local Privacy**
   - **Amazfit Bip Max / Zepp Integration:** Import Zepp CSV exports or trigger automatic morning updates via Apple Shortcuts URL parameters.
   - **Real-Time Workout Auto-Regulation:** Adjusts set volume and intensity based on your daily Readiness Score (0–100).
   - **100% IndexedDB Storage (`Dexie.js`):** Multi-profile support with full `.json` export/import for iCloud Drive or GitHub backups.

---

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS (Pure `#000000` OLED Dark Mode)
- **Offline & PWA:** `vite-plugin-pwa` (Workbox service worker + runtime API caching)
- **Database:** `Dexie.js` (IndexedDB wrapper)
- **Visualization & Icons:** `Recharts`, `Lucide React`
- **Native Web APIs:** Screen Wake Lock API, Web Audio API, Vibration API

---

## Project Structure

```text
/public
  ├── manifest.json          # PWA standalone portrait manifest
  └── icons/                 # App icons (192x192, 512x512)
/src
  ├── db/
  │   ├── database.js        # Dexie.js schema & tables
  │   └── seedData.js        # Exercises, E.Leclerc Halal catalog, <10min recipes
  ├── utils/
  │   ├── coachEngine.js     # Macro math, double progression, readiness adaptation
  │   ├── audioTimer.js      # Non-intrusive Web Audio chime & Wake Lock
  │   ├── zeppParser.js      # Zepp CSV & iOS Shortcuts URL parser
  │   └── backupManager.js   # Full IndexedDB JSON export/import
  ├── components/            # Modular UI (Workout, Nutrition, Shopping, Layout)
  ├── pages/                 # 5 core tabs (Today, Gym, Nutrition, Shopping, Profile)
  ├── App.jsx
  └── main.jsx
