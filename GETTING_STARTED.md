# Getting Started - School Hub

## ⚡ Start Here (Choose Your OS)

### Windows Users 🪟

```bash
# Run the automated setup script
.\setup.bat
```

Then follow the on-screen instructions.

### macOS/Linux Users 🐧

```bash
# Make script executable
chmod +x setup.sh

# Run the automated setup script
./setup.sh
```

Then follow the on-screen instructions.

---

## 📋 Manual Setup (If Scripts Don't Work)

### Step 1: Check Prerequisites

```bash
# Check Node.js installed (needs v18+)
node --version

# Check npm installed
npm --version

# Check PostgreSQL installed and running
psql --version
```

### Step 2: Install Dependencies

```bash
npm install drizzle-orm postgres bcryptjs jsonwebtoken jsqr qrcode uuid react-qr-code express cors csv-parse @types/express @types/bcryptjs @types/jsonwebtoken drizzle-kit tsx
```

**Takes ~5 minutes on first run**

### Step 3: Setup Environment

Create `.env` file in project root:

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/school_hub
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
PORT=3001
VITE_API_URL=http://localhost:3001
```

**Replace:**
- `password` with your PostgreSQL password
- `your-secret-key...` with a random string (any random text works)

### Step 4: Create Database

```bash
# Option A: Using psql
createdb school_hub

# Option B: Using pgAdmin (if you prefer GUI)
# Create database named "school_hub"
```

### Step 5: Push Database Schema

```bash
npx drizzle-kit push
```

Select "Yes" when prompted. This creates all tables.

### Step 6: Run Application

**Terminal 1** - Frontend:
```bash
npm run dev
```

**Terminal 2** - Backend:
```bash
npx tsx src/server/index.ts
```

---

## ✅ Verify Installation

### Check Frontend
Open browser: **http://localhost:5173**

You should see:
- Login page for parents
- "Sign up" link
- Clean shadcn/ui design

### Check Backend
Open browser: **http://localhost:3001/api/auth/verify**

You should see:
- "No token" error message (expected, means API is working)

---

## 🔑 First Login

### Test Admin Account

1. Go to http://localhost:5173/parent/login
2. Click "Sign up" 
3. **OR** Try to login with:
   - Email: `admin@school.com`
   - Password: `admin123`

**Note**: Admin account might not work until you run the SQL script. Let's use the parent signup instead:

### Create Parent Account

1. Go to http://localhost:5173/parent/signup
2. Fill in:
   - First Name: `John`
   - Last Name: `Doe`
   - Email: `parent@test.com`
   - Phone: `+1234567890` (optional)
   - Student RegNo: `STU-2024-001`
   - Password: `test123456`
   - Confirm: `test123456`

3. Click "Sign Up"
4. You should be logged in!

---

## 🎓 Next: Create Test Data

Once you're logged in as a parent, you need an admin to create students.

### For Testing: Use Admin Directly (Database)

```sql
-- Run in PostgreSQL

-- Create admin user
INSERT INTO users (id, email, password, first_name, last_name, role, created_at, updated_at)
VALUES (
  'admin-001',
  'admin@school.com',
  '$2a$10$L9lqlHWEfpV5OjW0HjvG.uqDz2e2mSKIFiSDhRQiOcKuG5p9r/k4a',
  'Admin',
  'User',
  'admin',
  NOW(),
  NOW()
);

-- Create test student
INSERT INTO students (id, reg_no, first_name, last_name, class_level, section, created_at, updated_at)
VALUES (
  'student-001',
  'STU-2024-001',
  'Alice',
  'Student',
  'Grade 10',
  'A',
  NOW(),
  NOW()
);

-- Link parent to student
INSERT INTO parent_students (parent_id, student_id)
VALUES ('parent-id-here', 'student-001');
```

**How to find parent ID:**
```sql
SELECT id FROM users WHERE email = 'parent@test.com';
```

Use that ID in the insert above.

---

## 🎯 Testing Workflows

### Parent Testing
1. ✅ Login as parent
2. ✅ See student in dashboard
3. ✅ Check notifications tab (empty for now)
4. ✅ Check progress, attendance, grades tabs

### Teacher Testing
1. Create teacher user via database:
```sql
INSERT INTO users (id, email, password, first_name, last_name, role, created_at, updated_at)
VALUES (
  'teacher-001',
  'teacher@school.com',
  '$2a$10$o/kWkSJvILl6iN4Av0.c0ej7L5V1N1K8lJxQmKFcXZo7u5dUB3aEO',
  'John',
  'Teacher',
  'teacher',
  NOW(),
  NOW()
);
```

2. Login at http://localhost:5173/teacher/dashboard
3. Manage students, mark attendance, record grades

---

## 🚨 Common Issues & Fixes

### "Cannot find module 'drizzle-orm'"
**Problem**: Dependencies not installed
**Fix**:
```bash
npm install
npm install drizzle-orm postgres bcryptjs jsonwebtoken jsqr qrcode uuid react-qr-code express cors csv-parse
```

### "connect ECONNREFUSED 127.0.0.1:5432"
**Problem**: PostgreSQL not running
**Fix**:
```bash
# macOS
brew services start postgresql

# Linux
sudo systemctl start postgresql

# Windows
# Open Services → PostgreSQL → Start
# OR use pgAdmin
```

### "database "school_hub" does not exist"
**Problem**: Database not created
**Fix**:
```bash
createdb school_hub

# Verify
psql -l | grep school_hub
```

### "Port 3001 already in use"
**Problem**: Another app on port 3001
**Fix**:
```bash
# Find what's using port 3001
lsof -i :3001  # macOS/Linux
netstat -ano | findstr :3001  # Windows

# Kill the process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

### "Port 5173 already in use"
**Problem**: Another app on port 5173
**Fix**:
```bash
# Change port in package.json or:
npm run dev -- --port 5174
```

### Migrations failed
**Problem**: Schema push failed
**Fix**:
```bash
# Reset and try again
rm -rf src/db/migrations

# Regenerate
npx drizzle-kit generate

# Push
npx drizzle-kit push
```

### QR Scanner not working
**Problem**: Camera permission or HTTPS needed
**Fix**:
- Allow camera permission in browser
- Works best on localhost (no HTTPS needed)
- On production, need HTTPS

---

## 📱 Test The Features

### Test Parent Notifications
1. Login as teacher
2. Go to Grades tab
3. Add a grade for the student
4. Switch to parent dashboard
5. See notification appear! 🔔

### Test QR Code
1. Login as teacher
2. Go to Students tab
3. Click QR Code button for student
4. Scan with phone camera
5. Should show student info

### Test Bulk Import
1. Login as admin
2. Go to Bulk Import tab
3. Create CSV file with students
4. Upload and watch progress

---

## 📖 Next Steps

Once running:

1. **Read** [QUICK_START.md](./QUICK_START.md) - Features overview
2. **Explore** [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Full documentation
3. **Understand** [ARCHITECTURE.md](./ARCHITECTURE.md) - How it works
4. **Deploy** [DEPLOYMENT.md](./DEPLOYMENT.md) - Go live

---

## 💡 Pro Tips

### Use VS Code
```bash
# Install recommended extensions:
- ES7+ React/Redux snippets
- Prettier
- Thunder Client (for API testing)
- SQLTools (for database)
```

### Monitor Logs
```bash
# Backend errors show in terminal 2
# Frontend errors in browser console
# Database errors in PostgreSQL logs
```

### Hot Reload
Both frontend (npm run dev) and can restart backend (Ctrl+C, then npx tsx src/server/index.ts)

### Database CLI
```bash
# Connect to database
psql school_hub

# List tables
\dt

# Exit
\q
```

---

## 🎉 Success Indicators

You'll know setup is complete when:

✅ npm run dev runs frontend on :5173
✅ npx tsx src/server/index.ts runs backend on :3001
✅ Browser shows login page
✅ API returns "No token" error
✅ Can create parent account with student RegNo
✅ Parent can login and see dashboard

---

## 🆘 Still Stuck?

1. Check the error message carefully
2. Search error in [SETUP_GUIDE.md](./SETUP_GUIDE.md)
3. Check [CONFIG_REFERENCE.md](./CONFIG_REFERENCE.md) for settings
4. Verify PostgreSQL is running: `psql postgres -c "SELECT 1;"`
5. Try deleting `node_modules` and reinstalling: `rm -rf node_modules && npm install`

---

## 🚀 You're All Set!

Once both terminals show "running" and you can login:

**Congratulations!** Your school management system is live! 🎓

Now explore the features, create test data, and prepare for production deployment.

---

**Questions?** Check the comprehensive docs in the project root. 📚
