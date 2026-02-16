# Backend API

Node.js + Express + Prisma backend for the SDUI platform.

## Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Create `.env` file:
   ```bash
   cp .env.example .env
   ```

3. Update `DATABASE_URL` in `.env` with your PostgreSQL connection string.

4. Run migrations:
   ```bash
   pnpm prisma:migrate
   pnpm prisma:generate
   ```

5. Start the server:
   ```bash
   pnpm dev
   ```

## API Endpoints

### Screens

- `GET /api/screens` - List all screens
- `GET /api/screens/:screenId` - Get a specific screen
- `POST /api/screens` - Create a new screen
- `PUT /api/screens/:screenId` - Update a screen
- `DELETE /api/screens/:screenId` - Delete a screen
- `PATCH /api/screens/:screenId/publish` - Publish/unpublish a screen

## Environment Variables

```env
NODE_ENV=development
PORT=4000
DATABASE_URL="postgresql://user:password@localhost:5432/sdui_platform"
CORS_ORIGIN=http://localhost:5173
```

## Scripts

- `pnpm dev` - Start development server with hot reload
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm prisma:generate` - Generate Prisma client
- `pnpm prisma:migrate` - Run database migrations
- `pnpm prisma:studio` - Open Prisma Studio
