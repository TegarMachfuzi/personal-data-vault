# Personal Data Vault

A secure personal data storage application built with Next.js, TypeScript, Tailwind CSS, and PostgreSQL.

## Getting Started

1. **Install dependencies:**
```bash
npm install
```

2. **Start PostgreSQL:**
```bash
docker-compose up -d
```

3. **Run database migrations:**
```bash
npm run prisma:migrate
```

4. **Start development server:**
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- PostgreSQL (via Docker)
- Prisma ORM
- JWT Authentication
- bcryptjs for password hashing

## Features

- User registration and authentication
- Secure file upload and storage
- File management (view, download, delete)
- Dashboard with file statistics
- PostgreSQL database integration

## Project Structure

```
personal-data-vault/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   └── register/route.ts
│   │   └── data/
│   │       ├── route.ts
│   │       └── [id]/route.ts
│   ├── dashboard/page.tsx
│   ├── upload/page.tsx
│   ├── login/page.tsx
│   ├── register/page.tsx
│   └── layout.tsx
├── lib/
│   ├── prisma.ts
│   ├── auth/
│   └── utils/
├── prisma/
│   └── schema.prisma
├── docker-compose.yml
└── package.json
```

## Database Management

- **View database:** `npm run prisma:studio`
- **Create migration:** `npm run prisma:migrate`
- **Reset database:** `npm run prisma:reset`
- **Generate client:** `npm run prisma:generate`

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/data` - Get user's files
- `POST /api/data` - Upload new file
- `DELETE /api/data/[id]` - Delete file

All data endpoints require JWT authentication via `Authorization: Bearer <token>` header.

