# Prisma Setup Guide

## Installation

```bash
npm install prisma @prisma/client
```

## Initialize Database

1. **Start PostgreSQL:**
```bash
docker-compose up -d
```

2. **Run Prisma migrations:**
```bash
npx prisma migrate dev --name init
```

3. **Generate Prisma Client:**
```bash
npx prisma generate
```

## Useful Commands

### View Database in Prisma Studio
```bash
npx prisma studio
```
Opens GUI at http://localhost:5555

### Create New Migration
```bash
npx prisma migrate dev --name your_migration_name
```

### Reset Database
```bash
npx prisma migrate reset
```

### Update Prisma Client (after schema changes)
```bash
npx prisma generate
```

## Database Models

- **User** - Authentication and user data
- **File** - Uploaded files metadata
- **AccessControl** - File sharing permissions

## Next Steps

After running migrations, update API routes to use Prisma:
- `/app/api/auth/register/route.ts` - Create users in database
- `/app/api/auth/login/route.ts` - Query users from database
- `/app/api/data/route.ts` - Store files in database

## Package.json Scripts (Add these)

```json
"scripts": {
  "prisma:generate": "prisma generate",
  "prisma:migrate": "prisma migrate dev",
  "prisma:studio": "prisma studio",
  "prisma:reset": "prisma migrate reset"
}
```
