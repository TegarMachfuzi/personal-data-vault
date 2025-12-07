# Database Setup

## PostgreSQL with Docker

### Start PostgreSQL

```bash
docker-compose up -d
```

### Stop PostgreSQL

```bash
docker-compose down
```

### View Logs

```bash
docker-compose logs -f postgres
```

### Database Connection Details

- **Host:** localhost
- **Port:** 5432
- **Database:** datavault
- **Username:** datavault
- **Password:** datavault123
- **Connection URL:** `postgresql://datavault:datavault123@localhost:5432/datavault`

### Connect to PostgreSQL CLI

```bash
docker exec -it datavault-postgres psql -U datavault -d datavault
```

### Reset Database (Delete all data)

```bash
docker-compose down -v
docker-compose up -d
```

## Database Schema (for future backend)

```sql
-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Files table
CREATE TABLE files (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100),
    size BIGINT,
    url TEXT,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Access control table
CREATE TABLE access_control (
    id SERIAL PRIMARY KEY,
    file_id INTEGER REFERENCES files(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    permission VARCHAR(50) DEFAULT 'read',
    granted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Notes

- Data persists in Docker volume `postgres_data`
- Change default password in production
- Currently UI uses localStorage, database ready for backend integration
