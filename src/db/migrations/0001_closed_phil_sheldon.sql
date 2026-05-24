PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_academic_records` (
	`id` text PRIMARY KEY NOT NULL,
	`student_id` text NOT NULL,
	`term` integer NOT NULL,
	`year` integer NOT NULL,
	`class_id` text,
	`subjects` text NOT NULL,
	`total_score` text,
	`average_score` text,
	`class_position` integer,
	`overall_position` integer,
	`attendance` integer,
	`total_days` integer,
	`conduct` text,
	`teacher_comments` text,
	`head_teacher_comments` text,
	`status` text DEFAULT 'draft',
	`submitted_by` text,
	`approved_by` text,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.209Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.209Z"',
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`submitted_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`approved_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_academic_records`("id", "student_id", "term", "year", "class_id", "subjects", "total_score", "average_score", "class_position", "overall_position", "attendance", "total_days", "conduct", "teacher_comments", "head_teacher_comments", "status", "submitted_by", "approved_by", "created_at", "updated_at") SELECT "id", "student_id", "term", "year", "class_id", "subjects", "total_score", "average_score", "class_position", "overall_position", "attendance", "total_days", "conduct", "teacher_comments", "head_teacher_comments", "status", "submitted_by", "approved_by", "created_at", "updated_at" FROM `academic_records`;--> statement-breakpoint
DROP TABLE `academic_records`;--> statement-breakpoint
ALTER TABLE `__new_academic_records` RENAME TO `academic_records`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_achievements` (
	`id` text PRIMARY KEY NOT NULL,
	`student_id` text NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`category` text NOT NULL,
	`points` integer DEFAULT 0,
	`created_by` text NOT NULL,
	`sync_status` text DEFAULT 'synced',
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_achievements`("id", "student_id", "title", "description", "category", "points", "created_by", "sync_status", "created_at", "updated_at") SELECT "id", "student_id", "title", "description", "category", "points", "created_by", "sync_status", "created_at", "updated_at" FROM `achievements`;--> statement-breakpoint
DROP TABLE `achievements`;--> statement-breakpoint
ALTER TABLE `__new_achievements` RENAME TO `achievements`;--> statement-breakpoint
CREATE TABLE `__new_admins` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`admin_code` text NOT NULL,
	`department` text,
	`position` text,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_admins`("id", "user_id", "admin_code", "department", "position", "created_at", "updated_at") SELECT "id", "user_id", "admin_code", "department", "position", "created_at", "updated_at" FROM `admins`;--> statement-breakpoint
DROP TABLE `admins`;--> statement-breakpoint
ALTER TABLE `__new_admins` RENAME TO `admins`;--> statement-breakpoint
CREATE UNIQUE INDEX `admins_admin_code_unique` ON `admins` (`admin_code`);--> statement-breakpoint
CREATE TABLE `__new_assignments` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`subject_id` text NOT NULL,
	`due_date` integer,
	`created_by` text NOT NULL,
	`sync_status` text DEFAULT 'synced',
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	FOREIGN KEY (`subject_id`) REFERENCES `subjects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_assignments`("id", "title", "description", "subject_id", "due_date", "created_by", "sync_status", "created_at", "updated_at") SELECT "id", "title", "description", "subject_id", "due_date", "created_by", "sync_status", "created_at", "updated_at" FROM `assignments`;--> statement-breakpoint
DROP TABLE `assignments`;--> statement-breakpoint
ALTER TABLE `__new_assignments` RENAME TO `assignments`;--> statement-breakpoint
CREATE TABLE `__new_attendance` (
	`id` text PRIMARY KEY NOT NULL,
	`student_id` text NOT NULL,
	`class_id` text NOT NULL,
	`date` integer NOT NULL,
	`status` text NOT NULL,
	`marked_by` text NOT NULL,
	`notes` text,
	`qr_scanned` integer DEFAULT false,
	`sync_status` text DEFAULT 'synced',
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`marked_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_attendance`("id", "student_id", "class_id", "date", "status", "marked_by", "notes", "qr_scanned", "sync_status", "created_at", "updated_at") SELECT "id", "student_id", "class_id", "date", "status", "marked_by", "notes", "qr_scanned", "sync_status", "created_at", "updated_at" FROM `attendance`;--> statement-breakpoint
DROP TABLE `attendance`;--> statement-breakpoint
ALTER TABLE `__new_attendance` RENAME TO `attendance`;--> statement-breakpoint
CREATE TABLE `__new_budget` (
	`id` text PRIMARY KEY NOT NULL,
	`academic_year` text NOT NULL,
	`total_budget` text NOT NULL,
	`allocated_budget` text DEFAULT '0',
	`spent_budget` text DEFAULT '0',
	`remaining_budget` text DEFAULT '0',
	`per_student_budget` text,
	`term_fees` text,
	`status` text DEFAULT 'active',
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_budget`("id", "academic_year", "total_budget", "allocated_budget", "spent_budget", "remaining_budget", "per_student_budget", "term_fees", "status", "created_by", "created_at", "updated_at") SELECT "id", "academic_year", "total_budget", "allocated_budget", "spent_budget", "remaining_budget", "per_student_budget", "term_fees", "status", "created_by", "created_at", "updated_at" FROM `budget`;--> statement-breakpoint
DROP TABLE `budget`;--> statement-breakpoint
ALTER TABLE `__new_budget` RENAME TO `budget`;--> statement-breakpoint
CREATE TABLE `__new_budget_expenses` (
	`id` text PRIMARY KEY NOT NULL,
	`budget_id` text NOT NULL,
	`category` text NOT NULL,
	`description` text NOT NULL,
	`amount` text NOT NULL,
	`expense_date` integer NOT NULL,
	`payment_method` text,
	`status` text DEFAULT 'pending',
	`approved_by` text,
	`receipt` text,
	`notes` text,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	FOREIGN KEY (`budget_id`) REFERENCES `budget`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`approved_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_budget_expenses`("id", "budget_id", "category", "description", "amount", "expense_date", "payment_method", "status", "approved_by", "receipt", "notes", "created_by", "created_at", "updated_at") SELECT "id", "budget_id", "category", "description", "amount", "expense_date", "payment_method", "status", "approved_by", "receipt", "notes", "created_by", "created_at", "updated_at" FROM `budget_expenses`;--> statement-breakpoint
DROP TABLE `budget_expenses`;--> statement-breakpoint
ALTER TABLE `__new_budget_expenses` RENAME TO `budget_expenses`;--> statement-breakpoint
CREATE TABLE `__new_class_enrollments` (
	`class_id` text NOT NULL,
	`student_id` text NOT NULL,
	`enrolled_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	PRIMARY KEY(`class_id`, `student_id`),
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_class_enrollments`("class_id", "student_id", "enrolled_at") SELECT "class_id", "student_id", "enrolled_at" FROM `class_enrollments`;--> statement-breakpoint
DROP TABLE `class_enrollments`;--> statement-breakpoint
ALTER TABLE `__new_class_enrollments` RENAME TO `class_enrollments`;--> statement-breakpoint
CREATE TABLE `__new_classes` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`level` text NOT NULL,
	`section` text,
	`teacher_id` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	FOREIGN KEY (`teacher_id`) REFERENCES `teachers`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_classes`("id", "name", "level", "section", "teacher_id", "created_at", "updated_at") SELECT "id", "name", "level", "section", "teacher_id", "created_at", "updated_at" FROM `classes`;--> statement-breakpoint
DROP TABLE `classes`;--> statement-breakpoint
ALTER TABLE `__new_classes` RENAME TO `classes`;--> statement-breakpoint
CREATE TABLE `__new_fee_payments` (
	`id` text PRIMARY KEY NOT NULL,
	`student_id` text NOT NULL,
	`class_id` text,
	`total_fee` text NOT NULL,
	`amount_paid` text DEFAULT '0',
	`sync_status` text DEFAULT 'synced',
	`balance` text DEFAULT '0',
	`payment_status` text DEFAULT 'pending',
	`payment_date` integer,
	`due_date` integer NOT NULL,
	`payment_method` text,
	`receipt_number` text,
	`notes` text,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_fee_payments`("id", "student_id", "class_id", "total_fee", "amount_paid", "sync_status", "balance", "payment_status", "payment_date", "due_date", "payment_method", "receipt_number", "notes", "created_by", "created_at", "updated_at") SELECT "id", "student_id", "class_id", "total_fee", "amount_paid", "sync_status", "balance", "payment_status", "payment_date", "due_date", "payment_method", "receipt_number", "notes", "created_by", "created_at", "updated_at" FROM `fee_payments`;--> statement-breakpoint
DROP TABLE `fee_payments`;--> statement-breakpoint
ALTER TABLE `__new_fee_payments` RENAME TO `fee_payments`;--> statement-breakpoint
CREATE TABLE `__new_fixed_assets` (
	`id` text PRIMARY KEY NOT NULL,
	`asset_code` text NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`category` text NOT NULL,
	`serial_number` text,
	`model` text,
	`manufacturer` text,
	`purchase_date` integer NOT NULL,
	`purchase_cost` text NOT NULL,
	`current_value` text,
	`depreciation_rate` text DEFAULT '0',
	`useful_life_years` integer,
	`location` text,
	`assigned_to` text,
	`condition` text DEFAULT 'good',
	`status` text DEFAULT 'active',
	`warranty_expiry` integer,
	`last_maintenance_date` integer,
	`next_maintenance_date` integer,
	`notes` text,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.209Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.209Z"',
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_fixed_assets`("id", "asset_code", "name", "description", "category", "serial_number", "model", "manufacturer", "purchase_date", "purchase_cost", "current_value", "depreciation_rate", "useful_life_years", "location", "assigned_to", "condition", "status", "warranty_expiry", "last_maintenance_date", "next_maintenance_date", "notes", "created_by", "created_at", "updated_at") SELECT "id", "asset_code", "name", "description", "category", "serial_number", "model", "manufacturer", "purchase_date", "purchase_cost", "current_value", "depreciation_rate", "useful_life_years", "location", "assigned_to", "condition", "status", "warranty_expiry", "last_maintenance_date", "next_maintenance_date", "notes", "created_by", "created_at", "updated_at" FROM `fixed_assets`;--> statement-breakpoint
DROP TABLE `fixed_assets`;--> statement-breakpoint
ALTER TABLE `__new_fixed_assets` RENAME TO `fixed_assets`;--> statement-breakpoint
CREATE UNIQUE INDEX `fixed_assets_asset_code_unique` ON `fixed_assets` (`asset_code`);--> statement-breakpoint
CREATE TABLE `__new_grades` (
	`id` text PRIMARY KEY NOT NULL,
	`student_id` text NOT NULL,
	`assignment_id` text NOT NULL,
	`subject_id` text NOT NULL,
	`score` text,
	`grade` text,
	`feedback` text,
	`submitted_by` text NOT NULL,
	`sync_status` text DEFAULT 'synced',
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`assignment_id`) REFERENCES `assignments`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`subject_id`) REFERENCES `subjects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`submitted_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_grades`("id", "student_id", "assignment_id", "subject_id", "score", "grade", "feedback", "submitted_by", "sync_status", "created_at", "updated_at") SELECT "id", "student_id", "assignment_id", "subject_id", "score", "grade", "feedback", "submitted_by", "sync_status", "created_at", "updated_at" FROM `grades`;--> statement-breakpoint
DROP TABLE `grades`;--> statement-breakpoint
ALTER TABLE `__new_grades` RENAME TO `grades`;--> statement-breakpoint
CREATE TABLE `__new_import_logs` (
	`id` text PRIMARY KEY NOT NULL,
	`file_name` text NOT NULL,
	`import_type` text NOT NULL,
	`total_records` integer,
	`successful_records` integer DEFAULT 0,
	`failed_records` integer DEFAULT 0,
	`errors` text,
	`imported_by` text NOT NULL,
	`status` text DEFAULT 'pending',
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	FOREIGN KEY (`imported_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_import_logs`("id", "file_name", "import_type", "total_records", "successful_records", "failed_records", "errors", "imported_by", "status", "created_at", "updated_at") SELECT "id", "file_name", "import_type", "total_records", "successful_records", "failed_records", "errors", "imported_by", "status", "created_at", "updated_at" FROM `import_logs`;--> statement-breakpoint
DROP TABLE `import_logs`;--> statement-breakpoint
ALTER TABLE `__new_import_logs` RENAME TO `import_logs`;--> statement-breakpoint
CREATE TABLE `__new_inventory_items` (
	`id` text PRIMARY KEY NOT NULL,
	`item_code` text NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`category` text NOT NULL,
	`unit` text NOT NULL,
	`current_stock` integer DEFAULT 0,
	`min_stock_level` integer DEFAULT 0,
	`max_stock_level` integer,
	`unit_cost` text,
	`total_value` text DEFAULT '0',
	`location` text,
	`supplier` text,
	`condition` text DEFAULT 'good',
	`status` text DEFAULT 'active',
	`restocked_date` integer,
	`notes` text,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.209Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.209Z"',
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_inventory_items`("id", "item_code", "name", "description", "category", "unit", "current_stock", "min_stock_level", "max_stock_level", "unit_cost", "total_value", "location", "supplier", "condition", "status", "restocked_date", "notes", "created_by", "created_at", "updated_at") SELECT "id", "item_code", "name", "description", "category", "unit", "current_stock", "min_stock_level", "max_stock_level", "unit_cost", "total_value", "location", "supplier", "condition", "status", "restocked_date", "notes", "created_by", "created_at", "updated_at" FROM `inventory_items`;--> statement-breakpoint
DROP TABLE `inventory_items`;--> statement-breakpoint
ALTER TABLE `__new_inventory_items` RENAME TO `inventory_items`;--> statement-breakpoint
CREATE UNIQUE INDEX `inventory_items_item_code_unique` ON `inventory_items` (`item_code`);--> statement-breakpoint
CREATE TABLE `__new_message_templates` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`message_type` text NOT NULL,
	`subject` text,
	`content` text NOT NULL,
	`variables` text,
	`is_active` integer DEFAULT true,
	`usage_count` integer DEFAULT 0,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_message_templates`("id", "name", "category", "message_type", "subject", "content", "variables", "is_active", "usage_count", "created_by", "created_at", "updated_at") SELECT "id", "name", "category", "message_type", "subject", "content", "variables", "is_active", "usage_count", "created_by", "created_at", "updated_at" FROM `message_templates`;--> statement-breakpoint
DROP TABLE `message_templates`;--> statement-breakpoint
ALTER TABLE `__new_message_templates` RENAME TO `message_templates`;--> statement-breakpoint
CREATE TABLE `__new_messages` (
	`id` text PRIMARY KEY NOT NULL,
	`template_id` text,
	`message_type` text NOT NULL,
	`recipient_type` text NOT NULL,
	`recipients` text NOT NULL,
	`subject` text,
	`content` text NOT NULL,
	`status` text DEFAULT 'pending',
	`sent_at` integer,
	`delivered_at` integer,
	`failure_reason` text,
	`cost` text DEFAULT '0',
	`reference_id` text,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	FOREIGN KEY (`template_id`) REFERENCES `message_templates`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_messages`("id", "template_id", "message_type", "recipient_type", "recipients", "subject", "content", "status", "sent_at", "delivered_at", "failure_reason", "cost", "reference_id", "created_by", "created_at", "updated_at") SELECT "id", "template_id", "message_type", "recipient_type", "recipients", "subject", "content", "status", "sent_at", "delivered_at", "failure_reason", "cost", "reference_id", "created_by", "created_at", "updated_at" FROM `messages`;--> statement-breakpoint
DROP TABLE `messages`;--> statement-breakpoint
ALTER TABLE `__new_messages` RENAME TO `messages`;--> statement-breakpoint
CREATE TABLE `__new_notifications` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text NOT NULL,
	`student_id` text NOT NULL,
	`type` text NOT NULL,
	`title` text NOT NULL,
	`message` text NOT NULL,
	`related_id` text,
	`read` integer DEFAULT false,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	FOREIGN KEY (`parent_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_notifications`("id", "parent_id", "student_id", "type", "title", "message", "related_id", "read", "created_by", "created_at", "updated_at") SELECT "id", "parent_id", "student_id", "type", "title", "message", "related_id", "read", "created_by", "created_at", "updated_at" FROM `notifications`;--> statement-breakpoint
DROP TABLE `notifications`;--> statement-breakpoint
ALTER TABLE `__new_notifications` RENAME TO `notifications`;--> statement-breakpoint
CREATE TABLE `__new_payroll` (
	`id` text PRIMARY KEY NOT NULL,
	`staff_id` text NOT NULL,
	`pay_period` text NOT NULL,
	`basic_salary` text NOT NULL,
	`allowances` text DEFAULT '0',
	`deductions` text DEFAULT '0',
	`overtime` text DEFAULT '0',
	`bonus` text DEFAULT '0',
	`gross_pay` text NOT NULL,
	`net_pay` text NOT NULL,
	`pay_date` integer NOT NULL,
	`payment_method` text,
	`bank_account` text,
	`status` text DEFAULT 'pending',
	`payslip_number` text,
	`notes` text,
	`approved_by` text,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	FOREIGN KEY (`staff_id`) REFERENCES `teachers`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`approved_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_payroll`("id", "staff_id", "pay_period", "basic_salary", "allowances", "deductions", "overtime", "bonus", "gross_pay", "net_pay", "pay_date", "payment_method", "bank_account", "status", "payslip_number", "notes", "approved_by", "created_by", "created_at", "updated_at") SELECT "id", "staff_id", "pay_period", "basic_salary", "allowances", "deductions", "overtime", "bonus", "gross_pay", "net_pay", "pay_date", "payment_method", "bank_account", "status", "payslip_number", "notes", "approved_by", "created_by", "created_at", "updated_at" FROM `payroll`;--> statement-breakpoint
DROP TABLE `payroll`;--> statement-breakpoint
ALTER TABLE `__new_payroll` RENAME TO `payroll`;--> statement-breakpoint
CREATE TABLE `__new_procurement_requests` (
	`id` text PRIMARY KEY NOT NULL,
	`request_number` text NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`category` text NOT NULL,
	`priority` text DEFAULT 'medium',
	`requested_by` text NOT NULL,
	`department` text,
	`estimated_cost` text,
	`actual_cost` text,
	`quantity` integer,
	`unit` text,
	`justification` text,
	`status` text DEFAULT 'pending',
	`requested_date` integer NOT NULL,
	`approval_date` integer,
	`approved_by` text,
	`order_date` integer,
	`expected_delivery_date` integer,
	`received_date` integer,
	`supplier` text,
	`notes` text,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.209Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.209Z"',
	FOREIGN KEY (`requested_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`approved_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_procurement_requests`("id", "request_number", "title", "description", "category", "priority", "requested_by", "department", "estimated_cost", "actual_cost", "quantity", "unit", "justification", "status", "requested_date", "approval_date", "approved_by", "order_date", "expected_delivery_date", "received_date", "supplier", "notes", "created_at", "updated_at") SELECT "id", "request_number", "title", "description", "category", "priority", "requested_by", "department", "estimated_cost", "actual_cost", "quantity", "unit", "justification", "status", "requested_date", "approval_date", "approved_by", "order_date", "expected_delivery_date", "received_date", "supplier", "notes", "created_at", "updated_at" FROM `procurement_requests`;--> statement-breakpoint
DROP TABLE `procurement_requests`;--> statement-breakpoint
ALTER TABLE `__new_procurement_requests` RENAME TO `procurement_requests`;--> statement-breakpoint
CREATE UNIQUE INDEX `procurement_requests_request_number_unique` ON `procurement_requests` (`request_number`);--> statement-breakpoint
CREATE TABLE `__new_report_card_templates` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`level` text NOT NULL,
	`subjects` text NOT NULL,
	`grading_system` text NOT NULL,
	`branding` text,
	`is_active` integer DEFAULT true,
	`usage_count` integer DEFAULT 0,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.209Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.209Z"',
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_report_card_templates`("id", "name", "level", "subjects", "grading_system", "branding", "is_active", "usage_count", "created_by", "created_at", "updated_at") SELECT "id", "name", "level", "subjects", "grading_system", "branding", "is_active", "usage_count", "created_by", "created_at", "updated_at" FROM `report_card_templates`;--> statement-breakpoint
DROP TABLE `report_card_templates`;--> statement-breakpoint
ALTER TABLE `__new_report_card_templates` RENAME TO `report_card_templates`;--> statement-breakpoint
CREATE TABLE `__new_reports` (
	`id` text PRIMARY KEY NOT NULL,
	`student_id` text NOT NULL,
	`report_type` text NOT NULL,
	`generated_by` text NOT NULL,
	`overall_performance` text,
	`sync_status` text DEFAULT 'synced',
	`summary` text,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`generated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_reports`("id", "student_id", "report_type", "generated_by", "overall_performance", "sync_status", "summary", "created_at", "updated_at") SELECT "id", "student_id", "report_type", "generated_by", "overall_performance", "sync_status", "summary", "created_at", "updated_at" FROM `reports`;--> statement-breakpoint
DROP TABLE `reports`;--> statement-breakpoint
ALTER TABLE `__new_reports` RENAME TO `reports`;--> statement-breakpoint
CREATE TABLE `__new_school_information` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`address` text NOT NULL,
	`phone` text NOT NULL,
	`email` text NOT NULL,
	`website` text,
	`motto` text,
	`vision` text,
	`mission` text,
	`logo` text,
	`principal_signature` text,
	`established_date` integer,
	`school_type` text,
	`education_level` text,
	`registration_number` text,
	`accreditation` text,
	`is_active` integer DEFAULT true,
	`updated_by` text,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.209Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.209Z"',
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_school_information`("id", "name", "address", "phone", "email", "website", "motto", "vision", "mission", "logo", "principal_signature", "established_date", "school_type", "education_level", "registration_number", "accreditation", "is_active", "updated_by", "created_at", "updated_at") SELECT "id", "name", "address", "phone", "email", "website", "motto", "vision", "mission", "logo", "principal_signature", "established_date", "school_type", "education_level", "registration_number", "accreditation", "is_active", "updated_by", "created_at", "updated_at" FROM `school_information`;--> statement-breakpoint
DROP TABLE `school_information`;--> statement-breakpoint
ALTER TABLE `__new_school_information` RENAME TO `school_information`;--> statement-breakpoint
CREATE TABLE `__new_staff_attendance` (
	`id` text PRIMARY KEY NOT NULL,
	`staff_id` text NOT NULL,
	`date` integer NOT NULL,
	`clock_in` integer,
	`clock_out` integer,
	`status` text NOT NULL,
	`work_hours` text,
	`overtime_hours` text DEFAULT '0',
	`notes` text,
	`marked_by` text NOT NULL,
	`sync_status` text DEFAULT 'synced',
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.208Z"',
	FOREIGN KEY (`staff_id`) REFERENCES `teachers`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`marked_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_staff_attendance`("id", "staff_id", "date", "clock_in", "clock_out", "status", "work_hours", "overtime_hours", "notes", "marked_by", "sync_status", "created_at", "updated_at") SELECT "id", "staff_id", "date", "clock_in", "clock_out", "status", "work_hours", "overtime_hours", "notes", "marked_by", "sync_status", "created_at", "updated_at" FROM `staff_attendance`;--> statement-breakpoint
DROP TABLE `staff_attendance`;--> statement-breakpoint
ALTER TABLE `__new_staff_attendance` RENAME TO `staff_attendance`;--> statement-breakpoint
CREATE TABLE `__new_students` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`reg_no` text NOT NULL,
	`first_name` text NOT NULL,
	`last_name` text NOT NULL,
	`date_of_birth` integer,
	`gender` text,
	`class_level` text NOT NULL,
	`class` text,
	`level` text,
	`section` text,
	`status` text DEFAULT 'active',
	`parent_id` text,
	`profile_image` text,
	`qr_code` text,
	`sync_status` text DEFAULT 'synced',
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.206Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.206Z"',
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_students`("id", "user_id", "reg_no", "first_name", "last_name", "date_of_birth", "gender", "class_level", "class", "level", "section", "status", "parent_id", "profile_image", "qr_code", "sync_status", "created_at", "updated_at") SELECT "id", "user_id", "reg_no", "first_name", "last_name", "date_of_birth", "gender", "class_level", "class", "level", "section", "status", "parent_id", "profile_image", "qr_code", "sync_status", "created_at", "updated_at" FROM `students`;--> statement-breakpoint
DROP TABLE `students`;--> statement-breakpoint
ALTER TABLE `__new_students` RENAME TO `students`;--> statement-breakpoint
CREATE UNIQUE INDEX `students_user_id_unique` ON `students` (`user_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `students_reg_no_unique` ON `students` (`reg_no`);--> statement-breakpoint
CREATE TABLE `__new_subjects` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`code` text NOT NULL,
	`description` text,
	`category` text DEFAULT 'core',
	`max_score` integer DEFAULT 100,
	`level` text,
	`teacher_id` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	FOREIGN KEY (`teacher_id`) REFERENCES `teachers`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_subjects`("id", "name", "code", "description", "category", "max_score", "level", "teacher_id", "created_at", "updated_at") SELECT "id", "name", "code", "description", "category", "max_score", "level", "teacher_id", "created_at", "updated_at" FROM `subjects`;--> statement-breakpoint
DROP TABLE `subjects`;--> statement-breakpoint
ALTER TABLE `__new_subjects` RENAME TO `subjects`;--> statement-breakpoint
CREATE UNIQUE INDEX `subjects_code_unique` ON `subjects` (`code`);--> statement-breakpoint
CREATE TABLE `__new_teachers` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`teacher_id` text NOT NULL,
	`firtsName` text,
	`lastName` text,
	`email` text,
	`phone` text,
	`subject` text,
	`department` text,
	`specialization` text,
	`status` text DEFAULT 'active',
	`sync_status` text DEFAULT 'synced',
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.207Z"',
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_teachers`("id", "user_id", "teacher_id", "firtsName", "lastName", "email", "phone", "subject", "department", "specialization", "status", "sync_status", "created_at", "updated_at") SELECT "id", "user_id", "teacher_id", "firtsName", "lastName", "email", "phone", "subject", "department", "specialization", "status", "sync_status", "created_at", "updated_at" FROM `teachers`;--> statement-breakpoint
DROP TABLE `teachers`;--> statement-breakpoint
ALTER TABLE `__new_teachers` RENAME TO `teachers`;--> statement-breakpoint
CREATE UNIQUE INDEX `teachers_teacher_id_unique` ON `teachers` (`teacher_id`);--> statement-breakpoint
CREATE TABLE `__new_users` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`password` text NOT NULL,
	`first_name` text NOT NULL,
	`last_name` text NOT NULL,
	`role` text NOT NULL,
	`profile_image` text,
	`phone` text,
	`occupation` text,
	`sync_status` text DEFAULT 'synced',
	`created_at` integer DEFAULT '"2026-05-24T00:16:52.205Z"',
	`updated_at` integer DEFAULT '"2026-05-24T00:16:52.205Z"'
);
--> statement-breakpoint
INSERT INTO `__new_users`("id", "email", "password", "first_name", "last_name", "role", "profile_image", "phone", "occupation", "sync_status", "created_at", "updated_at") SELECT "id", "email", "password", "first_name", "last_name", "role", "profile_image", "phone", "occupation", "sync_status", "created_at", "updated_at" FROM `users`;--> statement-breakpoint
DROP TABLE `users`;--> statement-breakpoint
ALTER TABLE `__new_users` RENAME TO `users`;--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_idx` ON `users` (`email`);