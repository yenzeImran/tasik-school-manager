import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { openDB, DBSchema } from "idb";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  BookOpen,
  Download,
  GraduationCap,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  Users,
  MessageCircle,
  Music,
  Library,
  Group,
  User,
  TrendingUp,
  Award,
  Home,
  FileText,
} from "lucide-react";

// ---------- IndexedDB Schema ----------
interface StudentDB extends DBSchema {
  studentInfo: {
    key: string;
    value: StudentProfile;
  };
  grades: {
    key: string;
    value: Grade;
    indexes: { semester: string };
  };
  attendance: {
    key: string;
    value: AttendanceRecord;
    indexes: { date: string };
  };
  assignments: {
    key: string;
    value: Assignment;
    indexes: { dueDate: string };
  };
  ebooks: {
    key: string;
    value: Ebook;
  };
  clubs: {
    key: string;
    value: Club;
  };
  messages: {
    key: string;
    value: ChatMessage;
    indexes: { clubId: string; pending: number };
  };
  userClubs: {
    key: string;
    value: { clubId: string; joinedAt: string };
  };
}

const dbPromise = openDB<StudentDB>("student-portal", 1, {
  upgrade(db) {
    // Student profile
    if (!db.objectStoreNames.contains("studentInfo")) {
      db.createObjectStore("studentInfo");
    }
    // Grades
    if (!db.objectStoreNames.contains("grades")) {
      const gradeStore = db.createObjectStore("grades", { keyPath: "id" });
      gradeStore.createIndex("semester", "semester");
    }
    // Attendance
    if (!db.objectStoreNames.contains("attendance")) {
      const attStore = db.createObjectStore("attendance", { keyPath: "id" });
      attStore.createIndex("date", "date");
    }
    // Assignments
    if (!db.objectStoreNames.contains("assignments")) {
      const assignStore = db.createObjectStore("assignments", { keyPath: "id" });
      assignStore.createIndex("dueDate", "dueDate");
    }
    // Ebooks
    if (!db.objectStoreNames.contains("ebooks")) {
      db.createObjectStore("ebooks", { keyPath: "id" });
    }
    // Clubs
    if (!db.objectStoreNames.contains("clubs")) {
      db.createObjectStore("clubs", { keyPath: "id" });
    }
    // Messages
    if (!db.objectStoreNames.contains("messages")) {
      const msgStore = db.createObjectStore("messages", { keyPath: "id" });
      msgStore.createIndex("clubId", "clubId");
      msgStore.createIndex("pending", "pending");
    }
    // User's joined clubs
    if (!db.objectStoreNames.contains("userClubs")) {
      db.createObjectStore("userClubs", { keyPath: "clubId" });
    }
  },
});

// ---------- Type Definitions ----------
interface StudentProfile {
  id: string;
  name: string;
  grade: string;
  section: string;
  rollNo: string;
  avatar?: string;
  attendanceRate: number;
  gpa: number;
}

interface Grade {
  id: string;
  subject: string;
  score: number;
  maxScore: number;
  semester: string;
  date: string;
}

interface AttendanceRecord {
  id: string;
  date: string;
  status: "present" | "absent" | "late";
  subject?: string;
}

interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  submitted: boolean;
  description: string;
}

interface Ebook {
  id: string;
  title: string;
  author: string;
  coverUrl?: string;
  url: string;
  blob?: Blob; // for offline storage
}

interface Club {
  id: string;
  name: string;
  description: string;
  icon: string; // 'music', 'art', 'tech', etc.
  members: number;
}

interface ChatMessage {
  id: string;
  clubId: string;
  sender: string;
  text: string;
  timestamp: string;
  pending: 0 | 1; // 1 = waiting to sync
}

// ---------- Mock Data (for demonstration) ----------
const MOCK_STUDENT: StudentProfile = {
  id: "s123",
  name: "Alex Johnson",
  grade: "10",
  section: "A",
  rollNo: "1001",
  attendanceRate: 96,
  gpa: 3.8,
};

const MOCK_GRADES: Grade[] = [
  { id: "g1", subject: "Mathematics", score: 85, maxScore: 100, semester: "Fall 2025", date: "2025-12-15" },
  { id: "g2", subject: "Physics", score: 92, maxScore: 100, semester: "Fall 2025", date: "2025-12-10" },
  { id: "g3", subject: "English", score: 78, maxScore: 100, semester: "Fall 2025", date: "2025-12-12" },
];

const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { id: "a1", date: "2025-02-17", status: "present", subject: "Mathematics" },
  { id: "a2", date: "2025-02-17", status: "present", subject: "Physics" },
  { id: "a3", date: "2025-02-16", status: "late", subject: "English" },
  { id: "a4", date: "2025-02-16", status: "present", subject: "History" },
];

const MOCK_ASSIGNMENTS: Assignment[] = [
  {
    id: "as1",
    title: "Quadratic Equations",
    subject: "Mathematics",
    dueDate: "2025-02-25",
    submitted: false,
    description: "Solve 20 problems from Chapter 5",
  },
  {
    id: "as2",
    title: "Lab Report: Pendulum",
    subject: "Physics",
    dueDate: "2025-02-28",
    submitted: true,
    description: "Submit the pendulum experiment report",
  },
];

const MOCK_EBOOKS: Ebook[] = [
  { id: "e1", title: "React Up & Running", author: "Stoyan Stefanov", url: "/ebooks/react.pdf" },
  { id: "e2", title: "JavaScript: The Good Parts", author: "Douglas Crockford", url: "/ebooks/js.pdf" },
  { id: "e3", title: "Clean Code", author: "Robert C. Martin", url: "/ebooks/clean-code.pdf" },
];

const MOCK_CLUBS: Club[] = [
  { id: "music", name: "Music Club", description: "For music lovers", icon: "music", members: 45 },
  { id: "art", name: "Art Club", description: "Creative minds", icon: "art", members: 32 },
  { id: "tech", name: "Tech Club", description: "Coding & robotics", icon: "tech", members: 28 },
];

// ---------- Main Component ----------
const Student1 = () => {
  const navigate = useNavigate();

  // ---------- State ----------
  const [offline, setOffline] = useState(!navigator.onLine);
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [grades, setGrades] = useState<Grade[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [clubs, setClubs] = useState<Club[]>([]);
  const [myClubs, setMyClubs] = useState<string[]>([]);
  const [selectedClub, setSelectedClub] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");

  // ---------- Online/Offline Detection ----------
  useEffect(() => {
    const handleOnline = () => setOffline(false);
    const handleOffline = () => setOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // ---------- Load All Data ----------
  useEffect(() => {
    loadStudentInfo();
    loadGrades();
    loadAttendance();
    loadAssignments();
    loadEbooks();
    loadClubsAndMembership();
  }, []);

  // ---------- Data Fetching Helpers ----------
  async function loadStudentInfo() {
    const db = await dbPromise;
    if (navigator.onLine) {
      // In a real app, fetch from API
      // const res = await fetch("/api/student");
      // const data = await res.json();
      const data = MOCK_STUDENT; // Mock
      await db.put("studentInfo", data, "current");
      setStudent(data);
    } else {
      const cached = await db.get("studentInfo", "current");
      setStudent(cached || null);
    }
  }

  async function loadGrades() {
    const db = await dbPromise;
    if (navigator.onLine) {
      // const res = await fetch("/api/grades");
      // const data = await res.json();
      const data = MOCK_GRADES;
      const tx = db.transaction("grades", "readwrite");
      await Promise.all(data.map((g) => tx.store.put(g)));
      await tx.done;
      setGrades(data);
    } else {
      const cached = await db.getAll("grades");
      setGrades(cached);
    }
  }

  async function loadAttendance() {
    const db = await dbPromise;
    if (navigator.onLine) {
      const data = MOCK_ATTENDANCE;
      const tx = db.transaction("attendance", "readwrite");
      await Promise.all(data.map((a) => tx.store.put(a)));
      await tx.done;
      setAttendance(data);
    } else {
      const cached = await db.getAll("attendance");
      setAttendance(cached);
    }
  }

  async function loadAssignments() {
    const db = await dbPromise;
    if (navigator.onLine) {
      const data = MOCK_ASSIGNMENTS;
      const tx = db.transaction("assignments", "readwrite");
      await Promise.all(data.map((a) => tx.store.put(a)));
      await tx.done;
      setAssignments(data);
    } else {
      const cached = await db.getAll("assignments");
      setAssignments(cached);
    }
  }

  async function loadEbooks() {
    const db = await dbPromise;
    if (navigator.onLine) {
      const data = MOCK_EBOOKS;
      const tx = db.transaction("ebooks", "readwrite");
      await Promise.all(data.map((e) => tx.store.put(e)));
      await tx.done;
      setEbooks(data);
    } else {
      const cached = await db.getAll("ebooks");
      setEbooks(cached);
    }
  }

  async function loadClubsAndMembership() {
    const db = await dbPromise;
    if (navigator.onLine) {
      const clubsData = MOCK_CLUBS;
      // Mock membership: assume user is in music and tech
      const membershipData = [{ clubId: "music", joinedAt: new Date().toISOString() }, { clubId: "tech", joinedAt: new Date().toISOString() }];
      const tx = db.transaction(["clubs", "userClubs"], "readwrite");
      await Promise.all(clubsData.map((c) => tx.objectStore("clubs").put(c)));
      await Promise.all(membershipData.map((m) => tx.objectStore("userClubs").put(m, m.clubId)));
      await tx.done;
      setClubs(clubsData);
      setMyClubs(membershipData.map((m) => m.clubId));
    } else {
      const cachedClubs = await db.getAll("clubs");
      const cachedMyClubs = await db.getAllKeys("userClubs"); // keys are clubIds
      setClubs(cachedClubs);
      setMyClubs(cachedMyClubs as string[]);
    }
  }

  async function loadMessages(clubId: string) {
    const db = await dbPromise;
    if (navigator.onLine) {
      // Mock: return some messages
      const data: ChatMessage[] = [
        {
          id: "m1",
          clubId,
          sender: "Alice",
          text: "Hey everyone!",
          timestamp: new Date().toISOString(),
          pending: 0,
        },
        {
          id: "m2",
          clubId,
          sender: "Bob",
          text: "Ready for practice?",
          timestamp: new Date().toISOString(),
          pending: 0,
        },
      ];
      const tx = db.transaction("messages", "readwrite");
      await Promise.all(data.map((msg) => tx.store.put(msg)));
      await tx.done;
      setMessages(data);
    } else {
      const cached = await db.getAllFromIndex("messages", "clubId", clubId);
      setMessages(cached.filter((m) => !m.pending));
    }
  }

  // ---------- Actions ----------
  const downloadForOffline = async (ebook: Ebook) => {
    try {
      const response = await fetch(ebook.url);
      const blob = await response.blob();
      const db = await dbPromise;
      await db.put("ebooks", { ...ebook, blob });
      alert("✅ Ebook saved for offline reading!");
    } catch (err) {
      alert("❌ Failed to download ebook.");
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedClub) return;
    const message: ChatMessage = {
      id: crypto.randomUUID(),
      clubId: selectedClub,
      sender: "You",
      text: newMessage,
      timestamp: new Date().toISOString(),
      pending: 1,
    };
    const db = await dbPromise;
    await db.add("messages", message);
    setMessages((prev) => [...prev, message]);
    setNewMessage("");

    if (navigator.onLine) {
      try {
        // In a real app, POST to API
        // await fetch("/api/messages", { method: "POST", body: JSON.stringify(message) });
        await db.put("messages", { ...message, pending: 0 });
        loadMessages(selectedClub); // refresh
      } catch (err) {
        console.log("Message queued for later");
      }
    }
  };

  const toggleClub = async (clubId: string) => {
    const isJoined = myClubs.includes(clubId);
    const db = await dbPromise;
    if (navigator.onLine) {
      // await fetch(`/api/clubs/${clubId}/${isJoined ? "leave" : "join"}`, { method: "POST" });
    }
    if (isJoined) {
      await db.delete("userClubs", clubId);
      setMyClubs((prev) => prev.filter((id) => id !== clubId));
    } else {
      await db.put("userClubs", { clubId, joinedAt: new Date().toISOString() }, clubId);
      setMyClubs((prev) => [...prev, clubId]);
    }
  };

  // ---------- Render ----------
  if (!student) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-center">
          <Clock className="mx-auto h-8 w-8 animate-spin text-muted-foreground" />
          <p className="mt-2 text-muted-foreground">Loading student data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      {/* Header with student info */}
      <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <User className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{student.name}</h1>
            <p className="text-muted-foreground">
              Grade {student.grade} • Section {student.section} • Roll No. {student.rollNo}
            </p>
          </div>
        </div>
        {offline && (
          <Badge variant="outline" className="border-amber-500 text-amber-600">
            <AlertCircle className="mr-1 h-3 w-3" />
            Offline Mode
          </Badge>
        )}
      </div>

      {/* Stats Cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm text-muted-foreground">Attendance</p>
              <p className="text-2xl font-bold text-green-600">{student.attendanceRate}%</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm text-muted-foreground">GPA</p>
              <p className="text-2xl font-bold text-blue-600">{student.gpa}</p>
            </div>
            <Award className="h-8 w-8 text-blue-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm text-muted-foreground">Assignments</p>
              <p className="text-2xl font-bold text-amber-600">
                {assignments.filter((a) => !a.submitted).length}
              </p>
            </div>
            <FileText className="h-8 w-8 text-amber-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm text-muted-foreground">Clubs Joined</p>
              <p className="text-2xl font-bold text-purple-600">{myClubs.length}</p>
            </div>
            <Group className="h-8 w-8 text-purple-500" />
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="mb-6 grid w-full grid-cols-5">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <Home className="h-4 w-4" />
            <span className="hidden sm:inline">Overview</span>
          </TabsTrigger>
          <TabsTrigger value="academics" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            <span className="hidden sm:inline">Academics</span>
          </TabsTrigger>
          <TabsTrigger value="attendance" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span className="hidden sm:inline">Attendance</span>
          </TabsTrigger>
          <TabsTrigger value="library" className="flex items-center gap-2">
            <Library className="h-4 w-4" />
            <span className="hidden sm:inline">Library</span>
          </TabsTrigger>
          <TabsTrigger value="social" className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Social</span>
          </TabsTrigger>
        </TabsList>

        {/* ---------- Overview Tab ---------- */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Recent Grades */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="h-5 w-5" /> Recent Grades
                </CardTitle>
              </CardHeader>
              <CardContent>
                {grades.slice(0, 3).map((g) => (
                  <div key={g.id} className="mb-3 flex items-center justify-between border-b pb-2 last:border-0">
                    <div>
                      <p className="font-medium">{g.subject}</p>
                      <p className="text-xs text-muted-foreground">{g.semester}</p>
                    </div>
                    <Badge variant={g.score >= 75 ? "default" : "destructive"}>
                      {g.score}/{g.maxScore}
                    </Badge>
                  </div>
                ))}
                <Button variant="link" className="mt-2 w-full" onClick={() => {
                  const academicsTab = document.querySelector('[data-value="academics"]') as HTMLElement;
                  academicsTab?.click();
                }}>
                  View All Grades
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Assignments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="h-5 w-5" /> Upcoming Assignments
                </CardTitle>
              </CardHeader>
              <CardContent>
                {assignments.filter((a) => !a.submitted).slice(0, 3).map((a) => (
                  <div key={a.id} className="mb-3 flex items-center justify-between border-b pb-2 last:border-0">
                    <div>
                      <p className="font-medium">{a.title}</p>
                      <p className="text-xs text-muted-foreground">{a.subject} • Due {new Date(a.dueDate).toLocaleDateString()}</p>
                    </div>
                    <Badge variant="outline">Pending</Badge>
                  </div>
                ))}
                <Button variant="link" className="mt-2 w-full" onClick={() =>{const allStudentsTab = document.querySelector('[data-value="academics"]') as HTMLElement;
                allStudentsTab.click()}}>
                  View All
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Today's Attendance Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <CheckCircle className="h-5 w-5" /> Today's Attendance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {attendance.filter((a) => a.date === new Date().toISOString().split("T")[0]).map((a) => (
                  <div key={a.id} className="rounded-lg border p-2 text-center">
                    <p className="text-sm font-medium">{a.subject}</p>
                    <Badge variant={a.status === "present" ? "default" : a.status === "late" ? "secondary" : "destructive"}>
                      {a.status}
                    </Badge>
                  </div>
                ))}
                {attendance.filter((a) => a.date === new Date().toISOString().split("T")[0]).length === 0 && (
                  <p className="col-span-full text-center text-muted-foreground">No attendance records for today.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Academics Tab ---------- */}
        <TabsContent value="academics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Grade Report</CardTitle>
              <CardDescription>Your performance across subjects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {grades.map((g) => (
                  <div key={g.id} className="flex items-center justify-between border-b pb-2">
                    <span className="font-medium">{g.subject}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">{g.semester}</span>
                      <Badge variant={g.score >= 75 ? "default" : "destructive"}>
                        {g.score}%
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Assignments</CardTitle>
              <CardDescription>Track your pending and completed work</CardDescription>
            </CardHeader>
            <CardContent>
              {assignments.map((a) => (
                <div key={a.id} className="mb-4 flex items-start justify-between rounded-lg border p-3 last:mb-0">
                  <div>
                    <p className="font-medium">{a.title}</p>
                    <p className="text-sm text-muted-foreground">{a.subject}</p>
                    <p className="mt-1 text-xs text-muted-foreground">Due: {new Date(a.dueDate).toLocaleDateString()}</p>
                  </div>
                  <Badge variant={a.submitted ? "default" : "secondary"}>
                    {a.submitted ? "Submitted" : "Pending"}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Attendance Tab ---------- */}
        <TabsContent value="attendance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Attendance History</CardTitle>
              <CardDescription>Last 10 records</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {attendance.slice(0, 10).map((a) => (
                  <div key={a.id} className="flex items-center justify-between border-b pb-2">
                    <span>{new Date(a.date).toLocaleDateString()}</span>
                    <span className="text-sm text-muted-foreground">{a.subject || "General"}</span>
                    <Badge variant={a.status === "present" ? "default" : a.status === "late" ? "secondary" : "destructive"}>
                      {a.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Library Tab ---------- */}
        <TabsContent value="library" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Ebooks Library</span>
                {offline && <Badge variant="outline">Offline Mode</Badge>}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ebooks.map((ebook) => (
                  <Card key={ebook.id} className="p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      <h4 className="font-bold">{ebook.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">{ebook.author}</p>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => window.open(ebook.url)}>
                        Read Online
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => downloadForOffline(ebook)}>
                        <Download className="mr-2 h-4 w-4" />
                        Save
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Social Tab (Chat + Clubs) ---------- */}
        <TabsContent value="social" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Chat Section */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" /> Club Chat
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex flex-wrap gap-2">
                  {clubs.filter((c) => myClubs.includes(c.id)).map((club) => (
                    <Button
                      key={club.id}
                      variant={selectedClub === club.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => {
                        setSelectedClub(club.id);
                        loadMessages(club.id);
                      }}
                    >
                      {club.name}
                    </Button>
                  ))}
                </div>
                {selectedClub ? (
                  <>
                    <div className="mb-4 h-64 overflow-y-auto rounded-lg border p-3">
                      {messages.map((msg) => (
                        <div key={msg.id} className={`mb-2 ${msg.sender === "You" ? "text-right" : ""}`}>
                          <span className="text-xs text-muted-foreground">{msg.sender}</span>
                          <div className={`rounded-lg p-2 inline-block max-w-xs ${
                            msg.sender === "You" ? "bg-primary text-primary-foreground" : "bg-muted"
                          }`}>
                            {msg.text}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(msg.timestamp).toLocaleTimeString()}
                            {msg.pending === 1 && " (sending...)"}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                      />
                      <Button onClick={sendMessage}>Send</Button>
                    </div>
                  </>
                ) : (
                  <p className="text-muted-foreground">Select a club to start chatting</p>
                )}
              </CardContent>
            </Card>

            {/* Clubs Section */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Group className="h-5 w-5" /> Club Groups
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {clubs.map((club) => (
                    <div key={club.id} className="flex items-center justify-between rounded-lg border p-3">
                      <div className="flex items-center gap-3">
                        {club.icon === "music" && <Music className="h-5 w-5 text-primary" />}
                        <div>
                          <p className="font-medium">{club.name}</p>
                          <p className="text-xs text-muted-foreground">{club.members} members</p>
                        </div>
                      </div>
                      <Button
                        variant={myClubs.includes(club.id) ? "default" : "outline"}
                        size="sm"
                        onClick={() => toggleClub(club.id)}
                      >
                        {myClubs.includes(club.id) ? "Joined" : "Join"}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Student1;