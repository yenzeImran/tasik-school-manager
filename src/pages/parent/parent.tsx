 import {Bell,CheckCircle,Clock,Award, MessageSquare, TrendingUp, BookOpen} from "lucide-react";
 import { Link } from "react-router-dom";
 import { Card } from "@/components/ui/card";
 import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
 const Parent=()=>{
 return(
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
        export default Parent;