# Configuration Reference

## Environment Variables

### Development `.env`
```env
# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/school_hub

# Security
JWT_SECRET=dev-secret-key-change-in-production
JWT_EXPIRY=7d

# Server
NODE_ENV=development
PORT=3001

# Frontend
VITE_API_URL=http://localhost:3001
```

### Production `.env.production`
```env
# Database (use managed service)
DATABASE_URL=postgresql://user:secure_password@db.railway.app:5432/school_hub

# Security (strong random secret)
JWT_SECRET=generate-strong-random-string-here
JWT_EXPIRY=7d

# Server
NODE_ENV=production
PORT=3001

# Frontend (production URL)
VITE_API_URL=https://your-domain.com
```

### Environment Variables Checklist
```
✅ DATABASE_URL
   - Must be valid PostgreSQL connection string
   - Test: psql <url>

✅ JWT_SECRET
   - Minimum 32 characters
   - Generate: openssl rand -base64 32
   - Keep secure and unique per environment

✅ NODE_ENV
   - Set to "production" for prod
   - Set to "development" for dev

✅ PORT
   - Default 3001
   - Must not conflict with other services
   - Check: lsof -i :3001

✅ VITE_API_URL
   - Must match backend URL
   - In dev: http://localhost:3001
   - In prod: https://your-backend-domain.com
```

## Database Configuration

### PostgreSQL Connection

```typescript
// Connection string format
postgresql://[user[:password]@][host][:port][/database]

// Examples
postgresql://postgres:password@localhost:5432/school_hub
postgresql://user:pass@db.example.com:5432/school_hub
```

### Drizzle Configuration

File: `drizzle.config.ts`

```typescript
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",              // Database type
  schema: "./src/db/schema.ts",       // Schema location
  out: "./src/db/migrations",         // Migrations folder
  dbCredentials: {
    url: process.env.DATABASE_URL,    // Connection URL
  },
});
```

### Common Issues

**Issue**: "Can't connect to database"
```bash
# Check PostgreSQL is running
psql postgres -c "SELECT 1"

# Verify connection string
echo $DATABASE_URL

# Test with psql
psql $DATABASE_URL -c "SELECT 1"
```

**Issue**: "Migrations failed"
```bash
# Reset migrations
rm -rf src/db/migrations/

# Regenerate
npx drizzle-kit generate

# Push
npx drizzle-kit push

# Verify tables
npx drizzle-kit introspect
```

## Server Configuration

### Express Server Settings

```typescript
// Port
const PORT = process.env.PORT || 3001

// CORS
app.use(cors({
  origin: [
    'http://localhost:5173',           // Dev frontend
    process.env.VITE_API_URL           // Production frontend
  ],
  credentials: true
}))

// Body parser limits
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb' }))

// Timeout
app.timeout = 30000  // 30 seconds
```

### Performance Configuration

```typescript
// Compression
import compression from 'compression'
app.use(compression())

// Rate limiting
import rateLimit from 'express-rate-limit'
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,    // 15 minutes
  max: 100,                     // limit each IP to 100 requests
  message: 'Too many requests'
})
app.use('/api/', limiter)

// Request timeout
app.use(timeout('5s'))
```

## JWT Configuration

### Token Settings

```typescript
const JWT_SECRET = process.env.JWT_SECRET
const JWT_EXPIRY = '7d'

// Sign token
const token = jwt.sign(
  {
    id: user.id,
    email: user.email,
    role: user.role
  },
  JWT_SECRET,
  { expiresIn: JWT_EXPIRY }
)

// Verify token
jwt.verify(token, JWT_SECRET)
```

### Token Structure

```json
{
  "id": "user-uuid",
  "email": "user@example.com",
  "role": "parent|teacher|admin|trainer",
  "iat": 1234567890,
  "exp": 1234654290
}
```

## Database Indexes

Recommended indexes for performance:

```sql
-- User lookups
CREATE INDEX idx_users_email ON users(email);

-- Student lookups
CREATE INDEX idx_students_regno ON students(reg_no);
CREATE INDEX idx_students_parentid ON students(parent_id);

-- Relationships
CREATE INDEX idx_parentstudents_parent ON parent_students(parent_id);
CREATE INDEX idx_parentstudents_student ON parent_students(student_id);
CREATE INDEX idx_classenrollments_student ON class_enrollments(student_id);

-- Academic data
CREATE INDEX idx_attendance_student ON attendance(student_id);
CREATE INDEX idx_attendance_date ON attendance(date);
CREATE INDEX idx_grades_student ON grades(student_id);
CREATE INDEX idx_achievements_student ON achievements(student_id);

-- Notifications
CREATE INDEX idx_notifications_parent ON notifications(parent_id);
CREATE INDEX idx_notifications_student ON notifications(student_id);
CREATE INDEX idx_notifications_read ON notifications(read);
```

## Frontend Configuration

### Vite Config (`vite.config.ts`)

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser'
  }
})
```

### TypeScript Config (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Tailwind Config (`tailwind.config.ts`)

```typescript
import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

const config: Config = {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter var', ...defaultTheme.fontFamily.sans]
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
}

export default config
```

## API Configuration

### Base URL Configuration

```typescript
// In components
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

// Usage
fetch(`${API_URL}/api/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
})
```

### Request Headers

```typescript
// With authentication
const token = localStorage.getItem('authToken')
const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
}

// CORS headers (server-side)
res.header('Access-Control-Allow-Origin', '*')
res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
```

## QR Code Configuration

### QR Generation

```typescript
import QRCode from 'qrcode'

// Generate QR for student
const qrData = `STU-${studentId}`
QRCode.toDataURL(qrData, (err, url) => {
  if (err) throw err
  // Use url in image src
})
```

### QR Scanning

```typescript
import jsQR from 'jsqr'

// Scan QR from canvas
const code = jsQR(imageData.data, width, height)
if (code) {
  const studentRegNo = code.data  // Extracted data
}
```

## Notification Configuration

### Notification Types

```typescript
type NotificationType = 
  | 'achievement'
  | 'attendance'
  | 'grade'
  | 'assignment'
  | 'general'
```

### Notification Colors

```typescript
const colors = {
  achievement: 'bg-yellow-50 border-yellow-200',
  attendance: 'bg-blue-50 border-blue-200',
  grade: 'bg-purple-50 border-purple-200',
  assignment: 'bg-green-50 border-green-200',
  general: 'bg-gray-50 border-gray-200'
}
```

### Polling Configuration

```typescript
// Check for new notifications every 30 seconds
useEffect(() => {
  const interval = setInterval(fetchNotifications, 30000)
  return () => clearInterval(interval)
}, [])
```

## Role Configuration

### Role Permissions

```typescript
const rolePermissions = {
  parent: {
    canViewOwnChildren: true,
    canViewGrades: true,
    canViewAttendance: true,
    canViewAchievements: true,
    canDownloadReports: true
  },
  teacher: {
    canCreateStudents: true,
    canManageGrades: true,
    canMarkAttendance: true,
    canCreateAssignments: true,
    canRecordAchievements: true
  },
  admin: {
    canManageUsers: true,
    canBulkImport: true,
    canAccessAnalytics: true,
    canManageEverything: true
  }
}
```

### Route Protection

```typescript
// Protect routes by role
const ProtectedRoute = ({ allowedRoles }) => {
  const user = JSON.parse(localStorage.getItem('user'))
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/" />
  }
  return <OutletComponent />
}
```

## Logging Configuration

### Winston Logger Setup

```typescript
import winston from 'winston'

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
})

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }))
}

export default logger
```

## Cache Configuration

### Redis Setup (Optional Future Enhancement)

```typescript
import redis from 'redis'

const client = redis.createClient({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
  password: process.env.REDIS_PASSWORD
})

// Cache notifications
const cacheKey = `notifications:${parentId}`
const ttl = 300  // 5 minutes
```

## Email Configuration (Optional)

### Nodemailer Setup

```typescript
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
})

// Send email notification
await transporter.sendMail({
  from: 'noreply@schoolhub.com',
  to: parent.email,
  subject: 'New Grade Posted',
  html: `<p>${student.name} received a new grade</p>`
})
```

## Deployment Environment Variables

### Railway
```
DATABASE_URL=postgresql://...
JWT_SECRET=...
NODE_ENV=production
```

### Render
```
DATABASE_URL=postgresql://...
JWT_SECRET=...
NODE_ENV=production
```

### Docker
```dockerfile
ENV DATABASE_URL=postgresql://...
ENV JWT_SECRET=...
ENV NODE_ENV=production
ENV PORT=3001
```

---

**All configuration options are documented and ready to use!** ⚙️
