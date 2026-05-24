import express, { Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { db } from "../db/client";
import * as schema from "../db/schema";
import { eq, and } from "drizzle-orm";
import { v4 as uuid } from "uuid";
import { z } from "zod";
import { startSync } from "./sync";
import { offlineLogin, offlineVerify, offlineRefresh } from "./routes/authOffline";
import { aiChatHandler } from "./routes/ai";
import { createWebSocketServer } from "./websocket";
import { 
  createReport, 
  markAttendance, 
  submitGrade, 
  getStudentReports, 
  getReport 
} from "./routes/parentReport";
import { checkOnline, allowOffline } from "./middleware/checkOnline";

// Environment configuration
dotenv.config();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

// Type definitions
interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

// Express app setup
const app: Express = express();
app.use(cors());
app.use(express.json());
app.use(checkOnline); // Add online/offline detection middleware

// Middleware
const verifyToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string; email: string; role: string };
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

const checkRole = (allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden: Insufficient permissions" });
    }
    next();
  };
};

// Validation schemas
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["student", "parent", "teacher", "admin"]),
});

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  phone: z.string().optional(),
  role: z.enum(["student", "parent", "teacher", "admin"]).default("parent"),
  studentRegNo: z.string().optional(),
});

// Role-specific validation schemas
const teacherSignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  phone: z.string().min(10),
  teacherId: z.string().min(3),
  subjectSpecialization: z.string().optional(),
  department: z.string().optional(),
});

const parentSignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  phone: z.string().min(10),
  studentRegNo: z.string().min(3),
  relationship: z.string().min(2),
  occupation: z.string().optional(),
});

const studentSignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  phone: z.string().optional(),
  regNumber: z.string().min(3),
  classLevel: z.string().min(1),
  section: z.string().optional(),
  dateOfBirth: z.string().min(1),
  gender: z.enum(["male", "female", "other"]),
});

const adminSignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  phone: z.string().min(10),
  adminCode: z.string().min(6),
  department: z.string().min(2),
  position: z.string().min(2),
}).passthrough(); // Allow extra fields

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal server error" });
};

// Authentication Routes
app.post("/api/auth/login", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, role } = loginSchema.parse(req.body);

    const user = await db.query.users.findFirst({
      where: and(eq(schema.users.email, email), eq(schema.users.role, role)),
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        phone: user.phone,
        profileImage: user.profileImage,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    next(error);
  }
});

app.post("/api/auth/register", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, firstName, lastName, phone, role, studentRegNo } = signupSchema.parse(req.body);

    // Check if user already exists
    const existingUser = await db.query.users.findFirst({
      where: eq(schema.users.email, email),
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuid();

    // Create user transaction
    await db.transaction(async (tx) => {
      await tx.insert(schema.users).values({
        id: userId,
        email,
        password: hashedPassword,
        firstName,
        lastName,
        phone,
        role,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      // If parent, link to student if regNo provided
      if (role === "parent" && studentRegNo) {
        const student = await tx.query.students.findFirst({
          where: eq(schema.students.regNo, studentRegNo),
        });

        if (student) {
          await tx.insert(schema.parentStudents).values({
            parentId: userId,
            studentId: student.id,
            relationship: "parent",
          });
        }
      }
    });

    // Generate token
    const token = jwt.sign({ id: userId, email, role }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      token,
      user: {
        id: userId,
        email,
        firstName,
        lastName,
        role,
        phone,
        profileImage: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    next(error);
  }
});

// Role-specific signup routes
app.post("/api/auth/signup/teacher", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, firstName, lastName, phone, teacherId, subjectSpecialization, department } = teacherSignupSchema.parse(req.body);

    // Check if user already exists
    const existingUser = await db.query.users.findFirst({
      where: eq(schema.users.email, email),
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuid();

    // Create user transaction
    await db.transaction(async (tx) => {
      await tx.insert(schema.users).values({
        id: userId,
        email,
        password: hashedPassword,
        firstName,
        lastName,
        phone,
        role: "teacher",
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      // Create teacher record
      await tx.insert(schema.teachers).values({
        id: uuid(),
        userId,
        teacherId,
        department,
        specialization: subjectSpecialization,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });

    // Generate token
    const token = jwt.sign({ id: userId, email, role: "teacher" }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      token,
      user: {
        id: userId,
        email,
        firstName,
        lastName,
        role: "teacher",
        phone,
        profileImage: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    next(error);
  }
});

app.post("/api/auth/signup/parent", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, firstName, lastName, phone, studentRegNo, relationship, occupation } = parentSignupSchema.parse(req.body);

    // Check if user already exists
    const existingUser = await db.query.users.findFirst({
      where: eq(schema.users.email, email),
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuid();

    // Create user transaction
    await db.transaction(async (tx) => {
      await tx.insert(schema.users).values({
        id: userId,
        email,
        password: hashedPassword,
        firstName,
        lastName,
        phone,
        role: "parent",
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      // If studentRegNo provided, link to student
      if (studentRegNo) {
        const student = await tx.query.students.findFirst({
          where: eq(schema.students.regNo, studentRegNo),
        });

        if (student) {
          await tx.insert(schema.parentStudents).values({
            parentId: userId,
            studentId: student.id,
            relationship,
          });
        }
      }
    });

    // Generate token
    const token = jwt.sign({ id: userId, email, role: "parent" }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      token,
      user: {
        id: userId,
        email,
        firstName,
        lastName,
        role: "parent",
        phone,
        profileImage: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    next(error);
  }
});

app.post("/api/auth/signup/student", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, firstName, lastName, phone, regNumber, classLevel, section, dateOfBirth, gender } = studentSignupSchema.parse(req.body);

    // Check if user already exists
    const existingUser = await db.query.users.findFirst({
      where: eq(schema.users.email, email),
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuid();

    // Create user transaction
    await db.transaction(async (tx) => {
      await tx.insert(schema.users).values({
        id: userId,
        email,
        password: hashedPassword,
        firstName,
        lastName,
        phone,
        role: "student",
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      // Create student record
      await tx.insert(schema.students).values({
        id: uuid(),
        userId,
        regNo: regNumber,
        firstName,
        lastName,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        gender,
        classLevel,
        section,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });

    // Generate token
    const token = jwt.sign({ id: userId, email, role: "student" }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      token,
      user: {
        id: userId,
        email,
        firstName,
        lastName,
        role: "student",
        phone,
        profileImage: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    next(error);
  }
});

app.post("/api/auth/signup/admin", async (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log("Admin signup request body:", req.body);
    const { email, password, firstName, lastName, phone, adminCode, department, position } = adminSignupSchema.parse(req.body);
    
    // Validate admin code (you should use environment variable in production)
    if (adminCode !== "ADMIN56") {
      return res.status(403).json({ message: "Invalid admin code" });
    }

    // Check if user already exists
    const existingUser = await db.query.users.findFirst({
      where: eq(schema.users.email, email),
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Check if admin code already exists
    const existingAdmin = await db.query.admins.findFirst({
      where: eq(schema.admins.adminCode, adminCode),
    });

    if (existingAdmin) {
      return res.status(400).json({ message: "Admin code already in use" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuid();
    const adminId = uuid();

    console.log("Creating admin user:", { userId, email, firstName, lastName });

    // Create user transaction (better-sqlite3 transactions are synchronous)
    db.transaction((tx) => {
      tx.insert(schema.users).values({
        id: userId,
        email,
        password: hashedPassword,
        firstName,
        lastName,
        phone,
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      // Create admin record
      tx.insert(schema.admins).values({
        id: adminId,
        userId,
        adminCode,
        department,
        position,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });

    console.log("Admin user created successfully");

    // Generate token
    const token = jwt.sign({ id: userId, email, role: "admin" }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      token,
      user: {
        id: userId,
        email,
        firstName,
        lastName,
        role: "admin",
        phone,
        profileImage: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  } catch (error) {
    console.error("Admin signup error:", error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    if (error instanceof Error) {
      console.error("Error details:", error.message);
      console.error("Error stack:", error.stack);
      return res.status(500).json({ message: "Internal server error", error: error.message });
    }
    next(error);
  }
});

// Offline Authentication Routes (no token required)
app.post("/api/auth/offline-login", offlineLogin);
app.post("/api/auth/offline-verify", offlineVerify);
app.post("/api/auth/offline-refresh", offlineRefresh);

// Protected routes
app.use(verifyToken);

// User profile
app.get("/api/auth/me", (req: AuthRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }
  res.json(req.user);
});

// AI Chat endpoint
app.post("/api/ai/chat", checkRole(["teacher", "admin"]), aiChatHandler);

// Dashboard stats endpoints
app.get("/api/teacher/stats", checkRole(["teacher"]), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    // Mock stats for now
    res.json({
      totalStudents: 45,
      activeClasses: 3,
      pendingAssignments: 2,
      averageGrade: 85.5
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/parent/students", checkRole(["parent"]), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const students = await db.query.students.findMany({
      where: eq(schema.students.userId, req.user!.id)
    });
    res.json(students);
  } catch (error) {
    next(error);
  }
});

app.get("/api/admin/stats", checkRole(["admin"]), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    // Mock stats for now
    res.json({
      totalUsers: 1250,
      totalStudents: 980,
      totalTeachers: 45,
      totalParents: 225
    });
  } catch (error) {
    next(error);
  }
});

// Parent Report Routes with WebSocket integration
app.post("/api/reports", checkRole(["teacher", "admin"]), allowOffline, createReport);
app.post("/api/attendance", checkRole(["teacher", "admin"]), allowOffline, markAttendance);
app.post("/api/grades", checkRole(["teacher", "admin"]), allowOffline, submitGrade);
app.get("/api/reports/student/:studentId", checkRole(["parent", "teacher", "admin"]), getStudentReports);
app.get("/api/reports/:reportId", checkRole(["parent", "teacher", "admin"]), getReport);

// Admin data endpoints
app.get("/api/admin/subjects", checkRole(["admin"]), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const result = await db.select().from(schema.subjects);
    const subjects = result.map(subject => ({
      id: subject.id,
      name: subject.name,
      code: subject.code,
      category: (subject.category || 'core') as 'core' | 'elective' | 'extracurricular',
      maxScore: subject.maxScore || 100,
      level: subject.level ? JSON.parse(subject.level as string) : []
    }));
    res.json(subjects);
  } catch (error) {
    next(error);
  }
});

app.get("/api/admin/teachers", checkRole(["admin"]), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const result = await db.select().from(schema.teachers);
    const teachers = result.map(teacher => ({
      id: teacher.id,
      name: `${teacher.firstName} ${teacher.lastName}`,
      email: teacher.email || '',
      teacherId: teacher.teacherId,
      department: teacher.department || '',
      specialization: teacher.specialization || '',
      status: 'active'
    }));
    res.json(teachers);
  } catch (error) {
    next(error);
  }
});

app.get("/api/admin/staff", checkRole(["admin"]), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const result = await db
      .select({
        id: schema.admins.id,
        userId: schema.admins.userId,
        name: schema.users.firstName,
        email: schema.users.email,
        department: schema.admins.department,
        position: schema.admins.position,
        adminCode: schema.admins.adminCode,
      })
      .from(schema.admins)
      .leftJoin(schema.users, eq(schema.admins.userId, schema.users.id));
    
    const staff = result.map(admin => ({
      id: admin.id,
      name: `${admin.name || ''}`,
      email: admin.email || '',
      department: admin.department || '',
      position: admin.position || '',
      adminCode: admin.adminCode || '',
      status: 'active'
    }));
    res.json(staff);
  } catch (error) {
    next(error);
  }
});

app.get("/api/admin/report-templates", checkRole(["admin"]), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const result = await db.select().from(schema.reportCardTemplates);
    const templates = result.map(template => ({
      id: template.id,
      name: template.name,
      level: template.level,
      sections: template.subjects ? JSON.parse(template.subjects as string) : [],
      gradingSystem: template.gradingSystem,
      branding: template.branding,
      isActive: template.isActive
    }));
    res.json(templates);
  } catch (error) {
    next(error);
  }
});

// Classes endpoint
app.get("/api/admin/classes", checkRole(["admin"]), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const result = await db
      .select({
        id: schema.classes.id,
        name: schema.classes.name,
        level: schema.classes.level,
        section: schema.classes.section,
        teacherId: schema.classes.teacherId,
        teacherName: schema.teachers.firstName,
        teacherLastName: schema.teachers.lastName,
      })
      .from(schema.classes)
      .leftJoin(schema.teachers, eq(schema.classes.teacherId, schema.teachers.id));
    
    const classes = result.map(cls => ({
      id: cls.id,
      name: cls.name,
      level: cls.level,
      section: cls.section,
      teacherId: cls.teacherId,
      teacherName: cls.teacherName && cls.teacherLastName ? `${cls.teacherName} ${cls.teacherLastName}` : null,
    }));
    
    res.json(classes);
  } catch (error) {
    next(error);
  }
});

// Attendance endpoints
app.get("/api/admin/attendance", checkRole(["admin"]), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { date, classId } = req.query;
    const conditions = [];
    if (date) {
      conditions.push(eq(schema.attendance.date, new Date(date as string)));
    }
    if (classId) {
      conditions.push(eq(schema.attendance.classId, classId as string));
    }
    
    const baseQuery = db
      .select({
        id: schema.attendance.id,
        studentId: schema.attendance.studentId,
        studentName: schema.students.firstName,
        studentLastName: schema.students.lastName,
        regNo: schema.students.regNo,
        classId: schema.attendance.classId,
        className: schema.classes.name,
        date: schema.attendance.date,
        status: schema.attendance.status,
        markedBy: schema.attendance.markedBy,
        markedByName: schema.users.firstName,
        markedByLastName: schema.users.lastName,
      })
      .from(schema.attendance)
      .leftJoin(schema.students, eq(schema.attendance.studentId, schema.students.id))
      .leftJoin(schema.classes, eq(schema.attendance.classId, schema.classes.id))
      .leftJoin(schema.users, eq(schema.attendance.markedBy, schema.users.id));

    const query = conditions.length > 0 
      ? baseQuery.where(and(...conditions))
      : baseQuery;

    const result = await query;
    const attendance = result.map(record => ({
      id: record.id,
      studentId: record.studentId,
      studentName: record.studentName && record.studentLastName ? `${record.studentName} ${record.studentLastName}` : '',
      regNo: record.regNo,
      classId: record.classId,
      className: record.className,
      date: record.date,
      status: record.status,
      markedBy: record.markedBy,
      markedByName: record.markedByName && record.markedByLastName ? `${record.markedByName} ${record.markedByLastName}` : '',
    }));

    res.json(attendance);
  } catch (error) {
    next(error);
  }
});

// Staff attendance endpoint
app.get("/api/admin/staff-attendance", checkRole(["admin"]), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { date } = req.query;
    
    let baseQuery = db
      .select({
        id: schema.staffAttendance.id,
        staffId: schema.staffAttendance.staffId,
        staffName: schema.teachers.firstName,
        staffLastName: schema.teachers.lastName,
        department: schema.teachers.department,
        date: schema.staffAttendance.date,
        clockIn: schema.staffAttendance.clockIn,
        clockOut: schema.staffAttendance.clockOut,
        workHours: schema.staffAttendance.workHours,
        status: schema.staffAttendance.status,
        markedBy: schema.staffAttendance.markedBy,
      })
      .from(schema.staffAttendance)
      .leftJoin(schema.teachers, eq(schema.staffAttendance.staffId, schema.teachers.id));

    const query = date 
      ? baseQuery.where(eq(schema.staffAttendance.date, new Date(date as string)))
      : baseQuery;

    const result = await query;
    const staffAttendance = result.map(record => ({
      id: record.id,
      staffId: record.staffId,
      staffName: record.staffName && record.staffLastName ? `${record.staffName} ${record.staffLastName}` : '',
      department: record.department,
      date: record.date,
      clockIn: record.clockIn,
      clockOut: record.clockOut,
      workHours: record.workHours,
      status: record.status,
      markedBy: record.markedBy,
    }));

    res.json(staffAttendance);
  } catch (error) {
    next(error);
  }
});

// Fee payments endpoint
app.get("/api/admin/fee-payments", checkRole(["admin"]), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const result = await db
      .select({
        id: schema.feePayments.id,
        studentId: schema.feePayments.studentId,
        studentName: schema.students.firstName,
        studentLastName: schema.students.lastName,
        regNo: schema.students.regNo,
        classId: schema.feePayments.classId,
        className: schema.classes.name,
        totalFee: schema.feePayments.totalFee,
        amountPaid: schema.feePayments.amountPaid,
        balance: schema.feePayments.balance,
        paymentStatus: schema.feePayments.paymentStatus,
        paymentDate: schema.feePayments.paymentDate,
        dueDate: schema.feePayments.dueDate,
      })
      .from(schema.feePayments)
      .leftJoin(schema.students, eq(schema.feePayments.studentId, schema.students.id))
      .leftJoin(schema.classes, eq(schema.feePayments.classId, schema.classes.id));

    const feePayments = result.map(record => ({
      id: record.id,
      studentId: record.studentId,
      studentName: record.studentName && record.studentLastName ? `${record.studentName} ${record.studentLastName}` : '',
      regNo: record.regNo,
      classId: record.classId,
      className: record.className,
      totalFee: record.totalFee,
      amountPaid: record.amountPaid,
      balance: record.balance,
      paymentStatus: record.paymentStatus,
      paymentDate: record.paymentDate,
      dueDate: record.dueDate,
    }));

    res.json(feePayments);
  } catch (error) {
    next(error);
  }
});

// Education levels endpoint
app.get("/api/admin/education-levels", checkRole(["admin"]), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    // Return education levels as static data since these are configurable
    const educationLevels = [
      { id: "nursery", name: "Nursery", grades: ["Baby Class", "Middle Class", "Top Class"] },
      { id: "primary", name: "Primary", grades: ["P1", "P2", "P3", "P4", "P5", "P6", "P7"] },
      { id: "o-level", name: "O-Level", grades: ["S1", "S2", "S3", "S4"] },
      { id: "a-level", name: "A-Level", grades: ["S5", "S6"] }
    ];
    res.json(educationLevels);
  } catch (error) {
    next(error);
  }
});

// Students routes
const studentRoutes = express.Router();
studentRoutes.use(checkRole(["teacher", "admin"]));

studentRoutes.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const students = await db.query.students.findMany();
    res.json(students);
  } catch (error) {
    next(error);
  }
});

studentRoutes.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { firstName, lastName, regNo, classLevel, section, userId } = req.body;
    
    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    await db.insert(schema.students).values({
      id: uuid(),
      firstName,
      lastName,
      regNo,
      classLevel,
      section,
      userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    res.status(201).json({ message: "Student created" });
  } catch (error) {
    next(error);
  }
});

// Mount student routes
app.use("/api/students", studentRoutes);

// Error handling (must be last)
app.use(errorHandler);

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  startSync(); // Start periodic database sync to cloud PostgreSQL
  
  // Initialize WebSocket server for real-time updates
  createWebSocketServer(server);
  console.log("WebSocket server initialized on path: /ws");
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err: Error) => {
  console.error("Unhandled Rejection:", err);
  server.close(() => process.exit(1));
});

export { app };