# Sonora — GDG Wing Weekly Challenge, Week 5

A Spotify-inspired music app UI prototype built with **React Native + Expo**. Sonora recreates the familiar dark music-player experience with a fresh visual identity, original abstract cover artwork, sample music data, and four connected screens.

> This is an independent UI challenge project and is not affiliated with Spotify. The app is a front-end prototype: sample tracks and playlists are local demo data, and playback controls demonstrate the interface state rather than streaming real audio.

## Screens

- **Home** — greeting header, content filters, editorial hero, quick playlist tiles, recently played albums, and a discovery section.
- **Search** — search field, browse categories, filter chips, live local search across track titles/artists/albums, and an empty state.
- **Your Library** — playlist/artist/album filters, library search, sorting affordance, and selectable collection rows.
- **Now Playing** — large cover art, track metadata, like toggle, progress control, previous/play/next controls, shuffle/repeat affordances, and queue/device actions.

## Interaction details

- Tap any track or playlist tile to open Now Playing.
- Use the mini-player to return to the full player or pause/resume playback.
- Previous and next controls move through the sample track list.
- Search filters the local demo catalogue as you type.
- Library filters switch between playlists, artists, and albums.
- Like state is maintained while the app is open.

## Tech stack

- React Native 0.88
- Expo SDK 58
- React 19
- `@expo/vector-icons` for interface icons
- No backend or external music service is required to run the UI prototype.

## Run locally

**Requirements:** Node.js 22.13 or newer and npm.

```bash
npm install
npx expo start
```

Then open the project in Expo Go, an Android emulator, or an iOS simulator. For the browser preview:

```bash
npx expo start --web
```

## Project structure

```text
sonora-music-app/
├── App.js
├── app.json
├── package.json
├── src/
│   ├── components/
│   │   ├── Artwork.js
│   │   ├── BottomBar.js
│   │   ├── Chip.js
│   │   ├── SectionHeader.js
│   │   └── TrackRow.js
│   ├── data/
│   │   └── music.js
│   ├── screens/
│   │   ├── HomeScreen.js
│   │   ├── LibraryScreen.js
│   │   ├── NowPlayingScreen.js
│   │   └── SearchScreen.js
│   └── theme.js
└── README.md
```

## Design notes

The design uses a near-black canvas, layered charcoal surfaces, vivid green playback accents, compact typography, rounded artwork, and a persistent mini-player. Layouts use flexible widths and responsive column counts so the screens adapt to narrow phones and wider displays. The album and playlist covers are original geometric compositions rendered from native views, so there are no third-party image assets to fetch.
