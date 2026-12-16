# SkillVerse Admin — Teacher Studio

A responsive React web application for teachers and administrators to prepare private, room-based quiz battles for SkillVerse students.

> **Current milestone:** Frontend foundation with local sample data. No GitHub repository has been created, no code has been pushed, and no API calls are made by this app yet.

## Tech stack

- React + TypeScript
- Vite
- Tailwind CSS v4 (Vite plugin)
- Framer Motion
- Lucide React icons
- TanStack Query (installed and ready for API integration)
- Light / dark / system appearance modes

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+
- Git

Check your versions:

```bash
node -v
npm -v
```

## Run locally

1. Download or clone this repository after you create it on GitHub.
2. Open a terminal in the repository root (`SkillVerse-Admin`).
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the local development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite, `http://127.0.0.1:5173`.

## Available commands

```bash
npm run dev       # Start the development server
npm run build     # Type-check and create a production build
npm run preview   # Preview the production build locally
```

## Frontend modules

| Module | Current scope |
|---|---|
| Overview | Workspace metrics, recent battles, classroom activity preview |
| Battles | Battle list, status filters, search, create flow |
| Battle control room | Room-code preview, sample lobby, local start-state preview |
| Question bank | Browse/search sample MCQs and add a question locally |
| Students | Search/filter sample student records |
| Results & rankings | Sample completed-battle history and leaderboard |
| Rewards | Local reward configuration preview |
| Appearance | Light, dark, and system theme selection |

## Important implementation boundaries

This is a frontend-only milestone. Sample data is held in React state and is reset when the page is refreshed. The control room is a UI preview only.

The backend must remain authoritative for:

- Battle room creation, room codes, participant membership, and room capacity
- Manual start events and synchronized question progression
- Server-side timers and reconnect deadlines
- Answer validation, marks, negative marking, ranking, and tie-breaks
- XP / coin / gem reward calculation and duplicate-reward prevention
- Result persistence and audit history

Do not implement authoritative scoring, timer progression, wallet changes, or battle membership in the browser. These screens will be wired to the existing shared Go backend in a later integration milestone; this repository does not contain a second backend.

## Environment variables

`.env.example` documents the expected API base URL for the future integration. For local development, copy it to `.env.local` only when the backend integration is ready:

```bash
cp .env.example .env.local
```

Vite exposes only variables prefixed with `VITE_` to browser code. Never put database credentials, JWT signing keys, pepper values, or other secrets in frontend environment variables.

## GitHub setup

Create a new repository named **SkillVerse-Admin** with **Private** visibility. Keep it separate from the Flutter student application and place this project's files directly at the new repository root.

Do not create another backend repository. The Flutter app and this React app will use the same backend APIs with role-based access controls.

The initial Git commands, to run only after you create the empty GitHub repository and review these files, are:

```bash
git init
git add .
git commit -m "chore: initialize SkillVerse admin frontend"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/SkillVerse-Admin.git
git push -u origin main
```

Replace `<YOUR_GITHUB_USERNAME>` with your GitHub username. These commands are instructions only; nothing has been executed against GitHub.

## Suggested next milestones

1. Review the UI and agree the admin roles and navigation.
2. Add authentication and protected routes (Super Admin / Teacher).
3. Confirm backend API contracts for battles, question bank, students, results, and rewards.
4. Replace local sample state with API queries and mutations.
5. Add automated tests, accessibility checks, and deployment configuration.
