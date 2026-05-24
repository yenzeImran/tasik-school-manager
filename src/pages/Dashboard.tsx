import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, FileIcon, Mails } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UploadCloud } from "lucide-react";
import {
  Bell,
  BookOpen,
  Users,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Clock,
  Award,
  Home,
  GraduationCap,
  DollarSign,
  UserCheck,
  MessageSquare,
  Package,
  Calendar
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [activeRole, setActiveRole] = useState<"teacher" | "parent" | "admin" | "trainer">("teacher");
  const [activeRole2, setActiveRole2] = useState<"home" | "academics" | "communication">("home")
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <BookOpen className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">RTSARS</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs text-destructive-foreground">
                3
              </span>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/">
                <Home className="mr-2 h-4 w-4" />
                Home
              </Link>
            </Button>
          </div>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Role Selector */}
        <div className="mb-6">
          <div className="flex flex-nowrap gap-1 overflow-x-auto pb-2 md:gap-2">
            <Button
              variant={activeRole === "teacher" ? "default" : "outline"}
              onClick={() => setActiveRole("teacher")} className="whitespace-nowrap text-sm"

            >
              Teacher View
            </Button>
            <Button
              variant={activeRole === "parent" ? "default" : "outline"}
              onClick={() => setActiveRole("parent")}
            >
              Parent View
            </Button>
            <Button
              variant={activeRole === "admin" ? "default" : "outline"}
              onClick={() => setActiveRole("admin")}
            >
              Admin View
            </Button>
            <Button
            variant={activeRole === "trainer" ? "default" : "outline"}
            onClick={() => setActiveRole("trainer")}
>
              Trainer View
            </Button>
          </div>
        </div>

        {/* Quick Access Management Modules */}
        {/* <Card className="mb-6 p-6">
          <h2 className="mb-4 text-xl font-bold">School Management Modules</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Link to="/academics">
              <Card className="p-4 transition-all hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Academics</h3>
                    <p className="text-sm text-muted-foreground">Results & Reports</p>
                  </div>
                </div>
              </Card>
            </Link>
            <Link to="/fees">
              <Card className="p-4 transition-all hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <DollarSign className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Fees & Finance</h3>
                    <p className="text-sm text-muted-foreground">Payments & Budget</p>
                  </div>
                </div>
              </Card>
            </Link>
            <Link to="/staff">
              <Card className="p-4 transition-all hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <Users className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Staff</h3>
                    <p className="text-sm text-muted-foreground">Payroll & Attendance</p>
                  </div>
                </div>
              </Card>
            </Link>
            <Link to="/students">
              <Card className="p-4 transition-all hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <UserCheck className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Students</h3>
                    <p className="text-sm text-muted-foreground">Profiles & Records</p>
                  </div>
                </div>
              </Card>
            </Link>
            <Link to="/communication">
              <Card className="p-4 transition-all hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Communication</h3>
                    <p className="text-sm text-muted-foreground">SMS & WhatsApp</p>
                  </div>
                </div>
              </Card>
            </Link>
            <Link to="/inventory">
              <Card className="p-4 transition-all hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <Package className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Inventory</h3>
                    <p className="text-sm text-muted-foreground">Assets & Store</p>
                  </div>
                </div>
              </Card>
            </Link>
            <Link to="/attendance">
              <Card className="p-4 transition-all hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Attendance</h3>
                    <p className="text-sm text-muted-foreground">Students & Staff</p>
                  </div>
                </div>
              </Card>
            </Link>
          </div>
        </Card> */}

        {/* Teacher Dashboard */}
        {activeRole === "teacher" && (
          <div>
            <h1 className="mb-6 text-3xl font-bold text-foreground">Teacher Dashboard</h1>
            <div className="mb-6 flex gap-3 overflow-x-auto pb-4 px-1 -mx-1 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-4 md:overflow-visible">

            {/* academics card*/}
            <Link to="/academics" className="min-w-[200px] md:min-w-0">
              <Card className="h-full p-3 transition-all hover:shadow-lg md:p-4">
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-8 w-8 text-primary" />
                  <div>
                    <Button>Academics</Button>
                    <p className="text-sm text-muted-foreground">Results & Reports</p>
                  </div>
                </div>
              </Card>
            </Link>

              {/* achievements */}
              <Link to="/achievements" className="min-w-[200px] md:min-w-0">
                  <Card className="h-full p-3 transition-all hover:shadow-lg md:p-4">
                <div className="flex items-center gap-3">
                  <Award className="h-8 w-8 text-primary" />
                  <div>
                    <Button>Achievements</Button>
                    <p className="text-sm text-muted-foreground">all achievements</p>
                  </div>
                </div>
              </Card>
                  </Link>

                  {/* attendance */}
                   <Link to="/attendanceRecording" className="min-w-[200px] md:min-w-0">
                  <Card className="h-full p-3 transition-all hover:shadow-lg md:p-4">
                <div className="flex items-center gap-3">
                  <Calendar className="h-8 w-8 text-primary" />
                  <div>
                    <Button>attendance</Button>
                    <p className="text-sm text-muted-foreground">record </p>
                  </div>
                </div>
              </Card>
                  </Link>
            {/* communication */}
            <Link to="/communication" className="min-w-[200px] md:min-w-0">
              <Card className="h-full p-3 transition-all hover:shadow-lg md:p-4">
                <div className="flex items-center gap-3">
                  <Mails className="h-8 w-8 text-primary" />
                  <div>
                    <Button>Communication</Button>
                    <p className="text-sm text-muted-foreground">SMS & WhatsApp</p>
                  </div>
                </div>
              </Card>
            </Link></div>
            {/* teacher role2 */}
            <div className="mb-6">
          <div className="flex flex-nowrap gap-1 overflow-x-auto pb-2 md:gap-2">
            <Button
              variant={activeRole2 === "home" ? "default" : "outline"}
              onClick={() => setActiveRole2("home")} className="whitespace-nowrap text-sm"

            >
             home
            </Button>
            <Button
              variant={activeRole2 === "academics" ? "default" : "outline"}
              onClick={() => setActiveRole2("academics")}
            >
              academics
            </Button>
            <Button
              variant={activeRole2 === "communication" ? "default" : "outline"}
              onClick={() => setActiveRole2("communication")}
            >
             communication
            </Button>
          </div>
        </div>

            <div className="mb-8 grid gap-4 md:grid-cols-4">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-2xl font-bold text-foreground">156</p>
                  </div>
                  <Users className="h-8 w-8 text-primary" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Present Today</p>
                    <p className="text-2xl font-bold text-success">148</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Tasks</p>
                    <p className="text-2xl font-bold text-warning">12</p>
                  </div>
                  <Clock className="h-8 w-8 text-warning" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Alerts Sent</p>
                    <p className="text-2xl font-bold text-primary">34</p>
                  </div>
                  <Bell className="h-8 w-8 text-primary" />
                </div>
              </Card>
                  
            </div>

            <Tabs defaultValue="attendance" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="attendance">Attendance</TabsTrigger>
                <TabsTrigger value="behavior">Behavior</TabsTrigger>
                <TabsTrigger value="assignments">Assignments</TabsTrigger>
                <TabsTrigger value="activities">Activities</TabsTrigger>
              </TabsList>

              <TabsContent value="attendance" className="space-y-4">
                <Card className="p-6">
                  <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                    Today's Attendance Log
                  </h3>
                  <div className="space-y-3">
                    {[
                      { name: "John Doe", status: "present", time: "08:00 AM" },
                      { name: "Jane Smith", status: "late", time: "08:15 AM" },
                      { name: "Mike Johnson", status: "absent", time: "-" },
                    ].map((student, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-lg border p-3"
                      >
                        <div>
                          <p className="font-medium text-foreground">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.time}</p>
                        </div>
                        <Badge
                          variant={
                            student.status === "present"
                              ? "default"
                              : student.status === "late"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {student.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <Button className="mt-4 w-full">Log New Attendance</Button>
                  
                </Card>
              </TabsContent>

              <TabsContent value="behavior" className="space-y-4">
                <Card className="p-6">
                  <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                    Recent Behavior Logs
                  </h3>
                  <div className="space-y-3">
                    {[
                      {
                        name: "Sarah Williams",
                        type: "positive",
                        note: "Excellent participation in class discussion",
                      },
                      {
                        name: "Tom Brown",
                        type: "negative",
                        note: "Late submission of homework",
                      },
                      {
                        name: "Emily Davis",
                        type: "positive",
                        note: "Helped classmate with assignment",
                      },
                    ].map((log, idx) => (
                      <div key={idx} className="rounded-lg border p-3">
                        <div className="mb-2 flex items-center justify-between">
                          <p className="font-medium text-foreground">{log.name}</p>
                          <Badge variant={log.type === "positive" ? "default" : "destructive"}>
                            {log.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{log.note}</p>
                      </div>
                    ))}
                  </div>
                  <Button className="mt-4 w-full">Log New Behavior</Button>
                </Card>
              </TabsContent>

              <TabsContent value="assignments" className="space-y-4">
                <Card className="p-6">
                  <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                    Active Assignments
                  </h3>
                  <div className="space-y-3">
                    {[
                      {
                        title: "Math Homework Chapter 5",
                        due: "Tomorrow",
                        submitted: "45/60",
                      },
                      {
                        title: "Science Project Report",
                        due: "Next Week",
                        submitted: "30/60",
                      },
                    ].map((assignment, idx) => (
                      <div key={idx} className="rounded-lg border p-3">
                        <p className="mb-1 font-medium text-foreground">{assignment.title}</p>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>Due: {assignment.due}</span>
                          <span>Submitted: {assignment.submitted}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button className="mt-4 w-full">Create New Assignment</Button>
                </Card>
              </TabsContent>

              <TabsContent value="activities" className="space-y-4">
                <Card className="p-6">
                  <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                    Co-curricular Activities
                  </h3>
                  <div className="space-y-3">
                    {[
                      { name: "Football Practice", participants: "18 students", time: "3:00 PM" },
                      { name: "Drama Club", participants: "12 students", time: "4:00 PM" },
                    ].map((activity, idx) => (
                      <div key={idx} className="flex items-center justify-between rounded-lg border p-3">
                        <div>
                          <p className="font-medium text-foreground">{activity.name}</p>
                          <p className="text-sm text-muted-foreground">{activity.participants}</p>
                        </div>
                        <span className="text-sm text-muted-foreground">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="mt-4 w-full">Log Activity Session</Button>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}

        {/* Parent Dashboard */}
        {activeRole === "parent" && (
          <div>
            <h1 className="mb-6 text-3xl font-bold text-foreground">Parent Dashboard</h1>
            <div className="flex gap-3 overflow-x-auto pb-4 px-1 -mx-1 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-4 md:overflow-visible">
            {/* communication */}
            <Link to="/communication" className="min-w-[200px] md:min-w-0">
              <Card className="h-full p-3 transition-all hover:shadow-lg md:p-4">
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Communication</h3>
                    <p className="text-sm text-muted-foreground">SMS & WhatsApp</p>
                  </div>
                </div>
              </Card>
            </Link></div>

            <Card className="mb-6 border-l-4 border-l-primary bg-card p-4">
              <div className="flex items-start gap-3">
                <Bell className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-card-foreground">Recent Activity Alert</p>
                  <p className="text-sm text-muted-foreground">
                    Your child received a positive behavior note for excellent class participation
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">10 minutes ago</p>
                </div>
              </div>
            </Card>

            <div className="mb-8 grid gap-4 md:grid-cols-3">
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                    <CheckCircle className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Attendance Rate</p>
                    <p className="text-2xl font-bold text-success">96%</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Behavior Score</p>
                    <p className="text-2xl font-bold text-primary">8.5/10</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <Award className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Activities</p>
                    <p className="text-2xl font-bold text-accent">5 Active</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                  Recent Activity Feed
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      icon: CheckCircle,
                      color: "text-success",
                      title: "Excellent Class Participation",
                      time: "10 minutes ago",
                      type: "Behavior",
                    },
                    {
                      icon: BookOpen,
                      color: "text-primary",
                      title: "New Assignment Posted: Math Chapter 5",
                      time: "2 hours ago",
                      type: "Assignment",
                    },
                    {
                      icon: Clock,
                      color: "text-warning",
                      title: "Arrived 10 minutes late",
                      time: "Today, 8:10 AM",
                      type: "Attendance",
                    },
                    {
                      icon: Award,
                      color: "text-accent",
                      title: "Participated in Football Practice",
                      time: "Yesterday",
                      type: "Activity",
                    },
                  ].map((activity, idx) => (
                    <div key={idx} className="flex items-start gap-3 rounded-lg border p-3">
                      <activity.icon className={`mt-1 h-5 w-5 ${activity.color}`} />
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{activity.title}</p>
                        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                          <Badge variant="outline">{activity.type}</Badge>
                          <span>{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                  Upcoming Assignments
                </h3>
                <div className="space-y-3">
                  {[
                    { subject: "Mathematics", title: "Chapter 5 Exercises", due: "Tomorrow" },
                    { subject: "Science", title: "Lab Report", due: "3 days" },
                    { subject: "English", title: "Essay Writing", due: "Next week" },
                  ].map((assignment, idx) => (
                    <div key={idx} className="rounded-lg border p-3">
                      <div className="mb-1 flex items-center justify-between">
                        <p className="font-medium text-foreground">{assignment.title}</p>
                        <Badge variant="outline">{assignment.subject}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Due: {assignment.due}</p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="mt-4 w-full">
                  View All Assignments
                </Button>
              </Card>
            </div>
          </div>
        )}

        {/* Admin Dashboard */}
        {activeRole === "admin" && (
          <div>
            <h1 className="mb-6 text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <div className="mb-6 flex gap-3 overflow-x-auto pb-4 px-1 -mx-1 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-4 md:overflow-visible">
            {/* fees */}
            <Link to="/fees" className="min-w-[200px] md:min-w-0">
              <Card className="h-full p-3 transition-all hover:shadow-lg md:p-4">
                <div className="flex items-center gap-3">
                  <DollarSign className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Fees & Finance</h3>
                    <p className="text-sm text-muted-foreground">Payments & Budget</p>
                  </div>
                </div>
              </Card>
            </Link>
            {/* staff */}
            <Link to="/staff" className="min-w-[200px] md:min-w-0">
              <Card className="h-full p-3 transition-all hover:shadow-lg md:p-4">
                <div className="flex items-center gap-3">
                  <Users className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Staff</h3>
                    <p className="text-sm text-muted-foreground">Payroll & Attendance</p>
                  </div>
                </div>
              </Card>
            </Link>
            {/* students */}
            <Link to="/students" className="min-w-[200px] md:min-w-0">
              <Card className="h-full p-3 transition-all hover:shadow-lg md:p-4">
                <div className="flex items-center gap-3">
                  <UserCheck className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Students</h3>
                    <p className="text-sm text-muted-foreground">Profiles & Records</p>
                  </div>
                </div>
              </Card>
            </Link>
            {/* communication */}
            <Link to="/communication" className="min-w-[200px] md:min-w-0">
              <Card className="h-full p-3 transition-all hover:shadow-lg md:p-4">
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Communication</h3>
                    <p className="text-sm text-muted-foreground">SMS & WhatsApp</p>
                  </div>
                </div>
              </Card>
            </Link>
            {/* inventory */}
            <Link to="/inventory" className="min-w-[200px] md:min-w-0">
              <Card className="h-full p-3 transition-all hover:shadow-lg md:p-4">
                <div className="flex items-center gap-3">
                  <Package className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Inventory</h3>
                    <p className="text-sm text-muted-foreground">Assets & Store</p>
                  </div>
                </div>
              </Card>
            </Link>
            {/* attendance */}
            <Link to="/attendance" className="min-w-[200px] md:min-w-0">
              <Card className="h-full p-3 transition-all hover:shadow-lg md:p-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Attendance</h3>
                    <p className="text-sm text-muted-foreground">Students & Staff</p>
                  </div>
                </div>
              </Card>
            </Link>
            </div>
            <div className="mb-8 grid gap-4 md:grid-cols-4">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-2xl font-bold text-foreground">842</p>
                  </div>
                  <Users className="h-8 w-8 text-primary" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Teachers</p>
                    <p className="text-2xl font-bold text-foreground">48</p>
                  </div>
                  <Users className="h-8 w-8 text-accent" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Attendance</p>
                    <p className="text-2xl font-bold text-success">94%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-success" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Alerts Today</p>
                    <p className="text-2xl font-bold text-warning">127</p>
                  </div>
                  <Bell className="h-8 w-8 text-warning" />
                </div>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                  System Activity Overview
                </h3>
                <div className="space-y-4">
                  {[
                    { metric: "Attendance Logs Today", value: "842", trend: "+5%" },
                    { metric: "Behavior Reports", value: "156", trend: "-2%" },
                    { metric: "Assignments Posted", value: "34", trend: "+12%" },
                    { metric: "Parent Engagement Rate", value: "87%", trend: "+8%" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between rounded-lg border p-3">
                      <span className="text-foreground">{item.metric}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground">{item.value}</span>
                        <span
                          className={`text-sm ${item.trend.startsWith("+") ? "text-success" : "text-destructive"}`}
                        >
                          {item.trend}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                  Recent System Alerts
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
                    <div key={idx} className="flex items-start gap-3 rounded-lg border p-3">
                      <alert.icon className={`mt-1 h-5 w-5 ${alert.color}`} />
                      <div className="flex-1">
                        <p className="text-sm text-foreground">{alert.message}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{alert.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="mt-4 w-full">
                  Generate System Report
                </Button>
              </Card>
            </div>
          </div>
        )}

        {/* Trainer Dashboard */}
        {activeRole === "trainer" && (
        <div>
    <h1 className="mb-6 text-3xl font-bold text-foreground">Trainer Dashboard</h1>
    
    <div className="mb-8 grid gap-4 md:grid-cols-4">
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Active Trainees</p>
            <p className="text-2xl font-bold text-foreground">24</p>
          </div>
          <Users className="h-8 w-8 text-primary" />
        </div>
      </Card>
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Training Sessions</p>
            <p className="text-2xl font-bold text-foreground">12</p>
          </div>
          <BookOpen className="h-8 w-8 text-accent" />
        </div>
      </Card>
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Avg. Session Rating</p>
            <p className="text-2xl font-bold text-success">4.8/5</p>
          </div>
          <Award className="h-8 w-8 text-success" />
        </div>
      </Card>
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Upcoming Sessions</p>
            <p className="text-2xl font-bold text-warning">3</p>
          </div>
          <Clock className="h-8 w-8 text-warning" />
        </div>
      </Card>
    </div>

    <Tabs defaultValue="sessions" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="sessions">Training Sessions</TabsTrigger>
        <TabsTrigger value="trainees">Trainee Progress</TabsTrigger>
        <TabsTrigger value="resources">Training Materials</TabsTrigger>
      </TabsList>

      <TabsContent value="sessions" className="space-y-4">
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-card-foreground">
            Upcoming Training Sessions
          </h3>
          <div className="space-y-3">
            {[
              {
                title: "Advanced React Patterns",
                date: "Tomorrow, 10:00 AM",
                participants: "8/10",
                status: "scheduled"
              },
              {
                title: "State Management Workshop",
                date: "Feb 9, 2:00 PM",
                participants: "6/8",
                status: "scheduled"
              }
            ].map((session, idx) => (
              <div key={idx} className="rounded-lg border p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-foreground">{session.title}</p>
                    <p className="text-sm text-muted-foreground">{session.date}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Participants: {session.participants}
                    </p>
                  </div>
                  <Badge variant="outline" className="capitalize">
                    {session.status}
                  </Badge>
                </div>
                <div className="mt-3 flex gap-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button size="sm">Start Session</Button>
                </div>
              </div>
            ))}
          </div>
          <Button className="mt-4 w-full">Create New Session</Button>
        </Card>
      </TabsContent>

      <TabsContent value="trainees" className="space-y-4">
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-card-foreground">
            Trainee Progress
          </h3>
          <div className="space-y-3">
            {[
              {
                name: "Alex Johnson",
                progress: 75,
                lastSession: "2 days ago",
                status: "active"
              },
              {
                name: "Sam Wilson",
                progress: 90,
                lastSession: "1 day ago",
                status: "active"
              }
            ].map((trainee, idx) => (
              <div key={idx} className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">{trainee.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Last session: {trainee.lastSession}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-foreground">{trainee.progress}%</p>
                    <p className="text-sm text-muted-foreground">Completed</p>
                  </div>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${trainee.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </TabsContent>

      <TabsContent value="resources" className="space-y-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-card-foreground">
              Training Materials
            </h3>
            <Button variant="outline" size="sm">
              Upload New
            </Button>
          </div>
          <div className="mt-4 space-y-3">
            {[
              {
                name: "React Hooks Guide.pdf",
                type: "PDF",
                size: "2.4 MB",
                uploaded: "1 week ago"
              },
              {
                name: "State Management Slides.pptx",
                type: "PowerPoint",
                size: "5.1 MB",
                uploaded: "2 weeks ago"
              }
            ].map((file, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="flex items-center gap-3">
                  <FileIcon className="h-6 w-6 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {file.type} • {file.size} • {file.uploaded}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </TabsContent>
    </Tabs>
        </div>
)}
      </div>
    </div>
  );
};

export default Dashboard;
