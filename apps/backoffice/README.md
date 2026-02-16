# Backoffice Web Editor

React + Vite drag-and-drop editor for building mobile app layouts.

## Features

- 🎨 Drag-and-drop component palette
- 📱 Visual canvas for layout design
- ⚙️ Properties panel for component configuration
- 💾 Save layouts to the database
- 📤 Export JSON schemas
- 🎯 Real-time preview

## Setup

1. Install dependencies (from root):
   ```bash
   pnpm install
   ```

2. Start the development server:
   ```bash
   cd apps/backoffice
   pnpm dev
   ```

3. Open http://localhost:5173

## Usage

1. **Drag components** from the left palette onto the canvas
2. **Click a component** to select it and edit properties
3. **Edit Tailwind classes** in the properties panel
4. **Reorder components** by dragging the handle (⋮⋮)
5. **Save** to persist to the database
6. **Export JSON** to download the schema

## Component Types

- **Hero** - Large banner with title, subtitle, and CTA
- **Button** - Interactive button with variants
- **Card** - Content card with image, title, and description
- **Text** - Text element with typography variants
- **Image** - Image component with aspect ratio
- **Container** - Layout container (row/column)
- **Spacer** - Spacing element

## Tailwind Integration

Use standard Tailwind classes in the className field:
```
bg-blue-500 text-white p-4 rounded-lg shadow-md
```

These classes will be:
- Applied directly on web
- Parsed to React Native styles on mobile

## Scripts

- `pnpm dev` - Start Vite dev server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint
