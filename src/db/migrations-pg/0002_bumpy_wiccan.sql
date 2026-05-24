ALTER TABLE "achievements" ADD COLUMN "sync_status" text DEFAULT 'synced';--> statement-breakpoint
ALTER TABLE "assignments" ADD COLUMN "sync_status" text DEFAULT 'synced';--> statement-breakpoint
ALTER TABLE "attendance" ADD COLUMN "sync_status" text DEFAULT 'synced';--> statement-breakpoint
ALTER TABLE "fee_payments" ADD COLUMN "sync_status" text DEFAULT 'synced';--> statement-breakpoint
ALTER TABLE "grades" ADD COLUMN "sync_status" text DEFAULT 'synced';--> statement-breakpoint
ALTER TABLE "reports" ADD COLUMN "sync_status" text DEFAULT 'synced';--> statement-breakpoint
ALTER TABLE "staff_attendance" ADD COLUMN "sync_status" text DEFAULT 'synced';--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "class" varchar(50);--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "level" varchar(50);--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "status" varchar(20) DEFAULT 'active';--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "sync_status" text DEFAULT 'synced';--> statement-breakpoint
ALTER TABLE "subjects" ADD COLUMN "category" varchar(50) DEFAULT 'core';--> statement-breakpoint
ALTER TABLE "subjects" ADD COLUMN "max_score" integer DEFAULT 100;--> statement-breakpoint
ALTER TABLE "subjects" ADD COLUMN "level" text;--> statement-breakpoint
ALTER TABLE "teachers" ADD COLUMN "firtsName" varchar(20);--> statement-breakpoint
ALTER TABLE "teachers" ADD COLUMN "lastName" varchar(20);--> statement-breakpoint
ALTER TABLE "teachers" ADD COLUMN "email" varchar(255);--> statement-breakpoint
ALTER TABLE "teachers" ADD COLUMN "phone" varchar(20);--> statement-breakpoint
ALTER TABLE "teachers" ADD COLUMN "subject" varchar(100);--> statement-breakpoint
ALTER TABLE "teachers" ADD COLUMN "status" varchar(20) DEFAULT 'active';--> statement-breakpoint
ALTER TABLE "teachers" ADD COLUMN "sync_status" text DEFAULT 'synced';--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "sync_status" text DEFAULT 'synced';