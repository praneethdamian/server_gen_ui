# 🚀 Server-Driven UI (SDUI) Platform

A production-ready, full-stack monorepo for building and managing Server-Driven UI applications. Build mobile app layouts dynamically using a drag-and-drop web backoffice that updates JSON schemas stored in a database.

## 📋 Project Overview

This platform enables you to:
- **Design mobile app layouts** using a visual drag-and-drop editor
- **Store component configurations** as JSON in a PostgreSQL database
- **Render screens dynamically** in a mobile app by fetching JSON from an API
- **Share component logic** across web and mobile using a monorepo architecture

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        TURBOREPO MONOREPO                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────┐  ┌──────────────────┐  ┌────────────────┐ │
│  │  apps/backend   │  │ apps/backoffice  │  │  apps/mobile   │ │
│  │                 │  │                  │  │                │ │
│  │  Express +      │  │  React + Vite    │  │  Expo +        │ │
│  │  Prisma         │◄─┤  dnd-kit Editor  │  │  React Native  │ │
│  │  PostgreSQL     │  │                  │  │                │ │
│  └────────┬────────┘  └──────────────────┘  └───────┬────────┘ │
│           │                                           │          │
│           │            ┌──────────────┐              │          │
│           └───────────►│packages/schema│◄────────────┘          │
│                        │  Zod Schemas  │                        │
│                        └──────────────┘                         │
│                        ┌──────────────┐                         │
│                        │ packages/ui  │                         │
│                        │Cross-platform│                         │
│                        │  Components  │                         │
│                        └──────────────┘                         │
└─────────────────────────────────────────────────────────────────┘
```

## 📁 Project Structure

```
sdui-platform/
├── apps/
│   ├── backend/              # Node.js API server
│   │   ├── prisma/
│   │   │   └── schema.prisma # Database schema
│   │   └── src/
│   │       ├── index.ts      # Express server
│   │       ├── controllers/  # API controllers
│   │       └── routes/       # API routes
│   │
│   ├── backoffice/           # React web editor
│   │   └── src/
│   │       ├── components/   # Editor UI components
│   │       │   ├── EditorCanvas.tsx
│   │       │   ├── ComponentPalette.tsx
│   │       │   └── PropertiesPanel.tsx
│   │       ├── store/        # Zustand state management
│   │       └── lib/          # API client
│   │
│   └── mobile/               # Expo mobile app
│       ├── app/              # Expo Router screens
│       └── components/
│           ├── ScreenRenderer.tsx    # Dynamic renderer
│           └── ComponentRegistry.tsx # Component mapping
│
├── packages/
│   ├── schema/               # Zod schemas (Source of Truth)
│   │   └── src/
│   │       ├── component-schema.ts   # Component definitions
│   │       ├── screen-schema.ts      # Screen layout schema
│   │       └── types.ts              # TypeScript types
│   │
│   └── ui/                   # Shared UI components
│       └── src/
│           ├── components/
│           │   ├── Hero.tsx          # Web version
│           │   ├── Hero.native.tsx   # React Native version
│           │   ├── Button.tsx
│           │   ├── Button.native.tsx
│           │   └── ...
│           └── utils/
│               └── tailwind.ts       # Tailwind parser
│
├── package.json              # Root package.json
├── turbo.json                # Turborepo config
├── pnpm-workspace.yaml       # PNPM workspace config
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Node.js** with **Express** - REST API server
- **Prisma** - Type-safe ORM
- **PostgreSQL** - Relational database
- **Zod** - Runtime schema validation

### Backoffice (Web)
- **React 18** - UI framework
- **Vite** - Build tool
- **dnd-kit** - Drag-and-drop functionality
- **Zustand** - State management
- **Tailwind CSS** - Styling

### Mobile
- **Expo** - React Native framework
- **React Native** - Mobile development
- **NativeWind** - Tailwind for React Native
- **Expo Router** - File-based routing

### Shared
- **Turborepo** - Monorepo build system
- **TypeScript** - Type safety
- **pnpm** - Package manager

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PostgreSQL >= 14
- Expo CLI (for mobile development)

### Installation

1. **Clone the repository**
   ```bash
   cd "UI builder"
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up the database**
   ```bash
   cd apps/backend
   cp .env.example .env
   # Edit .env with your PostgreSQL connection string
   ```

4. **Run database migrations**
   ```bash
   cd apps/backend
   pnpm prisma:migrate
   pnpm prisma:generate
   ```

5. **Start all apps in development mode**
   ```bash
   # From the root directory
   pnpm dev
   ```

   This will start:
   - Backend API: http://localhost:4000
   - Backoffice: http://localhost:5173
   - Mobile: Expo Dev Server

### Individual App Commands

**Backend:**
```bash
cd apps/backend
pnpm dev          # Start development server
pnpm prisma:studio # Open Prisma Studio
```

**Backoffice:**
```bash
cd apps/backoffice
pnpm dev          # Start Vite dev server
pnpm build        # Build for production
```

**Mobile:**
```bash
cd apps/mobile
pnpm start        # Start Expo
pnpm ios          # Run on iOS simulator
pnpm android      # Run on Android emulator
```

## 📱 How It Works

### 1. Schema Layer (`packages/schema`)

The **single source of truth** for component definitions using Zod:

```typescript
// Component Schema Example
export const ButtonComponentSchema = BaseComponentSchema.extend({
  type: z.literal("Button"),
  props: z.object({
    label: z.string(),
    variant: z.enum(["primary", "secondary", "outline", "ghost"]),
    className: z.string().optional(), // Tailwind classes
  }),
});
```

### 2. Shared UI (`packages/ui`)

Cross-platform components using `.tsx` (web) and `.native.tsx` (mobile):

```
packages/ui/src/components/
├── Button.tsx         # Web implementation
└── Button.native.tsx  # React Native implementation
```

Both versions accept the same props defined in `packages/schema`.

### 3. Backoffice Editor

The drag-and-drop editor allows you to:
1. **Drag components** from the palette onto the canvas
2. **Configure properties** in the right panel (Tailwind classes, text, etc.)
3. **Reorder components** using drag handles
4. **Save to database** via the API
5. **Export JSON** for testing

### 4. Backend API

RESTful API endpoints:

```
GET    /api/screens           # List all screens
GET    /api/screens/:screenId # Get specific screen
POST   /api/screens           # Create new screen
PUT    /api/screens/:screenId # Update screen
DELETE /api/screens/:screenId # Delete screen
PATCH  /api/screens/:screenId/publish # Publish screen
```

### 5. Mobile Renderer

The mobile app:
1. **Fetches JSON** from the API
2. **Maps component types** to React Native components using `ComponentRegistry`
3. **Renders dynamically** with Tailwind classes parsed to styles

```typescript
// ComponentRegistry maps JSON types to components
export const ComponentRegistry = {
  Hero: Hero,
  Button: Button,
  Card: Card,
  // ...
};
```

## 🎨 Tailwind Integration

Both web and mobile use **Tailwind utility classes** in the JSON:

```json
{
  "type": "Button",
  "props": {
    "label": "Click Me",
    "className": "bg-blue-500 text-white p-4 rounded-lg"
  }
}
```

- **Web**: Native Tailwind CSS
- **Mobile**: Parsed by `applyTailwindClasses()` utility or NativeWind

## 📦 Key Features

✅ **Type-Safe**: Full TypeScript coverage with Zod runtime validation  
✅ **Cross-Platform**: Share component logic between web and mobile  
✅ **Drag-and-Drop**: Visual editor for non-developers  
✅ **Real-Time Updates**: Changes propagate to mobile instantly  
✅ **Versioning**: Track screen versions in the database  
✅ **Extensible**: Easy to add new component types  
✅ **Production-Ready**: Includes error handling, validation, and best practices  

## 🔧 Adding New Components

1. **Define schema** in `packages/schema/src/component-schema.ts`
2. **Create web component** in `packages/ui/src/components/NewComponent.tsx`
3. **Create native component** in `packages/ui/src/components/NewComponent.native.tsx`
4. **Export from** `packages/ui/src/index.ts`
5. **Register in mobile** `ComponentRegistry.tsx`
6. **Add to palette** in `backoffice/src/components/ComponentPalette.tsx`

## 🌐 API Example

**Fetch a screen:**
```bash
curl http://localhost:4000/api/screens/home
```

**Response:**
```json
{
  "success": true,
  "data": {
    "metadata": {
      "screenId": "home",
      "name": "Home Screen",
      "version": 1
    },
    "components": [
      {
        "id": "hero-1",
        "type": "Hero",
        "props": {
          "title": "Welcome",
          "className": "bg-blue-500 p-8"
        }
      }
    ]
  }
}
```

## 🧪 Testing

```bash
# Run type checking
pnpm type-check

# Lint code
pnpm lint

# Build all packages
pnpm build
```

## 📚 Learn More

- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Expo Documentation](https://docs.expo.dev/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [dnd-kit Documentation](https://docs.dndkit.com/)
- [Zod Documentation](https://zod.dev/)

## 🤝 Contributing

This is a reference architecture. Feel free to:
- Add new component types
- Enhance the editor UI
- Add authentication
- Implement version control
- Add real-time collaboration

## 📄 License

MIT

## 👨‍💻 Author

Built as a production-ready template for Server-Driven UI applications.

---

**Happy Building! 🎉**
