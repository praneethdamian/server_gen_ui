# Mobile App

Expo React Native app that renders server-driven UI.

## Features

- 📱 Dynamic screen rendering from JSON
- 🎨 NativeWind (Tailwind) styling support
- 🔄 Real-time updates from backend
- 📦 Component registry system
- 🚀 Expo Router for navigation

## Setup

1. Install dependencies (from root):
   ```bash
   pnpm install
   ```

2. Start the Expo dev server:
   ```bash
   cd apps/mobile
   pnpm start
   ```

3. Run on a device:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app

## How It Works

### ScreenRenderer

The `ScreenRenderer` component:
1. Fetches JSON layout from the API
2. Maps component types to React Native components
3. Passes props (including Tailwind classes) to components
4. Renders the layout dynamically

### ComponentRegistry

Maps JSON type strings to React Native components:

```typescript
export const ComponentRegistry = {
  Hero: Hero,
  Button: Button,
  Card: Card,
  // ...
};
```

### Cross-Platform Components

Components are imported from `@sdui/ui` which automatically resolves to:
- `.native.tsx` files on mobile
- `.tsx` files on web

## Configuration

Update the API URL in `app/index.tsx`:

```typescript
const API_BASE_URL = "http://localhost:4000/api";
```

For iOS simulator, use `http://localhost:4000`  
For Android emulator, use `http://10.0.2.2:4000`  
For physical device, use your computer's IP address

## Scripts

- `pnpm start` - Start Expo dev server
- `pnpm ios` - Run on iOS simulator
- `pnpm android` - Run on Android emulator
- `pnpm web` - Run in web browser

## Adding New Components

1. Create component in `packages/ui` with both `.tsx` and `.native.tsx`
2. Register in `ComponentRegistry.tsx`
3. Component will automatically be available for rendering
