# SkillVerse-Admin repository structure

The React app lives at the repository root. It is intentionally separate from the Flutter student app and shares the existing Go backend.

```text
SkillVerse-Admin/
├── docs/
│   └── REPOSITORY_STRUCTURE.md
├── public/
│   └── skillverse-mark.svg
├── src/
│   ├── app/
│   │   └── App.tsx
│   ├── components/
│   │   └── AppShell.tsx
│   ├── data/
│   │   └── mockData.ts
│   ├── features/
│   │   ├── battles/
│   │   │   ├── BattlesPage.tsx
│   │   │   ├── ControlRoomPage.tsx
│   │   │   └── CreateBattleModal.tsx
│   │   ├── overview/
│   │   │   └── OverviewPage.tsx
│   │   ├── questions/
│   │   │   └── QuestionsPage.tsx
│   │   ├── results/
│   │   │   └── ResultsPage.tsx
│   │   ├── rewards/
│   │   │   └── RewardsPage.tsx
│   │   └── students/
│   │       └── StudentsPage.tsx
│   ├── theme/
│   │   └── ThemeProvider.tsx
│   ├── types/
│   │   └── index.ts
│   ├── main.tsx
│   └── styles.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Folder responsibilities

- `src/app`: application composition and top-level navigation state.
- `src/components`: reusable shell, headings, status badges, and generic UI pieces.
- `src/features`: feature-specific screens and flows. Keep business rules close to the feature that owns the interface.
- `src/data`: temporary sample data only. Remove or replace this folder as API integration is completed.
- `src/theme`: adaptive light/dark/system appearance.
- `src/types`: shared TypeScript types.
- `docs`: architecture notes, decisions, and API integration notes.

## Proposed growth structure

As API work begins, add folders without changing the current feature boundaries:

```text
src/
├── api/             # Typed API client and endpoint modules
├── auth/            # Session state, route guards, permission helpers
├── hooks/           # Shared hooks
└── features/
    └── battles/
        ├── api/     # Battle queries and mutations
        ├── hooks/   # Battle feature hooks
        └── types/   # Feature-only types, if required
```

Do not put backend secrets in this frontend repository. Do not add database access or authoritative scoring logic to React.
