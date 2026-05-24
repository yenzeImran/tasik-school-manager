# SQLite Setup Guide

This project now supports both PostgreSQL and SQLite databases. SQLite is ideal for local development and testing.

## Installation

First, install the required dependencies:

```bash
npm install
```

This will install:
- `better-sqlite3` - SQLite database driver
- `@types/better-sqlite3` - TypeScript types for better-sqlite3

## Configuration

The SQLite database URL is configured in the `.env` file:

```env
SQLITE_DATABASE_URL=./school.db
```

By default, the SQLite database file will be created in the project root as `school.db`.

## Database Schema

The SQLite schema mirrors the PostgreSQL schema but uses SQLite-compatible types:

- **PostgreSQL schema**: `src/db/schema.ts`
- **SQLite schema**: `src/db/schema-sqlite.ts`
- **PostgreSQL client**: `src/db/client.ts`
- **SQLite client**: `src/db/client-sqlite.ts`

## Database Operations

### SQLite-specific commands:

```bash
# Generate SQLite migrations
npm run db:generate:sqlite

# Push SQLite schema to database (creates/updates tables)
npm run db:push:sqlite

# Seed SQLite database with sample data
npm run db:seed:sqlite

# Complete SQLite setup (push + seed)
npm run db:setup:sqlite
```

### PostgreSQL commands (original):

```bash
# Generate PostgreSQL migrations
npm run db:generate

# Push PostgreSQL schema to database
npm run db:push

# Seed PostgreSQL database
npm run db:seed

# Complete PostgreSQL setup
npm run db:setup
```

## Switching Between Databases

To use SQLite instead of PostgreSQL:

1. Update your application code to import from the SQLite client instead of PostgreSQL:
   ```typescript
   // Change from:
   import { db } from '../db/client';
   import * as schema from '../db/schema';

   // To:
   import { db } from '../db/client-sqlite';
   import * as schema from '../db/schema-sqlite';
   ```

2. Run the SQLite setup:
   ```bash
   npm run db:setup:sqlite
   ```

## Key Differences Between PostgreSQL and SQLite

### Type Mappings:
- `varchar` → `text` (SQLite doesn't have varchar)
- `decimal` → `text` (SQLite stores decimals as text)
- `timestamp with timezone` → `integer` (SQLite stores timestamps as Unix timestamps)
- `pgEnum` → `text` (SQLite doesn't have native enums)
- `boolean` → `integer` (SQLite uses 0/1 for booleans)

### Features:
- SQLite doesn't support some PostgreSQL-specific features like:
  - Array types
  - JSON types (stored as text)
  - Full-text search extensions
  - Advanced indexing options

## Database File Location

The SQLite database file (`school.db`) will be created in the project root. You can change this by updating the `SQLITE_DATABASE_URL` in your `.env` file:

```env
SQLITE_DATABASE_URL=./data/school.db
```

## Advantages of SQLite

- **Zero configuration**: No database server setup required
- **Portable**: Database is a single file
- **Fast**: Excellent performance for local development
- **Simple**: Easy to backup and migrate
- **Cross-platform**: Works on Windows, Mac, and Linux

## When to Use SQLite vs PostgreSQL

**Use SQLite for:**
- Local development
- Testing and prototyping
- Small to medium applications
- Applications that need to be portable
- Embedded applications

**Use PostgreSQL for:**
- Production deployments
- Large-scale applications
- Applications requiring advanced database features
- Multi-user concurrent access
- Applications requiring complex queries and transactions

## Troubleshooting

### Database locked error
If you encounter a "database is locked" error, ensure:
- Only one process is accessing the database at a time
- Close any database connections before running migrations

### Migration issues
If migrations fail:
- Delete the `school.db` file
- Run `npm run db:push:sqlite` again
- Then run `npm run db:seed:sqlite`

## Test Credentials

After seeding the SQLite database, you can use these credentials:

- **Admin**: admin@school.com / admin123
- **Teacher**: teacher@school.com / teacher123
- **Parent**: parent@example.com / parent123
- **Student 1**: john.doe@school.com / student123
- **Student 2**: jane.smith@school.com / student123
- **Student 3**: michael.johnson@school.com / student123
