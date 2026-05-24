CREATE TABLE `academic_records` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.304Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.304Z"',
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`submitted_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`approved_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `achievements` (
	`id` text PRIMARY KEY NOT NULL,
	`student_id` text NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`category` text NOT NULL,
	`points` integer DEFAULT 0,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `admins` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`admin_code` text NOT NULL,
	`department` text,
	`position` text,
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.301Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.301Z"',
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `admins_admin_code_unique` ON `admins` (`admin_code`);--> statement-breakpoint
CREATE TABLE `assignments` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`subject_id` text NOT NULL,
	`due_date` integer,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	FOREIGN KEY (`subject_id`) REFERENCES `subjects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `attendance` (
	`id` text PRIMARY KEY NOT NULL,
	`student_id` text NOT NULL,
	`class_id` text NOT NULL,
	`date` integer NOT NULL,
	`status` text NOT NULL,
	`marked_by` text NOT NULL,
	`notes` text,
	`qr_scanned` integer DEFAULT false,
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`marked_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `budget` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `budget_expenses` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	FOREIGN KEY (`budget_id`) REFERENCES `budget`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`approved_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `class_enrollments` (
	`class_id` text NOT NULL,
	`student_id` text NOT NULL,
	`enrolled_at` integer DEFAULT '"2026-05-21T21:45:53.301Z"',
	PRIMARY KEY(`class_id`, `student_id`),
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `classes` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`level` text NOT NULL,
	`section` text,
	`teacher_id` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.301Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.301Z"',
	FOREIGN KEY (`teacher_id`) REFERENCES `teachers`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `fee_payments` (
	`id` text PRIMARY KEY NOT NULL,
	`student_id` text NOT NULL,
	`class_id` text,
	`total_fee` text NOT NULL,
	`amount_paid` text DEFAULT '0',
	`balance` text DEFAULT '0',
	`payment_status` text DEFAULT 'pending',
	`payment_date` integer,
	`due_date` integer NOT NULL,
	`payment_method` text,
	`receipt_number` text,
	`notes` text,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`class_id`) REFERENCES `classes`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `fixed_assets` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `fixed_assets_asset_code_unique` ON `fixed_assets` (`asset_code`);--> statement-breakpoint
CREATE TABLE `grades` (
	`id` text PRIMARY KEY NOT NULL,
	`student_id` text NOT NULL,
	`assignment_id` text NOT NULL,
	`subject_id` text NOT NULL,
	`score` text,
	`grade` text,
	`feedback` text,
	`submitted_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`assignment_id`) REFERENCES `assignments`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`subject_id`) REFERENCES `subjects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`submitted_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `import_logs` (
	`id` text PRIMARY KEY NOT NULL,
	`file_name` text NOT NULL,
	`import_type` text NOT NULL,
	`total_records` integer,
	`successful_records` integer DEFAULT 0,
	`failed_records` integer DEFAULT 0,
	`errors` text,
	`imported_by` text NOT NULL,
	`status` text DEFAULT 'pending',
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	FOREIGN KEY (`imported_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `inventory_items` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `inventory_items_item_code_unique` ON `inventory_items` (`item_code`);--> statement-breakpoint
CREATE TABLE `message_templates` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `messages` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	FOREIGN KEY (`template_id`) REFERENCES `message_templates`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text NOT NULL,
	`student_id` text NOT NULL,
	`type` text NOT NULL,
	`title` text NOT NULL,
	`message` text NOT NULL,
	`related_id` text,
	`read` integer DEFAULT false,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	FOREIGN KEY (`parent_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `parent_students` (
	`parent_id` text NOT NULL,
	`student_id` text NOT NULL,
	`relationship` text NOT NULL,
	PRIMARY KEY(`parent_id`, `student_id`),
	FOREIGN KEY (`parent_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `payroll` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	FOREIGN KEY (`staff_id`) REFERENCES `teachers`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`approved_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `procurement_requests` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.304Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.304Z"',
	FOREIGN KEY (`requested_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`approved_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `procurement_requests_request_number_unique` ON `procurement_requests` (`request_number`);--> statement-breakpoint
CREATE TABLE `report_card_templates` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`level` text NOT NULL,
	`subjects` text NOT NULL,
	`grading_system` text NOT NULL,
	`branding` text,
	`is_active` integer DEFAULT true,
	`usage_count` integer DEFAULT 0,
	`created_by` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.304Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.304Z"',
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `reports` (
	`id` text PRIMARY KEY NOT NULL,
	`student_id` text NOT NULL,
	`report_type` text NOT NULL,
	`generated_by` text NOT NULL,
	`overall_performance` text,
	`summary` text,
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.302Z"',
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`generated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `school_information` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.304Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.304Z"',
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `staff_attendance` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.303Z"',
	FOREIGN KEY (`staff_id`) REFERENCES `teachers`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`marked_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `students` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.301Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.301Z"',
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `students_user_id_unique` ON `students` (`user_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `students_reg_no_unique` ON `students` (`reg_no`);--> statement-breakpoint
CREATE TABLE `subjects` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`code` text NOT NULL,
	`description` text,
	`category` text DEFAULT 'core',
	`max_score` integer DEFAULT 100,
	`level` text,
	`teacher_id` text NOT NULL,
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.301Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.301Z"',
	FOREIGN KEY (`teacher_id`) REFERENCES `teachers`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `subjects_code_unique` ON `subjects` (`code`);--> statement-breakpoint
CREATE TABLE `teachers` (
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
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.301Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.301Z"',
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `teachers_teacher_id_unique` ON `teachers` (`teacher_id`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`password` text NOT NULL,
	`first_name` text NOT NULL,
	`last_name` text NOT NULL,
	`role` text NOT NULL,
	`profile_image` text,
	`phone` text,
	`occupation` text,
	`created_at` integer DEFAULT '"2026-05-21T21:45:53.300Z"',
	`updated_at` integer DEFAULT '"2026-05-21T21:45:53.300Z"'
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_idx` ON `users` (`email`);