import { WebSocketServer, WebSocket } from "ws";
import jwt from "jsonwebtoken";
import { verifyToken as verifyOfflineToken } from "./routes/authOffline";

/**
 * WebSocket Server for Real-Time Parent Reporting
 * 
 * This module sets up a WebSocket server that enables real-time communication
 * between the server and connected clients (primarily parents) for instant
 * notifications about student reports, attendance, and other updates.
 * 
 * Features:
 * - JWT-based authentication for secure connections
 * - Room-based communication for targeted updates
 * - Automatic reconnection handling
 * - Parent-specific report notifications
 */

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

// Connected clients: map of userId to WebSocket connection
const clients = new Map<string, WebSocket>();

// Room-based subscriptions: map of room name to Set of userIds
const rooms = new Map<string, Set<string>>();

/**
 * WebSocket connection with associated user data
 */
interface WebSocketConnection extends WebSocket {
  userId?: string;
  role?: string;
  isAlive?: boolean;
}

/**
 * Create and configure the WebSocket server
 * @param server - HTTP server instance to attach WebSocket to
 * @returns Configured WebSocket server
 */
export function createWebSocketServer(server: any): WebSocketServer {
  const wss = new WebSocketServer({ server, path: "/ws" });

  wss.on("connection", (ws: WebSocketConnection, req) => {
    // Extract token from query parameters
    const url = new URL(req.url || "", `http://${req.headers.host}`);
    const token = url.searchParams.get("token");

    if (!token) {
      console.log("[WebSocket] Connection rejected: No token provided");
      ws.close(1008, "No token provided");
      return;
    }

    try {
      // Verify JWT token
      const decoded = jwt.verify(token, JWT_SECRET) as {
        id: string;
        email: string;
        role: string;
      };

      // Attach user data to connection
      ws.userId = decoded.id;
      ws.role = decoded.role;
      ws.isAlive = true;

      // Store connection
      clients.set(decoded.id, ws);

      console.log(`[WebSocket] User connected: ${decoded.email} (${decoded.role})`);

      // Send welcome message
      ws.send(JSON.stringify({
        type: "connected",
        message: "Successfully connected to real-time updates",
        userId: decoded.id,
        role: decoded.role,
      }));

      // Set up heartbeat to detect dead connections
      ws.isAlive = true;
      ws.on("pong", () => {
        ws.isAlive = true;
      });

      // Handle incoming messages from client
      ws.on("message", (data: string) => {
        try {
          const message = JSON.parse(data);
          handleMessage(ws, message);
        } catch (error) {
          console.error("[WebSocket] Failed to parse message:", error);
        }
      });

      // Handle disconnection
      ws.on("close", () => {
        console.log(`[WebSocket] User disconnected: ${decoded.email}`);
        clients.delete(decoded.id);
        
        // Remove from all rooms
        for (const [roomName, members] of rooms.entries()) {
          members.delete(decoded.id);
          if (members.size === 0) {
            rooms.delete(roomName);
          }
        }
      });

      // Handle errors
      ws.on("error", (error) => {
        console.error("[WebSocket] Connection error:", error);
      });

    } catch (error) {
      console.log("[WebSocket] Connection rejected: Invalid token");
      ws.close(1008, "Invalid token");
    }
  });

  // Set up heartbeat interval to detect dead connections
  const heartbeatInterval = setInterval(() => {
    wss.clients.forEach((ws: WebSocketConnection) => {
      if (ws.isAlive === false) {
        return ws.terminate();
      }
      
      ws.isAlive = false;
      ws.ping();
    });
  }, 30000);

  // Clean up on server shutdown
  wss.on("close", () => {
    clearInterval(heartbeatInterval);
  });

  console.log("[WebSocket] Server initialized on path: /ws");
  return wss;
}

/**
 * Handle incoming messages from clients
 * @param ws - WebSocket connection
 * @param message - Parsed message object
 */
function handleMessage(ws: WebSocketConnection, message: any) {
  const { type, data } = message;

  switch (type) {
    case "subscribe":
      // Subscribe to a room (e.g., parent's student reports)
      handleSubscribe(ws, data);
      break;
    
    case "unsubscribe":
      // Unsubscribe from a room
      handleUnsubscribe(ws, data);
      break;
    
    case "ping":
      // Respond to ping
      ws.send(JSON.stringify({ type: "pong" }));
      break;
    
    default:
      console.log(`[WebSocket] Unknown message type: ${type}`);
  }
}

/**
 * Handle room subscription
 * @param ws - WebSocket connection
 * @param data - Subscription data { room: string }
 */
function handleSubscribe(ws: WebSocketConnection, data: any) {
  const { room } = data;
  
  if (!ws.userId || !room) {
    return;
  }

  // Add user to room
  if (!rooms.has(room)) {
    rooms.set(room, new Set());
  }
  rooms.get(room)!.add(ws.userId);

  console.log(`[WebSocket] User ${ws.userId} subscribed to room: ${room}`);

  ws.send(JSON.stringify({
    type: "subscribed",
    room,
    message: `Subscribed to ${room} updates`,
  }));
}

/**
 * Handle room unsubscription
 * @param ws - WebSocket connection
 * @param data - Unsubscription data { room: string }
 */
function handleUnsubscribe(ws: WebSocketConnection, data: any) {
  const { room } = data;
  
  if (!ws.userId || !room) {
    return;
  }

  // Remove user from room
  const roomMembers = rooms.get(room);
  if (roomMembers) {
    roomMembers.delete(ws.userId);
    if (roomMembers.size === 0) {
      rooms.delete(room);
    }
  }

  console.log(`[WebSocket] User ${ws.userId} unsubscribed from room: ${room}`);

  ws.send(JSON.stringify({
    type: "unsubscribed",
    room,
    message: `Unsubscribed from ${room} updates`,
  }));
}

/**
 * Broadcast a message to all connected clients
 * @param message - Message to broadcast
 */
export function broadcast(message: any): void {
  const data = JSON.stringify(message);
  
  clients.forEach((ws) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(data);
    }
  });
}

/**
 * Send a message to a specific user
 * @param userId - User ID to send message to
 * @param message - Message to send
 */
export function sendToUser(userId: string, message: any): void {
  const ws = clients.get(userId);
  
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(message));
  }
}

/**
 * Broadcast a message to all members of a room
 * @param room - Room name
 * @param message - Message to broadcast
 */
export function broadcastToRoom(room: string, message: any): void {
  const roomMembers = rooms.get(room);
  
  if (!roomMembers) {
    return;
  }

  const data = JSON.stringify(message);
  
  roomMembers.forEach((userId) => {
    const ws = clients.get(userId);
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(data);
    }
  });
}

/**
 * Send a parent report notification to a specific parent
 * @param parentId - Parent user ID
 * @param reportData - Report data to send
 */
export function sendParentReport(parentId: string, reportData: any): void {
  const message = {
    type: "parent_report",
    data: reportData,
    timestamp: new Date().toISOString(),
  };

  sendToUser(parentId, message);
}

/**
 * Broadcast a report to all parents of a specific student
 * @param studentId - Student ID
 * @param reportData - Report data to broadcast
 */
export function broadcastStudentReport(studentId: string, reportData: any): void {
  // This would typically query the database to find all parents of the student
  // For now, we'll broadcast to a room named `student:${studentId}:parents`
  const room = `student:${studentId}:parents`;
  
  const message = {
    type: "student_report",
    studentId,
    data: reportData,
    timestamp: new Date().toISOString(),
  };

  broadcastToRoom(room, message);
}

/**
 * Send attendance notification to parents
 * @param studentId - Student ID
 * @param attendanceData - Attendance data
 */
export function sendAttendanceNotification(studentId: string, attendanceData: any): void {
  const room = `student:${studentId}:parents`;
  
  const message = {
    type: "attendance_update",
    studentId,
    data: attendanceData,
    timestamp: new Date().toISOString(),
  };

  broadcastToRoom(room, message);
}

/**
 * Send grade notification to parents
 * @param studentId - Student ID
 * @param gradeData - Grade data
 */
export function sendGradeNotification(studentId: string, gradeData: any): void {
  const room = `student:${studentId}:parents`;
  
  const message = {
    type: "grade_update",
    studentId,
    data: gradeData,
    timestamp: new Date().toISOString(),
  };

  broadcastToRoom(room, message);
}

/**
 * Get connection statistics
 * @returns Connection stats
 */
export function getConnectionStats(): {
  totalConnections: number;
  totalRooms: number;
  connectionsByRole: Record<string, number>;
} {
  const connectionsByRole: Record<string, number> = {};
  
  clients.forEach((ws) => {
    const role = ws.role || "unknown";
    connectionsByRole[role] = (connectionsByRole[role] || 0) + 1;
  });

  return {
    totalConnections: clients.size,
    totalRooms: rooms.size,
    connectionsByRole,
  };
}
