# vwx

A full-stack application built with React Router and PostgreSQL.

## Project Structure

```
app/
├── client/          - React Router frontend
│   ├── routes/      - Route components
│   ├── common/      - Shared components & utils
│   ├── features/    - Feature modules
│   ├── layouts/     - Page layouts
│   ├── pages/       - Page components
│   └── queries/     - Data fetching
└── server/          - Backend logic (Fastify-ready)
    ├── modules/     - Business logic modules
    │   ├── auth/    - Authentication
    │   └── quotes/  - Example module
    ├── db/          - Database & Drizzle ORM
    └── utils/       - Utility functions
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up your database in `.env`:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/vwx
   ```

3. Generate and run migrations:
   ```bash
   npm run db:generate
   npm run db:migrate
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Database Commands

- `npm run db:generate` - Generate migrations from schema (creates migrations folder)
- `npm run db:migrate` - Run migrations
- `npm run db:studio` - Open Drizzle Studio
- `npm run db:push` - Push schema changes (dev only)

## Backend Structure

The `app/server` directory contains backend logic that works with React Router loaders/actions now, but is structured to be easily extracted into a separate Fastify API later.

### Using Server Functions in React Router

In your route files (`app/client/routes/*.tsx`):

```typescript
import { registerUser } from "../../server/modules/auth/handler";

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const email = formData.get("email") as string;
  const name = formData.get("name") as string;
  
  const user = await registerUser(email, name);
  return json({ user });
}
```
