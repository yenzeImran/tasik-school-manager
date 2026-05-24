export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: "parent" | "teacher" | "admin" | "trainer";
  profileImage?: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Student {
  id: string;
  regNo: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: Date;
  classLevel: string;
  section?: string;
  parentId?: string;
  profileImage?: string;
  qrCode?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Grade {
  id: string;
  studentId: string;
  assignmentId: string;
  subjectId: string;
  score: string;
  grade?: string;
  feedback?: string;
  submittedBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Attendance {
  id: string;
  studentId: string;
  classId: string;
  date: Date;
  status: "present" | "absent" | "late" | "excused";
  markedBy: string;
  notes?: string;
  qrScanned: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Achievement {
  id: string;
  studentId: string;
  title: string;
  description?: string;
  category: string;
  points: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Notification {
  id: string;
  parentId: string;
  studentId: string;
  type: "achievement" | "attendance" | "assignment" | "grade" | "general";
  title: string;
  message: string;
  relatedId?: string;
  read: boolean;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Report {
  id: string;
  studentId: string;
  reportType: string;
  generatedBy: string;
  overallPerformance?: string;
  summary?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface PaginationMeta {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
