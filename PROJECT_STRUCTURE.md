# Project File Structure

Complete file tree of the SDUI Platform monorepo.

```
sdui-platform/
│
├── package.json                    # Root package.json (workspace config)
├── pnpm-workspace.yaml             # PNPM workspace definition
├── turbo.json                      # Turborepo build configuration
├── tsconfig.json                   # Base TypeScript config
├── .gitignore                      # Git ignore rules
├── .prettierrc                     # Prettier config
├── README.md                       # Main documentation
├── QUICKSTART.md                   # Quick start guide
│
├── apps/
│   │
│   ├── backend/                    # Node.js API Server
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── .env.example
│   │   ├── README.md
│   │   │
│   │   ├── prisma/
│   │   │   └── schema.prisma       # Database schema
│   │   │
│   │   └── src/
│   │       ├── index.ts            # Express server entry
│   │       ├── controllers/
│   │       │   └── screen-controller.ts
│   │       ├── routes/
│   │       │   └── screens.ts
│   │       └── middleware/
│   │           └── error-handler.ts
│   │
│   ├── backoffice/                 # React Web Editor
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── tsconfig.node.json
│   │   ├── vite.config.ts
│   │   ├── tailwind.config.js
│   │   ├── postcss.config.js
│   │   ├── index.html
│   │   ├── README.md
│   │   │
│   │   └── src/
│   │       ├── main.tsx            # React entry point
│   │       ├── App.tsx             # Main app component
│   │       ├── index.css           # Global styles
│   │       │
│   │       ├── components/
│   │       │   ├── ComponentPalette.tsx    # Left sidebar
│   │       │   ├── EditorCanvas.tsx        # Center canvas
│   │       │   ├── PropertiesPanel.tsx     # Right sidebar
│   │       │   ├── SortableComponent.tsx   # DnD wrapper
│   │       │   └── Toolbar.tsx             # Top toolbar
│   │       │
│   │       ├── store/
│   │       │   └── editor-store.ts         # Zustand state
│   │       │
│   │       └── lib/
│   │           └── api.ts                  # API client
│   │
│   └── mobile/                     # Expo React Native App
│       ├── package.json
│       ├── tsconfig.json
│       ├── app.json                # Expo config
│       ├── babel.config.js
│       ├── tailwind.config.js
│       ├── nativewind-env.d.ts
│       ├── README.md
│       │
│       ├── app/                    # Expo Router screens
│       │   ├── _layout.tsx         # Root layout
│       │   └── index.tsx           # Home screen
│       │
│       └── components/
│           ├── ScreenRenderer.tsx          # Dynamic renderer
│           └── ComponentRegistry.tsx       # Component mapping
│
├── packages/
│   │
│   ├── schema/                     # Zod Schemas (Source of Truth)
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── README.md
│   │   │
│   │   └── src/
│   │       ├── index.ts            # Main exports
│   │       ├── component-schema.ts # Component definitions
│   │       ├── screen-schema.ts    # Screen layout schema
│   │       └── types.ts            # TypeScript types
│   │
│   └── ui/                         # Shared UI Components
│       ├── package.json
│       ├── tsconfig.json
│       ├── README.md
│       │
│       └── src/
│           ├── index.ts            # Main exports
│           │
│           ├── components/
│           │   ├── Hero.tsx                # Web version
│           │   ├── Hero.native.tsx         # Mobile version
│           │   ├── Button.tsx
│           │   ├── Button.native.tsx
│           │   ├── Card.tsx
│           │   ├── Card.native.tsx
│           │   ├── Text.tsx
│           │   ├── Text.native.tsx
│           │   ├── Image.tsx
│           │   ├── Image.native.tsx
│           │   ├── Container.tsx
│           │   ├── Container.native.tsx
│           │   ├── Spacer.tsx
│           │   └── Spacer.native.tsx
│           │
│           └── utils/
│               └── tailwind.ts             # Tailwind parser
│
└── node_modules/                   # Dependencies (gitignored)
```

## Key Directories

### `/apps`
Contains runnable applications (backend, backoffice, mobile).

### `/packages`
Shared libraries used by multiple apps.

### `/packages/schema`
**Source of truth** for all component and data structures. Uses Zod for runtime validation.

### `/packages/ui`
Cross-platform UI components. Uses `.tsx` / `.native.tsx` pattern for platform-specific implementations.

## File Naming Conventions

- `.tsx` - React components (web)
- `.native.tsx` - React Native components (mobile)
- `.ts` - TypeScript modules
- `*.config.js` - Configuration files
- `.env.example` - Environment variable templates

## Build Outputs (gitignored)

```
├── dist/           # TypeScript build output
├── build/          # Production builds
├── .next/          # Next.js cache (if using)
├── .expo/          # Expo cache
├── .turbo/         # Turborepo cache
└── node_modules/   # Dependencies
```

## Important Files

| File | Purpose |
|------|---------|
| `turbo.json` | Defines build pipeline and caching strategy |
| `pnpm-workspace.yaml` | Declares workspace packages |
| `prisma/schema.prisma` | Database schema definition |
| `vite.config.ts` | Vite bundler config for backoffice |
| `app.json` | Expo configuration |
| `ComponentRegistry.tsx` | Maps JSON types to React components |
| `component-schema.ts` | Zod schemas for components |

## Workspace Dependencies

Apps and packages reference each other using workspace protocol:

```json
{
  "dependencies": {
    "@sdui/schema": "workspace:*",
    "@sdui/ui": "workspace:*"
  }
}
```

This enables:
- Fast local development
- Type-safe imports between packages
- Single source of truth
- Hot module reloading across packages
