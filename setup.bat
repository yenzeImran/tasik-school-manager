@echo off
REM School Hub Setup Script for Windows

echo.
echo ╔════════════════════════════════════════════════╗
echo ║         School Hub - Setup Script              ║
echo ║     Real-time Parental Reporting System        ║
echo ╚════════════════════════════════════════════════╝
echo.

REM Step 1: Install Dependencies
echo [1/5] Installing dependencies...
call npm install drizzle-orm better-sqlite3 bcryptjs jsonwebtoken jsqr qrcode uuid react-qr-code express cors csv-parse @types/express @types/bcryptjs @types/jsonwebtoken drizzle-kit tsx
if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)
echo ✅ Dependencies installed

REM Step 2: Create .env file if it doesn't exist
echo.
echo [2/5] Configuring environment...
if not exist .env (
    (
        echo DATABASE_URL=./school.db
        echo JWT_SECRET=your-super-secret-key-change-this
        echo NODE_ENV=development
        echo PORT=3001
        echo VITE_API_URL=http://localhost:3001
        echo.
        echo REM Cloud Database Sync (Optional: PostgreSQL connection string to sync local SQLite changes when online)
        echo REM CLOUD_DATABASE_URL=postgresql://user:password@localhost:5432/school_hub
    ) > .env
    echo ✅ Created .env file with SQLite configuration
) else (
    echo ⚠️  .env file already exists (skipped)
)

REM Step 3: SQLite is self-contained, no external database needed
echo.
echo [3/5] SQLite database will be created automatically...
echo ✅ SQLite requires no external database server

REM Step 4: Push database schema
echo.
echo [4/5] Creating database tables...
call npx drizzle-kit push
if errorlevel 1 (
    echo ❌ Failed to push database schema
    echo    Make sure DATABASE_URL in .env is correct
    pause
    exit /b 1
)
echo ✅ Database schema created

REM Step 5: Done
echo.
echo [5/5] Setup complete!
echo.
echo ╔════════════════════════════════════════════════╗
echo ║          🎉 You're Ready to Go!                ║
echo ╚════════════════════════════════════════════════╝
echo.
echo Next steps:
echo.
echo 1. The app uses SQLite by default (./school.db)
echo    - No external database server required
echo    - JWT_SECRET should be a strong random string
echo    - Optional: Configure CLOUD_DATABASE_URL for cloud sync
echo.
echo 2. Open TWO terminal windows:
echo.
echo    Terminal 1 - Frontend:
echo    npm run dev
echo.
echo    Terminal 2 - Backend:
echo    npx tsx src/server/index.ts
echo.
echo 3. Access the app:
echo    Frontend:  http://localhost:5173
echo    API:       http://localhost:3001
echo.
echo Test Credentials:
echo    Admin Email:    admin@school.com
echo    Admin Password: admin123
echo    Student RegNo:  STU-2024-001
echo.
echo 📖 Read QUICK_START.md for more details
echo.
pause
