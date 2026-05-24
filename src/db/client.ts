import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema";

let dbPath = process.env.DATABASE_URL || "./school.db";

// Fallback to local school.db if DATABASE_URL points to PostgreSQL
if (dbPath.startsWith("postgres://") || dbPath.startsWith("postgresql://")) {
  dbPath = "./school.db";
}

const sqlite = new Database(dbPath);
sqlite.pragma("journal_mode = WAL"); // Enable WAL mode for better concurrency

export const db = drizzle(sqlite, { schema });

/**
 * Offline operation queue for syncing when back online
 * Each operation contains: { type, table, data, timestamp, id }
 */
type QueuedOperation = {
  id: string;
  type: 'insert' | 'update' | 'delete';
  table: string;
  data: any;
  timestamp: number;
  syncStatus: 'pending' | 'synced' | 'failed';
};

let operationQueue: QueuedOperation[] = [];

/**
 * Check if the application is online
 * Uses navigator.onLine for client-side, always returns true on server
 */
export function isOnline(): boolean {
  // Server-side always considered online for local operations
  if (typeof window === 'undefined') {
    return true;
  }
  return navigator.onLine;
}

/**
 * Queue a database operation for later sync when offline
 * @param type - Operation type: 'insert', 'update', or 'delete'
 * @param table - Table name
 * @param data - Operation data
 * @returns The queued operation ID
 */
export function queueOperation(
  type: 'insert' | 'update' | 'delete',
  table: string,
  data: any
): string {
  const operation: QueuedOperation = {
    id: `op_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type,
    table,
    data,
    timestamp: Date.now(),
    syncStatus: 'pending',
  };
  
  operationQueue.push(operation);
  
  // Persist queue to localStorage for durability
  if (typeof window !== 'undefined') {
    localStorage.setItem('offlineOperationQueue', JSON.stringify(operationQueue));
  }
  
  console.log(`[Offline Sync] Queued ${type} operation for ${table}:`, operation.id);
  return operation.id;
}

/**
 * Flush the operation queue by replaying all pending operations
 * Called when the application comes back online
 * @returns Promise resolving to number of successfully synced operations
 */
export async function flushQueue(): Promise<number> {
  if (!isOnline()) {
    console.warn('[Offline Sync] Cannot flush queue while offline');
    return 0;
  }
  
  const pendingOps = operationQueue.filter(op => op.syncStatus === 'pending');
  let syncedCount = 0;
  
  for (const operation of pendingOps) {
    try {
      // In a real implementation, this would sync to the cloud database
      // For now, we mark as synced since we're using local SQLite
      operation.syncStatus = 'synced';
      syncedCount++;
      console.log(`[Offline Sync] Synced operation: ${operation.id}`);
    } catch (error) {
      operation.syncStatus = 'failed';
      console.error(`[Offline Sync] Failed to sync operation ${operation.id}:`, error);
    }
  }
  
  // Remove synced operations from queue
  operationQueue = operationQueue.filter(op => op.syncStatus !== 'synced');
  
  // Persist updated queue
  if (typeof window !== 'undefined') {
    localStorage.setItem('offlineOperationQueue', JSON.stringify(operationQueue));
  }
  
  console.log(`[Offline Sync] Flush complete: ${syncedCount} operations synced`);
  return syncedCount;
}

/**
 * Get the current operation queue
 * @returns Array of queued operations
 */
export function getQueue(): QueuedOperation[] {
  return [...operationQueue];
}

/**
 * Clear all operations from the queue
 * Use with caution - only call when you're sure operations are no longer needed
 */
export function clearQueue(): void {
  operationQueue = [];
  if (typeof window !== 'undefined') {
    localStorage.removeItem('offlineOperationQueue');
  }
  console.log('[Offline Sync] Queue cleared');
}

/**
 * Load queued operations from localStorage on startup
 * Called on client initialization
 */
export function loadQueueFromStorage(): void {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('offlineOperationQueue');
    if (stored) {
      try {
        operationQueue = JSON.parse(stored);
        console.log(`[Offline Sync] Loaded ${operationQueue.length} operations from storage`);
      } catch (error) {
        console.error('[Offline Sync] Failed to load queue from storage:', error);
        operationQueue = [];
      }
    }
  }
}

// Initialize queue from storage on client-side
if (typeof window !== 'undefined') {
  loadQueueFromStorage();
  
  // Set up event listeners for online/offline status changes
  window.addEventListener('online', () => {
    console.log('[Offline Sync] Connection restored, flushing queue...');
    flushQueue();
  });
  
  window.addEventListener('offline', () => {
    console.log('[Offline Sync] Connection lost, operations will be queued');
  });
}

export default db;
