# School Hub - Complete Setup Guide

A holistic real-time parental reporting system built with **Drizzle ORM**, **PostgreSQL**, **React**, and **Express**.

## 🎯 Features

### Parent Dashboard
- Real-time notifications for student achievements, grades, attendance
- Student progress tracking with visual metrics
- Attendance history and rates
- Grade reports with teacher feedback
- Semester/monthly performance reports
- Secure login with student registration number

### Teacher Dashboard
- Student management with QR code generation
- Attendance tracking with QR scan support
- Grade management with automatic parent notifications
- Assignment creation and management
- Achievement recording with notification triggers
- Bulk import capabilities

### Admin Dashboard
- Complete system management
- User management (create/edit/delete teachers, admins)
- Bulk import for students, grades, attendance
- System-wide statistics and analytics
- All teacher features plus control

## 📋 Prerequisites

- **Node.js** 18+
- **PostgreSQL** 14+
- **npm** or **pnpm**

## 🚀 Installation

### 1. Database Setup

```bash
# Create PostgreSQL database
createdb school_hub

# Or via PostgreSQL client:
# CREATE DATABASE school_hub;
```

### 2. Environment Setup

Create `.env` file:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/school_hub
JWT_SECRET=your-super-secret-key-here
NODE_ENV=development
PORT=3001
VITE_API_URL=http://localhost:3001
```

### 3. Install Dependencies

```bash
npm install

# Add the missing dependencies:
npm install drizzle-orm postgres bcryptjs jsonwebtoken jsqr qrcode uuid react-qr-code express cors csv-parse
npm install --save-dev drizzle-kit tsx @types/express @types/bcryptjs @types/jsonwebtoken
```

### 4. Generate Database Schema

```bash
# Generate migrations from schema
npx drizzle-kit generate

# Push schema to database
npx drizzle-kit push
```

### 5. Build & Run

```bash
# Development (frontend)
npm run dev

# Development (backend) - in another terminal
npx tsx src/server/index.ts

# Production build
npm run build

# Production server
npm run preview
```

## 📁 Project Structure

```
src/
├── db/
│   ├── schema.ts          # Database schema with Drizzle ORM
│   ├── client.ts          # Database client
│   └── migrations/        # Auto-generated migrations
├── server/
│   └── index.ts           # Express API routes
├── pages/
│   ├── ParentLogin.tsx
│   ├── ParentSignup.tsx
│   ├── ParentDashboard.tsx
│   ├── TeacherDashboard.tsx
│   └── AdminDashboard.tsx
├── components/
│   ├── SchoolManagement/
│   │   ├── StudentManagement.tsx
│   │   ├── AttendanceTracking.tsx
│   │   ├── GradeManagement.tsx
│   │   ├── AssignmentManagement.tsx
│   │   ├── AchievementRecording.tsx
│   │   ├── BulkImport.tsx
│   │   └── UserManagement.tsx
│   ├── Parent/
│   │   ├── NotificationCenter.tsx
│   │   ├── StudentProgress.tsx
│   │   ├── AttendanceView.tsx
│   │   ├── GradesView.tsx
│   │   └── ReportView.tsx
│   └── QRScanner.tsx
├── lib/
│   ├── auth.ts            # Auth schemas
│   └── utils.ts           # Utility functions
├── hooks/
│   └── useAuth.ts         # Auth hook
└── App.tsx
```

## 🔑 Key Features Implementation

### 1. Parent Signup with Student RegNo

Parents sign up with their child's registration number:
- Email, password, name, phone
- **Student registration number** (required)
- Automatically links parent to student in database
- Enables targeted notifications

### 2. Automatic Notifications

When a teacher/admin updates:
- **Grades** → Parent notified immediately
- **Achievements** → Real-time notification
- **Attendance** → Instant alert
- **Assignments** → Notification sent
- Notifications include details and are accessible in parent dashboard

### 3. QR Code Attendance

- Generate QR code for each student
- Teachers can scan with phone camera
- Real-time attendance marking
- Parent automatically notified
- Marks `qrScanned: true` in database

### 4. Role-Based Access

- **Parent**: View only their children's data
- **Teacher**: Manage students, attendance, grades, assignments
- **Admin**: Full system control + bulk import
- **Trainer**: Similar to teacher (customizable)

### 5. Bulk Import

Admin can import via CSV:
- **Students**: firstName, lastName, regNo, classLevel, section
- **Grades**: studentId, assignmentId, score, feedback
- **Attendance**: studentId, date, status
- Tracks import success/failure in `importLogs` table

## 🔐 Authentication Flow

```
1. Parent Signup → Validate email & regNo → Hash password → Create user & link student
2. Teacher Login → Validate credentials → Generate JWT → Store token in localStorage
3. Admin Login → Same as teacher → Verify admin role
4. Protected Routes → Check token → Verify role → Allow access
```

## 💾 Database Schema Highlights

### Core Tables
- **users**: All system users (parents, teachers, admins)
- **students**: Student records with QR codes
- **parentStudents**: Many-to-many relationship
- **teachers**: Extended teacher info
- **classes**: Classroom records
- **subjects**: Subject information

### Academic Tables
- **grades**: Student grades with feedback
- **assignments**: Assignment details
- **achievements**: Student achievements/rewards
- **attendance**: Daily attendance with QR tracking

### Communication Tables
- **notifications**: Real-time parent notifications
- **reports**: Student performance reports
- **importLogs**: Bulk import history

## 🔔 Notification Types

1. **Achievement**: Recording student wins
2. **Attendance**: Daily marking
3. **Grade**: Assessment results
4. **Assignment**: New work posted
5. **General**: System messages

## 📊 Parent Dashboard Sections

| Section | Purpose |
|---------|---------|
| **Notifications** | Real-time updates on student activity |
| **Progress** | Visual metrics (academic, attendance, behavior) |
| **Attendance** | Full attendance history + rate percentage |
| **Grades** | All grades with teacher feedback |
| **Reports** | Downloadable semester/monthly reports |

## 👨‍🏫 Teacher Dashboard Sections

| Section | Purpose |
|---------|---------|
| **Students** | Full CRUD + QR generation |
| **Attendance** | Manual + QR scan marking |
| **Grades** | Record and manage grades |
| **Assignments** | Create and manage assignments |
| **Achievements** | Record student achievements |

## ⚙️ Admin Dashboard Sections

Includes all teacher features plus:

| Section | Purpose |
|---------|---------|
| **Users** | Create/edit/delete all users |
| **System Stats** | Overall system metrics |
| **Bulk Import** | CSV import for large datasets |

## 🧪 Testing

### Sample Credentials

**Admin**
- Email: `admin@school.com`
- Password: `admin123`

**Teacher**
- Email: `teacher@school.com`
- Password: `teacher123`

**Parent** (After signup with regNo)
- Email: Any email
- Password: Set during signup
- Student RegNo: `STU-2024-001` (or create student first)

### Create Sample Data

```sql
-- Insert admin
INSERT INTO users (id, email, password, first_name, last_name, role)
VALUES ('admin-1', 'admin@school.com', '[bcrypt-hash]', 'Admin', 'User', 'admin');

-- Insert student
INSERT INTO students (id, reg_no, first_name, last_name, class_level)
VALUES ('student-1', 'STU-2024-001', 'John', 'Doe', 'Grade 10');
```

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Verify PostgreSQL is running
pg_isready -h localhost -p 5432

# Check connection string in .env
DATABASE_URL=postgresql://user:password@localhost:5432/school_hub
```

### Port Already in Use
```bash
# Change PORT in .env or kill process
lsof -i :3001
kill -9 <PID>
```

### Migrations Failed
```bash
# Reset and regenerate
rm -rf src/db/migrations/
npx drizzle-kit generate
npx drizzle-kit push
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/signup` - Register parent
- `GET /api/auth/verify` - Verify token

### Students
- `GET /api/students` - List all
- `POST /api/students` - Create
- `PUT /api/students/:id` - Update
- `DELETE /api/students/:id` - Delete
- `POST /api/students/:id/qr-code` - Generate QR

### Attendance
- `GET /api/attendance` - List today's
- `POST /api/attendance` - Mark attendance
- `POST /api/attendance/qr-scan` - QR scan mark

### Grades
- `GET /api/grades` - List all
- `POST /api/grades` - Record grade (sends notification)

### Achievements
- `GET /api/achievements` - List all
- `POST /api/achievements` - Record (sends notification)
- `DELETE /api/achievements/:id` - Delete

### Notifications
- `GET /api/notifications` - Get for student
- `PUT /api/notifications/:id/read` - Mark read

### Parent
- `GET /api/parent/students` - Get parent's students
- `GET /api/students/:id/progress` - Progress metrics
- `GET /api/students/:id/attendance` - Attendance history
- `GET /api/students/:id/grades` - Grade history
- `GET /api/students/:id/reports` - Student reports

## 🚀 Deployment

### Vercel (Frontend)
```bash
npm run build
# Deploy dist/ folder
```

### Railway/Render (Backend)
- Set PostgreSQL_URL in env
- Deploy with `npm run build && npx tsx src/server/index.ts`

### Docker

```dockerfile
FROM node:18
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
EXPOSE 3001
CMD ["npx", "tsx", "src/server/index.ts"]
```

## 📚 Additional Resources

- [Drizzle ORM Docs](https://orm.drizzle.team)
- [PostgreSQL Docs](https://www.postgresql.org/docs)
- [Express.js Guide](https://expressjs.com)
- [React Router](https://reactrouter.com)
- [shadcn/ui Components](https://ui.shadcn.com)

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review database migrations
3. Check browser console for errors
4. Verify all env variables are set

---

**Happy schooling! 🎓**
