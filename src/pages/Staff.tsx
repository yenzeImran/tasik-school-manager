import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, CheckCircle, Clock, DollarSign, Download } from "lucide-react";
import { Link } from "react-router-dom";

const Staff = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Staff Management</span>
          </div>
          <Button variant="outline" asChild>
            <Link to="/dashboard">Back to Dashboard</Link>
          </Button>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="directory" className="space-y-6">
          <TabsList>
            <TabsTrigger value="directory">Staff Directory</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="payroll">Payroll</TabsTrigger>
          </TabsList>

          <TabsContent value="directory" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Staff</p>
                    <p className="text-2xl font-bold">42</p>
                  </div>
                  <Users className="h-8 w-8 text-primary" />
                </div>
              </Card>
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Teaching Staff</p>
                  <p className="text-2xl font-bold">28</p>
                </div>
              </Card>
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Non-Teaching Staff</p>
                  <p className="text-2xl font-bold">14</p>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Present Today</p>
                    <p className="text-2xl font-bold text-success">39</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Staff Members</h2>
                <div className="flex gap-2">
                  <Input placeholder="Search staff..." className="w-64" />
                  <Button>Add Staff</Button>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  { name: "Mrs. Adebayo", role: "Principal", dept: "Administration" },
                  { name: "Mr. Okonkwo", role: "Vice Principal", dept: "Academics" },
                  { name: "Mrs. Ibrahim", role: "Mathematics Teacher", dept: "Science Dept" },
                  { name: "Mr. Chukwu", role: "English Teacher", dept: "Languages" },
                  { name: "Miss Bello", role: "Science Teacher", dept: "Science Dept" },
                  { name: "Mr. Musa", role: "Physical Ed. Teacher", dept: "Sports" },
                ].map((staff, i) => (
                  <Card key={i} className="p-4">
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarFallback>{staff.name.split(" ")[0][0]}{staff.name.split(" ")[1][0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-bold">{staff.name}</h3>
                        <p className="text-sm text-muted-foreground">{staff.role}</p>
                        <Badge className="mt-2" variant="outline">{staff.dept}</Badge>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">View</Button>
                      <Button size="sm" variant="outline" className="flex-1">Edit</Button>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="attendance" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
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
                <div>
                  <p className="text-sm text-muted-foreground">Absent</p>
                  <p className="text-2xl font-bold text-destructive">2</p>
                </div>
              </Card>
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">On Leave</p>
                  <p className="text-2xl font-bold text-warning">1</p>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Attendance Rate</p>
                    <p className="text-2xl font-bold">92.9%</p>
                  </div>
                  <Clock className="h-8 w-8 text-primary" />
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Today's Attendance</h2>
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
                    <TableHead>Staff Name</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Clock In</TableHead>
                    <TableHead>Clock Out</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Mrs. Adebayo</TableCell>
                    <TableCell>Administration</TableCell>
                    <TableCell>07:45 AM</TableCell>
                    <TableCell>04:15 PM</TableCell>
                    <TableCell>
                      <Badge className="bg-success">Present</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">View Details</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Mr. Okonkwo</TableCell>
                    <TableCell>Academics</TableCell>
                    <TableCell>08:00 AM</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>
                      <Badge className="bg-success">Present</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">View Details</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Mrs. Ibrahim</TableCell>
                    <TableCell>Science Dept</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>
                      <Badge variant="destructive">Absent</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">Mark Present</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Mr. Chukwu</TableCell>
                    <TableCell>Languages</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>
                      <Badge className="bg-warning">On Leave</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">View Leave</Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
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
                      <div
                        className="h-full bg-success"
                        style={{ width: `${staff.rate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="payroll" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Payroll</p>
                    <p className="text-2xl font-bold">₦1.5M</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
              </Card>
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Processed</p>
                  <p className="text-2xl font-bold text-success">₦1.5M</p>
                </div>
              </Card>
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold">₦0</p>
                </div>
              </Card>
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Staff Paid</p>
                  <p className="text-2xl font-bold">42/42</p>
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Payroll Summary - January 2024</h2>
                <div className="flex gap-2">
                  <Button variant="outline">Process Payroll</Button>
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export Report
                  </Button>
                </div>
              </div>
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
                    <TableCell>
                      <Badge className="bg-success">Paid</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Mr. Okonkwo</TableCell>
                    <TableCell>Vice Principal</TableCell>
                    <TableCell>₦130,000</TableCell>
                    <TableCell>₦40,000</TableCell>
                    <TableCell>₦17,000</TableCell>
                    <TableCell className="font-bold">₦153,000</TableCell>
                    <TableCell>
                      <Badge className="bg-success">Paid</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Mrs. Ibrahim</TableCell>
                    <TableCell>Teacher</TableCell>
                    <TableCell>₦80,000</TableCell>
                    <TableCell>₦20,000</TableCell>
                    <TableCell>₦10,000</TableCell>
                    <TableCell className="font-bold">₦90,000</TableCell>
                    <TableCell>
                      <Badge className="bg-success">Paid</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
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
                  <div className="border-t pt-3">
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
                  <div className="border-t pt-3">
                    <div className="flex justify-between">
                      <span className="font-bold">Total Deductions</span>
                      <span className="text-xl font-bold">₦220,000</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Staff;
