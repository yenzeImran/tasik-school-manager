import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StudentManagement from "@/components/SchoolManagement/StudentManagement";
import GradeManagement from "@/components/SchoolManagement/GradeManagement";
import AttendanceTracking from "@/components/SchoolManagement/AttendanceTracking";
import AssignmentManagement from "@/components/SchoolManagement/AssignmentManagement";
import AchievementRecording from "@/components/SchoolManagement/AchievementRecording";
import AiChat from "@/components/AiChat";

export default function TeacherDashboard() {
  const [user, setUser] = useState<any>(null);
  const [studentCount, setStudentCount] = useState(0);
  const [absentStudents, setAbsentStudents] = useState(0);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Fetch dashboard stats
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const response = await fetch("/api/teacher/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.ok) {
          const data = await response.json();
          setStudentCount(data.studentCount || 0);
          setAbsentStudents(data.absentToday || 0);
        }
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      }
    };

    fetchStats();
  }, []);

  if (!user) return <div>Loading...</div>;

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
        <p className="text-gray-600">Welcome, {user.firstName} {user.lastName}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{studentCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Present Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{studentCount - absentStudents}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Absent Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{absentStudents}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pending Grades</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">--</div>
          </CardContent>
        </Card>
      </div>

      {/* Management Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>School Management</CardTitle>
          <CardDescription>Manage students, grades, attendance, assignments, and achievements</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="students" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="students">Students</TabsTrigger>
              <TabsTrigger value="attendance">Attendance</TabsTrigger>
              <TabsTrigger value="grades">Grades</TabsTrigger>
              <TabsTrigger value="assignments">Assignments</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
            </TabsList>

            <TabsContent value="students" className="mt-6">
              <StudentManagement />
            </TabsContent>

            <TabsContent value="attendance" className="mt-6">
              <AttendanceTracking />
            </TabsContent>

            <TabsContent value="grades" className="mt-6">
              <GradeManagement />
            </TabsContent>

            <TabsContent value="assignments" className="mt-6">
              <AssignmentManagement />
            </TabsContent>

            <TabsContent value="achievements" className="mt-6">
              <AchievementRecording />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      <AiChat />
    </div>
    
  );
}
