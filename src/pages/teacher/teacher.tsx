import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Bell,Mails,Users,CheckCircle,Clock,Award,GraduationCap,Calendar} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button} from "@/components/ui/button";
import { useState } from "react";
const Teacher =()=>{
    const [activeRole2, setActiveRole2] = useState<"home" | "academics" | "communication">("home")
return(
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
        export default Teacher