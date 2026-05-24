import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../../db/client";
import * as schema from "../../db/schema";
import { eq, and } from "drizzle-orm";

/**
 * Offline Authentication Route
 * 
 * This route provides authentication capabilities when the application is offline.
 * It validates credentials against the local SQLite database using bcrypt hashes.
 * 
 * SECURITY NOTE: This approach stores bcrypt hashes in the local SQLite database.
 * For production, consider:
 * - Using encrypted SQLite (sqlcipher) for the database file
 * - Implementing additional security measures like device binding
 * - Setting shorter token expiration for offline sessions
 */

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";
const OFFLINE_TOKEN_EXPIRY = "1h"; // Shorter expiry for offline sessions

/**
 * POST /api/auth/offline-login
 * 
 * Authenticate user against local SQLite database
 * Used as fallback when cloud authentication is unavailable
 */
export async function offlineLogin(req: Request, res: Response) {
  try {
    const { email, password, role } = req.body;

    // Validate required fields
    if (!email || !password || !role) {
      return res.status(400).json({ 
        message: "Email, password, and role are required",
        offline: true
      });
    }

    // Find user in local SQLite database
    const user = await db.query.users.findFirst({
      where: and(eq(schema.users.email, email), eq(schema.users.role, role)),
    });

    if (!user) {
      return res.status(401).json({ 
        message: "Invalid credentials",
        offline: true
      });
    }

    // Verify password using bcrypt
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ 
        message: "Invalid credentials",
        offline: true
      });
    }

    // Generate JWT token with shorter expiry for offline session
    const token = jwt.sign(
      { 
        id: user.id, 
        email: user.email, 
        role: user.role,
        offline: true // Mark as offline session
      },
      JWT_SECRET,
      { expiresIn: OFFLINE_TOKEN_EXPIRY }
    );

    // Return user data and token
    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        phone: user.phone,
        profileImage: user.profileImage,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      offline: true,
      message: "Authenticated in offline mode"
    });

  } catch (error) {
    console.error("[Offline Auth] Login error:", error);
    res.status(500).json({ 
      message: "Authentication failed",
      offline: true
    });
  }
}

/**
 * POST /api/auth/offline-verify
 * 
 * Verify an offline JWT token
 * Used to refresh sessions when coming back online
 */
export async function offlineVerify(req: Request, res: Response) {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ 
        message: "Token is required",
        offline: true
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, JWT_SECRET) as any;

    // Check if this is an offline token
    if (!decoded.offline) {
      return res.status(400).json({ 
        message: "Not an offline token",
        offline: false
      });
    }

    // Fetch fresh user data from local database
    const user = await db.query.users.findFirst({
      where: eq(schema.users.id, decoded.id),
    });

    if (!user) {
      return res.status(404).json({ 
        message: "User not found",
        offline: true
      });
    }

    // Return fresh user data
    res.json({
      valid: true,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        phone: user.phone,
        profileImage: user.profileImage,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      offline: true
    });

  } catch (error) {
    // Token verification failed
    res.status(401).json({ 
      message: "Invalid or expired token",
      offline: true
    });
  }
}

/**
 * POST /api/auth/offline-refresh
 * 
 * Refresh an offline token
 * Called when the application comes back online to sync with cloud
 */
export async function offlineRefresh(req: Request, res: Response) {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ 
        message: "Token is required"
      });
    }

    // Verify current token
    const decoded = jwt.verify(token, JWT_SECRET) as any;

    // Generate new token with standard expiry (now that we're online)
    const newToken = jwt.sign(
      { 
        id: decoded.id, 
        email: decoded.email, 
        role: decoded.role,
        offline: false // No longer offline
      },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token: newToken,
      offline: false,
      message: "Token refreshed - now online"
    });

  } catch (error) {
    console.error("[Offline Auth] Refresh error:", error);
    res.status(401).json({ 
      message: "Invalid or expired token"
    });
  }
}
