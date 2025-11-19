# Premiere Night 🎬

A modern React Native movie discovery app that allows users to browse films, view details, and manage a personal watchlist. Built with TypeScript and integrated with The Movie Database (TMDb) API.

## Features

- **Movie Discovery**: Browse Now Playing, Popular, and Top Rated films with smooth horizontal carousels
- **Search**: Real-time movie search with debouncing
- **Movie Details**: View comprehensive information including synopsis, ratings, genres, and more
- **Watchlist**: Save and manage favorite movies with persistent storage
- **Deep Linking**: Share and open specific movies via URLs (`premierenight://movie/123`)

## Appetize
Try the app online

- iOS: https://appetize.io/app/b_s6vti6etzczawojwckw7xfcgxa
- Android: https://appetize.io/app/b_pn5tnjqumkh7wv6dyhoj2wakgu

<img width="766" height="730" alt="Image" src="https://github.com/user-attachments/assets/05195077-a765-44e1-b893-b240067c7be9" /> 

---

## Prerequisites

Before running this app, ensure you have:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **React Native Development Environment** - Complete the [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment)

> **Note**: The app uses a TMDb API key that is already configured in `src/utils/constants.ts` for demo purposes.

### Platform-Specific Requirements

**iOS:**
- macOS (required for iOS development)
- Xcode 14.0 or higher
- CocoaPods (installed via Bundler)
- iOS Simulator or physical device

**Android:**
- Android Studio
- Android SDK (API 31+)
- Android Emulator or physical device

---

## Getting Started

### 1. Install Dependencies

```bash
# Install npm packages
npm install

# iOS only: Install CocoaPods dependencies
cd ios
bundle install
bundle exec pod install
cd ..
```

### 2. Run the App

**iOS:**
```bash
npm run ios
# Or specify a simulator
npm run ios -- --simulator="iPhone 15 Pro"
```

**Android:**
```bash
npm run android
```

### 3. Development Commands

```bash
npm start          # Start Metro bundler
npm test           # Run tests
npm run lint       # Run ESLint
```

### Deep Linking (Testing)

Test deep links in the iOS Simulator:

```bash
# Navigate to a specific movie
npx uri-scheme open premierenight://movie/129 --ios
#or
npx uri-scheme open premierenight://movie/129 --android

# Or from Safari in simulator
premierenight://movie/550
```

---

## Architecture & State Management

### Architecture Pattern

This project follows a **layered architecture** with clear separation of concerns:

```
├── components/     # Reusable UI components
├── screens/        # Screen-level components
├── navigation/     # Navigation configuration
├── hooks/          # Custom React hooks (ViewModels)
├── services/       # API clients and external services
├── models/         # TypeScript type definitions
├── store/          # Global state management (Zustand)
└── utils/          # Utilities and helpers
```

**Key Principles:**
- **Separation of Concerns**: UI components are decoupled from business logic
- **Custom Hooks as ViewModels**: Business logic lives in hooks (`useMovies`, `useWatchlistStore`)
- **Type Safety**: Comprehensive TypeScript types throughout the codebase
- **Single Responsibility**: Each module has one clear purpose

### State Management Strategy

**Client State (Zustand + MMKV):**
- **Zustand**: Lightweight global state management for watchlist
- **react-native-mmkv**: Fast, synchronous persistent storage
- **Why**: Simple API, excellent TypeScript support, minimal boilerplate

```typescript
// Example: Watchlist store with automatic persistence
const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set) => ({
      watchlist: [],
      addToWatchlist: (movie) => set((state) => ({
        watchlist: [...state.watchlist, movie]
      })),
    }),
    { name: 'watchlist', storage: mmkvStorage }
  )
);
```

**Server State (React Query):**
- **TanStack Query**: Manages all API data fetching and caching
- **Why**: Built-in cache management, automatic background refetching, loading states
- **Benefits**: Reduces API calls, offline support, optimistic updates

```typescript
// Example: Movie data with automatic caching
const { data, isLoading } = useQuery({
  queryKey: ['movies', 'nowPlaying', page],
  queryFn: () => tmdbApi.getNowPlaying(page),
  staleTime: 1000 * 60 * 5, // 5 minutes
});
```

### Trade-offs & Decisions

**Why Zustand over Redux?**
- Pros: Simpler API with less boilerplate
- Pros: Better TypeScript inference
- Pros: Smaller bundle size (~1KB vs 15KB+)
- Cons: Smaller ecosystem (acceptable for this app's scope)

**Why React Query?**
- Pros: Eliminates need for manual cache management
- Pros: Built-in loading/error states
- Pros: Automatic garbage collection of unused data
- Cons: Learning curve (mitigated by excellent docs)

**Why MMKV over AsyncStorage?**
- Pros: 30x faster than AsyncStorage
- Pros: Synchronous API (better DX)
- Pros: Supports encryption out-of-the-box
- Cons: Requires native module (acceptable for performance gain)

---

## UI & UX Fidelity

### Design System

**Styling Approach:**
- **styled-components**: CSS-in-JS with theme support
- **Consistent spacing**: 4px, 8px, 16px, 24px grid
- **Color palette**: Dark theme with red accent (#e50914)
- **Typography**: Platform-native fonts with consistent sizing

**Component Architecture:**
```typescript
// Example: Composable, reusable components
<MovieCarousel
  title="Now Playing"
  movies={movies}
  onMoviePress={handlePress}
  isLoading={isLoading}
/>
```

### UX Considerations

**Performance Optimizations:**
- FlashList for 60fps scrolling in long lists
- Image lazy loading with caching
- Debounced search (300ms) to reduce API calls
- React Query caching reduces redundant fetches

**User Feedback:**
- Loading skeletons during data fetching
- Pull-to-refresh on list screens
- Error states with retry actions

**Navigation Flow:**
```
Tab Navigator
├── Home Tab
│   ├── Home (carousels)
│   └── Movie Detail
└── Watchlist Tab
    ├── Watchlist (grid)
    └── Movie Detail
```

**Deep Linking:**
- Ensures proper navigation stack (HOME → MOVIE_DETAIL)
- Handles foreground and background deep links
- Prevents duplicate navigation on hot reloads

---

## Code Quality & Maintainability

### Code Standards

**TypeScript:**
- Strict mode enabled for maximum type safety
- Comprehensive type definitions in `models/`

**Linting & Formatting:**
```bash
npm run lint     # ESLint with React Native config
```

**Code Organization:**
```
src/
├── components/       # Shared UI components
│   ├── MovieCard.tsx
│   └── MovieCarousel.tsx
├── screens/          # Screen components
│   ├── HomeScreen.tsx
│   └── MovieDetailScreen.tsx
├── hooks/            # Custom hooks (business logic)
│   └── useMovies.ts
├── services/         # API layer
│   └── tmdbApi.ts
├── navigation/       # Navigation configuration
│   ├── RootNavigator.tsx
│   └── linkingConfiguration.ts
└── utils/            # Helpers and utilities
```

### Maintainability Features

**Documentation:**
- JSDoc comments on all public APIs
- Inline comments explaining "why" not "what"
- README with architecture decisions

**Error Handling:**
- Graceful degradation for API failures
- User-friendly error messages
- Analytics logging for debugging

---

## Performance & Platform Fit

### Performance Optimizations

**1. List Rendering (FlashList)**
```typescript
// 3-5x faster than FlatList for long lists
<FlashList
  data={movies}
  renderItem={({ item }) => <MovieCard movie={item} />}
  estimatedItemSize={200}
/>
```

**2. Image Optimization**
- Progressive image loading
- Multiple image sizes based on screen density
- Cached images to reduce network requests

**3. Network Optimization**
- React Query caching (5-10 min stale time)
- Pagination for large datasets
- Debounced search queries

**4. Bundle Size**
- Tree-shaking enabled
- Dynamic imports for code splitting
- Hermes engine for faster startup

### Platform-Specific Considerations

**iOS:**
- Native animations via `react-native-reanimated`
- Custom deep linking scheme in Info.plist
- CocoaPods for native dependencies

**Android:**
- Material Design components where appropriate
- ProGuard configuration for release builds
- Custom URL scheme in AndroidManifest.xml

### Assumptions & Limitations

**Assumptions:**
- Users have stable internet connection for initial data load
- TMDb API availability and rate limits are acceptable
- Target devices: iOS 13+ and Android 8.0+ (API 26+)
- API key is hardcoded in `src/utils/constants.ts` for demo/development purposes. In production, this should be securely stored using environment variables and secure key management solutions

---

## Troubleshooting

### Common Issues

**"Command not found: pod"**
```bash
# Install Ruby dependencies
bundle install
```

**"Unable to resolve module"**
```bash
# Clear Metro cache
npm start -- --reset-cache
```

**Deep links not working on iOS**
```bash
# Rebuild the app after changing Info.plist
npm run ios
```

### Platform-Specific

**iOS Build Errors:**
```bash
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install
cd ..
```

**Android Build Errors:**
```bash
cd android
./gradlew clean
cd ..
```

---

## Resources

- [React Native Documentation](https://reactnative.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Navigation Docs](https://reactnavigation.org)
- [TanStack Query Docs](https://tanstack.com/query/latest)
- [React Native MMKV Docs](https://github.com/mrousavy/react-native-mmkv)
- [TMDb API Reference](https://developer.themoviedb.org/reference/intro/getting-started)

---

## License

MIT License - see LICENSE file for details

---

