import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, XCircle, Clock, TrendingUp, Download } from "lucide-react";
import { Link } from "react-router-dom";

const Attendance = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Attendance Tracking</span>
          </div>
          <Button variant="outline" asChild>
            <Link to="/dashboard">Back to Dashboard</Link>
          </Button>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="student" className="space-y-6">
          <TabsList>
            <TabsTrigger value="student">Student Attendance</TabsTrigger>
            <TabsTrigger value="staff">Staff Attendance</TabsTrigger>
            <TabsTrigger value="reports">Reports & Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="student" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-2xl font-bold">856</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Present Today</p>
                    <p className="text-2xl font-bold text-success">812</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Absent</p>
                    <p className="text-2xl font-bold text-destructive">44</p>
                  </div>
                  <XCircle className="h-8 w-8 text-destructive" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Attendance Rate</p>
                    <p className="text-2xl font-bold">94.9%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-success" />
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Mark Attendance</h2>
                <div className="flex gap-2">
                  <Input type="date" className="w-40" />
                  <Select>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="jss1">JSS 1</SelectItem>
                      <SelectItem value="jss2">JSS 2</SelectItem>
                      <SelectItem value="jss3">JSS 3</SelectItem>
                      <SelectItem value="sss1">SSS 1</SelectItem>
                      <SelectItem value="sss2">SSS 2</SelectItem>
                      <SelectItem value="sss3">SSS 3</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>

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
                  <TableRow>
                    <TableCell>STU001</TableCell>
                    <TableCell className="font-medium">Adewale Johnson</TableCell>
                    <TableCell>JSS 1</TableCell>
                    <TableCell>
                      <Badge className="bg-success">Present</Badge>
                    </TableCell>
                    <TableCell>07:45 AM</TableCell>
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
                  <TableRow>
                    <TableCell>STU002</TableCell>
                    <TableCell className="font-medium">Chiamaka Okonkwo</TableCell>
                    <TableCell>SSS 2</TableCell>
                    <TableCell>
                      <Badge className="bg-success">Present</Badge>
                    </TableCell>
                    <TableCell>07:52 AM</TableCell>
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
                  <TableRow>
                    <TableCell>STU003</TableCell>
                    <TableCell className="font-medium">Ibrahim Musa</TableCell>
                    <TableCell>JSS 3</TableCell>
                    <TableCell>
                      <Badge variant="destructive">Absent</Badge>
                    </TableCell>
                    <TableCell>-</TableCell>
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
                  <TableRow>
                    <TableCell>STU004</TableCell>
                    <TableCell className="font-medium">Fatima Abubakar</TableCell>
                    <TableCell>SSS 1</TableCell>
                    <TableCell>
                      <Badge className="bg-warning">Late</Badge>
                    </TableCell>
                    <TableCell>08:35 AM</TableCell>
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
                </TableBody>
              </Table>

              <div className="mt-4 flex justify-end gap-2">
                <Button variant="outline">Save Draft</Button>
                <Button>Submit Attendance</Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4 font-bold">Attendance by Class</h3>
              <div className="space-y-4">
                {[
                  { class: "JSS 1", total: 145, present: 138, rate: 95.2 },
                  { class: "JSS 2", total: 138, present: 131, rate: 94.9 },
                  { class: "JSS 3", total: 142, present: 135, rate: 95.1 },
                  { class: "SSS 1", total: 148, present: 140, rate: 94.6 },
                  { class: "SSS 2", total: 141, present: 134, rate: 95.0 },
                  { class: "SSS 3", total: 142, present: 134, rate: 94.4 },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium">{item.class}</span>
                      <span className="text-muted-foreground">
                        {item.present}/{item.total} present ({item.rate}%)
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full bg-success"
                        style={{ width: `${item.rate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="staff" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Staff</p>
                    <p className="text-2xl font-bold">42</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Present</p>
                    <p className="text-2xl font-bold text-success">39</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Absent</p>
                    <p className="text-2xl font-bold text-destructive">2</p>
                  </div>
                  <XCircle className="h-8 w-8 text-destructive" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">On Leave</p>
                    <p className="text-2xl font-bold text-warning">1</p>
                  </div>
                  <Clock className="h-8 w-8 text-warning" />
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Staff Attendance - Today</h2>
                <div className="flex gap-2">
                  <Input type="date" className="w-40" />
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>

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
                  <TableRow>
                    <TableCell>STF001</TableCell>
                    <TableCell className="font-medium">Mrs. Adebayo</TableCell>
                    <TableCell>Administration</TableCell>
                    <TableCell>07:45 AM</TableCell>
                    <TableCell>04:15 PM</TableCell>
                    <TableCell>8.5 hrs</TableCell>
                    <TableCell>
                      <Badge className="bg-success">Present</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>STF002</TableCell>
                    <TableCell className="font-medium">Mr. Okonkwo</TableCell>
                    <TableCell>Academics</TableCell>
                    <TableCell>08:00 AM</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>
                      <Badge className="bg-success">Present</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>STF003</TableCell>
                    <TableCell className="font-medium">Mrs. Ibrahim</TableCell>
                    <TableCell>Science Dept</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>
                      <Badge variant="destructive">Absent</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>STF004</TableCell>
                    <TableCell className="font-medium">Mr. Chukwu</TableCell>
                    <TableCell>Languages</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>
                      <Badge className="bg-warning">On Leave</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <Card className="p-6">
              <h2 className="mb-4 text-xl font-bold">Attendance Analytics</h2>
              <div className="grid gap-4 md:grid-cols-2">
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
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  { title: "Daily Attendance Report", desc: "Summary for selected date" },
                  { title: "Monthly Summary", desc: "Full month attendance statistics" },
                  { title: "Student Absenteeism", desc: "List of frequently absent students" },
                  { title: "Class-wise Analysis", desc: "Attendance breakdown by class" },
                  { title: "Staff Attendance Report", desc: "Staff attendance metrics" },
                  { title: "Late Arrivals Report", desc: "Track punctuality patterns" },
                ].map((report, i) => (
                  <Card key={i} className="p-4">
                    <h4 className="font-bold">{report.title}</h4>
                    <p className="mt-2 text-sm text-muted-foreground">{report.desc}</p>
                    <Button size="sm" variant="outline" className="mt-3 w-full">
                      Generate
                    </Button>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Attendance;
