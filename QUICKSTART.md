# 🚀 Quick Start Guide

Get your SDUI platform running in 5 minutes!

## Prerequisites

- Node.js >= 18
- pnpm >= 8
- PostgreSQL database running
- Expo CLI (optional, for mobile)

## Step 1: Install Dependencies

```bash
pnpm install
```

## Step 2: Configure Backend

```bash
cd apps/backend
cp .env.example .env
```

Edit `.env` and set your PostgreSQL connection:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sdui_platform"
```

## Step 3: Setup Database

```bash
# Still in apps/backend
pnpm prisma:migrate
pnpm prisma:generate
```

## Step 4: Start All Services

From the **root directory**:

```bash
pnpm dev
```

This starts:
- ✅ Backend API at http://localhost:4000
- ✅ Backoffice at http://localhost:5173
- ✅ Mobile Expo server

## Step 5: Test the Backoffice

1. Open http://localhost:5173
2. Drag components from the left panel onto the canvas
3. Click a component to edit its properties
4. Click "Save" to persist to the database

## Step 6: Test the Mobile App

### Option A: iOS Simulator (Mac only)
```bash
cd apps/mobile
pnpm ios
```

### Option B: Android Emulator
```bash
cd apps/mobile
pnpm android
```

### Option C: Physical Device
1. Install Expo Go from App Store / Play Store
2. Scan the QR code from terminal
3. Update API URL in `apps/mobile/app/index.tsx` to your computer's IP

## Step 7: Create Your First Screen

1. In the backoffice, drag a **Hero** component
2. Edit the title: "Welcome to SDUI"
3. Add Tailwind classes: `bg-blue-500 text-white p-8`
4. Drag a **Button** component
5. Edit label: "Get Started"
6. Click **Save**
7. In the save dialog, use screenId: `home`
8. Open the mobile app to see your screen!

## Common Issues

### Backend won't start
- Make sure PostgreSQL is running
- Check DATABASE_URL in `.env`
- Run `pnpm prisma:migrate`

### Mobile app can't connect
- Update API URL in `apps/mobile/app/index.tsx`
- For Android emulator, use `http://10.0.2.2:4000`
- For iOS simulator, use `http://localhost:4000`
- For physical device, use your computer's IP (e.g., `http://192.168.1.100:4000`)

### Turborepo build errors
- Run `pnpm clean` from root
- Delete all `node_modules` and run `pnpm install` again
- Delete `.turbo` directory

## Next Steps

- Read the main [README.md](README.md) for architecture details
- Explore individual app READMEs in `apps/*/README.md`
- Add custom components in `packages/ui/src/components`
- Extend schemas in `packages/schema/src/component-schema.ts`

## Useful Commands

```bash
# Build everything
pnpm build

# Type check
pnpm type-check

# Clean builds
pnpm clean

# Open Prisma Studio (database UI)
cd apps/backend && pnpm prisma:studio

# Export screen as JSON
# Use the "Export JSON" button in backoffice toolbar
```

Happy building! 🎉
