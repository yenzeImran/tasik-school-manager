import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";

// Pages
// import ParentLogin from "./pages/ParentLogin";
// import ParentSignup from "./pages/ParentSignup";
import ParentDashboard from "./pages/ParentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/teacher/Students";
import Academics from "./pages/Academics";
import Fees from "./pages/Fees";
import Staff from "./pages/Staff";
import Communication from "./pages/Communication";
import Inventory from "./pages/Inventory";
import Attendance from "./pages/Attendance";
import AchievementRecording from "./components/SchoolManagement/AchievementRecording";
import AttendanceRecording from "./pages/AttendanceRecording";
import SignupPage from "./pages/signup";
import Admin from "./pages/admin/Admin";
import Teacher from "./pages/teacher/teacher";
import Parent from "./pages/parent/parent";
import Student1 from "./pages/student/student";
// Protected Route component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = localStorage.getItem("authToken");
  if (!isAuthenticated) {
    return <Navigate to="/parent/login" />;
  }
  return <>{children}</>;
 
};

export default function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        {/* Public Routes */}
        <Route path="/parent/login" element={<Login />} />
        <Route path="/parent/signup" element={<SignupPage />} />
        <Route path="/pages/dashboard" element={<Dashboard />} />
        <Route path="/academics" element={<Academics />}/>
        <Route path="/students" element={<Students/>} />
        <Route path="/fees" element={<Fees/>} />
        <Route path="/staff" element={<Staff/>} />
        <Route path="/communication" element={<Communication/>} />
        <Route path="/inventory" element={<Inventory/>} />
        <Route path="/attendance" element={<Attendance/>} />
        <Route path="/pages/teacher" element={<TeacherDashboard/>} />
        <Route path="/admin" element={<Admin/>} />
        <Route path="/parent" element={<Parent/>} />
        <Route path="/teacher" element={<Teacher/>} />
        <Route path="/student" element={<Student1/>} />
        <Route path="/attendanceRecording" element={<AttendanceRecording/>}/>
        <Route path="/achievements" element={<AchievementRecording/>} />
        {/* Protected Routes */}
        <Route
          path="/parent/dashboard"
          element={
             <Dashboard />
            // <ProtectedRoute>
             
            // </ProtectedRoute>
          }
        />
        {/* <Route
          path="/teacher/dashboard"
          element={
            <ProtectedRoute>
              <TeacherDashboard />
            </ProtectedRoute>
          }
        /> */}
        {/* <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        /> */}

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/parent/login" />} />
      </Routes>
    </Router>
  );
}
