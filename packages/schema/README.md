# @sdui/schema

Zod schemas and TypeScript types for the SDUI platform.

## Purpose

This package is the **single source of truth** for:
- Component definitions
- Screen layout structure
- API request/response formats
- Runtime validation

## Usage

```typescript
import { ComponentSchema, ButtonComponentSchema } from "@sdui/schema";
import type { Component, ButtonComponent } from "@sdui/schema";

// Validate a component
const button = ButtonComponentSchema.parse({
  id: "btn-1",
  type: "Button",
  props: {
    label: "Click Me",
    variant: "primary",
  },
});

// Use TypeScript types
const myComponent: Component = {
  // ...
};
```

## Component Types

- `Hero` - Hero banner
- `Button` - Button
- `Card` - Card
- `Text` - Text
- `Image` - Image
- `Container` - Container
- `Spacer` - Spacer

## Adding New Components

1. Define schema in `src/component-schema.ts`
2. Add to discriminated union
3. Export from `src/index.ts`
4. Types are automatically inferred

## Scripts

- `pnpm build` - Build TypeScript
- `pnpm dev` - Watch mode
- `pnpm type-check` - Type checking
