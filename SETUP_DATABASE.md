# Database Connection Setup

## Quick Start

1. **Start PostgreSQL:**
```bash
docker-compose up -d
```

2. **Run migrations:**
```bash
npm run prisma:migrate
```

3. **Verify connection:**
```bash
npm run prisma:studio
```

4. **Start the app:**
```bash
npm run dev
```

## What Changed

All API routes now connect to PostgreSQL:

- `/api/auth/register` - Creates users in database
- `/api/auth/login` - Authenticates against database
- `/api/data` (GET) - Fetches user's files from database
- `/api/data` (POST) - Saves uploaded files to database
- `/api/data/[id]` (DELETE) - Deletes files from database

## Migration from localStorage

Previous data stored in localStorage will not be migrated automatically. Users will need to re-register and re-upload files.

## Verify Setup

1. Register a new user at http://localhost:3000/register
2. Upload a file at http://localhost:3000/upload
3. Check Prisma Studio to see data: `npm run prisma:studio`
4. View dashboard at http://localhost:3000/dashboard

## Troubleshooting

**Connection refused:**
- Ensure Docker is running: `docker ps`
- Check PostgreSQL logs: `docker-compose logs postgres`

**Migration errors:**
- Reset database: `npm run prisma:reset`
- Regenerate client: `npm run prisma:generate`

**JWT errors:**
- Ensure `.env.local` has `JWT_SECRET` set
