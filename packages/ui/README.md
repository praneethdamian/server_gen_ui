# @sdui/ui

Shared UI components for web and React Native.

## Features

- 🔄 Cross-platform component library
- 📱 Separate implementations for web (.tsx) and native (.native.tsx)
- 🎨 Tailwind className support
- 📦 Tree-shakeable exports

## Usage

```typescript
import { Button, Hero, Card } from "@sdui/ui";

// Use in React (web)
<Button label="Click Me" variant="primary" className="bg-blue-500" />

// Use in React Native (automatically uses .native.tsx version)
<Button label="Click Me" variant="primary" className="bg-blue-500" />
```

## File Structure

```
src/
├── components/
│   ├── Button.tsx         # Web version
│   ├── Button.native.tsx  # React Native version
│   ├── Hero.tsx
│   ├── Hero.native.tsx
│   └── ...
├── utils/
│   └── tailwind.ts        # Tailwind parser for React Native
└── index.ts               # Exports
```

## How It Works

React Native's Metro bundler automatically resolves `.native.tsx` files when running on mobile, and `.tsx` files when running on web.

## Components

- `Hero` - Hero banner
- `Button` - Button with variants
- `Card` - Content card
- `Text` - Text with typography
- `Image` - Image component
- `Container` - Layout container
- `Spacer` - Spacing element

## Tailwind Support

Web uses native Tailwind CSS.  
React Native uses `applyTailwindClasses()` utility to parse Tailwind strings into StyleSheet objects.

## Scripts

- `pnpm build` - Build TypeScript
- `pnpm dev` - Watch mode
- `pnpm type-check` - Type checking
