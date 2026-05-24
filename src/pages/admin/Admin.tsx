// import { Link } from "react-router-dom";
import { useState, useEffect, createContext, useContext, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import AIChat from "@/components/AiChat";
import Header from "@/components/ui/navbar";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger, } from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";
import {
  UserCheck, Bell, AlertCircle, TrendingUp, Home,
  DollarSign, Users, GraduationCap, MessageSquare, Package,
  CheckCircle, Clipboard, Paintbrush, Type, AlignLeft,
  Save, Download, Printer, PlusCircle, Search, ChevronUp, ChevronDown,
  FileText, PieChart, Calendar, UserPlus, CreditCard, BarChart,
  Mail, Phone, Archive, Box, Clock, List, PersonStanding,
  XCircle, TrendingDown, AlertTriangle, CheckCircle2, Send, Menu,
  School,
  Activity,
  ArrowRight,
  Settings,
  ShoppingCart,
  SettingsIcon,
  Palette,
  Check,
  Edit,
  Trash2,
  Calculator,
  BookOpen,
  Plus,
  Award,
  Copy,
  Upload,
  Eye,
  LayoutTemplate,
  ImageIcon,
} from "lucide-react";

// Additional UI components needed for the embedded content
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { DialogFooter, DialogHeader } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from "@radix-ui/react-alert-dialog";
import { AlertDialogFooter, AlertDialogHeader } from "@/components/ui/alert-dialog";

interface Subject2 {
  id: string;
  name: string;
  code: string;
  maxScore: number;
  category?: 'core' | 'elective' | 'extracurricular';
}

interface SchoolInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  motto: string;
  logo: File | null;
  website: string;
  established: string;
  principalName: string;
  principalSignature: File | null;
}

interface BudgetInfo {
  totalBudget: string;
  academicYear: string;
  perStudent: string;
  expenses: string;
  termFees: string;
}

interface ReportTemplate {
  id: string;
  name: string;
  level: string;
  subjects: Subject[];
  gradingSystem: {
    type: 'percentage' | 'competency' | 'letter';
    scales: Array<{
      min: number;
      max: number;
      grade: string;
      descriptor: string;
    }>;
  };
  branding: {
    primaryColor: string;
    secondaryColor: string;
    logoPosition: 'left' | 'center' | 'right';
  };
}

interface Student {
  id: string;
  name: string;
  regNo: string;
  class: string;
  classLevel: string;
  section?: string;
  gender: string;
  guardian: string;
  email: string;
  avatar?: string;
  status: 'active' | 'graduated' | 'pending';
}

interface Student2 {
  id: string;
  name: string;
  regNo: string;
  class: string;
  level: string;
  gender: string;
  avatar?: string;
  status: 'active' | 'graduated';
}

interface Subject {
  id: string;
  name: string;
  code: string;
  category: 'core' | 'elective' | 'extracurricular';
  maxScore: number;
  level: string[];
}

interface AcademicRecord {
  id: string;
  studentId: string;
  term: number;
  year: number;
  level: string;
  subjects: {
    subjectId: string;
    scores: {
      test1?: number;
      test2?: number;
      test3?: number;
      final?: number;
    };
    grade?: string;
    points?: number;
    position?: number;
  }[];
  totalScore: number;
  average: number;
  position: number;
  teacherComment: string;
  headTeacherComment: string;
  createdAt: string;
}

interface GradeScale {
  level: string;
  type: 'percentage' | 'points' | 'descriptor';
  grades: {
    min: number;
    max: number;
    grade: string;
    points?: number;
    descriptor: string;
    wesConversion?: string;
  }[];
}

// ----------------------------------------------------------------------
// API Helper Function
// ----------------------------------------------------------------------
const fetchWithAuth = async (url: string) => {
  const token = localStorage.getItem('token');
  const response = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// ----------------------------------------------------------------------
// Data Fetching Functions
// ----------------------------------------------------------------------
const fetchStudents = async () => {
  try {
    const result = await fetchWithAuth('/api/students');
    return result.map(student => ({
      id: student.id,
      name: `${student.firstName} ${student.lastName}`,
      regNo: student.regNo,
      classLevel: student.classLevel,
      section: student.section,
      status: 'active'
    }));
  } catch (error) {
    console.error('Error fetching students:', error);
    return [];
  }
};

const fetchSubjects = async () => {
  try {
    const result = await fetchWithAuth('/api/admin/subjects');
    return result;
  } catch (error) {
    console.error('Error fetching subjects:', error);
    return [];
  }
};

const fetchReportTemplates = async () => {
  try {
    const result = await fetchWithAuth('/api/admin/report-templates');
    return result.map(template => ({
      id: template.id,
      name: template.name,
      level: template.level || 'primary',
      subjects: template.sections || [],
      gradingSystem: template.gradingSystem ? JSON.parse(template.gradingSystem as string) : {
        type: 'percentage' as const,
        scales: [
          { min: 70, max: 100, grade: "A", descriptor: "Excellent" },
          { min: 60, max: 69, grade: "B", descriptor: "Good" },
          { min: 50, max: 59, grade: "C", descriptor: "Average" },
          { min: 40, max: 49, grade: "D", descriptor: "Below Average" },
          { min: 0, max: 39, grade: "E", descriptor: "Poor" }
        ]
      },
      branding: template.branding ? JSON.parse(template.branding as string) : {
        primaryColor: "#3b82f6",
        secondaryColor: "#1e40af",
        logoPosition: "left" as const
      }
    }));
  } catch (error) {
    console.error('Error fetching report templates:', error);
    return [];
  }
};

const fetchTeachers = async () => {
  try {
    const result = await fetchWithAuth('/api/admin/teachers');
    return result;
  } catch (error) {
    console.error('Error fetching teachers:', error);
    return [];
  }
};

const fetchStaff = async () => {
  try {
    const result = await fetchWithAuth('/api/admin/staff');
    return result;
  } catch (error) {
    console.error('Error fetching staff:', error);
    return [];
  }
};

const fetchClasses = async () => {
  try {
    const result = await fetchWithAuth('/api/admin/classes');
    return result;
  } catch (error) {
    console.error('Error fetching classes:', error);
    return [];
  }
};

const fetchAttendance = async (date?: string, classId?: string) => {
  try {
    const params = new URLSearchParams();
    if (date) params.append('date', date);
    if (classId) params.append('classId', classId);
    const result = await fetchWithAuth(`/api/admin/attendance?${params}`);
    return result;
  } catch (error) {
    console.error('Error fetching attendance:', error);
    return [];
  }
};

const fetchStaffAttendance = async (date?: string) => {
  try {
    const params = new URLSearchParams();
    if (date) params.append('date', date);
    const result = await fetchWithAuth(`/api/admin/staff-attendance?${params}`);
    return result;
  } catch (error) {
    console.error('Error fetching staff attendance:', error);
    return [];
  }
};

const fetchFeePayments = async () => {
  try {
    const result = await fetchWithAuth('/api/admin/fee-payments');
    return result;
  } catch (error) {
    console.error('Error fetching fee payments:', error);
    return [];
  }
};

const fetchEducationLevels = async () => {
  try {
    const result = await fetchWithAuth('/api/admin/education-levels');
    return result;
  } catch (error) {
    console.error('Error fetching education levels:', error);
    return [];
  }
};


// ----------------------------------------------------------------------
// Helper Functions for academics
// ----------------------------------------------------------------------
const getLevelName = (levelId: string) => {
  switch (levelId) {
    case "nursery": return "Nursery (Pre-Primary)";
    case "primary": return "Primary (P1-P7)";
    case "o-level": return "O-Level (S1-S4)";
    case "a-level": return "A-Level (S5-S6)";
    default: return levelId;
  }
};

const calculateGrade = (score: number, gradingSystem: any) => {
  if (!gradingSystem || !gradingSystem.scales) {
    return { grade: "N/A", points: 0, descriptor: "Not Graded" };
  }
  const grade = gradingSystem.scales.find((g: any) => score >= g.min && score <= g.max);
  return grade || { grade: "N/A", points: 0, descriptor: "Not Graded" };
};

// ----------------------------------------------------------------------
// Theme Context & Provider (with sidebar colors)
// ----------------------------------------------------------------------

// Define themes using the provided color palette
const themes: Record<string, Record<string, string>> = {
  default: {
    "--primary": "#14b8a6",
    "--primary-foreground": "#ffffff",
    "--accent": "#f59e0b",
    "--accent-foreground": "#ffffff",
    "--success": "#22c55e",
    "--success-foreground": "#ffffff",
    "--warning": "#eab308",
    "--warning-foreground": "#ffffff",
    "--destructive": "#ef4444",
    "--destructive-foreground": "#ffffff",
    "--background": "#ffffff",
    "--foreground": "#020617",
    "--muted": "#f1f5f9",
    "--muted-foreground": "#64748b",
    "--card": "#ffffff",
    "--card-foreground": "#020617",
    "--border": "#e2e8f0",
    "--input": "#e2e8f0",
    "--ring": "#14b8a6",
    "--teal-500": "#14b8a6",
    "--teal-600": "#0d9488",
    "--teal-700": "#0f766e",
    "--sidebar": "#f8fafc",
    "--sidebar-foreground": "#020617",
  },
  warm: {
    "--primary": "#FEAB8C",
    "--primary-foreground": "#1e1b4b",
    "--accent": "#FFA3A6",
    "--accent-foreground": "#1e1b4b",
    "--success": "#40CF7D",
    "--success-foreground": "#1e1b4b",
    "--warning": "#FF8377",
    "--warning-foreground": "#1e1b4b",
    "--destructive": "#BE2E31",
    "--destructive-foreground": "#ffffff",
    "--background": "#FFF9F5",
    "--foreground": "#2D1B0E",
    "--muted": "#FEE9E0",
    "--muted-foreground": "#7F5D4A",
    "--card": "#FFFFFF",
    "--card-foreground": "#2D1B0E",
    "--border": "#FDD9C9",
    "--input": "#FDD9C9",
    "--ring": "#FEAB8C",
    "--teal-500": "#FEAB8C",
    "--teal-600": "#FD8F6A",
    "--teal-700": "#E06E4A",
    "--sidebar": "#FFF2E9",
    "--sidebar-foreground": "#2D1B0E",
  },
  cool: {
    "--primary": "#51A4FE",
    "--primary-foreground": "#ffffff",
    "--accent": "#3CC0FE",
    "--accent-foreground": "#ffffff",
    "--success": "#B2D59B",
    "--success-foreground": "#1e1b4b",
    "--warning": "#FFBC7A",
    "--warning-foreground": "#1e1b4b",
    "--destructive": "#FF4F54",
    "--destructive-foreground": "#ffffff",
    "--background": "#F0F8FF",
    "--foreground": "#1A2B4A",
    "--muted": "#E1F0FA",
    "--muted-foreground": "#4A617A",
    "--card": "#FFFFFF",
    "--card-foreground": "#1A2B4A",
    "--border": "#CCE4F5",
    "--input": "#CCE4F5",
    "--ring": "#51A4FE",
    "--teal-500": "#51A4FE",
    "--teal-600": "#2C6EEF",
    "--teal-700": "#1D4ED8",
    "--sidebar": "#E6F2FC",
    "--sidebar-foreground": "#1A2B4A",
  },
  earth: {
    "--primary": "#947839",
    "--primary-foreground": "#ffffff",
    "--accent": "#DDCCBF",
    "--accent-foreground": "#1e1b4b",
    "--success": "#BDCF93",
    "--success-foreground": "#1e1b4b",
    "--warning": "#E2A845",
    "--warning-foreground": "#1e1b4b",
    "--destructive": "#F85F38",
    "--destructive-foreground": "#ffffff",
    "--background": "#F7F2E9",
    "--foreground": "#3D2F1F",
    "--muted": "#EBE1D4",
    "--muted-foreground": "#7A6854",
    "--card": "#FFFFFF",
    "--card-foreground": "#3D2F1F",
    "--border": "#DCCFC0",
    "--input": "#DCCFC0",
    "--ring": "#947839",
    "--teal-500": "#947839",
    "--teal-600": "#7A622F",
    "--teal-700": "#5F4B24",
    "--sidebar": "#EFE8DD",
    "--sidebar-foreground": "#3D2F1F",
  },
};

// Create context
const ThemeContext = createContext({
  theme: "default",
  setTheme: (theme: string) => { },
});

// Theme provider component
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("default");

  // Inject a style tag that overrides utility classes with CSS variables
  useEffect(() => {
    // Remove any previous dynamic style tag
    const oldStyle = document.getElementById("theme-override");
    if (oldStyle) oldStyle.remove();

    // Create a new style tag
    const style = document.createElement("style");
    style.id = "theme-override";
    style.textContent = `
      .bg-teal-500 { background-color: var(--teal-500); }
      .bg-teal-600 { background-color: var(--teal-600); }
      .hover\\:bg-teal-700:hover { background-color: var(--teal-700); }
      .text-teal-600 { color: var(--teal-600); }
      .bg-primary { background-color: var(--primary); }
      .text-primary { color: var(--primary); }
      .bg-accent { background-color: var(--accent); }
      .text-accent { color: var(--accent); }
      .bg-success { background-color: var(--success); }
      .text-success { color: var(--success); }
      .bg-warning { background-color: var(--warning); }
      .text-warning { color: var(--warning); }
      .bg-destructive { background-color: var(--destructive); }
      .text-destructive { color: var(--destructive); }
      .bg-muted { background-color: var(--muted); }
      .text-muted-foreground { color: var(--muted-foreground); }
      .bg-card { background-color: var(--card); }
      .text-card-foreground { color: var(--card-foreground); }
      .border-border { border-color: var(--border); }
      .bg-background { background-color: var(--background); }
      .text-foreground { color: var(--foreground); }
      .ring-ring { --tw-ring-color: var(--ring); }
      .bg-sidebar { background-color: var(--sidebar); }
      .text-sidebar-foreground { color: var(--sidebar-foreground); }
    `;
    document.head.appendChild(style);

    // Apply CSS variables to root
    const root = document.documentElement;
    const themeVars = themes[theme];
    Object.entries(themeVars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    return () => {
      const s = document.getElementById("theme-override");
      if (s) s.remove();
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use theme
const useTheme = () => useContext(ThemeContext);

// Theme switcher component (dropdown with palette icon)
const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 text-white hover:bg-teal-700"
          aria-label="Change theme"
        >
          <Palette className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => { setTheme("default"); setOpen(false); }}>
          Default
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => { setTheme("warm"); setOpen(false); }}>
          Warm
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => { setTheme("cool"); setOpen(false); }}>
          Cool
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => { setTheme("earth"); setOpen(false); }}>
          Earth
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// ----------------------------------------------------------------------
// Embedded Feature Components (with sidebar background)
// ----------------------------------------------------------------------

const AttendanceContent = () => {
  const [activeTab, setActiveTab] = useState<string>("student");
  const [students, setStudents] = useState<Student[]>([]);
  const [loadingStudents, setLoadingStudents] = useState(true);
  const [classes, setClasses] = useState<any[]>([]);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [attendance, setAttendance] = useState<any[]>([]);
  const [loadingAttendance, setLoadingAttendance] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [staffAttendance, setStaffAttendance] = useState<any[]>([]);
  const [loadingStaffAttendance, setLoadingStaffAttendance] = useState(true);

  // Load data from database
  useEffect(() => {
    const loadData = async () => {
      setLoadingStudents(true);
      setLoadingClasses(true);
      setLoadingAttendance(true);
      setLoadingStaffAttendance(true);

      const [studentsData, classesData, attendanceData, staffAttendanceData] = await Promise.all([
        fetchStudents(),
        fetchClasses(),
        fetchAttendance(selectedDate, selectedClass || undefined),
        fetchStaffAttendance(selectedDate)
      ]);

      setStudents(studentsData);
      setClasses(classesData);
      setAttendance(attendanceData);
      setStaffAttendance(staffAttendanceData);

      setLoadingStudents(false);
      setLoadingClasses(false);
      setLoadingAttendance(false);
      setLoadingStaffAttendance(false);
    };
    loadData();
  }, [selectedDate, selectedClass]);

  // Filter students based on selected class
  const filteredStudents = selectedClass
    ? students.filter(student => student.classLevel === selectedClass || student.section === selectedClass)
    : students.slice(0, 10);

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 h-full">
      {/* Left sidebar - now with bg-sidebar */}
      <div className="w-full lg:w-64 flex-shrink-0 space-y-4 lg:space-y-2 bg-teal-600 p-4">
        {/* Mobile horizontal tabs (visible on small screens) */}
        <div className="lg:hidden overflow-x-auto pb-2">
          <div className="flex gap-2 min-w-max">
            <Button
              variant={activeTab === "student" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("student")}
              className="flex-shrink-0"
            >
              <Users className="mr-2 h-4 w-4" />
              Student
            </Button>
            <Button
              variant={activeTab === "staff" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("staff")}
              className="flex-shrink-0"
            >
              <Users className="mr-2 h-4 w-4" />
              Staff
            </Button>
            <Button
              variant={activeTab === "reports" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("reports")}
              className="flex-shrink-0"
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              Reports
            </Button>
          </div>
        </div>

        {/* Desktop vertical tabs (hidden on mobile) */}
        <div className="hidden lg:block p-2 text-white">
          <div className="p-2 mb-2">
            <h2 className="font-bold text-lg text-white drop-shadow-sm">Attendance</h2>
            <p className="text-xs text-black/90 drop-shadow-sm">Track presence & analytics</p>
          </div>
          <Button
            variant={activeTab === "student" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start mb-1 text-white bg-transparent",
              activeTab === "student" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("student")}
          >
            <Users className="mr-2 h-4 w-4" />
            Student Attendance
          </Button>
          <Button
            variant={activeTab === "staff" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start mb-1 text-white bg-transparent",
              activeTab === "staff" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("staff")}
          >
            <Users className="mr-2 h-4 w-4" />
            Staff Attendance
          </Button>
          <Button
            variant={activeTab === "reports" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start text-white bg-transparent",
              activeTab === "reports" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("reports")}
          >
            <TrendingUp className="mr-2 h-4 w-4" />
            Reports & Analytics
          </Button>
        </div>

        {/* Quick Summary Card - shown on both mobile and desktop */}
        <Card className="p-4">
          <h4 className="font-semibold mb-2 flex items-center text-sm">
            <Calendar className="h-4 w-4 mr-2 text-primary" />
            Today's Overview
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-white/80">Present (Students)</span>
              <span className="font-bold text-success">812/856</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/80">Present (Staff)</span>
              <span className="font-bold text-success">39/42</span>
            </div>
            <div className="pt-2">
              <div className="flex justify-between">
                <span className="text-white/80">Attendance Rate</span>
                <span className="font-bold">94.9%</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Right content - scrollable (unchanged, uses bg-card) */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-6" style={{ maxHeight: "calc(100vh - 120px)" }}>
        {activeTab === "student" && (
          <>


            <Card className="p-6">
              <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Mark Attendance</h2>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input
                    type="date"
                    className="w-full sm:w-40"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    aria-label="Attendance Date"
                  />
                  <Select value={selectedClass} onValueChange={setSelectedClass} aria-label="Select Class">
                    <SelectTrigger className="w-full sm:w-32">
                      <SelectValue placeholder="Class" />
                    </SelectTrigger>
                    <SelectContent>
                      {loadingClasses ? (
                        <SelectItem value="loading" disabled>Loading classes...</SelectItem>
                      ) : (
                        classes.map((cls) => (
                          <SelectItem key={cls.id} value={cls.id}>
                            {cls.name} {cls.section && `(${cls.section})`}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reg. No</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Time In</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loadingStudents ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-4">
                          Loading students...
                        </TableCell>
                      </TableRow>
                    ) : filteredStudents.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-4">
                          No students found
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredStudents.map((student) => {
                        const attendanceRecord = attendance.find(a => a.studentId === student.id);
                        return (
                          <TableRow key={student.id}>
                            <TableCell>{student.regNo}</TableCell>
                            <TableCell className="font-medium">{student.name}</TableCell>
                            <TableCell>{student.classLevel} {student.section && `- ${student.section}`}</TableCell>
                            <TableCell>
                              <Badge className={
                                attendanceRecord?.status === 'present' ? 'bg-success' :
                                  attendanceRecord?.status === 'absent' ? 'bg-destructive' :
                                    attendanceRecord?.status === 'late' ? 'bg-warning' :
                                      'bg-muted'
                              }>
                                {attendanceRecord?.status || 'Not Marked'}
                              </Badge>
                            </TableCell>
                            <TableCell>{attendanceRecord?.date ? new Date(attendanceRecord.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}</TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline" className="bg-success text-white hover:bg-success/90">
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                                <Button size="sm" variant="outline" className="bg-destructive text-white hover:bg-destructive/90">
                                  <XCircle className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row justify-end gap-2">
                <Button variant="outline">Save Draft</Button>
                <Button>Submit Attendance</Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4 font-bold">Attendance by Class</h3>
              <div className="space-y-4">
                {loadingClasses || loadingAttendance ? (
                  <div className="text-center py-4">Loading attendance data...</div>
                ) : (
                  classes.map((cls) => {
                    const classAttendance = attendance.filter(a => a.classId === cls.id);
                    const totalStudents = students.filter(s => s.classLevel === cls.level || s.section === cls.section).length;
                    const presentCount = classAttendance.filter(a => a.status === 'present').length;
                    const rate = totalStudents > 0 ? Math.round((presentCount / totalStudents) * 100) : 0;

                    return (
                      <div key={cls.id}>
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="font-medium">{cls.name} {cls.section && `(${cls.section})`}</span>
                          <span className="text-muted-foreground">
                            {presentCount}/{totalStudents} present ({rate}%)
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-muted">
                          <div className="h-full bg-success" style={{ width: `${rate}%` }} />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </Card>
          </>
        )}

        {activeTab === "staff" && (
          <>


            <Card className="p-6">
              <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Staff Attendance - Today</h2>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input
                    type="date"
                    className="w-full sm:w-40"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Staff ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Clock In</TableHead>
                      <TableHead>Clock Out</TableHead>
                      <TableHead>Hours</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loadingStaffAttendance ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-4">
                          Loading staff attendance...
                        </TableCell>
                      </TableRow>
                    ) : staffAttendance.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-4">
                          No staff attendance records found
                        </TableCell>
                      </TableRow>
                    ) : (
                      staffAttendance.map((record) => (
                        <TableRow key={record.id}>
                          <TableCell>{record.staffId}</TableCell>
                          <TableCell className="font-medium">{record.staffName}</TableCell>
                          <TableCell>{record.department || '-'}</TableCell>
                          <TableCell>
                            {record.clockIn ? new Date(record.clockIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                          </TableCell>
                          <TableCell>
                            {record.clockOut ? new Date(record.clockOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                          </TableCell>
                          <TableCell>{record.workHours || '-'}</TableCell>
                          <TableCell>
                            <Badge className={
                              record.status === 'present' ? 'bg-success' :
                                record.status === 'absent' ? 'bg-destructive' :
                                  record.status === 'late' ? 'bg-warning' :
                                    'bg-muted'
                            }>
                              {record.status || 'Not Marked'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </>
        )}

        {activeTab === "reports" && (
          <>
            <Card className="p-6">
              <h2 className="mb-4 text-xl font-bold">Attendance Analytics</h2>
              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <Card className="p-4">
                  <h3 className="mb-4 font-bold">Student Attendance Trends</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">This Week</span>
                      <span className="font-bold">94.8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">This Month</span>
                      <span className="font-bold">93.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">This Term</span>
                      <span className="font-bold">92.5%</span>
                    </div>
                  </div>
                </Card>
                <Card className="p-4">
                  <h3 className="mb-4 font-bold">Staff Attendance Trends</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">This Week</span>
                      <span className="font-bold">96.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">This Month</span>
                      <span className="font-bold">95.8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">This Term</span>
                      <span className="font-bold">94.9%</span>
                    </div>
                  </div>
                </Card>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4 font-bold">Generate Reports</h3>
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { title: "Daily Attendance Report", desc: "Summary for selected date" },
                  { title: "Monthly Summary", desc: "Full month attendance statistics" },
                  { title: "Student Absenteeism", desc: "List of frequently absent students" },
                  { title: "Class-wise Analysis", desc: "Attendance breakdown by class" },
                  { title: "Staff Attendance Report", desc: "Staff attendance metrics" },
                  { title: "Late Arrivals Report", desc: "Track punctuality patterns" },
                ].map((report, i) => (
                  <Card key={i} className="p-4 hover:shadow-lg transition-shadow">
                    <h4 className="font-bold">{report.title}</h4>
                    <p className="mt-2 text-sm text-muted-foreground">{report.desc}</p>
                    <Button size="sm" variant="outline" className="mt-3 w-full">
                      Generate
                    </Button>
                  </Card>
                ))}
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
};


const HomeContent = ({
  addStudentOpen,
  setAddStudentOpen,
  sendNotificationOpen,
  setSendNotificationOpen,
  scheduleEventOpen,
  setScheduleEventOpen
}: {
  addStudentOpen: boolean;
  setAddStudentOpen: (open: boolean) => void;
  sendNotificationOpen: boolean;
  setSendNotificationOpen: (open: boolean) => void;
  scheduleEventOpen: boolean;
  setScheduleEventOpen: (open: boolean) => void;
}) => {
  const [activeHomeTab, setActiveHomeTab] = useState("overview");

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 h-full">
      {/* Left Panel (static) with sidebar background */}
      <div className="lg:w-60 space-y-6 flex-shrink-0 bg-teal-600 p-4">
        <Card className="p-4">
          <h4 className="font-semibold mb-2 flex items-center">
            <PlusCircle className="h-4 w-4 mr-2 text-primary" /> Quick Actions
          </h4>
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start text-black hover:bg-white/20 hover:text-black"
              onClick={() => setAddStudentOpen(true)}
            >
              <PlusCircle className="mr-2 h-4 w-4" /> Add Student
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-black hover:bg-white/20 hover:text-black"
              onClick={() => setSendNotificationOpen(true)}
            >
              <Mail className="mr-2 h-4 w-4" /> Send Notification
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-black hover:bg-white/20 hover:text-black"
              onClick={() => setScheduleEventOpen(true)}
            >
              <Calendar className="mr-2 h-4 w-4" /> Schedule Event
            </Button>
          </div>
        </Card>
        <div className="grid grid-cols-2 gap-2">
          <Card className="p-3 bg-card hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center text-center">
              <Users className="h-8 w-8 text-primary mb-2" />
              <p className="text-sm text-muted-foreground">Total Students</p>
              <p className="text-2xl font-bold">842</p>
            </div>
          </Card>
          <Card className="p-3 bg-card hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center text-center">
              <Users className="h-8 w-8 text-accent mb-2" />
              <p className="text-sm text-muted-foreground">Active Teachers</p>
              <p className="text-2xl font-bold">48</p>
            </div>
          </Card>
          <Card className="p-3 bg-card hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center text-center">
              <TrendingUp className="h-8 w-8 text-success mb-2" />
              <p className="text-sm text-muted-foreground">Avg Attendance</p>
              <p className="text-2xl font-bold text-success">94%</p>
            </div>
          </Card>
          <Card className="p-3 bg-card hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center text-center">
              <Bell className="h-8 w-6 text-warning mb-2" />
              <p className="text-sm text-muted-foreground">Alerts Today</p>
              <p className="text-2xl font-bold text-warning">127</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Right Panel with internal tabs */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeHomeTab} onValueChange={setActiveHomeTab} className="h-full">
          <TabsList className="grid w-full grid-cols-4 mb-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
          </TabsList>

          <div
            className="overflow-y-auto pr-2"
            style={{ maxHeight: "calc(100vh - 180px)" }}
          >
            <TabsContent value="overview" className="mt-0">
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="mb-4 text-lg font-semibold flex items-center">
                    <Activity className="mr-2 h-5 w-5 text-primary" /> System Activity Overview
                  </h3>
                  <div className="space-y-4">
                    {[
                      { metric: "Attendance Logs Today", value: "842", trend: "+5%" },
                      { metric: "Behavior Reports", value: "156", trend: "-2%" },
                      { metric: "Assignments Posted", value: "34", trend: "+12%" },
                      { metric: "Parent Engagement Rate", value: "87%", trend: "+8%" },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition-colors"
                      >
                        <span className="text-foreground">{item.metric}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-foreground">{item.value}</span>
                          <span
                            className={`text-sm ${item.trend.startsWith("+") ? "text-success" : "text-destructive"
                              }`}
                          >
                            {item.trend}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
                <Card className="p-6">
                  <h3 className="mb-4 text-lg font-semibold flex items-center">
                    <AlertCircle className="mr-2 h-5 w-5 text-destructive" /> Recent System Alerts
                  </h3>
                  <div className="space-y-3">
                    {[
                      {
                        icon: AlertCircle,
                        color: "text-destructive",
                        message: "5 students marked absent without notification",
                        time: "10 minutes ago",
                      },
                      {
                        icon: CheckCircle,
                        color: "text-success",
                        message: "Daily attendance report generated",
                        time: "1 hour ago",
                      },
                      {
                        icon: Bell,
                        color: "text-primary",
                        message: "127 notifications sent to parents",
                        time: "2 hours ago",
                      },
                    ].map((alert, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 rounded-lg border p-3 hover:bg-muted/50 transition-colors"
                      >
                        <alert.icon className={`mt-1 h-5 w-5 ${alert.color}`} />
                        <div className="flex-1">
                          <p className="text-sm text-foreground">{alert.message}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{alert.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="mt-4 w-full group">
                    Generate System Report
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Card>
                <Card className="p-6">
                  <h3 className="mb-4 text-lg font-semibold">Upcoming Events</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Parent-Teacher Meeting</span>
                      <span className="text-muted-foreground">Tomorrow 3 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Science Fair</span>
                      <span className="text-muted-foreground">Fri, 10 AM</span>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="mt-0">
              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold">Analytics Dashboard</h3>
                <p className="text-muted-foreground">Detailed analytics and metrics will be displayed here.</p>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="mt-0">
              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold">Reports Center</h3>
                <p className="text-muted-foreground">Generate and view various reports here.</p>
              </Card>
            </TabsContent>

            <TabsContent value="events" className="mt-0">
              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold">Events Calendar</h3>
                <p className="text-muted-foreground">Manage school events and calendar here.</p>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

const FeesContent = () => {
  const [activeTab, setActiveTab] = useState<string>("payments");
  const [feePayments, setFeePayments] = useState<any[]>([]);
  const [loadingFeePayments, setLoadingFeePayments] = useState(true);

  // Load fee payments from database
  useEffect(() => {
    const loadFeePayments = async () => {
      setLoadingFeePayments(true);
      const data = await fetchFeePayments();
      setFeePayments(data);
      setLoadingFeePayments(false);
    };
    loadFeePayments();
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 h-full">
      {/* Left sidebar - now with bg-sidebar */}
      <div className="w-full lg:w-64 flex-shrink-0 space-y-4 lg:space-y-2 bg-teal-600 p-4">
        {/* Mobile horizontal tabs (visible on small screens) */}
        <div className="lg:hidden overflow-x-auto pb-2">
          <div className="flex gap-2 min-w-max">
            <Button
              variant={activeTab === "payments" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("payments")}
              className="flex-shrink-0"
            >
              <DollarSign className="mr-2 h-4 w-4" />
              Payments
            </Button>
            <Button
              variant={activeTab === "budget" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("budget")}
              className="flex-shrink-0"
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              Budget
            </Button>
            <Button
              variant={activeTab === "reports" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("reports")}
              className="flex-shrink-0"
            >
              <Download className="mr-2 h-4 w-4" />
              Reports
            </Button>
          </div>
        </div>

        {/* Desktop vertical tabs (hidden on mobile) */}
        <div className="hidden lg:block p-2 text-white">
          <div className="p-2 mb-2">
            <h2 className="font-bold text-lg text-white drop-shadow-sm">Finance</h2>
            <p className="text-xs text-black/90 drop-shadow-sm">Manage fees & budget</p>
          </div>
          <Button
            variant={activeTab === "payments" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start mb-1 text-white bg-transparent",
              activeTab === "payments" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("payments")}
          >
            <DollarSign className="mr-2 h-4 w-4" />
            Fee Payments
          </Button>
          <Button
            variant={activeTab === "budget" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start mb-1 text-white bg-transparent",
              activeTab === "budget" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("budget")}
          >
            <TrendingUp className="mr-2 h-4 w-4" />
            Budget & Expenses
          </Button>
          <Button
            variant={activeTab === "reports" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start text-white bg-transparent",
              activeTab === "reports" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("reports")}
          >
            <Download className="mr-2 h-4 w-4" />
            Financial Reports
          </Button>
        </div>

        {/* Quick Summary Card - shown on both mobile and desktop */}
        <Card className="p-4">
          <h4 className="font-semibold mb-2 flex items-center text-sm">
            <AlertCircle className="h-4 w-4 mr-2 text-warning" />
            Quick Summary
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-black/80">Total Expected</span>
              <span className="font-bold">shs</span>
            </div>
            <div className="flex justify-between">
              <span className="text-black/80">Collected</span>
              <span className="font-bold text-success">shs</span>
            </div>
            <div className="flex justify-between">
              <span className="text-black/80">Outstanding</span>
              <span className="font-bold text-warning">shs</span>
            </div>
            <div className="pt-2">
              <div className="flex justify-between">
                <span className="text-black/80">Collection Rate</span>
                <span className="font-bold">86.4%</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Right content - scrollable */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-6" style={{ maxHeight: "calc(100vh - 120px)" }}>
        {activeTab === "payments" && (
          <>

            <Card className="p-6">
              <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Student Payments</h2>
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <Input placeholder="Search student..." className="w-full sm:w-64" />
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Total Fee</TableHead>
                      <TableHead>Paid</TableHead>
                      <TableHead>Balance</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loadingFeePayments ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-4">
                          Loading fee payments...
                        </TableCell>
                      </TableRow>
                    ) : feePayments.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-4">
                          No fee payment records found
                        </TableCell>
                      </TableRow>
                    ) : (
                      feePayments.map((payment) => (
                        <TableRow key={payment.id}>
                          <TableCell className="font-medium">{payment.studentName}</TableCell>
                          <TableCell>{payment.className}</TableCell>
                          <TableCell>₦{payment.totalFee}</TableCell>
                          <TableCell className={
                            payment.paymentStatus === 'paid' ? 'text-success' :
                              payment.paymentStatus === 'partial' ? 'text-warning' :
                                'text-destructive'
                          }>
                            ₦{payment.amountPaid}
                          </TableCell>
                          <TableCell className={
                            payment.paymentStatus === 'paid' ? '' :
                              payment.paymentStatus === 'partial' ? 'text-warning' :
                                'text-destructive'
                          }>
                            ₦{payment.balance}
                          </TableCell>
                          <TableCell>
                            <Badge className={
                              payment.paymentStatus === 'paid' ? 'bg-success' :
                                payment.paymentStatus === 'partial' ? 'bg-warning' :
                                  'bg-destructive'
                            }>
                              {payment.paymentStatus}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {payment.paymentStatus === 'paid' ? (
                              <Button size="sm" variant="outline">Receipt</Button>
                            ) : payment.paymentStatus === 'partial' ? (
                              <Button size="sm">Record Payment</Button>
                            ) : (
                              <Button size="sm" variant="destructive">Send Reminder</Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </>
        )}

        {activeTab === "budget" && (
          <>

            <Card className="p-6">
              <h3 className="mb-4 text-xl font-bold">Expense Breakdown</h3>
              <div className="space-y-4">
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>Staff Salaries</span>
                    <span className="font-bold">₦18M (40%)</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-muted">
                    <div className="h-full bg-primary" style={{ width: "40%" }} />
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>Infrastructure</span>
                    <span className="font-bold">₦6M (13%)</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-muted">
                    <div className="h-full bg-accent" style={{ width: "13%" }} />
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>Learning Materials</span>
                    <span className="font-bold">₦2.5M (6%)</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-muted">
                    <div className="h-full bg-success" style={{ width: "6%" }} />
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>Utilities</span>
                    <span className="font-bold">₦1.5M (3%)</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-muted">
                    <div className="h-full bg-warning" style={{ width: "3%" }} />
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>Other Expenses</span>
                    <span className="font-bold">₦500K (1%)</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-muted">
                    <div className="h-full bg-muted-foreground" style={{ width: "1%" }} />
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h3 className="text-xl font-bold">Recent Expenses</h3>
                <Button>Add Expense</Button>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>2024-01-15</TableCell>
                      <TableCell>Teacher Salaries - January</TableCell>
                      <TableCell>Payroll</TableCell>
                      <TableCell>₦1,500,000</TableCell>
                      <TableCell><Badge className="bg-success">Paid</Badge></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>2024-01-12</TableCell>
                      <TableCell>Classroom Renovation</TableCell>
                      <TableCell>Infrastructure</TableCell>
                      <TableCell>₦850,000</TableCell>
                      <TableCell><Badge className="bg-success">Paid</Badge></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>2024-01-10</TableCell>
                      <TableCell>Textbooks Purchase</TableCell>
                      <TableCell>Learning Materials</TableCell>
                      <TableCell>₦320,000</TableCell>
                      <TableCell><Badge className="bg-warning">Pending</Badge></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>
          </>
        )}

        {activeTab === "reports" && (
          <>
            <Card className="p-6">
              <h2 className="mb-4 text-xl font-bold">Generate Financial Reports</h2>
              <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
                <div>
                  <Label>Report Type</Label>
                  <Input placeholder="Monthly Statement" />
                </div>
                <div>
                  <Label>Start Date</Label>
                  <Input type="date" />
                </div>
                <div>
                  <Label>End Date</Label>
                  <Input type="date" />
                </div>
              </div>
              <div className="mt-4 flex flex-col sm:flex-row gap-2">
                <Button>Generate Report</Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </div>
            </Card>

            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              <Card className="p-6">
                <h3 className="mb-4 font-bold">Income Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">School Fees</span>
                    <span className="font-bold">₦10,800,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Registration Fees</span>
                    <span className="font-bold">₦450,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Other Income</span>
                    <span className="font-bold">₦250,000</span>
                  </div>
                  <div className="pt-3">
                    <div className="flex justify-between">
                      <span className="font-bold">Total Income</span>
                      <span className="text-xl font-bold text-success">₦11,500,000</span>
                    </div>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <h3 className="mb-4 font-bold">Expense Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Salaries</span>
                    <span className="font-bold">₦1,500,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Operations</span>
                    <span className="font-bold">₦850,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Maintenance</span>
                    <span className="font-bold">₦320,000</span>
                  </div>
                  <div className="pt-3">
                    <div className="flex justify-between">
                      <span className="font-bold">Total Expenses</span>
                      <span className="text-xl font-bold text-warning">₦2,670,000</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const StaffContent = () => {
  const [activeTab, setActiveTab] = useState<string>("directory");
  const [staff, setStaff] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [loadingStaff, setLoadingStaff] = useState(true);
  const [staffAttendance, setStaffAttendance] = useState<any[]>([]);
  const [loadingStaffAttendance, setLoadingStaffAttendance] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Load staff and teachers from database
  useEffect(() => {
    const loadStaffData = async () => {
      setLoadingStaff(true);
      setLoadingStaffAttendance(true);
      const [staffData, teachersData, staffAttendanceData] = await Promise.all([
        fetchStaff(),
        fetchTeachers(),
        fetchStaffAttendance(selectedDate)
      ]);
      setStaff(staffData);
      setTeachers(teachersData);
      setStaffAttendance(staffAttendanceData);
      setLoadingStaff(false);
      setLoadingStaffAttendance(false);
    };
    loadStaffData();
  }, [selectedDate]);

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 h-full">
      {/* Left sidebar - now with bg-sidebar */}
      <div className="w-full lg:w-64 flex-shrink-0 space-y-4 lg:space-y-2 bg-teal-600 p-4">
        {/* Mobile horizontal tabs (visible on small screens) */}
        <div className="lg:hidden overflow-x-auto pb-2">
          <div className="flex gap-2 min-w-max">
            <Button
              variant={activeTab === "directory" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("directory")}
              className="flex-shrink-0"
            >
              <Users className="mr-2 h-4 w-4" />
              Directory
            </Button>
            <Button
              variant={activeTab === "attendance" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("attendance")}
              className="flex-shrink-0"
            >
              <Clock className="mr-2 h-4 w-4" />
              Attendance
            </Button>
            <Button
              variant={activeTab === "payroll" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("payroll")}
              className="flex-shrink-0"
            >
              <DollarSign className="mr-2 h-4 w-4" />
              Payroll
            </Button>
          </div>
        </div>

        {/* Desktop vertical tabs (hidden on mobile) */}
        <div className="hidden lg:block p-2 text-white">
          <div className="p-2 mb-2">
            <h2 className="font-bold text-lg text-white drop-shadow-sm">Staff Management</h2>
            <p className="text-xs text-black/90 drop-shadow-sm">Manage staff & payroll</p>
          </div>
          <Button
            variant={activeTab === "directory" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start mb-1 text-white bg-transparent",
              activeTab === "directory" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("directory")}
          >
            <Users className="mr-2 h-4 w-4" />
            Staff Directory
          </Button>
          <Button
            variant={activeTab === "attendance" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start mb-1 text-white bg-transparent",
              activeTab === "attendance" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("attendance")}
          >
            <Clock className="mr-2 h-4 w-4" />
            Attendance
          </Button>
          <Button
            variant={activeTab === "payroll" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start text-white bg-transparent",
              activeTab === "payroll" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("payroll")}
          >
            <DollarSign className="mr-2 h-4 w-4" />
            Payroll
          </Button>
        </div>

        {/* Quick Summary Card - shown on both mobile and desktop */}
        <Card className="p-4">
          <h4 className="font-semibold mb-2 flex items-center text-sm">
            <Users className="h-4 w-4 mr-2 text-primary" />
            Staff Overview
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-white/80">Total Staff</span>
              <span className="font-bold">42</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/80">Teaching</span>
              <span className="font-bold">28</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/80">Non-Teaching</span>
              <span className="font-bold">14</span>
            </div>
            <div className="pt-2">
              <div className="flex justify-between">
                <span className="text-white/80">Present Today</span>
                <span className="font-bold text-success">39</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Right content - scrollable */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-6" style={{ maxHeight: "calc(100vh - 120px)" }}>
        {activeTab === "directory" && (
          <>
            {/* <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
              <Card className="p-4 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Staff</p>
                    <p className="text-2xl font-bold">42</p>
                  </div>
                  <Users className="h-8 w-8 text-primary" />
                </div>
              </Card>
              <Card className="p-4 hover:shadow-lg transition-shadow">
                <div>
                  <p className="text-sm text-muted-foreground">Teaching Staff</p>
                  <p className="text-2xl font-bold">28</p>
                </div>
              </Card>
              <Card className="p-4 hover:shadow-lg transition-shadow">
                <div>
                  <p className="text-sm text-muted-foreground">Non-Teaching Staff</p>
                  <p className="text-2xl font-bold">14</p>
                </div>
              </Card>
              <Card className="p-4 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Present Today</p>
                    <p className="text-2xl font-bold text-success">39</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
              </Card>
            </div> */}

            <Card className="p-6">
              <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Staff Members</h2>
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <Input placeholder="Search staff..." className="w-full sm:w-64" />
                  <Button>Add Staff</Button>
                </div>
              </div>
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {loadingStaff ? (
                  <div className="col-span-full text-center py-8">Loading staff directory...</div>
                ) : (
                  [...teachers, ...staff].map((person, i) => (
                    <Card key={person.id || i} className="p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-start gap-3">
                        <Avatar>
                          <AvatarFallback>
                            {person.firstName?.[0]}{person.lastName?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-bold">{person.firstName} {person.lastName}</h3>
                          <p className="text-sm text-muted-foreground">
                            {person.subject ? `${person.subject} Teacher` :
                              person.specialization ? person.specialization :
                                person.department ? person.department : 'Staff Member'}
                          </p>
                          <Badge className="mt-2" variant="outline">
                            {person.department || 'General'}
                          </Badge>
                        </div>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">View</Button>
                        <Button size="sm" variant="outline" className="flex-1">Edit</Button>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </Card>
          </>
        )}

        {activeTab === "attendance" && (
          <>

            <Card className="p-6">
              <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Today's Attendance</h2>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input
                    type="date"
                    className="w-full sm:w-40"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Staff Name</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Clock In</TableHead>
                      <TableHead>Clock Out</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loadingStaffAttendance ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-4">
                          Loading staff attendance...
                        </TableCell>
                      </TableRow>
                    ) : staffAttendance.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-4">
                          No staff attendance records found
                        </TableCell>
                      </TableRow>
                    ) : (
                      staffAttendance.map((record) => (
                        <TableRow key={record.id}>
                          <TableCell className="font-medium">{record.staffName}</TableCell>
                          <TableCell>{record.department || '-'}</TableCell>
                          <TableCell>
                            {record.clockIn ? new Date(record.clockIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                          </TableCell>
                          <TableCell>
                            {record.clockOut ? new Date(record.clockOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                          </TableCell>
                          <TableCell>
                            <Badge className={
                              record.status === 'present' ? 'bg-success' :
                                record.status === 'absent' ? 'bg-destructive' :
                                  record.status === 'late' ? 'bg-warning' :
                                    'bg-muted'
                            }>
                              {record.status || 'Not Marked'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline">View Details</Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4 font-bold">Monthly Attendance Summary</h3>
              <div className="space-y-4">
                {[
                  { name: "Mrs. Adebayo", present: 22, absent: 0, rate: 100 },
                  { name: "Mr. Okonkwo", present: 21, absent: 1, rate: 95.5 },
                  { name: "Mrs. Ibrahim", present: 20, absent: 2, rate: 90.9 },
                ].map((staff, i) => (
                  <div key={i}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium">{staff.name}</span>
                      <span className="text-muted-foreground">
                        {staff.present} present, {staff.absent} absent ({staff.rate}%)
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full bg-success" style={{ width: `${staff.rate}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </>
        )}

        {activeTab === "payroll" && (
          <>

            <Card className="p-6">
              <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Payroll Summary - January 2024</h2>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button variant="outline">Process Payroll</Button>
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export Report
                  </Button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Staff Name</TableHead>
                      <TableHead>Position</TableHead>
                      <TableHead>Basic Salary</TableHead>
                      <TableHead>Allowances</TableHead>
                      <TableHead>Deductions</TableHead>
                      <TableHead>Net Pay</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Mrs. Adebayo</TableCell>
                      <TableCell>Principal</TableCell>
                      <TableCell>₦150,000</TableCell>
                      <TableCell>₦50,000</TableCell>
                      <TableCell>₦20,000</TableCell>
                      <TableCell className="font-bold">₦180,000</TableCell>
                      <TableCell><Badge className="bg-success">Paid</Badge></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Mr. Okonkwo</TableCell>
                      <TableCell>Vice Principal</TableCell>
                      <TableCell>₦130,000</TableCell>
                      <TableCell>₦40,000</TableCell>
                      <TableCell>₦17,000</TableCell>
                      <TableCell className="font-bold">₦153,000</TableCell>
                      <TableCell><Badge className="bg-success">Paid</Badge></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Mrs. Ibrahim</TableCell>
                      <TableCell>Teacher</TableCell>
                      <TableCell>₦80,000</TableCell>
                      <TableCell>₦20,000</TableCell>
                      <TableCell>₦10,000</TableCell>
                      <TableCell className="font-bold">₦90,000</TableCell>
                      <TableCell><Badge className="bg-success">Paid</Badge></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>

            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              <Card className="p-6">
                <h3 className="mb-4 font-bold">Salary Distribution</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Teaching Staff</span>
                    <span className="font-bold">₦980,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Administrative Staff</span>
                    <span className="font-bold">₦380,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Support Staff</span>
                    <span className="font-bold">₦140,000</span>
                  </div>
                  <div className="pt-3">
                    <div className="flex justify-between">
                      <span className="font-bold">Total</span>
                      <span className="text-xl font-bold">₦1,500,000</span>
                    </div>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <h3 className="mb-4 font-bold">Deductions Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (PAYE)</span>
                    <span className="font-bold">₦120,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pension</span>
                    <span className="font-bold">₦85,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Other Deductions</span>
                    <span className="font-bold">₦15,000</span>
                  </div>
                  <div className="pt-3">
                    <div className="flex justify-between">
                      <span className="font-bold">Total Deductions</span>
                      <span className="text-xl font-bold">₦220,000</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const StudentContent = () => {
  const [activeMainTab, setActiveMainTab] = useState("profiles"); // profiles, registration, report, academic
  const [selectedLevel, setSelectedLevel] = useState("primary");
  const [schoolInfo, setSchoolInfo] = useState<SchoolInfo>({
    name: "Sharebility High School",
    address: "212 Kampala, Uganda",
    phone: "+256 776960740",
    email: "info@sharebility.net",
    motto: "Excellence Through Knowledge",
    logo: null,
    website: "www.sharebility.net",
    established: "2010",
    principalName: "Dr. John Walimbwa",
    principalSignature: null,
  });

  const [budgetInfo, setBudgetInfo] = useState<BudgetInfo>({
    totalBudget: "50000000",
    academicYear: "2024/2025",
    perStudent: "250000",
    expenses: "42000000",
    termFees: "450000",
  });

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loadingSubjects, setLoadingSubjects] = useState(true);

  // Load subjects from database
  useEffect(() => {
    const loadSubjects = async () => {
      setLoadingSubjects(true);
      const data = await fetchSubjects();
      setSubjects(data);
      setLoadingSubjects(false);
    };
    loadSubjects();
  }, []);

  const [newSubject, setNewSubject] = useState<Omit<Subject, 'id'>>({
    name: "",
    code: "",
    maxScore: 100,
    category: 'core',
    level: []
  });

  const [reportTemplates, setReportTemplates] = useState<ReportTemplate[]>([]);
  const [loadingReportTemplates, setLoadingReportTemplates] = useState(true);

  // Load report templates from database
  useEffect(() => {
    const loadReportTemplates = async () => {
      setLoadingReportTemplates(true);
      const data = await fetchReportTemplates();
      setReportTemplates(data);
      setLoadingReportTemplates(false);
    };
    loadReportTemplates();
  }, []);

  const [activeTemplate, setActiveTemplate] = useState<string>("1");
  const [previewMode, setPreviewMode] = useState(false);
  const [templateName, setTemplateName] = useState("New Report Template");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [gradingScales, setGradingScales] = useState<Array<{ min: number, max: number, grade: string, descriptor: string }>>([
    { min: 80, max: 100, grade: "A", descriptor: "Excellent" },
    { min: 70, max: 79, grade: "B", descriptor: "Good" },
    { min: 60, max: 69, grade: "C", descriptor: "Average" },
    { min: 50, max: 59, grade: "D", descriptor: "Below Average" },
    { min: 0, max: 49, grade: "F", descriptor: "Fail" }
  ]);

  const [educationLevels, setEducationLevels] = useState<any[]>([]);
  const [loadingEducationLevels, setLoadingEducationLevels] = useState(true);

  // Load education levels from database
  useEffect(() => {
    const loadEducationLevels = async () => {
      setLoadingEducationLevels(true);
      const data = await fetchEducationLevels();
      setEducationLevels(data);
      setLoadingEducationLevels(false);
    };
    loadEducationLevels();
  }, []);

  // Students Data from Database
  const [students, setStudents] = useState<Student[]>([]);
  const [loadingStudents, setLoadingStudents] = useState(true);

  // Load students from database
  useEffect(() => {
    const loadStudents = async () => {
      setLoadingStudents(true);
      const data = await fetchStudents();
      setStudents(data);
      setLoadingStudents(false);
    };
    loadStudents();
  }, []);

  // Handlers
  const addSubject = () => {
    if (newSubject.name && newSubject.code) {
      setSubjects([...subjects, {
        id: Date.now().toString(),
        ...newSubject
      }]);
      setNewSubject({ name: "", code: "", maxScore: 100, category: 'core', level: [] });
    }
  };

  const removeSubject = (id: string) => {
    setSubjects(subjects.filter(subject => subject.id !== id));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSchoolInfo({ ...schoolInfo, logo: e.target.files[0] });
    }
  };

  const handleSaveTemplate = () => {
    const newTemplate: ReportTemplate = {
      id: Date.now().toString(),
      name: templateName,
      level: selectedLevel,
      subjects: [...subjects],
      gradingSystem: {
        type: 'percentage',
        scales: gradingScales
      },
      branding: {
        primaryColor: "#003366",
        secondaryColor: "#FF6600",
        logoPosition: 'left'
      }
    };
    setReportTemplates([...reportTemplates, newTemplate]);
    alert(`Template "${templateName}" saved successfully!`);
  };

  const handleGenerateReport = () => {
    alert("Report generation functionality would be implemented here with PDF generation");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    alert("PDF download functionality would be implemented here");
  };

  const handleBulkGenerate = () => {
    alert("Bulk report generation for selected students would be implemented here");
  };

  const addGradingScale = () => {
    setGradingScales([...gradingScales, { min: 0, max: 0, grade: "", descriptor: "" }]);
  };

  const updateGradingScale = (index: number, field: string, value: string) => {
    const updated = [...gradingScales];
    updated[index] = { ...updated[index], [field]: field === 'min' || field === 'max' ? parseInt(value) || 0 : value };
    setGradingScales(updated);
  };

  // Template Preview Component
  const TemplatePreview = () => (
    <div className="rounded-lg p-6 bg-white shadow-sm">
      <div className="flex justify-between items-center mb-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
            {schoolInfo.logo ? (
              <img
                src={URL.createObjectURL(schoolInfo.logo)}
                alt="School Logo"
                className="w-full h-full object-contain"
              />
            ) : (
              <School className="h-8 w-8 text-gray-400" />
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{schoolInfo.name}</h2>
            <p className="text-sm text-gray-600">{schoolInfo.address}</p>
            <p className="text-sm text-gray-600">{schoolInfo.phone} | {schoolInfo.email}</p>
          </div>
        </div>
        <div className="text-right">
          <Badge className="bg-blue-100 text-blue-800">{selectedLevel.toUpperCase()} REPORT CARD</Badge>
          <p className="text-sm text-gray-600 mt-1">Term 3, 2024</p>
        </div>
      </div>

      {/* Student Info */}
      <div className="grid grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
        <div>
          <Label className="text-xs text-gray-500">STUDENT NAME</Label>
          <p className="font-medium">John Doe</p>
        </div>
        <div>
          <Label className="text-xs text-gray-500">REGISTRATION NO</Label>
          <p className="font-medium">STU001</p>
        </div>
        <div>
          <Label className="text-xs text-gray-500">CLASS</Label>
          <p className="font-medium">
            {loadingEducationLevels ? 'Loading...' : (educationLevels.find(l => l.id === selectedLevel)?.grades[0] || '-')}
          </p>
        </div>
        <div>
          <Label className="text-xs text-gray-500">ATTENDANCE</Label>
          <p className="font-medium">55/60 Days</p>
        </div>
      </div>

      {/* Grades Table */}
      <Table className="mb-6">
        <TableHeader>
          <TableRow className="bg-gray-800">
            <TableHead className="text-white">SUBJECT</TableHead>
            <TableHead className="text-white">SCORE</TableHead>
            <TableHead className="text-white">GRADE</TableHead>
            <TableHead className="text-white">POSITION</TableHead>
            <TableHead className="text-white">REMARKS</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {subjects.slice(0, 4).map((subject) => (
            <TableRow key={subject.id}>
              <TableCell className="font-medium">{subject.name}</TableCell>
              <TableCell>85/100</TableCell>
              <TableCell>
                <Badge className="bg-green-100 text-green-800">A</Badge>
              </TableCell>
              <TableCell>2/45</TableCell>
              <TableCell className="text-sm">Excellent performance</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Grading Scale */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">GRADING SCALE</h4>
        <div className="grid grid-cols-5 gap-2">
          {gradingScales.map((scale, idx) => (
            <div key={idx} className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="font-bold text-lg">{scale.grade}</div>
              <div className="text-sm text-gray-600">{scale.min} - {scale.max}</div>
              <div className="text-xs text-gray-500">{scale.descriptor}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Comments Section */}
      <div className="pt-6">
        <h4 className="font-semibold mb-3">TEACHER'S COMMENTS</h4>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <Label className="text-sm text-gray-500">Class Teacher</Label>
            <p className="text-gray-700">John has shown remarkable improvement this term. Keep up the good work!</p>
          </div>
          <div>
            <Label className="text-sm text-gray-500">Head Teacher</Label>
            <p className="text-gray-700">Excellent performance. Continue striving for excellence.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 pt-6 flex justify-between">
        <div>
          <p className="text-sm text-gray-600">Date of Issue: 29 November 2024</p>
          <p className="text-sm text-gray-600">Next Term Begins: 15 January 2025</p>
        </div>
        <div className="text-right">
          <div className="w-32 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-xs text-gray-600">Principal Signature</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 h-full">
      {/* Left Sidebar (static, with sidebar background) */}
      <div className="w-full lg:w-64 flex-shrink-0 space-y-4 lg:space-y-2 bg-teal-600 p-4">
        {/* Mobile horizontal tabs (visible on small screens) */}
        <div className="lg:hidden overflow-x-auto pb-2">
          <div className="flex gap-2 min-w-max">
            <Button variant={activeMainTab === "profiles" ? "default" : "outline"} size="sm" onClick={() => setActiveMainTab("profiles")} className="flex-shrink-0"><Users className="mr-2 h-4 w-4" />Profiles</Button>
            <Button variant={activeMainTab === "registration" ? "default" : "outline"} size="sm" onClick={() => setActiveMainTab("registration")} className="flex-shrink-0"><UserPlus className="mr-2 h-4 w-4" />Registration</Button>
            <Button variant={activeMainTab === "report" ? "default" : "outline"} size="sm" onClick={() => setActiveMainTab("report")} className="flex-shrink-0"><FileText className="mr-2 h-4 w-4" />Report</Button>
            <Button variant={activeMainTab === "academic" ? "default" : "outline"} size="sm" onClick={() => setActiveMainTab("academic")} className="flex-shrink-0"><Award className="mr-2 h-4 w-4" />Academic</Button>
          </div>
        </div>

        {/* Desktop vertical tabs */}
        <div className="hidden lg:block p-2 text-white">
          <div className="p-2 mb-2">
            <h2 className="font-bold text-lg text-white drop-shadow-sm">Student Management</h2>
            <p className="text-xs text-black/90 drop-shadow-sm">Manage profiles, reports & academics</p>
          </div>
          <Button variant={activeMainTab === "profiles" ? "default" : "ghost"} className={cn(
            "w-full justify-start mb-1 text-white bg-transparent",
            activeMainTab === "profiles" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
          )} onClick={() => setActiveMainTab("profiles")}>
            <Users className="mr-2 h-4 w-4" /> Student Profiles
          </Button>
          <Button variant={activeMainTab === "registration" ? "default" : "ghost"} className={cn(
            "w-full justify-start mb-1 text-white bg-transparent",
            activeMainTab === "registration" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
          )} onClick={() => setActiveMainTab("registration")}>
            <UserPlus className="mr-2 h-4 w-4" /> Registration
          </Button>
          <Button variant={activeMainTab === "report" ? "default" : "ghost"} className={cn(
            "w-full justify-start mb-1 text-white bg-transparent",
            activeMainTab === "report" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
          )} onClick={() => setActiveMainTab("report")}>
            <FileText className="mr-2 h-4 w-4" /> Report Templates
          </Button>
          <Button variant={activeMainTab === "academic" ? "default" : "ghost"} className={cn(
            "w-full justify-start text-white bg-transparent",
            activeMainTab === "academic" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
          )} onClick={() => setActiveMainTab("academic")}>
            <Award className="mr-2 h-4 w-4" /> Academic Records
          </Button>
        </div>

        {/* Quick Summary Card */}
        <Card className="p-4">
          <h4 className="font-semibold mb-2 flex items-center text-sm">
            <Users className="h-4 w-4 mr-2 text-primary" />
            Student Overview
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-white/80">Total Students</span>
              <span className="font-bold">856</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/80">Active</span>
              <span className="font-bold text-success">842</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/80">Pending</span>
              <span className="font-bold text-warning">12</span>
            </div>
            <div className="pt-2">
              <div className="flex justify-between">
                <span className="text-white/80">Attendance Rate</span>
                <span className="font-bold">92%</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Right Content - scrollable */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-6" style={{ maxHeight: "calc(100vh - 120px)" }}>
        {activeMainTab === "profiles" && (
          <>
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-3xl font-bold mt-1">856</p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-sm">
                    <span>Active</span>
                    <span className="font-medium">842</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span>Graduated</span>
                    <span className="font-medium">14</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">New This Term</p>
                    <p className="text-3xl font-bold mt-1 text-green-600">48</p>
                  </div>
                  <div className="p-3 bg-green-100 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full w-3/4"></div>
                    </div>
                    <span>74% increase</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Average Score</p>
                    <p className="text-3xl font-bold mt-1">78.5%</p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <BarChart className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full w-3/5"></div>
                    </div>
                    <span>Class Average</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Attendance Rate</p>
                    <p className="text-3xl font-bold mt-1">92%</p>
                  </div>
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <Calendar className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4" />
                    <span>Avg. 55 days/term</span>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold">Student Directory</h2>
                  <p className="text-gray-600">Manage and view all student profiles</p>
                </div>
                <div className="flex gap-3">
                  <Input
                    placeholder="Search by name, reg no, or class..."
                    className="w-full md:w-64"
                  />
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>
                        <UserPlus className="mr-2 h-4 w-4" />
                        Add Student
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>Register New Student</DialogTitle>
                        <DialogDescription>
                          Fill in all required information to register a new student.
                        </DialogDescription>
                      </DialogHeader>
                      {/* Registration form would go here */}
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Reg. No</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Gender</TableHead>
                    <TableHead>Guardian</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>
                              {student.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{student.name}</p>
                            <p className="text-sm text-muted-foreground">{student.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono">{student.regNo}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{student.class}</Badge>
                      </TableCell>
                      <TableCell>{student.gender}</TableCell>
                      <TableCell>{student.guardian}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Mail className="h-4 w-4 text-gray-400" />
                          <Phone className="h-4 w-4 text-gray-400" />
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={
                          student.status === 'active' ? 'bg-green-100 text-green-800' :
                            student.status === 'graduated' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                        }>
                          {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">View</Button>
                          <Button size="sm" variant="ghost">Edit</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </>
        )}

        {activeMainTab === "registration" && (
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-2">Student Registration Portal</h2>
            <p className="text-gray-600 mb-6">Register new students and manage pending applications</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-4">Student Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>First Name *</Label>
                        <Input placeholder="Enter first name" />
                      </div>
                      <div>
                        <Label>Last Name *</Label>
                        <Input placeholder="Enter last name" />
                      </div>
                      <div>
                        <Label>Date of Birth *</Label>
                        <Input type="date" />
                      </div>
                      <div>
                        <Label>Gender *</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Class Level *</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select class" />
                          </SelectTrigger>
                          <SelectContent>
                            {loadingEducationLevels ? (
                              <SelectItem value="loading" disabled>Loading education levels...</SelectItem>
                            ) : (
                              educationLevels.flatMap(level =>
                                level.grades.map(grade => (
                                  <SelectItem key={`${level.id}-${grade}`} value={`${level.id}-${grade}`}>
                                    {grade}
                                  </SelectItem>
                                ))
                              )
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Registration Number</Label>
                        <Input placeholder="Auto-generated" disabled />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6">
                    <h3 className="font-semibold mb-4">Guardian Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Guardian Name *</Label>
                        <Input placeholder="Full name" />
                      </div>
                      <div>
                        <Label>Relationship *</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select relationship" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="father">Father</SelectItem>
                            <SelectItem value="mother">Mother</SelectItem>
                            <SelectItem value="guardian">Guardian</SelectItem>
                            <SelectItem value="sibling">Sibling</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Phone Number *</Label>
                        <Input placeholder="+256 XXX XXX XXX" />
                      </div>
                      <div>
                        <Label>Email Address</Label>
                        <Input type="email" placeholder="email@example.com" />
                      </div>
                      <div className="md:col-span-2">
                        <Label>Address</Label>
                        <Input placeholder="Complete residential address" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6">
                    <h3 className="font-semibold mb-4">Medical Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Blood Group</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select blood group" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="a+">A+</SelectItem>
                            <SelectItem value="a-">A-</SelectItem>
                            <SelectItem value="b+">B+</SelectItem>
                            <SelectItem value="b-">B-</SelectItem>
                            <SelectItem value="o+">O+</SelectItem>
                            <SelectItem value="o-">O-</SelectItem>
                            <SelectItem value="ab+">AB+</SelectItem>
                            <SelectItem value="ab-">AB-</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Allergies</Label>
                        <Input placeholder="List any allergies" />
                      </div>
                      <div className="md:col-span-2">
                        <Label>Medical Conditions</Label>
                        <Textarea placeholder="Any pre-existing medical conditions" />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button className="flex-1">Register Student</Button>
                    <Button variant="outline">Save as Draft</Button>
                    <Button variant="ghost">Cancel</Button>
                  </div>
                </div>
              </div>

              <div>
                <Card className="p-4">
                  <h4 className="font-semibold mb-4">Registration Status</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Total Registered</span>
                      <Badge>856</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Pending Review</span>
                      <Badge variant="outline" className="bg-yellow-50">12</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">This Month</span>
                      <Badge variant="outline" className="bg-green-50">24</Badge>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className="font-semibold mb-3">Quick Actions</h4>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        <Copy className="mr-2 h-4 w-4" />
                        Duplicate Last Entry
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Upload className="mr-2 h-4 w-4" />
                        Bulk Upload CSV
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Printer className="mr-2 h-4 w-4" />
                        Print Admission Form
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </Card>
        )}

        {activeMainTab === "report" && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">Report Card Template Builder</h2>
                <p className="text-gray-600">Design and customize report card templates for different academic levels</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setPreviewMode(!previewMode)}>
                  <Eye className="mr-2 h-4 w-4" />
                  {previewMode ? 'Edit Template' : 'Preview'}
                </Button>
                <Button onClick={handleSaveTemplate}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Template
                </Button>
              </div>
            </div>

            {previewMode ? (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Template Preview</h3>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={handleDownloadPDF}>
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF
                    </Button>
                    <Button onClick={handlePrint}>
                      <Printer className="mr-2 h-4 w-4" />
                      Print
                    </Button>
                    <Button onClick={() => setPreviewMode(false)}>
                      <Settings className="mr-2 h-4 w-4" />
                      Edit Template
                    </Button>
                  </div>
                </div>
                <TemplatePreview />
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Configuration */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Template Selection */}
                  <Card className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">Template Configuration</h3>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Template Name"
                          value={templateName}
                          onChange={(e) => setTemplateName(e.target.value)}
                          className="w-48"
                        />
                        <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {loadingEducationLevels ? (
                              <SelectItem value="loading" disabled>Loading education levels...</SelectItem>
                            ) : (
                              educationLevels.map((level) => (
                                <SelectItem key={level.id} value={level.id}>
                                  {level.name}
                                </SelectItem>
                              ))
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Tabs defaultValue="school">
                      <TabsList className="grid grid-cols-4">
                        <TabsTrigger value="school">
                          <School className="h-4 w-4 mr-2" />
                          School
                        </TabsTrigger>
                        <TabsTrigger value="subjects">
                          <BookOpen className="h-4 w-4 mr-2" />
                          Subjects
                        </TabsTrigger>
                        <TabsTrigger value="grading">
                          <Calculator className="h-4 w-4 mr-2" />
                          Grading
                        </TabsTrigger>
                        <TabsTrigger value="branding">
                          <LayoutTemplate className="h-4 w-4 mr-2" />
                          Branding
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="school" className="space-y-4 pt-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label>School Name</Label>
                            <Input
                              value={schoolInfo.name}
                              onChange={(e) => setSchoolInfo({ ...schoolInfo, name: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>Principal Name</Label>
                            <Input
                              value={schoolInfo.principalName}
                              onChange={(e) => setSchoolInfo({ ...schoolInfo, principalName: e.target.value })}
                            />
                          </div>
                          <div className="md:col-span-2">
                            <Label>Address</Label>
                            <Input
                              value={schoolInfo.address}
                              onChange={(e) => setSchoolInfo({ ...schoolInfo, address: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>Phone</Label>
                            <Input
                              value={schoolInfo.phone}
                              onChange={(e) => setSchoolInfo({ ...schoolInfo, phone: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>Email</Label>
                            <Input
                              type="email"
                              value={schoolInfo.email}
                              onChange={(e) => setSchoolInfo({ ...schoolInfo, email: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>School Motto</Label>
                            <Input
                              value={schoolInfo.motto}
                              onChange={(e) => setSchoolInfo({ ...schoolInfo, motto: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>Established Year</Label>
                            <Input
                              value={schoolInfo.established}
                              onChange={(e) => setSchoolInfo({ ...schoolInfo, established: e.target.value })}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                          <div>
                            <Label>School Logo</Label>
                            <div
                              className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-primary"
                              onClick={() => fileInputRef.current?.click()}
                            >
                              <input
                                type="file"
                                title="Upload School Logo"
                                ref={fileInputRef}
                                className="hidden"
                                accept="image/*"
                                onChange={handleLogoUpload}
                              />
                              {schoolInfo.logo ? (
                                <div className="flex items-center justify-center">
                                  <img
                                    src={URL.createObjectURL(schoolInfo.logo)}
                                    alt="Logo preview"
                                    className="h-20 w-20 object-contain"
                                  />
                                </div>
                              ) : (
                                <>
                                  <ImageIcon className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                                  <p className="text-sm text-gray-600">Click to upload logo</p>
                                  <p className="text-xs text-gray-500">PNG, JPG up to 2MB</p>
                                </>
                              )}
                            </div>
                          </div>
                          <div>
                            <Label>Principal Signature</Label>
                            <div className="border-2 border-dashed rounded-lg p-6 text-center">
                              <Upload className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                              <p className="text-sm text-gray-600">Upload signature image</p>
                              <p className="text-xs text-gray-500">PNG with transparent background</p>
                            </div>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="subjects" className="space-y-4 pt-4">
                        <div className="p-4 border rounded-lg bg-gray-50">
                          <h4 className="font-medium mb-3">Add New Subject</h4>
                          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                            <div>
                              <Label>Subject Name</Label>
                              <Input
                                value={newSubject.name}
                                onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                                placeholder="Mathematics"
                              />
                            </div>
                            <div>
                              <Label>Code</Label>
                              <Input
                                value={newSubject.code}
                                onChange={(e) => setNewSubject({ ...newSubject, code: e.target.value })}
                                placeholder="MATH"
                              />
                            </div>
                            <div>
                              <Label>Max Score</Label>
                              <Input
                                type="number"
                                value={newSubject.maxScore}
                                onChange={(e) => setNewSubject({ ...newSubject, maxScore: parseInt(e.target.value) || 100 })}
                              />
                            </div>
                            <div>
                              <Label>Category</Label>
                              <Select
                                value={newSubject.category}
                                onValueChange={(value: any) => setNewSubject({ ...newSubject, category: value })}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="core">Core</SelectItem>
                                  <SelectItem value="elective">Elective</SelectItem>
                                  <SelectItem value="extracurricular">Extracurricular</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="flex items-end">
                              <Button onClick={addSubject} className="w-full">
                                <Plus className="h-4 w-4 mr-2" />
                                Add
                              </Button>
                            </div>
                          </div>
                        </div>

                        <div className="overflow-x-auto">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Subject Name</TableHead>
                                <TableHead>Code</TableHead>
                                <TableHead>Max Score</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Actions</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {subjects.map((subject) => (
                                <TableRow key={subject.id}>
                                  <TableCell className="font-medium">{subject.name}</TableCell>
                                  <TableCell>
                                    <Badge variant="outline">{subject.code}</Badge>
                                  </TableCell>
                                  <TableCell>{subject.maxScore}</TableCell>
                                  <TableCell>
                                    <Badge className={
                                      subject.category === 'core' ? 'bg-blue-100 text-blue-800' :
                                        subject.category === 'elective' ? 'bg-green-100 text-green-800' :
                                          'bg-purple-100 text-purple-800'
                                    }>
                                      {subject.category}
                                    </Badge>
                                  </TableCell>
                                  <TableCell>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => removeSubject(subject.id)}
                                      className="text-destructive hover:text-destructive"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </TabsContent>

                      <TabsContent value="grading" className="space-y-4 pt-4">
                        <div className="p-4 border rounded-lg bg-gray-50 mb-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium">Grading Scale</h4>
                            <Button variant="outline" size="sm" onClick={addGradingScale}>
                              <Plus className="h-4 w-4 mr-2" />
                              Add Grade
                            </Button>
                          </div>
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Grade</TableHead>
                                <TableHead>Min Score</TableHead>
                                <TableHead>Max Score</TableHead>
                                <TableHead>Descriptor</TableHead>
                                <TableHead></TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {gradingScales.map((scale, index) => (
                                <TableRow key={index}>
                                  <TableCell>
                                    <Input
                                      value={scale.grade}
                                      onChange={(e) => updateGradingScale(index, 'grade', e.target.value)}
                                      className="w-20"
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Input
                                      type="number"
                                      value={scale.min}
                                      onChange={(e) => updateGradingScale(index, 'min', e.target.value)}
                                      className="w-24"
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Input
                                      type="number"
                                      value={scale.max}
                                      onChange={(e) => updateGradingScale(index, 'max', e.target.value)}
                                      className="w-24"
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Input
                                      value={scale.descriptor}
                                      onChange={(e) => updateGradingScale(index, 'descriptor', e.target.value)}
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => setGradingScales(gradingScales.filter((_, i) => i !== index))}
                                      className="text-destructive"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>

                        <div className="p-4 border rounded-lg">
                          <h4 className="font-medium mb-3">Grading System Type</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <Button variant="outline" className="h-auto py-4">
                              <div className="text-center">
                                <div className="text-lg font-bold">100%</div>
                                <div className="text-sm">Percentage</div>
                              </div>
                            </Button>
                            <Button variant="outline" className="h-auto py-4">
                              <div className="text-center">
                                <div className="text-lg font-bold">A-F</div>
                                <div className="text-sm">Letter Grades</div>
                              </div>
                            </Button>
                            <Button variant="outline" className="h-auto py-4">
                              <div className="text-center">
                                <div className="text-lg font-bold">✓✗</div>
                                <div className="text-sm">Competency</div>
                              </div>
                            </Button>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="branding" className="space-y-4 pt-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label>Primary Color</Label>
                            <div className="flex gap-2">
                              <input
                                type="color"
                                value="#003366"
                                className="w-12 h-12"
                                title="Primary Color"
                              />
                              <Input value="#003366" readOnly title="Primary Color Code" aria-label="Primary Color" />
                            </div>
                          </div>
                          <div>
                            <Label>Secondary Color</Label>
                            <div className="flex gap-2">
                              <input
                                type="color"
                                value="#FF6600"
                                className="w-12 h-12"
                                title="Secondary Color"
                              />
                              <Input value="#FF6600" readOnly title="Secondary Color Code" aria-label="Secondary Color" />
                            </div>
                          </div>
                          <div>
                            <Label>Logo Position</Label>
                            <Select defaultValue="left">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="left">Left Aligned</SelectItem>
                                <SelectItem value="center">Centered</SelectItem>
                                <SelectItem value="right">Right Aligned</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Font Style</Label>
                            <Select defaultValue="inter">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="inter">Inter (Modern)</SelectItem>
                                <SelectItem value="serif">Serif (Traditional)</SelectItem>
                                <SelectItem value="mono">Monospace (Technical)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="p-4 border rounded-lg mt-4">
                          <h4 className="font-medium mb-3">Report Elements</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <Label>Include Attendance Section</Label>
                              <div className="h-6 w-12 bg-primary rounded-full relative">
                                <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <Label>Include Co-curricular Activities</Label>
                              <div className="h-6 w-12 bg-gray-300 rounded-full relative">
                                <div className="absolute left-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <Label>Include Teacher Signatures</Label>
                              <div className="h-6 w-12 bg-primary rounded-full relative">
                                <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <Label>Show Student Photo</Label>
                              <div className="h-6 w-12 bg-primary rounded-full relative">
                                <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </Card>
                </div>

                {/* Right Column - Templates & Actions */}
                <div className="space-y-6">
                  {/* Saved Templates */}
                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">Saved Templates</h3>
                    <div className="space-y-3">
                      {reportTemplates.map((template) => (
                        <div
                          key={template.id}
                          className={`p-3 border rounded-lg cursor-pointer transition-all hover:border-primary ${activeTemplate === template.id ? 'border-primary bg-primary/5' : ''
                            }`}
                          onClick={() => setActiveTemplate(template.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{template.name}</p>
                              <p className="text-sm text-gray-600">{template.level}</p>
                            </div>
                            {activeTemplate === template.id && (
                              <Check className="h-5 w-5 text-primary" />
                            )}
                          </div>
                          <div className="mt-2 flex gap-2">
                            <Badge variant="outline" className="text-xs">
                              {template.subjects.length} subjects
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {template.gradingSystem.type}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      <Plus className="h-4 w-4 mr-2" />
                      New Template
                    </Button>
                  </Card>

                  {/* Quick Actions */}
                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <Button className="w-full justify-start" onClick={handleGenerateReport}>
                        <FileText className="mr-3 h-5 w-5" />
                        Generate Sample Report
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={handleBulkGenerate}>
                        <Users className="mr-3 h-5 w-5" />
                        Bulk Generate Reports
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={handlePrint}>
                        <Printer className="mr-3 h-5 w-5" />
                        Print Preview
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={handleDownloadPDF}>
                        <Download className="mr-3 h-5 w-5" />
                        Export as PDF
                      </Button>
                    </div>
                  </Card>

                  {/* Budget Summary */}
                  <Card className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <CreditCard className="h-5 w-5 text-gray-600" />
                      <h3 className="font-semibold">Budget Summary</h3>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total Budget</span>
                        <span className="font-bold">UGX {parseInt(budgetInfo.totalBudget).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Expenses</span>
                        <span className="font-bold text-red-600">UGX {parseInt(budgetInfo.expenses).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Term Fees</span>
                        <span className="font-bold">UGX {parseInt(budgetInfo.termFees).toLocaleString()}</span>
                      </div>
                      <div className="pt-3 border-t">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Remaining</span>
                          <span className="font-bold text-green-600">
                            UGX {(parseInt(budgetInfo.totalBudget) - parseInt(budgetInfo.expenses)).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            )}
          </Card>
        )}

        {activeMainTab === "academic" && (
          <Card className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold">Academic Performance Dashboard</h2>
                <p className="text-gray-600">Track and analyze student academic performance</p>
              </div>
              <div className="flex gap-3">
                <Select defaultValue="term3">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="term1">Term 1</SelectItem>
                    <SelectItem value="term2">Term 2</SelectItem>
                    <SelectItem value="term3">Term 3</SelectItem>
                    <SelectItem value="year">Full Year</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="2024">
                  <SelectTrigger className="w-28">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                    <SelectItem value="2022">2022</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">School Average</p>
                    <p className="text-3xl font-bold text-green-600">78.5%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-3/4"></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">+2.3% from last term</p>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Top Performers</p>
                    <p className="text-3xl font-bold">124</p>
                  </div>
                  <Award className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-xs text-gray-500 mt-2">Students with A grades</p>
              </Card>

              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Need Support</p>
                    <p className="text-3xl font-bold text-yellow-600">45</p>
                  </div>
                  <Bell className="h-8 w-8 text-yellow-600" />
                </div>
                <p className="text-xs text-gray-500 mt-2">Below 50% average</p>
              </Card>

              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Attendance Rate</p>
                    <p className="text-3xl font-bold">92%</p>
                  </div>
                  <Calendar className="h-8 w-8 text-purple-600" />
                </div>
                <p className="text-xs text-gray-500 mt-2">Average attendance</p>
              </Card>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rank</TableHead>
                    <TableHead>Student Name</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Average Score</TableHead>
                    <TableHead>Mathematics</TableHead>
                    <TableHead>English</TableHead>
                    <TableHead>Science</TableHead>
                    <TableHead>Overall Grade</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[1, 2, 3, 4, 5].map((rank) => (
                    <TableRow key={rank}>
                      <TableCell>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${rank === 1 ? 'bg-yellow-100 text-yellow-800' :
                            rank === 2 ? 'bg-gray-100 text-gray-800' :
                              rank === 3 ? 'bg-orange-100 text-orange-800' :
                                'bg-blue-50 text-blue-800'
                          }`}>
                          {rank}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>JD</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">John Doe</p>
                            <p className="text-sm text-gray-600">STU00{rank}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">SSS {rank}</Badge>
                      </TableCell>
                      <TableCell className="font-bold text-lg">
                        {95 - rank * 2}.{5 - rank}%
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">92%</span>
                          <Badge className="bg-green-100 text-green-800">A</Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">88%</span>
                          <Badge className="bg-green-100 text-green-800">A</Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">90%</span>
                          <Badge className="bg-green-100 text-green-800">A</Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-800">A+</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <span className="text-sm text-green-600">+{5 - rank}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline">View Details</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Subject Performance</h3>
                <div className="space-y-4">
                  {['Mathematics', 'English', 'Science', 'Social Studies'].map((subject, idx) => (
                    <div key={subject} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-blue-600" />
                        </div>
                        <span className="font-medium">{subject}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{(85 + idx * 3)}.5%</p>
                        <p className="text-sm text-gray-600">Class Average</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">Performance Trends</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Term 1</span>
                      <span className="text-sm font-medium">74.2%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full w-3/4"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Term 2</span>
                      <span className="text-sm font-medium">78.5%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full w-4/5"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Term 3</span>
                      <span className="text-sm font-medium">82.1%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full w-5/6"></div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

const CommunicationContent = () => {
  const [activeTab, setActiveTab] = useState("compose");
  const [messageType, setMessageType] = useState("sms");

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 h-full">
      {/* Left sidebar - now with bg-sidebar */}
      <div className="w-full lg:w-64 flex-shrink-0 space-y-4 lg:space-y-2 bg-teal-600 p-4">
        {/* Mobile horizontal tabs (visible on small screens) */}
        <div className="lg:hidden overflow-x-auto pb-2">
          <div className="flex gap-2 min-w-max">
            <Button
              variant={activeTab === "compose" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("compose")}
              className="flex-shrink-0"
            >
              <Send className="mr-2 h-4 w-4" />
              Compose
            </Button>
            <Button
              variant={activeTab === "history" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("history")}
              className="flex-shrink-0"
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              History
            </Button>
            <Button
              variant={activeTab === "templates" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("templates")}
              className="flex-shrink-0"
            >
              <FileText className="mr-2 h-4 w-4" />
              Templates
            </Button>
            <Button
              variant={activeTab === "settings" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("settings")}
              className="flex-shrink-0"
            >
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>

        {/* Desktop vertical tabs (hidden on mobile) */}
        <div className="hidden lg:block p-2 text-white">
          <div className="p-2 mb-2">
            <h2 className="font-bold text-lg text-white drop-shadow-sm">Communication</h2>
            <p className="text-xs text-black/90 drop-shadow-sm">Send messages & manage templates</p>
          </div>
          <Button
            variant={activeTab === "compose" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start mb-1 text-white bg-transparent",
              activeTab === "compose" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("compose")}
          >
            <Send className="mr-2 h-4 w-4" />
            Compose Message
          </Button>
          <Button
            variant={activeTab === "history" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start mb-1 text-white bg-transparent",
              activeTab === "history" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("history")}
          >
            <MessageSquare className="mr-2 h-4 w-4" />
            Message History
          </Button>
          <Button
            variant={activeTab === "templates" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start mb-1 text-white bg-transparent",
              activeTab === "templates" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("templates")}
          >
            <FileText className="mr-2 h-4 w-4" />
            Templates
          </Button>
          <Button
            variant={activeTab === "settings" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start text-white bg-transparent",
              activeTab === "settings" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("settings")}
          >
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </div>

        {/* Quick Summary Card - shown on both mobile and desktop */}
        <Card className="p-4">
          <h4 className="font-semibold mb-2 flex items-center text-sm">
            <MessageSquare className="h-4 w-4 mr-2 text-primary" />
            Message Stats
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sent</span>
              <span className="font-bold">1,248</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivered</span>
              <span className="font-bold text-success">1,195</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Pending</span>
              <span className="font-bold text-warning">28</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Failed</span>
              <span className="font-bold text-destructive">25</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Right content - scrollable */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-6" style={{ maxHeight: "calc(100vh - 120px)" }}>
        {activeTab === "compose" && (
          <>

            <Card className="p-6">
              <h2 className="mb-6 text-xl font-bold">Send New Message</h2>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label>Message Type</Label>
                    <div className="mt-2 flex gap-2">
                      <Button
                        variant={messageType === "sms" ? "default" : "outline"}
                        onClick={() => setMessageType("sms")}
                        className="flex-1"
                      >
                        SMS
                      </Button>
                      <Button
                        variant={messageType === "whatsapp" ? "default" : "outline"}
                        onClick={() => setMessageType("whatsapp")}
                        className="flex-1"
                      >
                        WhatsApp
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label>Recipient Group</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select group" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-parents">All Parents</SelectItem>
                        <SelectItem value="all-teachers">All Teachers</SelectItem>
                        <SelectItem value="jss1">JSS 1 Parents</SelectItem>
                        <SelectItem value="sss3">SSS 3 Parents</SelectItem>
                        <SelectItem value="custom">Custom List</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Subject</Label>
                  <Input placeholder="Enter message subject" />
                </div>

                <div>
                  <Label>Message Content</Label>
                  <Textarea
                    placeholder={`Type your ${messageType === "sms" ? "SMS" : "WhatsApp"} message here...`}
                    className="min-h-32"
                  />
                  <p className="mt-1 text-sm text-muted-foreground">
                    {messageType === "sms" ? "Character count: 0/160" : "No character limit"}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <Button>
                    <Send className="mr-2 h-4 w-4" />
                    Send Now
                  </Button>
                  <Button variant="outline">
                    <Clock className="mr-2 h-4 w-4" />
                    Schedule
                  </Button>
                  <Button variant="outline">Save as Draft</Button>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4 font-bold">Quick Send Templates</h3>
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    title: "Fee Reminder",
                    preview: "Dear parent, kindly complete outstanding fees...",
                    type: "SMS",
                  },
                  {
                    title: "Exam Schedule",
                    preview: "The mid-term examination schedule is as follows...",
                    type: "WhatsApp",
                  },
                  {
                    title: "Event Notification",
                    preview: "You are invited to our annual sports day...",
                    type: "SMS",
                  },
                ].map((template, i) => (
                  <Card key={i} className="p-4 hover:shadow-lg transition-shadow">
                    <div className="mb-2 flex items-start justify-between">
                      <h4 className="font-bold">{template.title}</h4>
                      <Badge variant="outline">{template.type}</Badge>
                    </div>
                    <p className="mb-3 text-sm text-muted-foreground">{template.preview}</p>
                    <Button size="sm" variant="outline" className="w-full">
                      Use Template
                    </Button>
                  </Card>
                ))}
              </div>
            </Card>
          </>
        )}

        {activeTab === "history" && (
          <Card className="p-6">
            <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <h2 className="text-xl font-bold">Message History</h2>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input placeholder="Search messages..." className="w-full sm:w-64" />
                <Select>
                  <SelectTrigger className="w-full sm:w-32">
                    <SelectValue placeholder="Filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="sent">Sent</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Delivered</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>2024-01-15 10:30</TableCell>
                    <TableCell className="font-medium">Fee Reminder - Term 1</TableCell>
                    <TableCell>SMS</TableCell>
                    <TableCell>850</TableCell>
                    <TableCell className="text-success">845</TableCell>
                    <TableCell><Badge className="bg-success">Sent</Badge></TableCell>
                    <TableCell><Button size="sm" variant="outline">View</Button></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2024-01-14 14:15</TableCell>
                    <TableCell className="font-medium">Exam Timetable</TableCell>
                    <TableCell>WhatsApp</TableCell>
                    <TableCell>850</TableCell>
                    <TableCell className="text-success">842</TableCell>
                    <TableCell><Badge className="bg-success">Sent</Badge></TableCell>
                    <TableCell><Button size="sm" variant="outline">View</Button></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2024-01-14 09:00</TableCell>
                    <TableCell className="font-medium">Parent-Teacher Meeting</TableCell>
                    <TableCell>SMS</TableCell>
                    <TableCell>850</TableCell>
                    <TableCell className="text-warning">820</TableCell>
                    <TableCell><Badge className="bg-warning">Pending</Badge></TableCell>
                    <TableCell><Button size="sm" variant="outline">View</Button></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </Card>
        )}

        {activeTab === "templates" && (
          <Card className="p-6">
            <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <h2 className="text-xl font-bold">Message Templates</h2>
              <Button>Create New Template</Button>
            </div>

            <div className="space-y-4">
              {[
                {
                  name: "Fee Reminder",
                  content: "Dear {parent_name}, your ward {student_name} in {class} has outstanding fees of {amount}. Kindly settle by {date}.",
                  category: "Finance",
                },
                {
                  name: "Attendance Alert",
                  content: "Dear {parent_name}, {student_name} was absent from school today {date}. Please contact the school if this was authorized.",
                  category: "Attendance",
                },
                {
                  name: "Academic Performance",
                  content: "Dear {parent_name}, {student_name}'s performance in {subject} requires attention. Current grade: {grade}. Please schedule a meeting.",
                  category: "Academics",
                },
              ].map((template, i) => (
                <Card key={i} className="p-4 hover:shadow-lg transition-shadow">
                  <div className="mb-2 flex flex-col sm:flex-row items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold">{template.name}</h3>
                      <Badge variant="outline" className="mt-1">{template.category}</Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Edit</Button>
                      <Button size="sm" variant="outline">Use</Button>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{template.content}</p>
                </Card>
              ))}
            </div>
          </Card>
        )}

        {activeTab === "settings" && (
          <Card className="p-6">
            <h2 className="mb-6 text-xl font-bold">Communication Settings</h2>
            <div className="space-y-6">
              <div>
                <h3 className="mb-3 font-bold">SMS Configuration</h3>
                <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                  <div>
                    <Label>SMS Provider</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select provider" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="twilio">Twilio</SelectItem>
                        <SelectItem value="termii">Termii</SelectItem>
                        <SelectItem value="bulksms">BulkSMS Nigeria</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Sender ID</Label>
                    <Input placeholder="SCHOOL" />
                  </div>
                  <div>
                    <Label>API Key</Label>
                    <Input type="password" placeholder="Enter API key" />
                  </div>
                  <div>
                    <Label>SMS Balance</Label>
                    <Input value="15,420 credits" disabled />
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <h3 className="mb-3 font-bold">WhatsApp Configuration</h3>
                <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                  <div>
                    <Label>WhatsApp Business Account</Label>
                    <Input placeholder="Enter phone number" />
                  </div>
                  <div>
                    <Label>API Token</Label>
                    <Input type="password" placeholder="Enter API token" />
                  </div>
                  <div className="md:col-span-2">
                    <Label>Webhook URL</Label>
                    <Input placeholder="https://..." />
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <h3 className="mb-3 font-bold">Notification Preferences</h3>
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border p-3 gap-4">
                    <div>
                      <p className="font-medium">Send delivery reports</p>
                      <p className="text-sm text-muted-foreground">Get notified when messages are delivered</p>
                    </div>
                    <input type="checkbox" defaultChecked aria-label="Send delivery reports" />
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border p-3 gap-4">
                    <div>
                      <p className="font-medium">Auto-retry failed messages</p>
                      <p className="text-sm text-muted-foreground">Automatically retry sending failed messages</p>
                    </div>
                    <input type="checkbox" defaultChecked aria-label="Auto-retry failed messages" />
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border p-3 gap-4">
                    <div>
                      <p className="font-medium">Low balance alerts</p>
                      <p className="text-sm text-muted-foreground">Get notified when SMS balance is low</p>
                    </div>
                    <input type="checkbox" defaultChecked aria-label="Low balance alerts" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button>Save Settings</Button>
                <Button variant="outline">Test Connection</Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

const InventoryContent = () => {
  const [activeTab, setActiveTab] = useState("items");

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 h-full">
      {/* Left sidebar - now with bg-sidebar */}
      <div className="w-full lg:w-64 flex-shrink-0 space-y-4 lg:space-y-2 bg-teal-600 p-4">
        {/* Mobile horizontal tabs (visible on small screens) */}
        <div className="lg:hidden overflow-x-auto pb-2">
          <div className="flex gap-2 min-w-max">
            <Button
              variant={activeTab === "items" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("items")}
              className="flex-shrink-0"
            >
              <Package className="mr-2 h-4 w-4" />
              Items
            </Button>
            <Button
              variant={activeTab === "assets" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("assets")}
              className="flex-shrink-0"
            >
              <BarChart className="mr-2 h-4 w-4" />
              Assets
            </Button>
            <Button
              variant={activeTab === "procurement" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("procurement")}
              className="flex-shrink-0"
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Procurement
            </Button>
            <Button
              variant={activeTab === "reports" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("reports")}
              className="flex-shrink-0"
            >
              <FileText className="mr-2 h-4 w-4" />
              Reports
            </Button>
          </div>
        </div>

        {/* Desktop vertical tabs (hidden on mobile) */}
        <div className="hidden lg:block p-2 text-white">
          <div className="p-2 mb-2">
            <h2 className="font-bold text-lg text-white drop-shadow-sm">Inventory</h2>
            <p className="text-xs text-black/90 drop-shadow-sm">Manage stock & assets</p>
          </div>
          <Button
            variant={activeTab === "items" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start mb-1 text-white bg-transparent",
              activeTab === "items" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("items")}
          >
            <Package className="mr-2 h-4 w-4" />
            Inventory Items
          </Button>
          <Button
            variant={activeTab === "assets" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start mb-1 text-white bg-transparent",
              activeTab === "assets" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("assets")}
          >
            <BarChart className="mr-2 h-4 w-4" />
            Fixed Assets
          </Button>
          <Button
            variant={activeTab === "procurement" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start mb-1 text-white bg-transparent",
              activeTab === "procurement" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("procurement")}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Procurement
          </Button>
          <Button
            variant={activeTab === "reports" ? "default" : "ghost"}
            className={cn(
              "w-full justify-start text-white bg-transparent",
              activeTab === "reports" ? "bg-white/20 shadow-md" : "hover:bg-orange-500 hover:text-white hover:shadow-lg"
            )}
            onClick={() => setActiveTab("reports")}
          >
            <FileText className="mr-2 h-4 w-4" />
            Reports
          </Button>
        </div>

        {/* Quick Summary Card - shown on both mobile and desktop */}
        <Card className="p-4">
          <h4 className="font-semibold mb-2 flex items-center text-sm">
            <Package className="h-4 w-4 mr-2 text-primary" />
            Inventory Overview
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-white/80">Total Items</span>
              <span className="font-bold">248</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/80">In Stock</span>
              <span className="font-bold text-success">198</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/80">Low Stock</span>
              <span className="font-bold text-warning">32</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/80">Out of Stock</span>
              <span className="font-bold text-destructive">18</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Right content - scrollable */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-6" style={{ maxHeight: "calc(100vh - 120px)" }}>
        {activeTab === "items" && (
          <>

            <Card className="p-6">
              <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Store Inventory</h2>
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <Input placeholder="Search items..." className="w-full sm:w-64" />
                  <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Item
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item Code</TableHead>
                      <TableHead>Item Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Unit</TableHead>
                      <TableHead>Unit Price</TableHead>
                      <TableHead>Total Value</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>ITM001</TableCell>
                      <TableCell className="font-medium">Exercise Books (60 leaves)</TableCell>
                      <TableCell>Stationery</TableCell>
                      <TableCell className="font-bold">450</TableCell>
                      <TableCell>Pieces</TableCell>
                      <TableCell>₦250</TableCell>
                      <TableCell>₦112,500</TableCell>
                      <TableCell><Badge className="bg-success">In Stock</Badge></TableCell>
                      <TableCell><Button size="sm" variant="outline">Edit</Button></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>ITM002</TableCell>
                      <TableCell className="font-medium">Whiteboard Markers</TableCell>
                      <TableCell>Teaching Aids</TableCell>
                      <TableCell className="font-bold text-warning">15</TableCell>
                      <TableCell>Packs</TableCell>
                      <TableCell>₦800</TableCell>
                      <TableCell>₦12,000</TableCell>
                      <TableCell><Badge className="bg-warning">Low Stock</Badge></TableCell>
                      <TableCell><Button size="sm" variant="outline">Reorder</Button></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>ITM003</TableCell>
                      <TableCell className="font-medium">Science Lab Chemicals</TableCell>
                      <TableCell>Lab Supplies</TableCell>
                      <TableCell className="font-bold text-destructive">0</TableCell>
                      <TableCell>Sets</TableCell>
                      <TableCell>₦15,000</TableCell>
                      <TableCell>₦0</TableCell>
                      <TableCell><Badge variant="destructive">Out of Stock</Badge></TableCell>
                      <TableCell><Button size="sm" variant="destructive">Order Now</Button></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>ITM004</TableCell>
                      <TableCell className="font-medium">Textbooks - Mathematics JSS1</TableCell>
                      <TableCell>Textbooks</TableCell>
                      <TableCell className="font-bold">85</TableCell>
                      <TableCell>Units</TableCell>
                      <TableCell>₦2,500</TableCell>
                      <TableCell>₦212,500</TableCell>
                      <TableCell><Badge className="bg-success">In Stock</Badge></TableCell>
                      <TableCell><Button size="sm" variant="outline">Edit</Button></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4 font-bold">Stock Categories Overview</h3>
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { category: "Stationery", items: 85, value: "₦450,000" },
                  { category: "Textbooks", items: 42, value: "₦680,000" },
                  { category: "Lab Supplies", items: 38, value: "₦320,000" },
                  { category: "Sports Equipment", items: 28, value: "₦180,000" },
                ].map((cat, i) => (
                  <Card key={i} className="p-4 hover:shadow-lg transition-shadow">
                    <h4 className="font-bold">{cat.category}</h4>
                    <div className="mt-2 space-y-1">
                      <p className="text-sm text-muted-foreground">{cat.items} items</p>
                      <p className="text-xl font-bold">{cat.value}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </>
        )}

        {activeTab === "assets" && (
          <>


            <Card className="p-6">
              <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Fixed Assets Register</h2>
                <Button>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Register Asset
                </Button>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Asset ID</TableHead>
                      <TableHead>Asset Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Purchase Date</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>Condition</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>AST001</TableCell>
                      <TableCell className="font-medium">Desktop Computer</TableCell>
                      <TableCell>ICT Equipment</TableCell>
                      <TableCell>Computer Lab</TableCell>
                      <TableCell>2022-03-15</TableCell>
                      <TableCell>₦185,000</TableCell>
                      <TableCell><Badge className="bg-success">Excellent</Badge></TableCell>
                      <TableCell><Button size="sm" variant="outline">View</Button></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>AST002</TableCell>
                      <TableCell className="font-medium">School Bus</TableCell>
                      <TableCell>Transportation</TableCell>
                      <TableCell>Parking Lot</TableCell>
                      <TableCell>2020-08-10</TableCell>
                      <TableCell>₦3,500,000</TableCell>
                      <TableCell><Badge className="bg-success">Good</Badge></TableCell>
                      <TableCell><Button size="sm" variant="outline">View</Button></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>AST003</TableCell>
                      <TableCell className="font-medium">Projector</TableCell>
                      <TableCell>Teaching Equipment</TableCell>
                      <TableCell>Auditorium</TableCell>
                      <TableCell>2021-11-20</TableCell>
                      <TableCell>₦120,000</TableCell>
                      <TableCell><Badge className="bg-warning">Under Repair</Badge></TableCell>
                      <TableCell><Button size="sm" variant="outline">View</Button></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>
          </>
        )}

        {activeTab === "procurement" && (
          <>
            <Card className="p-6">
              <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Purchase Requests</h2>
                <Button>Create Request</Button>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Requested By</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead>Estimated Cost</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>PR001</TableCell>
                      <TableCell>2024-01-15</TableCell>
                      <TableCell>Science Dept</TableCell>
                      <TableCell>Lab Chemicals, Glassware</TableCell>
                      <TableCell>₦85,000</TableCell>
                      <TableCell><Badge variant="destructive">High</Badge></TableCell>
                      <TableCell><Badge className="bg-warning">Pending Approval</Badge></TableCell>
                      <TableCell><Button size="sm">Review</Button></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>PR002</TableCell>
                      <TableCell>2024-01-14</TableCell>
                      <TableCell>Admin Office</TableCell>
                      <TableCell>Stationery Bundle</TableCell>
                      <TableCell>₦45,000</TableCell>
                      <TableCell><Badge variant="outline">Medium</Badge></TableCell>
                      <TableCell><Badge className="bg-success">Approved</Badge></TableCell>
                      <TableCell><Button size="sm" variant="outline">View</Button></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4 font-bold">Create Purchase Request</h3>
              <div className="space-y-4">
                <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                  <div>
                    <Label>Department</Label>
                    <Input placeholder="Select department" />
                  </div>
                  <div>
                    <Label>Priority Level</Label>
                    <Input placeholder="High/Medium/Low" />
                  </div>
                </div>
                <div>
                  <Label>Item Description</Label>
                  <Input placeholder="Describe items needed" />
                </div>
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
                  <div>
                    <Label>Quantity</Label>
                    <Input type="number" placeholder="0" />
                  </div>
                  <div>
                    <Label>Unit Price</Label>
                    <Input type="number" placeholder="₦0.00" />
                  </div>
                  <div>
                    <Label>Total</Label>
                    <Input value="₦0.00" disabled />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button>Submit Request</Button>
                  <Button variant="outline">Add More Items</Button>
                </div>
              </div>
            </Card>
          </>
        )}

        {activeTab === "reports" && (
          <Card className="p-6">
            <h2 className="mb-4 text-xl font-bold">Inventory Reports</h2>
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "Stock Valuation Report", description: "Total value of all inventory items" },
                { title: "Movement Report", description: "Track stock in/out movements" },
                { title: "Reorder Report", description: "Items requiring restocking" },
                { title: "Asset Depreciation", description: "Fixed asset value depreciation" },
                { title: "Usage Analysis", description: "Consumption patterns by department" },
                { title: "Supplier Performance", description: "Supplier delivery and quality metrics" },
              ].map((report, i) => (
                <Card key={i} className="p-4 hover:shadow-lg transition-shadow">
                  <h3 className="font-bold">{report.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{report.description}</p>
                  <Button size="sm" variant="outline" className="mt-3 w-full">
                    Generate Report
                  </Button>
                </Card>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// Command definitions for the ribbon
// ----------------------------------------------------------------------
const tabCommands = {
  home: [
    {
      label: "Quick Actions",
      actions: [
        { icon: PlusCircle, label: "Add Student" },
        { icon: Mail, label: "Send Notification" },
        { icon: Calendar, label: "Schedule Event" },
      ],
    },
    {
      label: "Reports",
      actions: [
        { icon: FileText, label: "Generate Report" },
        { icon: TrendingUp, label: "Analytics" },
      ],
    },
  ],
  finance: [
    {
      label: "Transactions",
      actions: [
        { icon: PlusCircle, label: "Record Payment" },
        { icon: Download, label: "Export" },
      ],
    },
    {
      label: "Reports",
      actions: [
        { icon: FileText, label: "Financial Report" },
        { icon: TrendingUp, label: "Budget Analysis" },
      ],
    },
  ],
  staff: [
    {
      label: "Management",
      actions: [
        { icon: UserPlus, label: "Add Staff" },
        { icon: CheckCircle, label: "Mark Attendance" },
      ],
    },
    {
      label: "Payroll",
      actions: [
        { icon: DollarSign, label: "Process Payroll" },
        { icon: FileText, label: "Payslips" },
      ],
    },
  ],
  student: [
    {
      label: "Students",
      actions: [
        { icon: UserPlus, label: "Add Student" },
        { icon: GraduationCap, label: "Enroll" },
      ],
    },
    {
      label: "Records",
      actions: [
        { icon: FileText, label: "Academic Records" },
        { icon: TrendingUp, label: "Performance" },
      ],
    },
  ],
  communication: [
    {
      label: "Messages",
      actions: [
        { icon: Send, label: "Compose" },
        { icon: Mail, label: "Templates" },
      ],
    },
    {
      label: "Settings",
      actions: [
        { icon: SettingsIcon, label: "Configure" },
        { icon: Bell, label: "Alerts" },
      ],
    },
  ],
  inventory: [
    {
      label: "Items",
      actions: [
        { icon: PlusCircle, label: "Add Item" },
        { icon: Package, label: "Stock Take" },
      ],
    },
    {
      label: "Procurement",
      actions: [
        { icon: ShoppingCart, label: "Request" },
        { icon: Download, label: "Reports" },
      ],
    },
  ],
  attendance: [
    {
      label: "Mark",
      actions: [
        { icon: CheckCircle, label: "Student Attendance" },
        { icon: Users, label: "Staff Attendance" },
      ],
    },
    {
      label: "Reports",
      actions: [
        { icon: FileText, label: "Generate Report" },
        { icon: TrendingUp, label: "Analytics" },
      ],
    },
  ],
};

// ----------------------------------------------------------------------
// Main Admin Component
// ----------------------------------------------------------------------
const Admin = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [expanded, setExpanded] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [addStudentOpen, setAddStudentOpen] = useState(false);
  const [sendNotificationOpen, setSendNotificationOpen] = useState(false);
  const [scheduleEventOpen, setScheduleEventOpen] = useState(false);

  const toggleExpand = () => setExpanded((prev) => !prev);

  const handleAddStudent = () => setAddStudentOpen(true);
  const handleSendNotification = () => setSendNotificationOpen(true);
  const handleScheduleEvent = () => setScheduleEventOpen(true);

  return (
    <ThemeProvider>
      <div>
        <Header />
        <div className="border-b">
          <div className="container px-0">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              {/* Tab Row with collapse toggle */}
              <div className="flex md:px-0 items-center bg-teal-600 sticky top-12 z-40 w-full text-white">
                {/* Desktop Navigation */}
                <div className="hidden md:flex w-full">
                  <TabsList className="h-12 flex-1 justify-start gap-1 rounded-none border-b bg-transparent p-0">
                    <TabsTrigger
                      value="home"
                      className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-white data-[state=active]:bg-transparent text-white hover:bg-teal-700"
                    >
                      <Home className="mr-2 h-4 w-4" />
                      Home
                    </TabsTrigger>
                    <TabsTrigger
                      value="finance"
                      className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-white data-[state=active]:bg-transparent text-white hover:bg-teal-700"
                    >
                      <DollarSign className="mr-2 h-4 w-4" />
                      Finance
                    </TabsTrigger>
                    <TabsTrigger
                      value="staff"
                      className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-white data-[state=active]:bg-transparent text-white hover:bg-teal-700"
                    >
                      <Users className="mr-2 h-4 w-4" />
                      Staff
                    </TabsTrigger>
                    <TabsTrigger
                      value="student"
                      className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-white data-[state=active]:bg-transparent text-white hover:bg-teal-700"
                    >
                      <GraduationCap className="mr-2 h-4 w-4" />
                      Student
                    </TabsTrigger>
                    <TabsTrigger
                      value="communication"
                      className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-white data-[state=active]:bg-transparent text-white hover:bg-teal-700"
                    >
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Communication
                    </TabsTrigger>
                    <TabsTrigger
                      value="inventory"
                      className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-white data-[state=active]:bg-transparent text-white hover:bg-teal-700"
                    >
                      <Package className="mr-2 h-4 w-4" />
                      Inventory
                    </TabsTrigger>
                    <TabsTrigger
                      value="attendance"
                      className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-white data-[state=active]:bg-transparent text-white hover:bg-teal-700"
                    >
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Attendance
                    </TabsTrigger>
                  </TabsList>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleExpand}
                    className="ml-2 h-8 w-8 p-0 text-white hover:bg-teal-700"
                    aria-label={expanded ? "Collapse ribbon" : "Expand ribbon"}
                  >
                    {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                  {/* Theme switcher button */}
                  <ThemeSwitcher />
                </div>

                {/* Mobile Navigation */}
                <div className="flex md:hidden w-full justify-between items-center px-4">
                  <span className="font-medium">
                    {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={toggleExpand}
                      className="h-8 w-8 p-0 text-white hover:bg-teal-700"
                    >
                      {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                    <ThemeSwitcher />
                    <DropdownMenu open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-white hover:bg-teal-700">
                          <Menu className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => { setActiveTab("home"); setMobileMenuOpen(false); }}>
                          <Home className="mr-2 h-4 w-4" /> Home
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { setActiveTab("finance"); setMobileMenuOpen(false); }}>
                          <DollarSign className="mr-2 h-4 w-4" /> Finance
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { setActiveTab("staff"); setMobileMenuOpen(false); }}>
                          <Users className="mr-2 h-4 w-4" /> Staff
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { setActiveTab("student"); setMobileMenuOpen(false); }}>
                          <GraduationCap className="mr-2 h-4 w-4" /> Student
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { setActiveTab("communication"); setMobileMenuOpen(false); }}>
                          <MessageSquare className="mr-2 h-4 w-4" /> Communication
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { setActiveTab("inventory"); setMobileMenuOpen(false); }}>
                          <Package className="mr-2 h-4 w-4" /> Inventory
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { setActiveTab("attendance"); setMobileMenuOpen(false); }}>
                          <CheckCircle className="mr-2 h-4 w-4" /> Attendance
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>

              {/* Command area (collapsible) */}
              {expanded && (
                <div className="hidden md:block sticky top-24 z-30 bg-teal-500 border-b text-white">
                  {/* Desktop Commands */}
                  <div className="hidden md:flex flex-wrap items-start gap-6 py-2">
                    {tabCommands[activeTab]?.map((group, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        {group.label && (
                          <span className="text-xs font-medium text-white/80 mt-1 min-w-[60px]">
                            {group.label}
                          </span>
                        )}
                        <div className="flex items-center gap-1">
                          {group.actions.map((action, actionIdx) => (
                            <Button
                              key={actionIdx}
                              variant="ghost"
                              size="sm"
                              className="flex-col gap-0 h-auto py-1 px-2 text-white hover:bg-teal-600"
                              onClick={() => {
                                // Map command actions to modals
                                if (activeTab === "home") {
                                  if (action.label === "Add Student") handleAddStudent();
                                  if (action.label === "Send Notification") handleSendNotification();
                                  if (action.label === "Schedule Event") handleScheduleEvent();
                                }
                                // For other tabs, you can add similar mappings
                              }}
                            >
                              <action.icon className="h-5 w-5" />
                              <span className="text-xs">{action.label}</span>
                            </Button>
                          ))}
                        </div>
                        {idx < tabCommands[activeTab].length - 1 && (
                          <div className="h-6 w-px bg-white/20 mx-2" />
                        )}
                      </div>
                    ))}

                    {/* Spacer & Help Search */}
                    <div className="ml-auto flex items-center">
                      <div className="relative">
                        <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
                        <Input
                          placeholder="Tell me what you want to do"
                          className="h-8 w-[200px] pl-8 text-sm bg-white/10 border-white/20 text-white placeholder:text-white/60"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Mobile Commands */}
                  <div className="flex md:hidden flex-col gap-2 py-2 px-4">
                    {tabCommands[activeTab]?.map((group, idx) => (
                      <DropdownMenu key={idx}>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="w-full justify-between text-white hover:bg-teal-600">
                            <span className="text-sm font-medium">{group.label || "Actions"}</span>
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-full">
                          {group.actions.map((action, actionIdx) => (
                            <DropdownMenuItem
                              key={actionIdx}
                              className="flex items-center gap-2"
                              onClick={() => {
                                if (activeTab === "home") {
                                  if (action.label === "Add Student") handleAddStudent();
                                  if (action.label === "Send Notification") handleSendNotification();
                                  if (action.label === "Schedule Event") handleScheduleEvent();
                                }
                              }}
                            >
                              <action.icon className="h-4 w-4" />
                              <span>{action.label}</span>
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    ))}

                    {/* Mobile Search */}
                    <div className="relative mt-2">
                      <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
                      <Input
                        placeholder="Tell me what you want to do"
                        className="h-8 w-full pl-8 text-sm bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Tab Content Panels */}
              <TabsContent value="home" className="h-full">
                <HomeContent
                  addStudentOpen={addStudentOpen}
                  setAddStudentOpen={setAddStudentOpen}
                  sendNotificationOpen={sendNotificationOpen}
                  setSendNotificationOpen={setSendNotificationOpen}
                  scheduleEventOpen={scheduleEventOpen}
                  setScheduleEventOpen={setScheduleEventOpen}
                />
              </TabsContent>

              <TabsContent value="finance">
                <FeesContent />
              </TabsContent>

              <TabsContent value="staff">
                <StaffContent />
              </TabsContent>

              <TabsContent value="student">
                <StudentContent />
              </TabsContent>

              <TabsContent value="communication">
                <CommunicationContent />
              </TabsContent>

              <TabsContent value="inventory">
                <InventoryContent />
              </TabsContent>

              <TabsContent value="attendance">
                <AttendanceContent />
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Dialogs for quick actions */}
        <Dialog open={addStudentOpen} onOpenChange={setAddStudentOpen}>
          <DialogContent className="sm:max-w-[425px] fixed right-0 top-0 h-full w-full max-w-md translate-x-0 data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right">
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
              <DialogDescription>
                Fill in the details to register a new student.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input id="name" placeholder="John Doe" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input id="email" type="email" placeholder="john@example.com" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="class" className="text-right">
                  Class
                </Label>
                <Input id="class" placeholder="Grade 10" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="address" className="text-right">
                  Address
                </Label>
                <Input id="address" placeholder="123 School Rd" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setAddStudentOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add Student</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={sendNotificationOpen} onOpenChange={setSendNotificationOpen}>
          <DialogContent className="sm:max-w-[525px] fixed right-0 top-0 h-full w-full max-w-md translate-x-0 data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right">
            <DialogHeader>
              <DialogTitle>Send Notification</DialogTitle>
              <DialogDescription>
                Compose and send a message to parents or staff.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="recipient-group" className="text-right">
                  Recipients
                </Label>
                <select id="recipient-group" title="Recipients" aria-label="Recipients group" className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                  <option value="all">All Parents</option>
                  <option value="staff">All Staff</option>
                  <option value="specific">Specific Group</option>
                </select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="subject" className="text-right">
                  Subject
                </Label>
                <Input id="subject" placeholder="Meeting Reminder" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="message" className="text-right">
                  Message
                </Label>
                <Textarea id="message" placeholder="Type your message..." className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSendNotificationOpen(false)}>
                Cancel
              </Button>
              <Button>Send</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={scheduleEventOpen} onOpenChange={setScheduleEventOpen}>
          <DialogContent className="sm:max-w-[425px] fixed right-0 top-0 h-full w-full max-w-md translate-x-0 data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right">
            <DialogHeader>
              <DialogTitle>Schedule Event</DialogTitle>
              <DialogDescription>
                Create a new event on the school calendar.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="event-title" className="text-right">
                  Title
                </Label>
                <Input id="event-title" placeholder="Parent Meeting" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="event-date" className="text-right">
                  Date
                </Label>
                <Input id="event-date" type="date" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="event-time" className="text-right">
                  Time
                </Label>
                <Input id="event-time" type="time" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="event-description" className="text-right">
                  Description
                </Label>
                <Textarea id="event-description" placeholder="Event details..." className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setScheduleEventOpen(false)}>
                Cancel
              </Button>
              <Button>Schedule</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
              <AIChat />
      </div>
    </ThemeProvider>
  );
};

export default Admin;
