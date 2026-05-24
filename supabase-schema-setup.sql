-- EduConnect Supabase Database Schema
-- Run this SQL in your Supabase dashboard SQL Editor
-- Navigate to: https://supabase.com/dashboard/project/zrqkomxigkweeetregzv/sql

-- Create Enums
CREATE TYPE IF NOT EXISTS "public"."attendance_status" AS ENUM('present', 'absent', 'late', 'excused');
CREATE TYPE IF NOT EXISTS "public"."notification_type" AS ENUM('achievement', 'attendance', 'assignment', 'grade', 'general');
CREATE TYPE IF NOT EXISTS "public"."user_role" AS ENUM('parent', 'teacher', 'admin', 'trainer', 'student');

-- Core Tables
CREATE TABLE IF NOT EXISTS "users" (
	"id" text PRIMARY KEY NOT NULL,
	"email" varchar(255) NOT NULL UNIQUE,
	"password" text NOT NULL,
	"first_name" varchar(255) NOT NULL,
	"last_name" varchar(255) NOT NULL,
	"role" "user_role" NOT NULL,
	"profile_image" text,
	"phone" varchar(20),
	"occupation" varchar(100),
	"sync_status" text DEFAULT 'synced',
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "students" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL UNIQUE,
	"reg_no" varchar(50) NOT NULL UNIQUE,
	"first_name" varchar(255) NOT NULL,
	"last_name" varchar(255) NOT NULL,
	"date_of_birth" timestamp,
	"gender" varchar(10),
	"class_level" varchar(50) NOT NULL,
	"class" varchar(50),
	"level" varchar(50),
	"section" varchar(50),
	"status" varchar(20) DEFAULT 'active',
	"parent_id" text,
	"profile_image" text,
	"qr_code" text,
	"sync_status" text DEFAULT 'synced',
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "teachers" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"teacher_id" varchar(50) NOT NULL UNIQUE,
	"firtsName" varchar(20),
	"lastName" varchar(20),
	"email" varchar(255),
	"phone" varchar(20),
	"subject" varchar(100),
	"department" varchar(100),
	"specialization" varchar(100),
	"status" varchar(20) DEFAULT 'active',
	"sync_status" text DEFAULT 'synced',
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "admins" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"admin_code" varchar(50) NOT NULL UNIQUE,
	"department" varchar(100),
	"position" varchar(100),
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "classes" (
	"id" text PRIMARY KEY NOT NULL,
	"name" varchar(100) NOT NULL,
	"level" varchar(50) NOT NULL,
	"section" varchar(50),
	"teacher_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "subjects" (
	"id" text PRIMARY KEY NOT NULL,
	"name" varchar(100) NOT NULL,
	"code" varchar(50) NOT NULL UNIQUE,
	"description" text,
	"teacher_id" text NOT NULL,
	"category" varchar(50) DEFAULT 'core',
	"max_score" integer DEFAULT 100,
	"level" text,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "assignments" (
	"id" text PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"description" text,
	"subject_id" text NOT NULL,
	"due_date" timestamp,
	"created_by" text NOT NULL,
	"sync_status" text DEFAULT 'synced',
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "achievements" (
	"id" text PRIMARY KEY NOT NULL,
	"student_id" text NOT NULL,
	"title" varchar(255) NOT NULL,
	"description" text,
	"category" varchar(100) NOT NULL,
	"points" integer DEFAULT 0,
	"created_by" text NOT NULL,
	"sync_status" text DEFAULT 'synced',
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "grades" (
	"id" text PRIMARY KEY NOT NULL,
	"student_id" text NOT NULL,
	"assignment_id" text NOT NULL,
	"subject_id" text NOT NULL,
	"score" numeric(5, 2),
	"grade" varchar(2),
	"feedback" text,
	"submitted_by" text NOT NULL,
	"sync_status" text DEFAULT 'synced',
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "attendance" (
	"id" text PRIMARY KEY NOT NULL,
	"student_id" text NOT NULL,
	"class_id" text NOT NULL,
	"date" timestamp with time zone NOT NULL,
	"status" "attendance_status" NOT NULL,
	"marked_by" text NOT NULL,
	"notes" text,
	"qr_scanned" boolean DEFAULT false,
	"sync_status" text DEFAULT 'synced',
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "reports" (
	"id" text PRIMARY KEY NOT NULL,
	"student_id" text NOT NULL,
	"report_type" varchar(100) NOT NULL,
	"generated_by" text NOT NULL,
	"overall_performance" varchar(50),
	"summary" text,
	"sync_status" text DEFAULT 'synced',
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "fee_payments" (
	"id" text PRIMARY KEY NOT NULL,
	"student_id" text NOT NULL,
	"class_id" text,
	"total_fee" numeric(10, 2) NOT NULL,
	"amount_paid" numeric(10, 2) DEFAULT '0',
	"balance" numeric(10, 2) DEFAULT '0',
	"payment_status" varchar(20) DEFAULT 'pending',
	"payment_date" timestamp with time zone,
	"due_date" timestamp with time zone NOT NULL,
	"payment_method" varchar(50),
	"receipt_number" varchar(100),
	"notes" text,
	"created_by" text NOT NULL,
	"sync_status" text DEFAULT 'synced',
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "staff_attendance" (
	"id" text PRIMARY KEY NOT NULL,
	"staff_id" text NOT NULL,
	"date" timestamp with time zone NOT NULL,
	"clock_in" timestamp with time zone,
	"clock_out" timestamp with time zone,
	"status" "attendance_status" NOT NULL,
	"work_hours" numeric(4, 2),
	"overtime_hours" numeric(4, 2) DEFAULT '0',
	"notes" text,
	"marked_by" text NOT NULL,
	"sync_status" text DEFAULT 'synced',
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

-- Additional Tables
CREATE TABLE IF NOT EXISTS "parent_students" (
	"parent_id" text NOT NULL,
	"student_id" text NOT NULL,
	"relationship" varchar(50) NOT NULL,
	PRIMARY KEY("parent_id","student_id")
);

CREATE TABLE IF NOT EXISTS "class_enrollments" (
	"class_id" text NOT NULL,
	"student_id" text NOT NULL,
	"enrolled_at" timestamp with time zone DEFAULT now(),
	PRIMARY KEY("class_id","student_id")
);

CREATE TABLE IF NOT EXISTS "notifications" (
	"id" text PRIMARY KEY NOT NULL,
	"parent_id" text NOT NULL,
	"student_id" text NOT NULL,
	"type" "notification_type" NOT NULL,
	"title" varchar(255) NOT NULL,
	"message" text NOT NULL,
	"related_id" text,
	"read" boolean DEFAULT false,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "import_logs" (
	"id" text PRIMARY KEY NOT NULL,
	"file_name" varchar(255) NOT NULL,
	"import_type" varchar(50) NOT NULL,
	"total_records" integer,
	"successful_records" integer DEFAULT 0,
	"failed_records" integer DEFAULT 0,
	"errors" text,
	"imported_by" text NOT NULL,
	"status" varchar(50) DEFAULT 'pending',
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "academic_records" (
	"id" text PRIMARY KEY NOT NULL,
	"student_id" text NOT NULL,
	"term" integer NOT NULL,
	"year" integer NOT NULL,
	"class_id" text,
	"subjects" text NOT NULL,
	"total_score" numeric(8, 2),
	"average_score" numeric(5, 2),
	"class_position" integer,
	"overall_position" integer,
	"attendance" integer,
	"total_days" integer,
	"conduct" varchar(20),
	"teacher_comments" text,
	"head_teacher_comments" text,
	"status" varchar(20) DEFAULT 'draft',
	"submitted_by" text,
	"approved_by" text,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "budget" (
	"id" text PRIMARY KEY NOT NULL,
	"academic_year" varchar(20) NOT NULL,
	"total_budget" numeric(12, 2) NOT NULL,
	"allocated_budget" numeric(12, 2) DEFAULT '0',
	"spent_budget" numeric(12, 2) DEFAULT '0',
	"remaining_budget" numeric(12, 2) DEFAULT '0',
	"per_student_budget" numeric(10, 2),
	"term_fees" numeric(10, 2),
	"status" varchar(20) DEFAULT 'active',
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "budget_expenses" (
	"id" text PRIMARY KEY NOT NULL,
	"budget_id" text NOT NULL,
	"category" varchar(100) NOT NULL,
	"description" varchar(255) NOT NULL,
	"amount" numeric(10, 2) NOT NULL,
	"expense_date" timestamp with time zone NOT NULL,
	"payment_method" varchar(50),
	"status" varchar(20) DEFAULT 'pending',
	"approved_by" text,
	"receipt" text,
	"notes" text,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "fixed_assets" (
	"id" text PRIMARY KEY NOT NULL,
	"asset_code" varchar(50) NOT NULL UNIQUE,
	"name" varchar(255) NOT NULL,
	"description" text,
	"category" varchar(100) NOT NULL,
	"serial_number" varchar(100),
	"model" varchar(100),
	"manufacturer" varchar(255),
	"purchase_date" timestamp with time zone NOT NULL,
	"purchase_cost" numeric(12, 2) NOT NULL,
	"current_value" numeric(12, 2),
	"depreciation_rate" numeric(5, 2) DEFAULT '0',
	"useful_life_years" integer,
	"location" varchar(100),
	"assigned_to" varchar(255),
	"condition" varchar(20) DEFAULT 'good',
	"status" varchar(20) DEFAULT 'active',
	"warranty_expiry" timestamp with time zone,
	"last_maintenance_date" timestamp with time zone,
	"next_maintenance_date" timestamp with time zone,
	"notes" text,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "inventory_items" (
	"id" text PRIMARY KEY NOT NULL,
	"item_code" varchar(50) NOT NULL UNIQUE,
	"name" varchar(255) NOT NULL,
	"description" text,
	"category" varchar(100) NOT NULL,
	"unit" varchar(20) NOT NULL,
	"current_stock" integer DEFAULT 0,
	"min_stock_level" integer DEFAULT 0,
	"max_stock_level" integer,
	"unit_cost" numeric(10, 2),
	"total_value" numeric(12, 2) DEFAULT '0',
	"location" varchar(100),
	"supplier" varchar(255),
	"condition" varchar(20) DEFAULT 'good',
	"status" varchar(20) DEFAULT 'active',
	"restocked_date" timestamp with time zone,
	"notes" text,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "message_templates" (
	"id" text PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"category" varchar(100) NOT NULL,
	"message_type" varchar(20) NOT NULL,
	"subject" varchar(255),
	"content" text NOT NULL,
	"variables" text,
	"is_active" boolean DEFAULT true,
	"usage_count" integer DEFAULT 0,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "messages" (
	"id" text PRIMARY KEY NOT NULL,
	"template_id" text,
	"message_type" varchar(20) NOT NULL,
	"recipient_type" varchar(20) NOT NULL,
	"recipients" text NOT NULL,
	"subject" varchar(255),
	"content" text NOT NULL,
	"status" varchar(20) DEFAULT 'pending',
	"sent_at" timestamp with time zone,
	"delivered_at" timestamp with time zone,
	"failure_reason" text,
	"cost" numeric(8, 2) DEFAULT '0',
	"reference_id" varchar(255),
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "payroll" (
	"id" text PRIMARY KEY NOT NULL,
	"staff_id" text NOT NULL,
	"pay_period" varchar(50) NOT NULL,
	"basic_salary" numeric(10, 2) NOT NULL,
	"allowances" numeric(10, 2) DEFAULT '0',
	"deductions" numeric(10, 2) DEFAULT '0',
	"overtime" numeric(10, 2) DEFAULT '0',
	"bonus" numeric(10, 2) DEFAULT '0',
	"gross_pay" numeric(10, 2) NOT NULL,
	"net_pay" numeric(10, 2) NOT NULL,
	"pay_date" timestamp with time zone NOT NULL,
	"payment_method" varchar(50),
	"bank_account" varchar(100),
	"status" varchar(20) DEFAULT 'pending',
	"payslip_number" varchar(100),
	"notes" text,
	"approved_by" text,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "procurement_requests" (
	"id" text PRIMARY KEY NOT NULL,
	"request_number" varchar(50) NOT NULL UNIQUE,
	"title" varchar(255) NOT NULL,
	"description" text NOT NULL,
	"category" varchar(100) NOT NULL,
	"priority" varchar(20) DEFAULT 'medium',
	"requested_by" text NOT NULL,
	"department" varchar(100),
	"estimated_cost" numeric(10, 2),
	"actual_cost" numeric(10, 2),
	"quantity" integer,
	"unit" varchar(20),
	"justification" text,
	"status" varchar(20) DEFAULT 'pending',
	"requested_date" timestamp with time zone NOT NULL,
	"approval_date" timestamp with time zone,
	"approved_by" text,
	"order_date" timestamp with time zone,
	"expected_delivery_date" timestamp with time zone,
	"received_date" timestamp with time zone,
	"supplier" varchar(255),
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "report_card_templates" (
	"id" text PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"level" varchar(50) NOT NULL,
	"subjects" text NOT NULL,
	"grading_system" text NOT NULL,
	"branding" text,
	"is_active" boolean DEFAULT true,
	"usage_count" integer DEFAULT 0,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "school_information" (
	"id" text PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"address" text NOT NULL,
	"phone" varchar(20) NOT NULL,
	"email" varchar(255) NOT NULL,
	"website" varchar(255),
	"motto" varchar(255),
	"vision" text,
	"mission" text,
	"logo" text,
	"principal_signature" text,
	"established_date" timestamp with time zone,
	"school_type" varchar(50),
	"education_level" varchar(100),
	"registration_number" varchar(100),
	"accreditation" varchar(100),
	"is_active" boolean DEFAULT true,
	"updated_by" text,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);

-- Foreign Key Constraints
ALTER TABLE "students" ADD CONSTRAINT IF NOT EXISTS "students_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "teachers" ADD CONSTRAINT IF NOT EXISTS "teachers_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "admins" ADD CONSTRAINT IF NOT EXISTS "admins_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "classes" ADD CONSTRAINT IF NOT EXISTS "classes_teacher_id_teachers_id_fk" FOREIGN KEY ("teacher_id") REFERENCES "public"."teachers"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "subjects" ADD CONSTRAINT IF NOT EXISTS "subjects_teacher_id_teachers_id_fk" FOREIGN KEY ("teacher_id") REFERENCES "public"."teachers"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "assignments" ADD CONSTRAINT IF NOT EXISTS "assignments_subject_id_subjects_id_fk" FOREIGN KEY ("subject_id") REFERENCES "public"."subjects"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "assignments" ADD CONSTRAINT IF NOT EXISTS "assignments_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "achievements" ADD CONSTRAINT IF NOT EXISTS "achievements_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "achievements" ADD CONSTRAINT IF NOT EXISTS "achievements_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "grades" ADD CONSTRAINT IF NOT EXISTS "grades_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "grades" ADD CONSTRAINT IF NOT EXISTS "grades_assignment_id_assignments_id_fk" FOREIGN KEY ("assignment_id") REFERENCES "public"."assignments"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "grades" ADD CONSTRAINT IF NOT EXISTS "grades_subject_id_subjects_id_fk" FOREIGN KEY ("subject_id") REFERENCES "public"."subjects"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "grades" ADD CONSTRAINT IF NOT EXISTS "grades_submitted_by_users_id_fk" FOREIGN KEY ("submitted_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "attendance" ADD CONSTRAINT IF NOT EXISTS "attendance_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "attendance" ADD CONSTRAINT IF NOT EXISTS "attendance_class_id_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "attendance" ADD CONSTRAINT IF NOT EXISTS "attendance_marked_by_users_id_fk" FOREIGN KEY ("marked_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "reports" ADD CONSTRAINT IF NOT EXISTS "reports_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "reports" ADD CONSTRAINT IF NOT EXISTS "reports_generated_by_users_id_fk" FOREIGN KEY ("generated_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "fee_payments" ADD CONSTRAINT IF NOT EXISTS "fee_payments_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "fee_payments" ADD CONSTRAINT IF NOT EXISTS "fee_payments_class_id_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "fee_payments" ADD CONSTRAINT IF NOT EXISTS "fee_payments_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "staff_attendance" ADD CONSTRAINT IF NOT EXISTS "staff_attendance_staff_id_teachers_id_fk" FOREIGN KEY ("staff_id") REFERENCES "public"."teachers"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "staff_attendance" ADD CONSTRAINT IF NOT EXISTS "staff_attendance_marked_by_users_id_fk" FOREIGN KEY ("marked_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "parent_students" ADD CONSTRAINT IF NOT EXISTS "parent_students_parent_id_users_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "parent_students" ADD CONSTRAINT IF NOT EXISTS "parent_students_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "class_enrollments" ADD CONSTRAINT IF NOT EXISTS "class_enrollments_class_id_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "class_enrollments" ADD CONSTRAINT IF NOT EXISTS "class_enrollments_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "notifications" ADD CONSTRAINT IF NOT EXISTS "notifications_parent_id_users_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "notifications" ADD CONSTRAINT IF NOT EXISTS "notifications_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "notifications" ADD CONSTRAINT IF NOT EXISTS "notifications_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "import_logs" ADD CONSTRAINT IF NOT EXISTS "import_logs_imported_by_users_id_fk" FOREIGN KEY ("imported_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "academic_records" ADD CONSTRAINT IF NOT EXISTS "academic_records_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "academic_records" ADD CONSTRAINT IF NOT EXISTS "academic_records_class_id_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."classes"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "academic_records" ADD CONSTRAINT IF NOT EXISTS "academic_records_submitted_by_users_id_fk" FOREIGN KEY ("submitted_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "academic_records" ADD CONSTRAINT IF NOT EXISTS "academic_records_approved_by_users_id_fk" FOREIGN KEY ("approved_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "budget" ADD CONSTRAINT IF NOT EXISTS "budget_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "budget_expenses" ADD CONSTRAINT IF NOT EXISTS "budget_expenses_budget_id_budget_id_fk" FOREIGN KEY ("budget_id") REFERENCES "public"."budget"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "budget_expenses" ADD CONSTRAINT IF NOT EXISTS "budget_expenses_approved_by_users_id_fk" FOREIGN KEY ("approved_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "budget_expenses" ADD CONSTRAINT IF NOT EXISTS "budget_expenses_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "fixed_assets" ADD CONSTRAINT IF NOT EXISTS "fixed_assets_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "inventory_items" ADD CONSTRAINT IF NOT EXISTS "inventory_items_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "message_templates" ADD CONSTRAINT IF NOT EXISTS "message_templates_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "messages" ADD CONSTRAINT IF NOT EXISTS "messages_template_id_message_templates_id_fk" FOREIGN KEY ("template_id") REFERENCES "public"."message_templates"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "messages" ADD CONSTRAINT IF NOT EXISTS "messages_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "payroll" ADD CONSTRAINT IF NOT EXISTS "payroll_staff_id_teachers_id_fk" FOREIGN KEY ("staff_id") REFERENCES "public"."teachers"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "payroll" ADD CONSTRAINT IF NOT EXISTS "payroll_approved_by_users_id_fk" FOREIGN KEY ("approved_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "payroll" ADD CONSTRAINT IF NOT EXISTS "payroll_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "procurement_requests" ADD CONSTRAINT IF NOT EXISTS "procurement_requests_requested_by_users_id_fk" FOREIGN KEY ("requested_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "procurement_requests" ADD CONSTRAINT IF NOT EXISTS "procurement_requests_approved_by_users_id_fk" FOREIGN KEY ("approved_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "report_card_templates" ADD CONSTRAINT IF NOT EXISTS "report_card_templates_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "school_information" ADD CONSTRAINT IF NOT EXISTS "school_information_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;

-- Indexes
CREATE UNIQUE INDEX IF NOT EXISTS "users_email_idx" ON "users" USING btree ("email");
