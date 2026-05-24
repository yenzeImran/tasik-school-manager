import {
  pgTable,
  text,
  varchar,
  timestamp,
  boolean,
  integer,
  decimal,
  uniqueIndex,
  primaryKey,
  foreignKey,
  pgEnum as pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// Enums
export const userRoleEnum = pgEnum("user_role", [
  "parent",
  "teacher",
  "admin",
  "trainer",
  "student"
]);
export const notificationTypeEnum = pgEnum("notification_type", [
  "achievement",
  "attendance",
  "assignment",
  "grade",
  "general",
]);
export const attendanceStatusEnum = pgEnum("attendance_status", [
  "present",
  "absent",
  "late",
  "excused",
]);

// Users table
export const users = pgTable(
  "users",
  {
    id: text("id").primaryKey().notNull(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    password: text("password").notNull(),
    firstName: varchar("first_name", { length: 255 }).notNull(),
    lastName: varchar("last_name", { length: 255 }).notNull(),
    role: userRoleEnum("role").notNull(),
    profileImage: text("profile_image"),
    phone: varchar("phone", { length: 20 }),
    occupation: varchar("occupation", { length: 100 }), // added for parents/others
    syncStatus: text("sync_status").default("synced"), // For offline sync tracking
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    emailIdx: uniqueIndex("users_email_idx").on(table.email),
  })
);

// Students table
export const students = pgTable("students", {
  id: text("id").primaryKey().notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id)
    .unique(), // link to user account
  regNo: varchar("reg_no", { length: 50 }).notNull().unique(),
  firstName: varchar("first_name", { length: 255 }).notNull(),
  lastName: varchar("last_name", { length: 255 }).notNull(),
  dateOfBirth: timestamp("date_of_birth"),
  gender: varchar("gender", { length: 10 }), // added from signup
  classLevel: varchar("class_level", { length: 50 }).notNull(),
  class: varchar("class", { length: 50 }), // class name/section
  level: varchar("level", { length: 50 }), // primary/secondary etc
  section: varchar("section", { length: 50 }),
  status: varchar("status", { length: 20 }).default("active"), // active/inactive etc
  parentId: text("parent_id"), // optional, links to parent user
  profileImage: text("profile_image"),
  qrCode: text("qr_code"),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Parent-Student relationship
export const parentStudents = pgTable(
  "parent_students",
  {
    parentId: text("parent_id")
      .notNull()
      .references(() => users.id),
    studentId: text("student_id")
      .notNull()
      .references(() => students.id),
    relationship: varchar("relationship", { length: 50 }).notNull(), // added from parent signup
  },
  (table) => ({
    pk: primaryKey({
      columns: [table.parentId, table.studentId],
    }),
  })
);

// Teachers table
export const teachers = pgTable("teachers", {
  id: text("id").primaryKey().notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  teacherId: varchar("teacher_id", { length: 50 }).notNull().unique(),
  firstName: varchar("firtsName", {length: 20}),
  lastName: varchar("lastName", {length: 20}),
  email: varchar("email", { length: 255 }), // teacher's email
  phone: varchar("phone", { length: 20 }), // teacher's phone
  subject: varchar("subject", { length: 100 }), // primary subject taught
  department: varchar("department", { length: 100 }),
  specialization: varchar("specialization", { length: 100 }), // maps to subjectSpecialization
  status: varchar("status", { length: 20 }).default("active"), // active/inactive etc
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Admins table
export const admins = pgTable("admins", {
  id: text("id").primaryKey().notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  adminCode: varchar("admin_code", { length: 50 }).notNull().unique(),
  department: varchar("department", { length: 100 }),
  position: varchar("position", { length: 100 }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Classes table
export const classes = pgTable("classes", {
  id: text("id").primaryKey().notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  level: varchar("level", { length: 50 }).notNull(),
  section: varchar("section", { length: 50 }),
  teacherId: text("teacher_id")
    .notNull()
    .references(() => teachers.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Class-Student enrollment
export const classEnrollments = pgTable(
  "class_enrollments",
  {
    classId: text("class_id")
      .notNull()
      .references(() => classes.id),
    studentId: text("student_id")
      .notNull()
      .references(() => students.id),
    enrolledAt: timestamp("enrolled_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    pk: primaryKey({
      columns: [table.classId, table.studentId],
    }),
  })
);

// Subjects table
export const subjects = pgTable("subjects", {
  id: text("id").primaryKey().notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  code: varchar("code", { length: 50 }).notNull().unique(),
  description: text("description"),
  category: varchar("category", { length: 50 }).default("core"), // core/elective etc
  maxScore: integer("max_score").default(100), // maximum possible score
  level: text("level"), // JSON string of levels this subject applies to
  teacherId: text("teacher_id")
    .notNull()
    .references(() => teachers.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Assignments table
export const assignments = pgTable("assignments", {
  id: text("id").primaryKey().notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  subjectId: text("subject_id")
    .notNull()
    .references(() => subjects.id),
  dueDate: timestamp("due_date"),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Student Achievements table
export const achievements = pgTable("achievements", {
  id: text("id").primaryKey().notNull(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 100 }).notNull(), // academic, sports, discipline, etc.
  points: integer("points").default(0),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Grades table
export const grades = pgTable("grades", {
  id: text("id").primaryKey().notNull(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  assignmentId: text("assignment_id")
    .notNull()
    .references(() => assignments.id),
  subjectId: text("subject_id")
    .notNull()
    .references(() => subjects.id),
  score: decimal("score", { precision: 5, scale: 2 }),
  grade: varchar("grade", { length: 2 }),
  feedback: text("feedback"),
  submittedBy: text("submitted_by")
    .notNull()
    .references(() => users.id),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Attendance table
export const attendance = pgTable("attendance", {
  id: text("id").primaryKey().notNull(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  classId: text("class_id")
    .notNull()
    .references(() => classes.id),
  date: timestamp("date", { withTimezone: true }).notNull(),
  status: attendanceStatusEnum("status").notNull(),
  markedBy: text("marked_by")
    .notNull()
    .references(() => users.id),
  notes: text("notes"),
  qrScanned: boolean("qr_scanned").default(false),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Notifications table
export const notifications = pgTable("notifications", {
  id: text("id").primaryKey().notNull(),
  parentId: text("parent_id")
    .notNull()
    .references(() => users.id),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  type: notificationTypeEnum("type").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  relatedId: text("related_id"), // ID of achievement, grade, attendance, etc.
  read: boolean("read").default(false),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Reports table
export const reports = pgTable("reports", {
  id: text("id").primaryKey().notNull(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  reportType: varchar("report_type", { length: 100 }).notNull(), // semester, monthly, etc.
  generatedBy: text("generated_by")
    .notNull()
    .references(() => users.id),
  overallPerformance: varchar("overall_performance", { length: 50 }),
  summary: text("summary"),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Import Logs table (for tracking bulk imports)
export const importLogs = pgTable("import_logs", {
  id: text("id").primaryKey().notNull(),
  fileName: varchar("file_name", { length: 255 }).notNull(),
  importType: varchar("import_type", { length: 50 }).notNull(), // students, grades, attendance
  totalRecords: integer("total_records"),
  successfulRecords: integer("successful_records").default(0),
  failedRecords: integer("failed_records").default(0),
  errors: text("errors"),
  importedBy: text("imported_by")
    .notNull()
    .references(() => users.id),
  status: varchar("status", { length: 50 }).default("pending"), // pending, processing, completed, failed
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Fee Payments table
export const feePayments = pgTable("fee_payments", {
  id: text("id").primaryKey().notNull(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  classId: text("class_id")
    .references(() => classes.id),
  totalFee: decimal("total_fee", { precision: 10, scale: 2 }).notNull(),
  amountPaid: decimal("amount_paid", { precision: 10, scale: 2 }).default("0"),
  balance: decimal("balance", { precision: 10, scale: 2 }).default("0"),
  paymentStatus: varchar("payment_status", { length: 20 }).default("pending"), // pending, partial, paid, overdue
  paymentDate: timestamp("payment_date", { withTimezone: true }),
  dueDate: timestamp("due_date", { withTimezone: true }).notNull(),
  paymentMethod: varchar("payment_method", { length: 50 }), // cash, bank_transfer, mobile_money, etc.
  receiptNumber: varchar("receipt_number", { length: 100 }),
  notes: text("notes"),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Budget table
export const budget = pgTable("budget", {
  id: text("id").primaryKey().notNull(),
  academicYear: varchar("academic_year", { length: 20 }).notNull(),
  totalBudget: decimal("total_budget", { precision: 12, scale: 2 }).notNull(),
  allocatedBudget: decimal("allocated_budget", { precision: 12, scale: 2 }).default("0"),
  spentBudget: decimal("spent_budget", { precision: 12, scale: 2 }).default("0"),
  remainingBudget: decimal("remaining_budget", { precision: 12, scale: 2 }).default("0"),
  perStudentBudget: decimal("per_student_budget", { precision: 10, scale: 2 }),
  termFees: decimal("term_fees", { precision: 10, scale: 2 }),
  status: varchar("status", { length: 20 }).default("active"), // active, archived
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Budget Expenses table
export const budgetExpenses = pgTable("budget_expenses", {
  id: text("id").primaryKey().notNull(),
  budgetId: text("budget_id")
    .notNull()
    .references(() => budget.id),
  category: varchar("category", { length: 100 }).notNull(), // salaries, utilities, maintenance, supplies, etc.
  description: varchar("description", { length: 255 }).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  expenseDate: timestamp("expense_date", { withTimezone: true }).notNull(),
  paymentMethod: varchar("payment_method", { length: 50 }),
  status: varchar("status", { length: 20 }).default("pending"), // pending, approved, paid
  approvedBy: text("approved_by")
    .references(() => users.id),
  receipt: text("receipt"), // file path or reference
  notes: text("notes"),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Staff Attendance table
export const staffAttendance = pgTable("staff_attendance", {
  id: text("id").primaryKey().notNull(),
  staffId: text("staff_id")
    .notNull()
    .references(() => teachers.id),
  date: timestamp("date", { withTimezone: true }).notNull(),
  clockIn: timestamp("clock_in", { withTimezone: true }),
  clockOut: timestamp("clock_out", { withTimezone: true }),
  status: attendanceStatusEnum("status").notNull(), // present, absent, late, excused
  workHours: decimal("work_hours", { precision: 4, scale: 2 }), // calculated hours
  overtimeHours: decimal("overtime_hours", { precision: 4, scale: 2 }).default("0"),
  notes: text("notes"),
  markedBy: text("marked_by")
    .notNull()
    .references(() => users.id),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Payroll table
export const payroll = pgTable("payroll", {
  id: text("id").primaryKey().notNull(),
  staffId: text("staff_id")
    .notNull()
    .references(() => teachers.id),
  payPeriod: varchar("pay_period", { length: 50 }).notNull(), // "January 2024", "Feb-Mar 2024", etc.
  basicSalary: decimal("basic_salary", { precision: 10, scale: 2 }).notNull(),
  allowances: decimal("allowances", { precision: 10, scale: 2 }).default("0"),
  deductions: decimal("deductions", { precision: 10, scale: 2 }).default("0"),
  overtime: decimal("overtime", { precision: 10, scale: 2 }).default("0"),
  bonus: decimal("bonus", { precision: 10, scale: 2 }).default("0"),
  grossPay: decimal("gross_pay", { precision: 10, scale: 2 }).notNull(),
  netPay: decimal("net_pay", { precision: 10, scale: 2 }).notNull(),
  payDate: timestamp("pay_date", { withTimezone: true }).notNull(),
  paymentMethod: varchar("payment_method", { length: 50 }),
  bankAccount: varchar("bank_account", { length: 100 }),
  status: varchar("status", { length: 20 }).default("pending"), // pending, approved, paid
  payslipNumber: varchar("payslip_number", { length: 100 }),
  notes: text("notes"),
  approvedBy: text("approved_by")
    .references(() => users.id),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Message Templates table
export const messageTemplates = pgTable("message_templates", {
  id: text("id").primaryKey().notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(), // attendance, fees, general, emergency, etc.
  messageType: varchar("message_type", { length: 20 }).notNull(), // sms, whatsapp, email
  subject: varchar("subject", { length: 255 }), // for email templates
  content: text("content").notNull(),
  variables: text("variables"), // JSON string of template variables like {student_name}, {fee_amount}
  isActive: boolean("is_active").default(true),
  usageCount: integer("usage_count").default(0),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Messages table (for sent messages)
export const messages = pgTable("messages", {
  id: text("id").primaryKey().notNull(),
  templateId: text("template_id")
    .references(() => messageTemplates.id),
  messageType: varchar("message_type", { length: 20 }).notNull(), // sms, whatsapp, email
  recipientType: varchar("recipient_type", { length: 20 }).notNull(), // individual, group, class, all
  recipients: text("recipients").notNull(), // JSON array of recipient IDs/emails/phones
  subject: varchar("subject", { length: 255 }), // for email messages
  content: text("content").notNull(),
  status: varchar("status", { length: 20 }).default("pending"), // pending, sent, delivered, failed
  sentAt: timestamp("sent_at", { withTimezone: true }),
  deliveredAt: timestamp("delivered_at", { withTimezone: true }),
  failureReason: text("failure_reason"),
  cost: decimal("cost", { precision: 8, scale: 2 }).default("0"), // message cost
  referenceId: varchar("reference_id", { length: 255 }), // external provider reference
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Inventory Items table
export const inventoryItems = pgTable("inventory_items", {
  id: text("id").primaryKey().notNull(),
  itemCode: varchar("item_code", { length: 50 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 100 }).notNull(), // stationery, furniture, equipment, supplies, etc.
  unit: varchar("unit", { length: 20 }).notNull(), // pieces, boxes, sets, etc.
  currentStock: integer("current_stock").default(0),
  minStockLevel: integer("min_stock_level").default(0),
  maxStockLevel: integer("max_stock_level"),
  unitCost: decimal("unit_cost", { precision: 10, scale: 2 }),
  totalValue: decimal("total_value", { precision: 12, scale: 2 }).default("0"),
  location: varchar("location", { length: 100 }), // store room, office, classroom, etc.
  supplier: varchar("supplier", { length: 255 }),
  condition: varchar("condition", { length: 20 }).default("good"), // new, good, fair, poor
  status: varchar("status", { length: 20 }).default("active"), // active, inactive, disposed
  lastRestockedDate: timestamp("restocked_date", { withTimezone: true }),
  notes: text("notes"),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Fixed Assets table
export const fixedAssets = pgTable("fixed_assets", {
  id: text("id").primaryKey().notNull(),
  assetCode: varchar("asset_code", { length: 50 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 100 }).notNull(), // buildings, vehicles, equipment, furniture, etc.
  serialNumber: varchar("serial_number", { length: 100 }),
  model: varchar("model", { length: 100 }),
  manufacturer: varchar("manufacturer", { length: 255 }),
  purchaseDate: timestamp("purchase_date", { withTimezone: true }).notNull(),
  purchaseCost: decimal("purchase_cost", { precision: 12, scale: 2 }).notNull(),
  currentValue: decimal("current_value", { precision: 12, scale: 2 }),
  depreciationRate: decimal("depreciation_rate", { precision: 5, scale: 2 }).default("0"),
  usefulLifeYears: integer("useful_life_years"),
  location: varchar("location", { length: 100 }),
  assignedTo: varchar("assigned_to", { length: 255 }), // person or department
  condition: varchar("condition", { length: 20 }).default("good"), // new, good, fair, poor
  status: varchar("status", { length: 20 }).default("active"), // active, maintenance, disposed, sold
  warrantyExpiry: timestamp("warranty_expiry", { withTimezone: true }),
  lastMaintenanceDate: timestamp("last_maintenance_date", { withTimezone: true }),
  nextMaintenanceDate: timestamp("next_maintenance_date", { withTimezone: true }),
  notes: text("notes"),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Procurement Requests table
export const procurementRequests = pgTable("procurement_requests", {
  id: text("id").primaryKey().notNull(),
  requestNumber: varchar("request_number", { length: 50 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  category: varchar("category", { length: 100 }).notNull(), // inventory, asset, service, maintenance
  priority: varchar("priority", { length: 20 }).default("medium"), // low, medium, high, urgent
  requestedBy: text("requested_by")
    .notNull()
    .references(() => users.id),
  department: varchar("department", { length: 100 }),
  estimatedCost: decimal("estimated_cost", { precision: 10, scale: 2 }),
  actualCost: decimal("actual_cost", { precision: 10, scale: 2 }),
  quantity: integer("quantity"),
  unit: varchar("unit", { length: 20 }),
  justification: text("justification"),
  status: varchar("status", { length: 20 }).default("pending"), // pending, approved, rejected, ordered, received
  requestedDate: timestamp("requested_date", { withTimezone: true }).notNull(),
  approvalDate: timestamp("approval_date", { withTimezone: true }),
  approvedBy: text("approved_by")
    .references(() => users.id),
  orderDate: timestamp("order_date", { withTimezone: true }),
  expectedDeliveryDate: timestamp("expected_delivery_date", { withTimezone: true }),
  receivedDate: timestamp("received_date", { withTimezone: true }),
  supplier: varchar("supplier", { length: 255 }),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Academic Records table
export const academicRecords = pgTable("academic_records", {
  id: text("id").primaryKey().notNull(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  term: integer("term").notNull(),
  year: integer("year").notNull(),
  classId: text("class_id")
    .references(() => classes.id),
  subjects: text("subjects").notNull(), // JSON array of subject records with grades
  totalScore: decimal("total_score", { precision: 8, scale: 2 }),
  averageScore: decimal("average_score", { precision: 5, scale: 2 }),
  classPosition: integer("class_position"),
  overallPosition: integer("overall_position"),
  attendance: integer("attendance"), // days present
  totalDays: integer("total_days"), // total school days
  conduct: varchar("conduct", { length: 20 }), // excellent, good, fair, poor
  teacherComments: text("teacher_comments"),
  headTeacherComments: text("head_teacher_comments"),
  status: varchar("status", { length: 20 }).default("draft"), // draft, submitted, approved
  submittedBy: text("submitted_by")
    .references(() => users.id),
  approvedBy: text("approved_by")
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Report Templates table (for academic report cards)
export const reportCardTemplates = pgTable("report_card_templates", {
  id: text("id").primaryKey().notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  level: varchar("level", { length: 50 }).notNull(), // nursery, primary, o-level, a-level
  subjects: text("subjects").notNull(), // JSON array of subject configurations
  gradingSystem: text("grading_system").notNull(), // JSON object with grading scales
  branding: text("branding"), // JSON object with colors, logo position, etc.
  isActive: boolean("is_active").default(true),
  usageCount: integer("usage_count").default(0),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// School Information table
export const schoolInformation = pgTable("school_information", {
  id: text("id").primaryKey().notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  address: text("address").notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  website: varchar("website", { length: 255 }),
  motto: varchar("motto", { length: 255 }),
  vision: text("vision"),
  mission: text("mission"),
  logo: text("logo"), // file path or reference
  principalSignature: text("principal_signature"), // file path or reference
  establishedDate: timestamp("established_date", { withTimezone: true }),
  schoolType: varchar("school_type", { length: 50 }), // public, private, charter
  educationLevel: varchar("education_level", { length: 100 }), // nursery, primary, secondary, combined
  registrationNumber: varchar("registration_number", { length: 100 }),
  accreditation: varchar("accreditation", { length: 100 }),
  isActive: boolean("is_active").default(true),
  updatedBy: text("updated_by")
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many, one }) => ({
  studentProfile: one(students, {
    fields: [users.id],
    references: [students.userId],
  }),
  parentLinks: many(parentStudents, { relationName: "parent" }),
  teachers: many(teachers),
  admins: many(admins),
  createdAchievements: many(achievements),
  createdAssignments: many(assignments),
  submittedGrades: many(grades),
  markedAttendance: many(attendance),
  sentNotifications: many(notifications),
  importedLogs: many(importLogs),
}));

export const studentsRelations = relations(students, ({ many, one }) => ({
  user: one(users, {
    fields: [students.userId],
    references: [users.id],
  }),
  parents: many(parentStudents),
  enrollments: many(classEnrollments),
  achievements: many(achievements),
  grades: many(grades),
  attendance: many(attendance),
  notifications: many(notifications),
  reports: many(reports),
}));

export const parentStudentsRelations = relations(
  parentStudents,
  ({ one }) => ({
    parent: one(users, {
      fields: [parentStudents.parentId],
      references: [users.id],
      relationName: "parent",
    }),
    student: one(students, {
      fields: [parentStudents.studentId],
      references: [students.id],
    }),
  })
);

export const teachersRelations = relations(teachers, ({ one, many }) => ({
  user: one(users, {
    fields: [teachers.userId],
    references: [users.id],
  }),
  classes: many(classes),
  subjects: many(subjects),
}));

export const adminsRelations = relations(admins, ({ one }) => ({
  user: one(users, {
    fields: [admins.userId],
    references: [users.id],
  }),
}));

export const classesRelations = relations(classes, ({ one, many }) => ({
  teacher: one(teachers, {
    fields: [classes.teacherId],
    references: [teachers.id],
  }),
  enrollments: many(classEnrollments),
  attendance: many(attendance),
}));

export const classEnrollmentsRelations = relations(
  classEnrollments,
  ({ one }) => ({
    class: one(classes, {
      fields: [classEnrollments.classId],
      references: [classes.id],
    }),
    student: one(students, {
      fields: [classEnrollments.studentId],
      references: [students.id],
    }),
  })
);

export const subjectsRelations = relations(subjects, ({ one, many }) => ({
  teacher: one(teachers, {
    fields: [subjects.teacherId],
    references: [teachers.id],
  }),
  assignments: many(assignments),
  grades: many(grades),
}));

export const assignmentsRelations = relations(
  assignments,
  ({ one, many }) => ({
    subject: one(subjects, {
      fields: [assignments.subjectId],
      references: [subjects.id],
    }),
    createdByUser: one(users, {
      fields: [assignments.createdBy],
      references: [users.id],
    }),
    grades: many(grades),
  })
);

export const achievementsRelations = relations(
  achievements,
  ({ one }) => ({
    student: one(students, {
      fields: [achievements.studentId],
      references: [students.id],
    }),
    createdByUser: one(users, {
      fields: [achievements.createdBy],
      references: [users.id],
    }),
  })
);

export const gradesRelations = relations(grades, ({ one }) => ({
  student: one(students, {
    fields: [grades.studentId],
    references: [students.id],
  }),
  assignment: one(assignments, {
    fields: [grades.assignmentId],
    references: [assignments.id],
  }),
  subject: one(subjects, {
    fields: [grades.subjectId],
    references: [subjects.id],
  }),
  submittedByUser: one(users, {
    fields: [grades.submittedBy],
    references: [users.id],
  }),
}));

export const attendanceRelations = relations(
  attendance,
  ({ one }) => ({
    student: one(students, {
      fields: [attendance.studentId],
      references: [students.id],
    }),
    class: one(classes, {
      fields: [attendance.classId],
      references: [classes.id],
    }),
    markedByUser: one(users, {
      fields: [attendance.markedBy],
      references: [users.id],
    }),
  })
);

export const notificationsRelations = relations(
  notifications,
  ({ one }) => ({
    parent: one(users, {
      fields: [notifications.parentId],
      references: [users.id],
    }),
    student: one(students, {
      fields: [notifications.studentId],
      references: [students.id],
    }),
    createdByUser: one(users, {
      fields: [notifications.createdBy],
      references: [users.id],
    }),
  })
);

export const reportsRelations = relations(reports, ({ one }) => ({
  student: one(students, {
    fields: [reports.studentId],
    references: [students.id],
  }),
  generatedByUser: one(users, {
    fields: [reports.generatedBy],
    references: [users.id],
  }),
}));

export const importLogsRelations = relations(importLogs, ({ one }) => ({
  importedByUser: one(users, {
    fields: [importLogs.importedBy],
    references: [users.id],
  }),
}));

// Fee Payments Relations
export const feePaymentsRelations = relations(feePayments, ({ one }) => ({
  student: one(students, {
    fields: [feePayments.studentId],
    references: [students.id],
  }),
  class: one(classes, {
    fields: [feePayments.classId],
    references: [classes.id],
  }),
  createdByUser: one(users, {
    fields: [feePayments.createdBy],
    references: [users.id],
  }),
}));

// Budget Relations
export const budgetRelations = relations(budget, ({ one, many }) => ({
  createdByUser: one(users, {
    fields: [budget.createdBy],
    references: [users.id],
  }),
  expenses: many(budgetExpenses),
}));

// Budget Expenses Relations
export const budgetExpensesRelations = relations(budgetExpenses, ({ one }) => ({
  budget: one(budget, {
    fields: [budgetExpenses.budgetId],
    references: [budget.id],
  }),
  approvedByUser: one(users, {
    fields: [budgetExpenses.approvedBy],
    references: [users.id],
  }),
  createdByUser: one(users, {
    fields: [budgetExpenses.createdBy],
    references: [users.id],
  }),
}));

// Staff Attendance Relations
export const staffAttendanceRelations = relations(staffAttendance, ({ one }) => ({
  staff: one(teachers, {
    fields: [staffAttendance.staffId],
    references: [teachers.id],
  }),
  markedByUser: one(users, {
    fields: [staffAttendance.markedBy],
    references: [users.id],
  }),
}));

// Payroll Relations
export const payrollRelations = relations(payroll, ({ one }) => ({
  staff: one(teachers, {
    fields: [payroll.staffId],
    references: [teachers.id],
  }),
  approvedByUser: one(users, {
    fields: [payroll.approvedBy],
    references: [users.id],
  }),
  createdByUser: one(users, {
    fields: [payroll.createdBy],
    references: [users.id],
  }),
}));

// Message Templates Relations
export const messageTemplatesRelations = relations(messageTemplates, ({ one, many }) => ({
  createdByUser: one(users, {
    fields: [messageTemplates.createdBy],
    references: [users.id],
  }),
  messages: many(messages),
}));

// Messages Relations
export const messagesRelations = relations(messages, ({ one }) => ({
  template: one(messageTemplates, {
    fields: [messages.templateId],
    references: [messageTemplates.id],
  }),
  createdByUser: one(users, {
    fields: [messages.createdBy],
    references: [users.id],
  }),
}));

// Inventory Items Relations
export const inventoryItemsRelations = relations(inventoryItems, ({ one }) => ({
  createdByUser: one(users, {
    fields: [inventoryItems.createdBy],
    references: [users.id],
  }),
}));

// Fixed Assets Relations
export const fixedAssetsRelations = relations(fixedAssets, ({ one }) => ({
  createdByUser: one(users, {
    fields: [fixedAssets.createdBy],
    references: [users.id],
  }),
}));

// Procurement Requests Relations
export const procurementRequestsRelations = relations(procurementRequests, ({ one }) => ({
  requestedByUser: one(users, {
    fields: [procurementRequests.requestedBy],
    references: [users.id],
  }),
  approvedByUser: one(users, {
    fields: [procurementRequests.approvedBy],
    references: [users.id],
  }),
}));

// Academic Records Relations
export const academicRecordsRelations = relations(academicRecords, ({ one }) => ({
  student: one(students, {
    fields: [academicRecords.studentId],
    references: [students.id],
  }),
  class: one(classes, {
    fields: [academicRecords.classId],
    references: [classes.id],
  }),
  submittedByUser: one(users, {
    fields: [academicRecords.submittedBy],
    references: [users.id],
  }),
  approvedByUser: one(users, {
    fields: [academicRecords.approvedBy],
    references: [users.id],
  }),
}));

// Report Card Templates Relations
export const reportCardTemplatesRelations = relations(reportCardTemplates, ({ one }) => ({
  createdByUser: one(users, {
    fields: [reportCardTemplates.createdBy],
    references: [users.id],
  }),
}));

// School Information Relations
export const schoolInformationRelations = relations(schoolInformation, ({ one }) => ({
  updatedByUser: one(users, {
    fields: [schoolInformation.updatedBy],
    references: [users.id],
  }),
}));
