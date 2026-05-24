import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, TrendingUp, AlertCircle, CheckCircle, Download } from "lucide-react";
import { Link } from "react-router-dom";

const Fees = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <DollarSign className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Fees & Financial Management</span>
          </div>
          <Button variant="outline" asChild>
            <Link to="/dashboard">Back to Dashboard</Link>
          </Button>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="payments" className="space-y-6">
          <TabsList>
            <TabsTrigger value="payments">Fee Payments</TabsTrigger>
            <TabsTrigger value="budget">Budget & Expenses</TabsTrigger>
            <TabsTrigger value="reports">Financial Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="payments" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Expected</p>
                    <p className="text-2xl font-bold">₦12.5M</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Collected</p>
                    <p className="text-2xl font-bold text-success">₦10.8M</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Outstanding</p>
                    <p className="text-2xl font-bold text-warning">₦1.7M</p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-warning" />
                </div>
              </Card>
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Collection Rate</p>
                  <p className="text-2xl font-bold">86.4%</p>
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Student Payments</h2>
                <div className="flex gap-2">
                  <Input placeholder="Search student..." className="w-64" />
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>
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
                  <TableRow>
                    <TableCell className="font-medium">Adewale Johnson</TableCell>
                    <TableCell>JSS 1</TableCell>
                    <TableCell>₦85,000</TableCell>
                    <TableCell className="text-success">₦85,000</TableCell>
                    <TableCell>₦0</TableCell>
                    <TableCell>
                      <Badge className="bg-success">Paid</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">Receipt</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Chiamaka Okonkwo</TableCell>
                    <TableCell>SSS 2</TableCell>
                    <TableCell>₦95,000</TableCell>
                    <TableCell className="text-warning">₦60,000</TableCell>
                    <TableCell className="text-warning">₦35,000</TableCell>
                    <TableCell>
                      <Badge className="bg-warning">Partial</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm">Record Payment</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Ibrahim Musa</TableCell>
                    <TableCell>JSS 3</TableCell>
                    <TableCell>₦90,000</TableCell>
                    <TableCell className="text-destructive">₦0</TableCell>
                    <TableCell className="text-destructive">₦90,000</TableCell>
                    <TableCell>
                      <Badge variant="destructive">Unpaid</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="destructive">Send Reminder</Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="budget" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Annual Budget</p>
                  <p className="text-2xl font-bold">₦45M</p>
                </div>
              </Card>
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Expenses</p>
                  <p className="text-2xl font-bold">₦28.5M</p>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Remaining</p>
                    <p className="text-2xl font-bold text-success">₦16.5M</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-success" />
                </div>
              </Card>
            </div>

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
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-bold">Recent Expenses</h3>
                <Button>Add Expense</Button>
              </div>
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
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <Card className="p-6">
              <h2 className="mb-4 text-xl font-bold">Generate Financial Reports</h2>
              <div className="grid gap-4 md:grid-cols-3">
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
              <div className="mt-4 flex gap-2">
                <Button>Generate Report</Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </div>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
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
                  <div className="border-t pt-3">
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
                  <div className="border-t pt-3">
                    <div className="flex justify-between">
                      <span className="font-bold">Total Expenses</span>
                      <span className="text-xl font-bold text-warning">₦2,670,000</span>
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

export default Fees;
