import {
  sqliteTable,
  text,
  integer,
  unique,
  primaryKey,
} from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";

// Users table
export const users = sqliteTable(
  "users",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull().unique(),
    password: text("password").notNull(),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    role: text("role").notNull(), // parent, teacher, admin, trainer, student
    profileImage: text("profile_image"),
    phone: text("phone"),
    occupation: text("occupation"),
    syncStatus: text("sync_status").default("synced"),
    createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
  },
  (table) => ({
    emailIdx: unique("users_email_idx").on(table.email),
  })
);

// Students table
export const students = sqliteTable("students", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id)
    .unique(),
  regNo: text("reg_no").notNull().unique(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  dateOfBirth: integer("date_of_birth", { mode: "timestamp" }),
  gender: text("gender"),
  classLevel: text("class_level").notNull(),
  class: text("class"),
  level: text("level"),
  section: text("section"),
  status: text("status").default("active"),
  parentId: text("parent_id"),
  profileImage: text("profile_image"),
  qrCode: text("qr_code"),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Parent-Student relationship
export const parentStudents = sqliteTable(
  "parent_students",
  {
    parentId: text("parent_id")
      .notNull()
      .references(() => users.id),
    studentId: text("student_id")
      .notNull()
      .references(() => students.id),
    relationship: text("relationship").notNull(),
  },
  (table) => ({
    pk: primaryKey({
      columns: [table.parentId, table.studentId],
    }),
  })
);

// Teachers table
export const teachers = sqliteTable("teachers", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  teacherId: text("teacher_id").notNull().unique(),
  firstName: text("firtsName"),
  lastName: text("lastName"),
  email: text("email"),
  phone: text("phone"),
  subject: text("subject"),
  department: text("department"),
  specialization: text("specialization"),
  status: text("status").default("active"),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Admins table
export const admins = sqliteTable("admins", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  adminCode: text("admin_code").notNull().unique(),
  department: text("department"),
  position: text("position"),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Classes table
export const classes = sqliteTable("classes", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  level: text("level").notNull(),
  section: text("section"),
  teacherId: text("teacher_id")
    .notNull()
    .references(() => teachers.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Class-Student enrollment
export const classEnrollments = sqliteTable(
  "class_enrollments",
  {
    classId: text("class_id")
      .notNull()
      .references(() => classes.id),
    studentId: text("student_id")
      .notNull()
      .references(() => students.id),
    enrolledAt: integer("enrolled_at", { mode: "timestamp" }).default(new Date()),
  },
  (table) => ({
    pk: primaryKey({
      columns: [table.classId, table.studentId],
    }),
  })
);

// Subjects table
export const subjects = sqliteTable("subjects", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  description: text("description"),
  category: text("category").default("core"),
  maxScore: integer("max_score").default(100),
  level: text("level"),
  teacherId: text("teacher_id")
    .notNull()
    .references(() => teachers.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Assignments table
export const assignments = sqliteTable("assignments", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  subjectId: text("subject_id")
    .notNull()
    .references(() => subjects.id),
  dueDate: integer("due_date", { mode: "timestamp" }),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Student Achievements table
export const achievements = sqliteTable("achievements", {
  id: text("id").primaryKey(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  title: text("title").notNull(),
  description: text("description"),
  category: text("category").notNull(),
  points: integer("points").default(0),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Grades table
export const grades = sqliteTable("grades", {
  id: text("id").primaryKey(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  assignmentId: text("assignment_id")
    .notNull()
    .references(() => assignments.id),
  subjectId: text("subject_id")
    .notNull()
    .references(() => subjects.id),
  score: text("score"), // SQLite doesn't have decimal, store as text
  grade: text("grade"),
  feedback: text("feedback"),
  submittedBy: text("submitted_by")
    .notNull()
    .references(() => users.id),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Attendance table
export const attendance = sqliteTable("attendance", {
  id: text("id").primaryKey(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  classId: text("class_id")
    .notNull()
    .references(() => classes.id),
  date: integer("date", { mode: "timestamp" }).notNull(),
  status: text("status").notNull(), // present, absent, late, excused
  markedBy: text("marked_by")
    .notNull()
    .references(() => users.id),
  notes: text("notes"),
  qrScanned: integer("qr_scanned", { mode: "boolean" }).default(false),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Notifications table
export const notifications = sqliteTable("notifications", {
  id: text("id").primaryKey(),
  parentId: text("parent_id")
    .notNull()
    .references(() => users.id),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  type: text("type").notNull(), // achievement, attendance, assignment, grade, general
  title: text("title").notNull(),
  message: text("message").notNull(),
  relatedId: text("related_id"),
  read: integer("read", { mode: "boolean" }).default(false),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Reports table
export const reports = sqliteTable("reports", {
  id: text("id").primaryKey(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  reportType: text("report_type").notNull(),
  generatedBy: text("generated_by")
    .notNull()
    .references(() => users.id),
  overallPerformance: text("overall_performance"),
  syncStatus: text("sync_status").default("synced"),
  summary: text("summary"),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Import Logs table
export const importLogs = sqliteTable("import_logs", {
  id: text("id").primaryKey(),
  fileName: text("file_name").notNull(),
  importType: text("import_type").notNull(),
  totalRecords: integer("total_records"),
  successfulRecords: integer("successful_records").default(0),
  failedRecords: integer("failed_records").default(0),
  errors: text("errors"),
  importedBy: text("imported_by")
    .notNull()
    .references(() => users.id),
  status: text("status").default("pending"),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Fee Payments table
export const feePayments = sqliteTable("fee_payments", {
  id: text("id").primaryKey(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  classId: text("class_id")
    .references(() => classes.id),
  totalFee: text("total_fee").notNull(),
  amountPaid: text("amount_paid").default("0"),
  syncStatus: text("sync_status").default("synced"),
  balance: text("balance").default("0"),
  paymentStatus: text("payment_status").default("pending"),
  paymentDate: integer("payment_date", { mode: "timestamp" }),
  dueDate: integer("due_date", { mode: "timestamp" }).notNull(),
  paymentMethod: text("payment_method"),
  receiptNumber: text("receipt_number"),
  notes: text("notes"),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Budget table
export const budget = sqliteTable("budget", {
  id: text("id").primaryKey(),
  academicYear: text("academic_year").notNull(),
  totalBudget: text("total_budget").notNull(),
  allocatedBudget: text("allocated_budget").default("0"),
  spentBudget: text("spent_budget").default("0"),
  remainingBudget: text("remaining_budget").default("0"),
  perStudentBudget: text("per_student_budget"),
  termFees: text("term_fees"),
  status: text("status").default("active"),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Budget Expenses table
export const budgetExpenses = sqliteTable("budget_expenses", {
  id: text("id").primaryKey(),
  budgetId: text("budget_id")
    .notNull()
    .references(() => budget.id),
  category: text("category").notNull(),
  description: text("description").notNull(),
  amount: text("amount").notNull(),
  expenseDate: integer("expense_date", { mode: "timestamp" }).notNull(),
  paymentMethod: text("payment_method"),
  status: text("status").default("pending"),
  approvedBy: text("approved_by")
    .references(() => users.id),
  receipt: text("receipt"),
  notes: text("notes"),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Staff Attendance table
export const staffAttendance = sqliteTable("staff_attendance", {
  id: text("id").primaryKey(),
  staffId: text("staff_id")
    .notNull()
    .references(() => teachers.id),
  date: integer("date", { mode: "timestamp" }).notNull(),
  clockIn: integer("clock_in", { mode: "timestamp" }),
  clockOut: integer("clock_out", { mode: "timestamp" }),
  status: text("status").notNull(),
  workHours: text("work_hours"),
  overtimeHours: text("overtime_hours").default("0"),
  notes: text("notes"),
  markedBy: text("marked_by")
    .notNull()
    .references(() => users.id),
  syncStatus: text("sync_status").default("synced"), // For offline sync tracking
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Payroll table
export const payroll = sqliteTable("payroll", {
  id: text("id").primaryKey(),
  staffId: text("staff_id")
    .notNull()
    .references(() => teachers.id),
  payPeriod: text("pay_period").notNull(),
  basicSalary: text("basic_salary").notNull(),
  allowances: text("allowances").default("0"),
  deductions: text("deductions").default("0"),
  overtime: text("overtime").default("0"),
  bonus: text("bonus").default("0"),
  grossPay: text("gross_pay").notNull(),
  netPay: text("net_pay").notNull(),
  payDate: integer("pay_date", { mode: "timestamp" }).notNull(),
  paymentMethod: text("payment_method"),
  bankAccount: text("bank_account"),
  status: text("status").default("pending"),
  payslipNumber: text("payslip_number"),
  notes: text("notes"),
  approvedBy: text("approved_by")
    .references(() => users.id),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Message Templates table
export const messageTemplates = sqliteTable("message_templates", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  messageType: text("message_type").notNull(),
  subject: text("subject"),
  content: text("content").notNull(),
  variables: text("variables"),
  isActive: integer("is_active", { mode: "boolean" }).default(true),
  usageCount: integer("usage_count").default(0),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Messages table
export const messages = sqliteTable("messages", {
  id: text("id").primaryKey(),
  templateId: text("template_id")
    .references(() => messageTemplates.id),
  messageType: text("message_type").notNull(),
  recipientType: text("recipient_type").notNull(),
  recipients: text("recipients").notNull(),
  subject: text("subject"),
  content: text("content").notNull(),
  status: text("status").default("pending"),
  sentAt: integer("sent_at", { mode: "timestamp" }),
  deliveredAt: integer("delivered_at", { mode: "timestamp" }),
  failureReason: text("failure_reason"),
  cost: text("cost").default("0"),
  referenceId: text("reference_id"),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Inventory Items table
export const inventoryItems = sqliteTable("inventory_items", {
  id: text("id").primaryKey(),
  itemCode: text("item_code").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull(),
  unit: text("unit").notNull(),
  currentStock: integer("current_stock").default(0),
  minStockLevel: integer("min_stock_level").default(0),
  maxStockLevel: integer("max_stock_level"),
  unitCost: text("unit_cost"),
  totalValue: text("total_value").default("0"),
  location: text("location"),
  supplier: text("supplier"),
  condition: text("condition").default("good"),
  status: text("status").default("active"),
  lastRestockedDate: integer("restocked_date", { mode: "timestamp" }),
  notes: text("notes"),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Fixed Assets table
export const fixedAssets = sqliteTable("fixed_assets", {
  id: text("id").primaryKey(),
  assetCode: text("asset_code").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull(),
  serialNumber: text("serial_number"),
  model: text("model"),
  manufacturer: text("manufacturer"),
  purchaseDate: integer("purchase_date", { mode: "timestamp" }).notNull(),
  purchaseCost: text("purchase_cost").notNull(),
  currentValue: text("current_value"),
  depreciationRate: text("depreciation_rate").default("0"),
  usefulLifeYears: integer("useful_life_years"),
  location: text("location"),
  assignedTo: text("assigned_to"),
  condition: text("condition").default("good"),
  status: text("status").default("active"),
  warrantyExpiry: integer("warranty_expiry", { mode: "timestamp" }),
  lastMaintenanceDate: integer("last_maintenance_date", { mode: "timestamp" }),
  nextMaintenanceDate: integer("next_maintenance_date", { mode: "timestamp" }),
  notes: text("notes"),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Procurement Requests table
export const procurementRequests = sqliteTable("procurement_requests", {
  id: text("id").primaryKey(),
  requestNumber: text("request_number").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  priority: text("priority").default("medium"),
  requestedBy: text("requested_by")
    .notNull()
    .references(() => users.id),
  department: text("department"),
  estimatedCost: text("estimated_cost"),
  actualCost: text("actual_cost"),
  quantity: integer("quantity"),
  unit: text("unit"),
  justification: text("justification"),
  status: text("status").default("pending"),
  requestedDate: integer("requested_date", { mode: "timestamp" }).notNull(),
  approvalDate: integer("approval_date", { mode: "timestamp" }),
  approvedBy: text("approved_by")
    .references(() => users.id),
  orderDate: integer("order_date", { mode: "timestamp" }),
  expectedDeliveryDate: integer("expected_delivery_date", { mode: "timestamp" }),
  receivedDate: integer("received_date", { mode: "timestamp" }),
  supplier: text("supplier"),
  notes: text("notes"),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Academic Records table
export const academicRecords = sqliteTable("academic_records", {
  id: text("id").primaryKey(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id),
  term: integer("term").notNull(),
  year: integer("year").notNull(),
  classId: text("class_id")
    .references(() => classes.id),
  subjects: text("subjects").notNull(),
  totalScore: text("total_score"),
  averageScore: text("average_score"),
  classPosition: integer("class_position"),
  overallPosition: integer("overall_position"),
  attendance: integer("attendance"),
  totalDays: integer("total_days"),
  conduct: text("conduct"),
  teacherComments: text("teacher_comments"),
  headTeacherComments: text("head_teacher_comments"),
  status: text("status").default("draft"),
  submittedBy: text("submitted_by")
    .references(() => users.id),
  approvedBy: text("approved_by")
    .references(() => users.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// Report Templates table
export const reportCardTemplates = sqliteTable("report_card_templates", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  level: text("level").notNull(),
  subjects: text("subjects").notNull(),
  gradingSystem: text("grading_system").notNull(),
  branding: text("branding"),
  isActive: integer("is_active", { mode: "boolean" }).default(true),
  usageCount: integer("usage_count").default(0),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
});

// School Information table
export const schoolInformation = sqliteTable("school_information", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  website: text("website"),
  motto: text("motto"),
  vision: text("vision"),
  mission: text("mission"),
  logo: text("logo"),
  principalSignature: text("principal_signature"),
  establishedDate: integer("established_date", { mode: "timestamp" }),
  schoolType: text("school_type"),
  educationLevel: text("education_level"),
  registrationNumber: text("registration_number"),
  accreditation: text("accreditation"),
  isActive: integer("is_active", { mode: "boolean" }).default(true),
  updatedBy: text("updated_by")
    .references(() => users.id),
  createdAt: integer("created_at", { mode: "timestamp" }).default(new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(new Date()),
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

export const budgetRelations = relations(budget, ({ one, many }) => ({
  createdByUser: one(users, {
    fields: [budget.createdBy],
    references: [users.id],
  }),
  expenses: many(budgetExpenses),
}));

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

export const messageTemplatesRelations = relations(messageTemplates, ({ one, many }) => ({
  createdByUser: one(users, {
    fields: [messageTemplates.createdBy],
    references: [users.id],
  }),
  messages: many(messages),
}));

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

export const inventoryItemsRelations = relations(inventoryItems, ({ one }) => ({
  createdByUser: one(users, {
    fields: [inventoryItems.createdBy],
    references: [users.id],
  }),
}));

export const fixedAssetsRelations = relations(fixedAssets, ({ one }) => ({
  createdByUser: one(users, {
    fields: [fixedAssets.createdBy],
    references: [users.id],
  }),
}));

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

export const reportCardTemplatesRelations = relations(reportCardTemplates, ({ one }) => ({
  createdByUser: one(users, {
    fields: [reportCardTemplates.createdBy],
    references: [users.id],
  }),
}));

export const schoolInformationRelations = relations(schoolInformation, ({ one }) => ({
  updatedByUser: one(users, {
    fields: [schoolInformation.updatedBy],
    references: [users.id],
  }),
}));
