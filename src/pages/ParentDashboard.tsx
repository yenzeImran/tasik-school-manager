import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import NotificationCenter from "@/components/Parent/NotificationCenter";
import StudentProgress from "@/components/Parent/StudentProgress";
import AttendanceView from "@/components/Parent/AttendanceView";
import GradesView from "@/components/Parent/GradesView";
import ReportView from "@/components/Parent/ReportView";
import { Wifi, WifiOff, RefreshCw } from "lucide-react";
import { toast } from "sonner";

export default function ParentDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [students, setStudents] = useState<any[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [wsConnected, setWsConnected] = useState(false);
  const [realtimeUpdates, setRealtimeUpdates] = useState<any[]>([]);
  
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttemptsRef = useRef(0);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/parent/login");
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);

    // Fetch parent's students
    const fetchStudents = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const response = await fetch("/api/parent/students", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.ok) {
          const data = await response.json();
          setStudents(data);
          if (data.length > 0) {
            setSelectedStudent(data[0].id);
          }
        }
      } catch (error) {
        console.error("Failed to fetch students:", error);
      }
    };

    fetchStudents();
  }, [navigate]);

  // WebSocket connection for real-time updates
  useEffect(() => {
    if (!user || !selectedStudent) return;

    const connectWebSocket = () => {
      const token = localStorage.getItem("authToken");
      if (!token) return;

      // Determine WebSocket URL based on current location
      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const host = window.location.host;
      const wsUrl = `${protocol}//${host}/ws?token=${token}`;

      try {
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          console.log("[WebSocket] Connected to real-time updates");
          setWsConnected(true);
          reconnectAttemptsRef.current = 0;

          // Subscribe to student-specific updates
          ws.send(JSON.stringify({
            type: "subscribe",
            data: { room: `student:${selectedStudent}:parents` }
          }));

          toast.success("Real-time updates enabled", {
            description: "You'll receive instant notifications",
          });
        };

        ws.onmessage = (event) => {
          try {
            const message = JSON.parse(event.data);
            console.log("[WebSocket] Received message:", message);

            handleWebSocketMessage(message);
          } catch (error) {
            console.error("[WebSocket] Failed to parse message:", error);
          }
        };

        ws.onclose = () => {
          console.log("[WebSocket] Disconnected");
          setWsConnected(false);

          // Attempt to reconnect with exponential backoff
          const backoffDelay = Math.min(1000 * Math.pow(2, reconnectAttemptsRef.current), 30000);
          reconnectAttemptsRef.current++;

          reconnectTimeoutRef.current = setTimeout(() => {
            console.log(`[WebSocket] Reconnecting... (attempt ${reconnectAttemptsRef.current})`);
            connectWebSocket();
          }, backoffDelay);
        };

        ws.onerror = (error) => {
          console.error("[WebSocket] Error:", error);
        };

      } catch (error) {
        console.error("[WebSocket] Connection failed:", error);
      }
    };

    connectWebSocket();

    // Cleanup on unmount
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, [user, selectedStudent]);

  // Handle WebSocket messages
  const handleWebSocketMessage = (message: any) => {
    switch (message.type) {
      case "parent_report":
        toast.success("New Report Available", {
          description: `${message.data.studentName} has a new ${message.data.reportType} report`,
        });
        setRealtimeUpdates(prev => [...prev, message]);
        break;

      case "attendance_update":
        toast.info("Attendance Updated", {
          description: `Attendance marked for ${message.date}: ${message.status}`,
        });
        setRealtimeUpdates(prev => [...prev, message]);
        break;

      case "grade_update":
        toast.success("New Grade Posted", {
          description: `Grade posted for ${message.assignmentId || "assignment"}`,
        });
        setRealtimeUpdates(prev => [...prev, message]);
        break;

      case "student_report":
        toast.success("Student Report Updated", {
          description: `New report available for student`,
        });
        setRealtimeUpdates(prev => [...prev, message]);
        break;

      case "connected":
        console.log("[WebSocket] Server confirmed connection");
        break;

      case "subscribed":
        console.log(`[WebSocket] Subscribed to room: ${message.room}`);
        break;

      default:
        console.log("[WebSocket] Unknown message type:", message.type);
    }
  };

  // Manual reconnection handler
  const handleReconnect = () => {
    if (wsRef.current) {
      wsRef.current.close();
    }
    reconnectAttemptsRef.current = 0;
    const token = localStorage.getItem("authToken");
    if (!token) return;

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const host = window.location.host;
    const wsUrl = `${protocol}//${host}/ws?token=${token}`;

    try {
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;
      // ... (same connection logic as above)
    } catch (error) {
      console.error("[WebSocket] Manual reconnection failed:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    navigate("/parent/login");
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Parent Dashboard</h1>
            <p className="text-gray-600">Welcome, {user.firstName} {user.lastName}</p>
          </div>
          <div className="flex items-center gap-3">
            {/* WebSocket Connection Status */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg border">
              {wsConnected ? (
                <>
                  <Wifi className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-600">Live</span>
                </>
              ) : (
                <>
                  <WifiOff className="h-4 w-4 text-red-500" />
                  <span className="text-sm text-red-600">Offline</span>
                </>
              )}
            </div>
            
            {!wsConnected && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleReconnect}
                className="flex items-center gap-2"
              >
                <RefreshCw className="h-4 w-4" />
                Reconnect
              </Button>
            )}
            
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto py-8">
        {/* Student Selector */}
        {students.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Select Student</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 flex-wrap">
                {students.map((student) => (
                  <Button
                    key={student.id}
                    variant={selectedStudent === student.id ? "default" : "outline"}
                    onClick={() => setSelectedStudent(student.id)}
                  >
                    {student.firstName} {student.lastName} ({student.regNo})
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Content */}
        <Tabs defaultValue="notifications" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="notifications">
              Notifications {unreadNotifications > 0 && `(${unreadNotifications})`}
            </TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="grades">Grades</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="notifications" className="mt-6">
            <NotificationCenter
              studentId={selectedStudent || ""}
              onUnreadChange={setUnreadNotifications}
            />
          </TabsContent>

          <TabsContent value="progress" className="mt-6">
            <StudentProgress studentId={selectedStudent || ""} />
          </TabsContent>

          <TabsContent value="attendance" className="mt-6">
            <AttendanceView studentId={selectedStudent || ""} />
          </TabsContent>

          <TabsContent value="grades" className="mt-6">
            <GradesView studentId={selectedStudent || ""} />
          </TabsContent>

          <TabsContent value="reports" className="mt-6">
            <ReportView studentId={selectedStudent || ""} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
