# GameCollectReact

React Native (Android) app for browsing, sorting, and filtering video game price data produced by the [PriceCharting scraper tool](https://github.com/smiracle). Live PriceCharting access needs a paid API, so this build ships **static JSON** snapshots — the same UI would work with live data if wired up later.

**Platform:** Android (React Native). Not a web deploy.

![Main menu](GameCollectReact/screenshots/Screenshot1.png)
![Random game](GameCollectReact/screenshots/Screenshot2.png)
![Search / list](GameCollectReact/screenshots/Screenshot3.png)
![Filters](GameCollectReact/screenshots/Screenshot4.png)
![Quiz](GameCollectReact/screenshots/Screenshot5.png)
![Detail](GameCollectReact/screenshots/Screenshot6.png)

## What it does

- Browse a multi-console game price catalog from bundled JSON
- **Search** games with sort and filter controls
- **Quiz** mode to practice recalling prices (with settings)
- **Random** game view for discovery (with settings)
- Console cover art assets for many classic / modern platforms

Proof-of-concept for personal use only — not for commercial redistribution of pricing data.

## Stack

| Layer | Technology |
| --- | --- |
| App | React Native 0.72, React 18 |
| Language | TypeScript |
| Navigation | React Navigation (native stack) |
| Data | Static `game_prices.json` (scraper output) |
| Native | Android project under `GameCollectReact/android` |

## Repository layout

```
GameCollectReact/          ← run all RN commands from here
  App.tsx                  ← home screen
  AppNavigator.tsx         ← stack routes
  components/              ← Search, Quiz, Random, settings, styles
  data/game_prices.json    ← price snapshot
  images/                  ← per-console artwork
  screenshots/             ← README screenshots
  android/, ios/           ← native projects
```

## How to run locally

### Prerequisites

- Node.js 16+
- Android Studio / Android SDK and an emulator or device
- From the **app** folder (not the repo root):

```bash
cd GameCollectReact
npm install
```

### Metro + Android

```bash
npm start
# in another terminal, from GameCollectReact/:
npx react-native run-android
```

### Windows note (blocked images)

If images fail to load after cloning on Windows:

```powershell
Get-ChildItem -Path . -Recurse | Unblock-File
```

## Build a release APK

Run these from `GameCollectReact/`.

Generate a signing key once:

```bash
keytool -genkeypair -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

Then:

```bash
cd android
./gradlew bundleRelease
./gradlew assembleRelease
```

APK output: `android/app/build/outputs/apk/release/app-release.apk`.

## Related

Companion scraper that can refresh the JSON catalog: see your **pricechartingscrapertool** project (static export → drop into `GameCollectReact/data/`).
