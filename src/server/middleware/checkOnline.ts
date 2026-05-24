import { Request, Response, NextFunction } from "express";

/**
 * Online/Offline Detection Middleware
 * 
 * This middleware checks if the application is online and sets a flag
 * on the request object. It can be used to conditionally handle
 * requests differently based on connectivity status.
 * 
 * Features:
 * - Checks navigator.onLine for client-side requests
 * - Sets req.isOnline flag for downstream handlers
 * - Adds X-Online-Status header to responses
 * - Logs connectivity changes
 */

interface OnlineRequest extends Request {
  isOnline?: boolean;
}

/**
 * Middleware to check online/offline status
 * Sets req.isOnline flag and adds appropriate headers
 */
export function checkOnline(req: OnlineRequest, res: Response, next: NextFunction) {
  // Check if the request has online status from client
  const clientOnlineStatus = req.headers["x-online-status"];
  
  if (clientOnlineStatus === "true") {
    req.isOnline = true;
  } else if (clientOnlineStatus === "false") {
    req.isOnline = false;
  } else {
    // Default to true for server-side processing
    // In a real implementation, you might ping an external service
    req.isOnline = true;
  }

  // Add online status to response headers
  res.setHeader("X-Online-Status", req.isOnline ? "true" : "false");

  // Log connectivity for debugging
  if (!req.isOnline) {
    console.log(`[Middleware] Request processed in offline mode: ${req.method} ${req.path}`);
  }

  next();
}

/**
 * Middleware to require online connectivity
 * Returns 503 Service Unavailable if offline
 */
export function requireOnline(req: OnlineRequest, res: Response, next: NextFunction) {
  if (!req.isOnline) {
    return res.status(503).json({
      message: "Service unavailable - offline mode",
      offline: true,
    });
  }
  next();
}

/**
 * Middleware to allow offline operations
 * Sets req.offline flag for handlers that need to know
 * they should queue operations instead of executing immediately
 */
export function allowOffline(req: OnlineRequest, res: Response, next: NextFunction) {
  req.isOnline = req.headers["x-online-status"] !== "false";
  (req as any).offline = !req.isOnline;
  next();
}
