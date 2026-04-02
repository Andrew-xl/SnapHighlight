# SnapHighlight

**[中文](./README.zh.md) | English**

> Snap the moment. Keep every insight.

SnapHighlight is a mobile app designed for readers. Capture book pages, notes, and screenshots with your camera, annotate them freely, and organize everything into reading sessions — ready to revisit anytime.

---

## Features

- **Quick Capture** — Shoot with camera or import from album: book pages, notes, screenshots
- **Free Annotation** — Draw, underline, and circle directly on images to mark key content
- **Auto Grouping** — Multiple captures within a time window are automatically grouped into one reading Session
- **Timeline View** — Browse all reading sessions and highlights in a chronological timeline
- **Gallery** — Full-screen image viewer with swipe navigation within a Session
- **Cloud Sync** — Incremental push/pull sync with offline-first support

---

## Project Structure

```
SnapHighlight/
├── frontend/          # React Native (Expo) mobile app
└── backend/           # NestJS RESTful API server
```

---

## Tech Stack

### Frontend (`frontend/`)

| Technology | Purpose |
|------------|---------|
| React Native + Expo | Cross-platform mobile framework |
| TypeScript | Type safety |
| Expo Router | File-system based routing |
| Zustand | Lightweight state management |
| TanStack Query | Server state & caching |
| expo-camera | Camera capture |
| expo-image-picker | Photo library access |

**Design language**: Obsidian Lens — dark glassmorphism aesthetic, gold accents, borderless minimalism.

### Backend (`backend/`)

| Technology | Purpose |
|------------|---------|
| NestJS + TypeScript | Modular monolith server framework |
| PostgreSQL + Prisma | Relational database & ORM |
| Redis + BullMQ | Caching & async task queue |
| Alibaba Cloud OSS | Image asset object storage |
| JWT (Access + Refresh) | Authentication |
| Swagger | API documentation |

---

## Getting Started

### Backend

```bash
cd backend

# Copy and configure environment variables
cp .env.example .env

# Start PostgreSQL + Redis
docker-compose up -d

# Install dependencies & initialize database
npm install
npm run prisma:generate
npm run prisma:push

# Start development server (default port 3000)
npm run start:dev
```

API base URL: `http://localhost:3000/api/v1`  
Swagger docs: `http://localhost:3000/docs`

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start Expo dev server
npm start

# Run on a specific platform
npm run ios       # iOS simulator
npm run android   # Android emulator
npm run web       # Web preview
```

---

## Screens

| Screen | Route | Description |
|--------|-------|-------------|
| Welcome | `/` | Onboarding & login entry |
| Email Login | `/email-login` | Sign in with email |
| Email Register | `/email-register` | Create account |
| Capture | `/capture` | Take photo or pick from album |
| Mark | `/mark/:id` | Freehand annotation canvas |
| Timeline | `/timeline` | Reading timeline |
| Session | `/session/:id` | Session detail view |
| Gallery | `/gallery/:id` | Full-screen image gallery |

---

## API Overview

| Module | Prefix | Description |
|--------|--------|-------------|
| Auth | `/auth` | Register, login, token refresh, logout |
| Sessions | `/sessions` | Session CRUD with auto-grouping |
| Captures | `/captures` | Image record CRUD |
| Marks | `/captures/:id/mark` | Annotation stroke save & fetch |
| Assets | `/assets` | OSS upload policy & confirmation |
| Sync | `/sync` | Incremental push / pull |

---

## Development Status (1.0 MVP)

### Completed

- [x] User authentication (email register / login)
- [x] Session module (with auto-grouping)
- [x] Capture module
- [x] Mark annotation module
- [x] Asset upload module (Alibaba Cloud OSS)
- [x] Incremental sync module
- [x] All core frontend screens

### In Progress / Pending

- [ ] Apple Sign In (required for App Store)
- [ ] User profile module
- [ ] BullMQ job processors (thumbnails, retries)
- [ ] Unit tests
- [ ] Login rate limiting
- [ ] Dockerfile & deployment scripts

### Planned

- [ ] OCR text recognition
- [ ] AI summarization (session digest & auto-tagging)
- [ ] Share & import

---

## Documentation

| Doc | Path |
|-----|------|
| Backend README | `backend/README.md` |
| Backend Project Status | `backend/docs/PROJECT_STATUS.md` |
| API Reference | `backend/docs/api.md` |
| Sync Design | `backend/docs/sync.md` |
| Frontend Dev Notes | `frontend/docs/frontend-dev-notes.md` |

---

## License

MIT
