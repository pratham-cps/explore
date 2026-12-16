# Spotify UI Recreation — GDG Wing Weekly Challenge, Week 5

A polished Spotify-inspired music app interface built with **React Native + Expo**. It recreates the visual language and interaction patterns of a modern music streaming app across Home, Search, Your Library and Now Playing.

> Independent student UI recreation for the GDG challenge. Not affiliated with Spotify. This prototype uses local demo content and does not stream licensed audio or connect to a music-service backend.

## Screens and interactions

### Home
- Responsive editorial hero with a featured mix and play action.
- Quick-access playlist grid, horizontal playlist cards and a heavy-rotation section.
- Mood discovery cards and time-aware greeting.
- Persistent mini-player with simulated playback progress.

### Search
- Dedicated search field with a clear action.
- Browse categories with distinct colour treatments.
- Live local search across track names, artists and albums.
- Search result rows and an informative empty state.

### Your Library
- Playlist, artist and album filters.
- Search within the selected collection.
- Liked Songs collection summary.
- Create Playlist action that adds a local demo playlist.
- Sort control and responsive list layout.

### Now Playing
- Responsive full-screen player layout.
- Procedural cover artwork created with native React Native views.
- Play/pause, next/previous, like and seek controls.
- Simulated playback clock, shuffle/repeat states and volume control.
- Queue preview and listening-moment panel.

## Responsive layout
- **Phones:** compact header, stacked content, persistent mini-player and bottom navigation.
- **Large screens:** desktop sidebar, wider content canvas, expanded Now Playing layout and persistent player dock.
- Flexible content widths, wrapping grids and horizontal carousels adapt to different breakpoints.

## Tech stack
- Expo SDK 59
- React Native 0.89
- React 19.3
- React Native Web
- `@expo/vector-icons`

## Run locally
**Requirements:** Node.js 22.13+.

```bash
npm install
npx expo start
```

Open in Expo Go, an Android emulator or an iOS simulator. For a browser preview, run:

```bash
npx expo start --web
```

Validate the Expo configuration and dependency alignment with:

```bash
npx expo-doctor
```

## Project structure

```text
.
├── App.js
├── app.json
├── package.json
└── src
    ├── components
    │   ├── Artwork.js
    │   ├── BottomBar.js
    │   ├── Chip.js
    │   ├── SectionHeader.js
    │   ├── Sidebar.js
    │   └── TrackRow.js
    ├── data
    │   └── music.js
    ├── screens
    │   ├── HomeScreen.js
    │   ├── LibraryScreen.js
    │   ├── NowPlayingScreen.js
    │   └── SearchScreen.js
    └── theme.js
```

## Implementation notes
- Cover artwork is drawn from native React Native views; no remote artwork request is required.
- Track, playlist and artist data are local sample records.
- Playback is simulated in the interface. Real audio streaming, authentication, remote search, persistence and backend APIs are outside this UI-first challenge scope.
