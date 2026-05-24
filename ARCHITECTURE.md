# School Hub - Architecture & Design

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Web Browser                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │ React Frontend (Vite + TypeScript)               │   │
│  │ - Parent Dashboard                              │   │
│  │ - Teacher Dashboard                             │   │
│  │ - Admin Dashboard                               │   │
│  │ - shadcn/ui Components                          │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                      ↓ API Calls (REST)
┌─────────────────────────────────────────────────────────┐
│              Express.js Backend (Node.js)               │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Authentication & Authorization                  │   │
│  │ - JWT Token Validation                          │   │
│  │ - Role-Based Access Control                     │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ API Routes                                      │   │
│  │ - /api/auth/*         (Login, Signup)          │   │
│  │ - /api/students/*     (CRUD)                   │   │
│  │ - /api/attendance/*   (Mark, Track)            │   │
│  │ - /api/grades/*       (Record, Manage)         │   │
│  │ - /api/achievements/* (Record, Track)          │   │
│  │ - /api/notifications/* (Send, Read)            │   │
│  │ - /api/bulk-import    (CSV Import)             │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                      ↓ SQL Queries
┌─────────────────────────────────────────────────────────┐
│           PostgreSQL Database                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Drizzle ORM                                      │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ Tables:                                         │   │
│  │ - users, students, teachers, classes           │   │
│  │ - assignments, subjects, grades                │   │
│  │ - attendance, achievements                     │   │
│  │ - notifications, reports, importLogs           │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

## 📊 Data Flow

### Authentication Flow
```
User Input (Email/Password/RegNo)
        ↓
[POST /api/auth/login or /api/auth/signup]
        ↓
Hash Password & Validate
        ↓
Generate JWT Token
        ↓
Store in localStorage
        ↓
Redirect to Dashboard (role-based)
```

### Notification Flow
```
Teacher/Admin Action (Grade, Achievement, Attendance)
        ↓
[POST /api/grades, /api/achievements, /api/attendance]
        ↓
Record in Database
        ↓
Find Parent(s) via parent_students table
        ↓
Create Notification Record
        ↓
Parent receives notification
        ↓
[GET /api/notifications] - Real-time fetch
        ↓
Display in Notification Center
```

### QR Attendance Flow
```
Student presents QR Code
        ↓
Teacher scans with camera
        ↓
[POST /api/attendance/qr-scan]
        ↓
Extract StudentRegNo from QR data
        ↓
Find Student record
        ↓
Create Attendance entry (qrScanned: true)
        ↓
Find Parent & create Notification
        ↓
Parent sees "QR Attendance Marked"
```

## 🗄️ Database Schema

### User Management
```
users
├── id (PK)
├── email (UNIQUE)
├── password (hashed)
├── firstName, lastName
├── role (parent | teacher | admin | trainer)
├── profileImage, phone
└── timestamps

teachers
├── id (PK)
├── userId (FK → users)
├── department
└── specialization

students
├── id (PK)
├── regNo (UNIQUE)
├── firstName, lastName
├── dateOfBirth
├── classLevel, section
├── parentId
├── qrCode (generated)
└── timestamps

parentStudents (Many-to-Many)
├── parentId (FK → users)
├── studentId (FK → students)
└── (composite PK)
```

### Academic Management
```
classes
├── id (PK)
├── name, level, section
├── teacherId (FK → teachers)
└── timestamps

classEnrollments (Many-to-Many)
├── classId (FK)
├── studentId (FK)
└── enrolledAt

subjects
├── id (PK)
├── name, code, description
├── teacherId (FK)
└── timestamps

assignments
├── id (PK)
├── title, description
├── subjectId (FK)
├── dueDate
├── createdBy (FK → users)
└── timestamps
```

### Performance Tracking
```
grades
├── id (PK)
├── studentId (FK)
├── assignmentId (FK)
├── subjectId (FK)
├── score, grade
├── feedback
├── submittedBy (FK → users)
└── timestamps

attendance
├── id (PK)
├── studentId (FK)
├── classId (FK)
├── date
├── status (present|absent|late|excused)
├── markedBy (FK → users)
├── qrScanned (boolean)
└── timestamps

achievements
├── id (PK)
├── studentId (FK)
├── title, description
├── category (academic|sports|discipline|etc)
├── points
├── createdBy (FK → users)
└── timestamps
```

### Communication
```
notifications
├── id (PK)
├── parentId (FK → users)
├── studentId (FK → students)
├── type (achievement|attendance|grade|assignment|general)
├── title, message
├── relatedId (achievement/grade/attendance ID)
├── read (boolean)
├── createdBy (FK → users)
└── timestamps

reports
├── id (PK)
├── studentId (FK)
├── reportType (semester|monthly|etc)
├── generatedBy (FK → users)
├── overallPerformance
├── summary
└── timestamps
```

### System Management
```
importLogs
├── id (PK)
├── fileName
├── importType (students|grades|attendance)
├── totalRecords, successfulRecords, failedRecords
├── errors
├── importedBy (FK → users)
├── status (pending|processing|completed|failed)
└── timestamps
```

## 🔐 Security Architecture

### Authentication
- **bcryptjs**: Password hashing with salt rounds (10)
- **JWT**: Token-based authentication
- **Expiration**: 7 days for tokens
- **Storage**: localStorage (client-side)

### Authorization
- **RBAC**: Role-Based Access Control
- **Roles**: parent, teacher, admin, trainer
- **Middleware**: `verifyToken()`, `checkRole()`
- **Endpoints**: Protected by role

### Data Privacy
- Parents can only see their own children's data
- Students data linked via `parent_students` table
- Teachers see only their class students
- Admins have full access

## 🔄 API Endpoints Structure

### Public Endpoints
```
POST   /api/auth/login      - Login any user
POST   /api/auth/signup     - Register parent
GET    /api/auth/verify     - Verify JWT token
```

### Protected Endpoints (by role)
```
# Students (teacher, admin)
GET    /api/students
POST   /api/students
PUT    /api/students/:id
DELETE /api/students/:id
POST   /api/students/:id/qr-code

# Attendance (teacher, admin)
GET    /api/attendance
POST   /api/attendance
POST   /api/attendance/qr-scan

# Grades (teacher, admin)
GET    /api/grades
POST   /api/grades  → Triggers parent notification
PUT    /api/grades/:id

# Achievements (teacher, admin)
GET    /api/achievements
POST   /api/achievements  → Triggers parent notification
DELETE /api/achievements/:id

# Notifications (parent)
GET    /api/notifications?studentId=...
PUT    /api/notifications/:id/read

# Parent (parent)
GET    /api/parent/students
GET    /api/students/:id/progress
GET    /api/students/:id/attendance
GET    /api/students/:id/grades
GET    /api/students/:id/reports

# Reports (parent)
GET    /api/reports/:id/download

# Admin only
GET    /api/admin/stats
POST   /api/bulk-import
GET    /api/users
POST   /api/users
PUT    /api/users/:id
DELETE /api/users/:id
```

## 🎯 Notification Strategy

### Notification Triggers
1. **Grade Posted** → `POST /api/grades`
2. **Achievement Recorded** → `POST /api/achievements`
3. **Attendance Marked** → `POST /api/attendance`
4. **Assignment Created** → `POST /api/assignments` (optional)
5. **Manual General** → Admin can send general notifications

### Notification Delivery
- Stored in `notifications` table
- Real-time polling: `GET /api/notifications` every 30 seconds
- Toast notification on client
- Mark as read capability
- Unread count tracking

## 🎨 UI Architecture

### Component Hierarchy
```
App (Router)
├── ParentLogin
├── ParentSignup
├── ParentDashboard
│   ├── StudentSelector
│   ├── Tabs
│   │   ├── NotificationCenter
│   │   ├── StudentProgress
│   │   ├── AttendanceView
│   │   ├── GradesView
│   │   └── ReportView
├── TeacherDashboard
│   └── Management Tabs
│       ├── StudentManagement
│       ├── AttendanceTracking
│       ├── GradeManagement
│       ├── AssignmentManagement
│       └── AchievementRecording
├── AdminDashboard
│   └── Management Tabs
│       ├── UserManagement
│       ├── StudentManagement
│       ├── AttendanceTracking
│       ├── GradeManagement
│       ├── AssignmentManagement
│       ├── AchievementRecording
│       └── BulkImport
```

### State Management
- **localStorage**: Authentication token & user data
- **React State**: Component-level state (forms, modals)
- **React Context**: Could be added for global state
- **Fetch API**: Direct API calls with token in headers

## 🚀 Performance Considerations

### Client-side
- Code splitting with React Router
- Lazy loading components
- Image optimization
- CSS optimization with Tailwind
- Minimal bundle size

### Server-side
- Connection pooling with postgres
- Query optimization with Drizzle
- Indexing on foreign keys
- Pagination for large datasets (future)

### Database
- Proper indexing on `email`, `regNo`, `studentId`
- Composite keys for efficient lookups
- Relationships with foreign keys
- Timestamps for audit trails

## 📱 Responsive Design

- Mobile-first approach
- Tailwind CSS responsive utilities
- Grid/Flex layouts
- Mobile-optimized forms
- Touch-friendly buttons

## 🔄 Future Enhancements

1. **Real-time Updates**
   - WebSockets for live notifications
   - Server-Sent Events (SSE)
   
2. **Advanced Analytics**
   - Class-wide analytics
   - Trend analysis
   - Predictive insights
   
3. **Communication**
   - Parent-Teacher messaging
   - Video calls/conferences
   
4. **Mobile App**
   - Native iOS/Android app
   - Push notifications
   
5. **Additional Features**
   - Multi-language support
   - SMS notifications
   - Email notifications
   - Calendar integration

## 📚 Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| State | React Hooks + localStorage |
| Forms | react-hook-form + Zod |
| Backend | Express.js + Node.js |
| Database | PostgreSQL 14+ |
| ORM | Drizzle ORM |
| Auth | JWT + bcryptjs |
| QR | jsQR + qrcode |
| Notifications | Sonner (Toast) |
| Routing | React Router v6 |

## 🎓 Data Model Example

```
Parent (Email: parent@example.com)
├─ Student 1 (RegNo: STU-2024-001)
│  ├─ Classes (10-A, 10-B)
│  ├─ Grades (10)
│  ├─ Attendance (45 records)
│  ├─ Achievements (3)
│  └─ Notifications (15)
└─ Student 2 (RegNo: STU-2024-002)
   └─ [Same structure]

Teacher (Email: teacher@school.com)
├─ Classes (10-A, 10-B)
│  └─ Students (30 total)
│     ├─ Attendance Records
│     ├─ Grades
│     └─ Achievements
└─ Subjects (Physics, Chemistry)
   └─ Assignments (5)

Admin
└─ Full Access to all above
```

---

**Architecture designed for scalability and maintainability** 🏗️
