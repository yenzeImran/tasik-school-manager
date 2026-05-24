# Quick Start Guide

## 🎯 30-Second Setup

### Step 1: Install Dependencies
```bash
npm install drizzle-orm postgres bcryptjs jsonwebtoken jsqr qrcode uuid react-qr-code express cors csv-parse @types/express @types/bcryptjs @types/jsonwebtoken drizzle-kit tsx
```

### Step 2: Create Database
```bash
createdb school_hub
```

### Step 3: Configure Environment
Create `.env`:
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/school_hub
JWT_SECRET=your-secret-key
NODE_ENV=development
PORT=3001
VITE_API_URL=http://localhost:3001
```

### Step 4: Push Schema to Database
```bash
npx drizzle-kit push
```

### Step 5: Create Admin User (SQL)
```sql
-- Hash the password using bcrypt (use online tool or Node)
-- Password: admin123 = bcrypt hash
INSERT INTO users (id, email, password, first_name, last_name, role, created_at, updated_at)
VALUES ('admin-001', 'admin@school.com', '$2a$10$...bcrypt_hash_here...', 'Admin', 'User', 'admin', NOW(), NOW());
```

### Step 6: Run Application

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
npx tsx src/server/index.ts
```

## 🌐 Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Parent Login**: http://localhost:5173/parent/login
- **Teacher Login**: http://localhost:5173/teacher/dashboard (after auth)
- **Admin Login**: http://localhost:5173/admin/dashboard (after auth)

## 🔑 Test Credentials

**Admin Dashboard**
- Email: `admin@school.com`
- Password: `admin123`
- URL: http://localhost:5173/admin/dashboard

**Parent Dashboard**
1. Signup: http://localhost:5173/parent/signup
2. Use RegNo: `STU-2024-001` (create student first via admin)
3. Login with created credentials

## 📊 First Steps in Admin

1. **Create Students**: Admin Dashboard → Students → Add Student
2. **Generate QR Codes**: Admin Dashboard → Students → QR Code button
3. **Create Teachers**: Admin Dashboard → Users → Add User (role: teacher)
4. **Create Classes**: (Setup needed in database first)
5. **Create Assignments**: Admin Dashboard → Assignments → Create

## 🎓 First Steps for Parent

1. Signup with student's registration number
2. Login to parent dashboard
3. View notifications
4. Check student progress
5. Review attendance and grades

## 🎯 First Steps for Teacher

1. Login with teacher credentials
2. Manage students
3. Mark attendance (manual or QR scan)
4. Record grades (parents notified automatically)
5. Record achievements (parents notified)

## 🚨 Common Issues

**"Database connection failed"**
```bash
# Make sure PostgreSQL is running
psql -U postgres -d school_hub -c "SELECT 1;"
```

**"Port 3001/5173 already in use"**
```bash
# Kill the process
lsof -i :3001
kill -9 <PID>
```

**"drizzle-kit not found"**
```bash
npm install -D drizzle-kit tsx
```

**"QR Scanner not working"**
- Need HTTPS in production
- Or camera permission granted
- Works best with external camera on localhost

## 📱 Features Checklist

✅ Parent signup with student RegNo
✅ Teacher/Admin login
✅ Student management
✅ QR code generation & scanning
✅ Attendance marking (manual & QR)
✅ Grade recording with notifications
✅ Achievement recording with notifications
✅ Bulk CSV import (admin)
✅ Real-time notification center
✅ Progress tracking
✅ Attendance history
✅ Grade reports
✅ Role-based access control

## 🔐 Security

- Passwords hashed with bcryptjs
- JWT token-based authentication
- Role-based access control (RBAC)
- Protected API endpoints
- Environment variables for secrets

## 📦 What's Included

- **Frontend**: React + TypeScript + shadcn/ui
- **Backend**: Express.js
- **Database**: PostgreSQL + Drizzle ORM
- **Authentication**: JWT + bcryptjs
- **QR**: jsQR + qrcode libraries
- **UI Components**: shadcn/ui (Tailwind CSS)
- **Notifications**: Sonner toast notifications

## 🎨 UI Components Used

- Cards, Buttons, Inputs
- Tabs, Dialogs, Tables
- Progress bars
- Forms with validation (react-hook-form)
- Toast notifications

## 📖 Full Documentation

See `SETUP_GUIDE.md` for:
- Complete database schema
- All API endpoints
- Deployment instructions
- Troubleshooting guide
- Testing procedures

## 🚀 Next Steps

1. ✅ Setup complete
2. Create test data
3. Test all user flows
4. Deploy to production
5. Invite teachers & parents

---

**You're ready to go!** 🎉
