# Frontend Development Notes

## Project Overview

SnapHighlight is a React Native (Expo) app for capturing and marking highlights from books and reading materials. This document covers development notes, architecture decisions, and guides for extending the codebase.

---

## Directory Structure

```
src/
├── app/                  # Expo Router pages (routes)
├── components/            # Reusable UI components
│   ├── common/          # Generic: GlassPanel, Button, FAB, TopBar, etc.
│   ├── capture/         # CaptureCamera component
│   ├── mark/            # MarkCanvas, MarkToolbar
│   ├── timeline/        # TimelineCard
│   ├── session/         # PhotoStack, SessionContent
│   └── gallery/         # GalleryViewer
├── hooks/               # Custom React hooks (useAuth, useTimeline, etc.)
├── store/               # Zustand stores (auth, capture, session, ui)
├── services/            # Business logic & API
│   ├── api/            # API client (mock + real endpoints)
│   ├── media/          # Image picking, camera, file storage
│   ├── session/        # Session CRUD operations
│   └── storage/        # MMKV placeholder
├── db/                  # Database layer (reserved)
│   ├── schema/         # SQLite table definitions
│   └── repositories/   # Data access objects
├── types/               # TypeScript interfaces & types
├── theme/               # Design system tokens
├── constants/            # App constants + mock data
└── utils/               # Helper functions
```

---

## Mock Data

### Source Location
Mock images are stored in the project root:
```
../1.0mock可使用相机实拍或截图图片/
  - WechatIMG249.jpg ... WechatIMG256.jpg (8 images)
```

### Mock Data File
All mock data lives in `src/constants/mockData.ts`:

- `MOCK_SESSIONS` — 3 pre-defined sessions
- `MOCK_CAPTURES` — 8 captures (4 per session in groups)
- `MOCK_TIMELINE_CARDS` — 3 timeline cards
- `MOCK_MARK_STROKES` — Sample stroke data

### Using Mock Images in Components

The mock images are referenced via `require()` with relative paths:

```typescript
// In TimelineCard.tsx
<Image
  source={require('../../../1.0mock可使用相机实拍或截图图片/WechatIMG249.jpg')}
  style={styles.image}
  resizeMode="cover"
/>
```

⚠️ **Note**: Expo may have issues with Chinese characters in paths. If images don't load, try:
1. Renaming images to ASCII names
2. Using `uri: 'file://path/to/image'` instead of `require()`
3. Copying images to `src/assets/mock/`

---

## Adding a New Page

### Steps

1. **Create the route file** in `app/(app)/` or `app/(auth)/`:
   ```typescript
   // app/(app)/newpage.tsx
   export default function NewPage() {
     // Your page content
   }
   ```

2. **Add the route to layout** if using nested routes:
   ```typescript
   // app/(app)/_layout.tsx
   <Stack.Screen name="newpage" />
   ```

3. **Create components** in `src/components/newpage/`

4. **Add to navigation** in `_layout.tsx`

---

## State Management

### Zustand Stores

| Store | Purpose |
|-------|---------|
| `authStore` | User auth state, login/logout |
| `captureStore` | Current capture context, mark strokes |
| `sessionStore` | Session list, current session |
| `uiStore` | Toast, loading, onboarding |

### Accessing Store

```typescript
import { useAuthStore } from '@/store';

// In component
const { user, isAuthenticated } = useAuthStore();
```

---

## API Layer

### Current Status
All API calls use mock adapters. Real API integration is reserved.

### API Client Structure
```
src/services/api/
├── client.ts      # Base fetch wrapper
├── auth.ts        # Auth endpoints (mock + real)
├── sessions.ts    # Session endpoints (mock + real)
└── captures.ts    # Capture endpoints (mock + real)
```

### Switching to Real API

1. Update `src/constants/index.ts`:
   ```typescript
   export const API_BASE_URL = 'https://api.your-domain.com';
   ```

2. Replace mock functions with real API calls in each service file

3. Add JWT token handling to `client.ts`

---

## Database Layer (Reserved)

### SQLite Schema

Tables defined in `src/db/schema/index.ts`:
- `sessions`
- `captures`
- `mark_strokes`
- `sync_tasks`
- `user_preferences`

### To Implement SQLite

1. Install `expo-sqlite`:
   ```bash
   npx expo install expo-sqlite
   ```

2. Initialize in `src/db/index.ts`

3. Implement repository classes in `src/db/repositories/`

4. Replace mock data calls with repository calls

---

## Storage Layer (Reserved)

MMKV placeholder exists in `src/services/storage/index.ts`.

### To Implement MMKV

1. Install `react-native-mmkv`:
   ```bash
   npx expo install react-native-mmkv
   ```

2. Replace placeholder with real MMKV instance

3. Use for: auth tokens, preferences, onboarding state

---

## Image Handling

### Camera & Album

`src/services/media/index.ts` provides:
- `takePhotoWithCamera()` — Opens camera
- `pickImageFromAlbum()` — Opens image picker
- `saveCaptureImage()` — Copies image to app storage
- `deleteCaptureFiles()` — Cleans up images

### Future Enhancements

- Add image compression
- Generate thumbnails
- Implement image caching
- Add exif stripping for privacy

---

## Navigation

### Route Structure

```
app/
├── (auth)/              # Auth flow
│   ├── welcome.tsx      # → /
│   ├── email-login.tsx  # → /email-login
│   └── email-register.tsx
└── (app)/              # Main app
    ├── capture.tsx      # → /capture
    ├── mark/[id].tsx    # → /mark/:id
    ├── timeline.tsx     # → /timeline
    ├── session/[id].tsx  # → /session/:id
    └── gallery/[id].tsx # → /gallery/:id
```

### Navigating Programmatically

```typescript
import { useRouter } from 'expo-router';

const router = useRouter();

// Navigate
router.push('/timeline');
router.push(`/session/${sessionId}`);
router.replace('/(auth)/welcome');

// Go back
router.back();
```

---

## Theming

### Design Tokens

All design tokens are in `src/theme/index.ts`:
- `colors` — Color palette
- `typography` — Font styles
- `spacing` — Spacing scale
- `borderRadius` — Border radii
- `shadows` — Shadow presets

### Usage

```typescript
import { colors, typography, spacing } from '@/theme';

const styles = StyleSheet.create({
  title: {
    ...typography.titleLarge,
    color: colors.primary,
    marginBottom: spacing[4],
  },
});
```

---

## Design System: Obsidian Lens

### Principles

1. **No 1px borders** — Use tonal shifts (background color changes)
2. **Glassmorphism** — `backdrop-blur` for overlays
3. **Minimal white** — Primary (#fff) used sparingly
4. **Tertiary gold** — #ffe171 for accents and highlights
5. **No photography UI** — No ISO, shutter speed, RAW badges

### Color Usage

| Token | Use |
|-------|-----|
| `background` | Screen background |
| `surfaceContainer*` | Cards, panels |
| `primary` | Text, active states (sparingly) |
| `tertiary` | Accents, highlights, active indicators |
| `onSurfaceVariant` | Secondary text |

---

## Mock → Real Data Migration Checklist

- [ ] Install `expo-sqlite`
- [ ] Implement DB initialization
- [ ] Replace mock sessions with repository calls
- [ ] Replace mock captures with repository calls
- [ ] Implement auth token storage (MMKV)
- [ ] Connect camera to real capture creation
- [ ] Save mark strokes to SQLite
- [ ] Add sync queue for offline support
- [ ] Connect to real backend API

---

## Common Issues

### Images not loading
- Check path encoding (avoid Chinese characters)
- Use `uri` format instead of `require()`
- Copy images to `src/assets/`

### Navigation not working
- Verify `_layout.tsx` has the screen registered
- Check route name matches file path

### Store not updating
- Use `setState` or Zustand actions
- Don't mutate state directly

### Camera permission denied
- Add to `app.json` under `ios.infoPlist`
- Request permission before using camera

---

## Testing

### Manual Testing Flow

1. Launch app → Welcome screen
2. Tap "Sign in with Email" → Email login
3. Enter any email/password → Log in
4. Navigate to Capture
5. Take photo or import from album
6. Draw on Mark screen
7. Tap ✓ → Timeline
8. Tap a session card → Session
9. Tap photo stack → Gallery
10. Swipe between images

### Debugging

```typescript
// Log state changes
useCaptureStore.subscribe((state) => {
  console.log('Capture state:', state);
});
```

---

## Resources

- [Expo Router Docs](https://docs.expo.dev/router/introduction/)
- [Zustand Docs](https://zustand.docs.pmnd.rs/)
- [TanStack Query](https://tanstack.com/query/latest)
- [Expo Camera](https://docs.expo.dev/versions/latest/sdk/camera/)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
