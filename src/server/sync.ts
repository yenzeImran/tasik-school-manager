import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { db as localDb } from "../db/client";
import * as sqliteSchema from "../db/schema";
import * as pgSchema from "../db/schema-pg";
import { getTableColumns, sql } from "drizzle-orm";

let cloudDb: any = null;
let isSyncing = false;

// Check and initialize Cloud DB connection
function getCloudDb() {
  if (cloudDb) return cloudDb;
  
  const cloudUrl = process.env.CLOUD_DATABASE_URL;
  if (!cloudUrl) {
    return null;
  }
  
  try {
    const client = postgres(cloudUrl, { max: 5 });
    cloudDb = drizzle(client, { schema: pgSchema });
    return cloudDb;
  } catch (err) {
    console.error("Failed to connect to cloud database:", err);
    return null;
  }
}

// Sync helper for a single table
async function syncTable(
  tableName: string,
  localTable: any,
  cloudTable: any,
  keyColumnName: string | string[]
) {
  const cDb = getCloudDb();
  if (!cDb) return;

  try {
    const localData = await localDb.select().from(localTable);
    if (localData.length === 0) return;

    const chunkSize = 50;
    for (let i = 0; i < localData.length; i += chunkSize) {
      const chunk = localData.slice(i, i + chunkSize);
      
      // format dates correctly for postgres (sqlite might return numbers/strings for timestamp mode)
      const formattedChunk = chunk.map(row => {
        const newRow = { ...row };
        for (const [key, val] of Object.entries(newRow)) {
          if (val instanceof Date) {
            // Already Date
          } else if (typeof val === 'number' && (
            key.endsWith('At') || 
            key.endsWith('Date') || 
            key === 'date' || 
            key === 'clockIn' || 
            key === 'clockOut' || 
            key === 'paymentDate' || 
            key === 'dueDate' || 
            key === 'expenseDate' || 
            key === 'requestedDate' || 
            key === 'approvalDate' || 
            key === 'orderDate' || 
            key === 'expectedDeliveryDate' || 
            key === 'receivedDate' || 
            key === 'establishedDate' || 
            key === 'sentAt' || 
            key === 'deliveredAt' || 
            key === 'warrantyExpiry' || 
            key === 'lastMaintenanceDate' || 
            key === 'nextMaintenanceDate' || 
            key === 'enrolledAt'
          )) {
            newRow[key] = new Date(val);
          }
        }
        return newRow;
      });

      if (Array.isArray(keyColumnName)) {
        // Composite key table (e.g. parentStudents, classEnrollments)
        await cDb.insert(cloudTable)
          .values(formattedChunk)
          .onConflictDoNothing();
      } else {
        // Single key table
        const columns = getTableColumns(cloudTable);
        const updateFields: any = {};
        for (const colName of Object.keys(columns)) {
          if (colName !== keyColumnName) {
            updateFields[colName] = sql`EXCLUDED.${sql.identifier(columns[colName].name)}`;
          }
        }

        await cDb.insert(cloudTable)
          .values(formattedChunk)
          .onConflictDoUpdate({
            target: columns[keyColumnName],
            set: updateFields,
          });
      }
    }
  } catch (error: any) {
    console.error(`Sync failed for table: ${tableName}. Error:`, error.message || error);
  }
}

// Run the synchronization process for all tables in topological order
export async function runSync() {
  if (isSyncing) return;
  
  const cDb = getCloudDb();
  if (!cDb) {
    return;
  }

  isSyncing = true;
  console.log("🔄 Starting database sync to cloud PostgreSQL...");
  
  try {
    // 1. users (no foreign keys)
    await syncTable("users", sqliteSchema.users, pgSchema.users, "id");
    
    // 2. teachers (depends on users)
    await syncTable("teachers", sqliteSchema.teachers, pgSchema.teachers, "id");
    
    // 3. admins (depends on users)
    await syncTable("admins", sqliteSchema.admins, pgSchema.admins, "id");
    
    // 4. students (depends on users)
    await syncTable("students", sqliteSchema.students, pgSchema.students, "id");
    
    // 5. parentStudents (depends on users, students)
    await syncTable("parent_students", sqliteSchema.parentStudents, pgSchema.parentStudents, ["parentId", "studentId"]);
    
    // 6. classes (depends on teachers)
    await syncTable("classes", sqliteSchema.classes, pgSchema.classes, "id");
    
    // 7. classEnrollments (depends on classes, students)
    await syncTable("class_enrollments", sqliteSchema.classEnrollments, pgSchema.classEnrollments, ["classId", "studentId"]);
    
    // 8. subjects (depends on teachers)
    await syncTable("subjects", sqliteSchema.subjects, pgSchema.subjects, "id");
    
    // 9. assignments (depends on subjects, users)
    await syncTable("assignments", sqliteSchema.assignments, pgSchema.assignments, "id");
    
    // 10. achievements (depends on students, users)
    await syncTable("achievements", sqliteSchema.achievements, pgSchema.achievements, "id");
    
    // 11. grades (depends on students, assignments, subjects, users)
    await syncTable("grades", sqliteSchema.grades, pgSchema.grades, "id");
    
    // 12. attendance (depends on students, classes, users)
    await syncTable("attendance", sqliteSchema.attendance, pgSchema.attendance, "id");
    
    // 13. notifications (depends on users, students)
    await syncTable("notifications", sqliteSchema.notifications, pgSchema.notifications, "id");
    
    // 14. reports (depends on students, users)
    await syncTable("reports", sqliteSchema.reports, pgSchema.reports, "id");
    
    // 15. importLogs (depends on users)
    await syncTable("import_logs", sqliteSchema.importLogs, pgSchema.importLogs, "id");
    
    // 16. feePayments (depends on students, classes, users)
    await syncTable("fee_payments", sqliteSchema.feePayments, pgSchema.feePayments, "id");
    
    // 17. budget (depends on users)
    await syncTable("budget", sqliteSchema.budget, pgSchema.budget, "id");
    
    // 18. budgetExpenses (depends on budget, users)
    await syncTable("budget_expenses", sqliteSchema.budgetExpenses, pgSchema.budgetExpenses, "id");
    
    // 19. staffAttendance (depends on teachers, users)
    await syncTable("staff_attendance", sqliteSchema.staffAttendance, pgSchema.staffAttendance, "id");
    
    // 20. payroll (depends on teachers, users)
    await syncTable("payroll", sqliteSchema.payroll, pgSchema.payroll, "id");
    
    // 21. messageTemplates (depends on users)
    await syncTable("message_templates", sqliteSchema.messageTemplates, pgSchema.messageTemplates, "id");
    
    // 22. messages (depends on messageTemplates, users)
    await syncTable("messages", sqliteSchema.messages, pgSchema.messages, "id");
    
    // 23. inventoryItems (depends on users)
    await syncTable("inventory_items", sqliteSchema.inventoryItems, pgSchema.inventoryItems, "id");
    
    // 24. fixedAssets (depends on users)
    await syncTable("fixed_assets", sqliteSchema.fixedAssets, pgSchema.fixedAssets, "id");
    
    // 25. procurementRequests (depends on users)
    await syncTable("procurement_requests", sqliteSchema.procurementRequests, pgSchema.procurementRequests, "id");
    
    // 26. academicRecords (depends on students, classes, users)
    await syncTable("academic_records", sqliteSchema.academicRecords, pgSchema.academicRecords, "id");
    
    // 27. reportCardTemplates (depends on users)
    await syncTable("report_card_templates", sqliteSchema.reportCardTemplates, pgSchema.reportCardTemplates, "id");
    
    // 28. schoolInformation (depends on users)
    await syncTable("school_information", sqliteSchema.schoolInformation, pgSchema.schoolInformation, "id");

    console.log("✅ Database sync to cloud completed successfully!");
  } catch (error: any) {
    console.error("❌ Cloud sync failed:", error.message || error);
  } finally {
    isSyncing = false;
  }
}

// Start periodic sync service
export function startSync(intervalMs = 30000) {
  if (!process.env.CLOUD_DATABASE_URL) {
    console.log("ℹ️ Cloud Sync is disabled. CLOUD_DATABASE_URL environment variable is not defined.");
    return;
  }
  
  console.log(`ℹ️ Cloud Sync is enabled. Syncing to cloud every ${intervalMs / 1000}s.`);
  
  // Run initial sync after a short delay
  setTimeout(() => {
    runSync();
  }, 5000);
  
  setInterval(() => {
    runSync();
  }, intervalMs);
}
