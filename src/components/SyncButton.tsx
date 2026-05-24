import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  CloudUpload, 
  CloudDownload, 
  RefreshCw, 
  CheckCircle, 
  AlertCircle,
  Loader2 
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { 
  pushToCloud, 
  pullFromCloud, 
  getSyncStats, 
  SYNC_MODULES 
} from "@/db/offlineSync";

/**
 * SyncButton Component
 * 
 * Provides manual push/pull controls for offline data synchronization.
 * Displays sync status and allows users to manually trigger sync operations.
 * 
 * Features:
 * - Push queued operations to cloud
 * - Pull latest data from cloud
 * - Display sync statistics
 * - Visual feedback for sync operations
 * - Module-specific sync support
 */

interface SyncButtonProps {
  /**
   * Module name for module-specific sync
   * If not provided, syncs all modules
   */
  module?: "attendance" | "reports" | "feePayments" | "grades" | "assignments" | "students" | "teachers" | "achievements" | "staffAttendance";
  
  /**
   * Variant for button styling
   */
  variant?: "default" | "outline" | "ghost";
  
  /**
   * Size for button styling
   */
  size?: "default" | "sm" | "lg";
  
  /**
   * Additional CSS classes
   */
  className?: string;
}

export function SyncButton({ 
  module, 
  variant = "outline", 
  size = "sm", 
  className 
}: SyncButtonProps) {
  const [isPushing, setIsPushing] = useState(false);
  const [isPulling, setIsPulling] = useState(false);
  const [syncStats, setSyncStats] = useState<{
    pending: number;
    synced: number;
    conflicted: number;
    failed: number;
  }>({
    pending: 0,
    synced: 0,
    conflicted: 0,
    failed: 0
  });
  const [showDetails, setShowDetails] = useState(false);

  // Refresh sync stats when component mounts or module changes
  useState(() => {
    const refreshStats = () => {
      if (module) {
        setSyncStats(getSyncStats(module));
      }
    };
    
    refreshStats();
    const interval = setInterval(refreshStats, 5000);
    
    return () => clearInterval(interval);
  });

  const handlePush = async () => {
    setIsPushing(true);
    try {
      const result = await pushToCloud(module);
      
      if (result.success) {
        toast.success("Sync completed", {
          description: `${result.operationsProcessed} operations synced to cloud`,
        });
        
        // Refresh stats
        if (module) {
          setSyncStats(getSyncStats(module));
        }
      } else {
        toast.error("Sync failed", {
          description: result.errors.join(", "),
        });
      }
    } catch (error) {
      toast.error("Sync error", {
        description: "Failed to sync with cloud",
      });
    } finally {
      setIsPushing(false);
    }
  };

  const handlePull = async () => {
    setIsPulling(true);
    try {
      const result = await pullFromCloud(module);
      
      if (result.success) {
        toast.success("Data updated", {
          description: `${result.operationsProcessed} modules updated from cloud`,
        });
        
        // Refresh stats
        if (module) {
          setSyncStats(getSyncStats(module));
        }
      } else {
        toast.error("Pull failed", {
          description: result.errors.join(", "),
        });
      }
    } catch (error) {
      toast.error("Pull error", {
        description: "Failed to pull from cloud",
      });
    } finally {
      setIsPulling(false);
    }
  };

  const hasPendingOperations = syncStats.pending > 0;
  const hasConflicts = syncStats.conflicted > 0;
  const hasFailed = syncStats.failed > 0;

  const moduleConfig = module ? SYNC_MODULES[module] : null;
  const moduleName = moduleConfig ? moduleConfig.tableName : "All Modules";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {/* Push Button */}
      <Button
        variant={variant}
        size={size}
        onClick={handlePush}
        disabled={isPushing || isPulling}
        className={cn(
          "relative overflow-hidden",
          hasPendingOperations && "border-amber-500"
        )}
      >
        {isPushing ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            <CloudUpload className="h-4 w-4 mr-2" />
            Push
          </>
        )}
        {hasPendingOperations && (
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-amber-500 rounded-full" />
        )}
      </Button>

      {/* Pull Button */}
      <Button
        variant={variant}
        size={size}
        onClick={handlePull}
        disabled={isPulling || isPushing}
      >
        {isPulling ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            <CloudDownload className="h-4 w-4 mr-2" />
            Pull
          </>
        )}
      </Button>

      {/* Status Indicator */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setShowDetails(!showDetails)}
        className={cn(
          "h-8 w-8",
          hasConflicts && "text-red-500",
          hasFailed && "text-amber-500"
        )}
      >
        {hasConflicts ? (
          <AlertCircle className="h-4 w-4" />
        ) : hasFailed ? (
          <AlertCircle className="h-4 w-4" />
        ) : hasPendingOperations ? (
          <RefreshCw className="h-4 w-4" />
        ) : (
          <CheckCircle className="h-4 w-4" />
        )}
      </Button>

      {/* Details Popover */}
      {showDetails && (
        <div className="absolute top-full right-0 mt-2 p-3 bg-white rounded-lg shadow-lg border z-50 min-w-[200px]">
          <div className="text-sm font-medium mb-2">{moduleName} Sync Status</div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span>Pending:</span>
              <span className="font-medium">{syncStats.pending}</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Synced:</span>
              <span className="font-medium">{syncStats.synced}</span>
            </div>
            {hasConflicts && (
              <div className="flex justify-between text-red-600">
                <span>Conflicts:</span>
                <span className="font-medium">{syncStats.conflicted}</span>
              </div>
            )}
            {hasFailed && (
              <div className="flex justify-between text-amber-600">
                <span>Failed:</span>
                <span className="font-medium">{syncStats.failed}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
