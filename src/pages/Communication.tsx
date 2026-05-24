import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MessageSquare, Send, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Communication = () => {
  const [messageType, setMessageType] = useState("sms");

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Communication Center</span>
          </div>
          <Button variant="outline" asChild>
            <Link to="/dashboard">Back to Dashboard</Link>
          </Button>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="compose" className="space-y-6">
          <TabsList>
            <TabsTrigger value="compose">Compose Message</TabsTrigger>
            <TabsTrigger value="history">Message History</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="compose" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Messages Sent</p>
                    <p className="text-2xl font-bold">1,248</p>
                  </div>
                  <Send className="h-8 w-8 text-primary" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Delivered</p>
                    <p className="text-2xl font-bold text-success">1,195</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending</p>
                    <p className="text-2xl font-bold text-warning">28</p>
                  </div>
                  <Clock className="h-8 w-8 text-warning" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Failed</p>
                    <p className="text-2xl font-bold text-destructive">25</p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-destructive" />
                </div>
              </Card>
            </div>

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

                <div className="flex items-center gap-4">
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
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
                  <Card key={i} className="p-4">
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
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Message History</h2>
                <div className="flex gap-2">
                  <Input placeholder="Search messages..." className="w-64" />
                  <Select>
                    <SelectTrigger className="w-32">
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
                    <TableCell>
                      <Badge className="bg-success">Sent</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">View</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2024-01-14 14:15</TableCell>
                    <TableCell className="font-medium">Exam Timetable</TableCell>
                    <TableCell>WhatsApp</TableCell>
                    <TableCell>850</TableCell>
                    <TableCell className="text-success">842</TableCell>
                    <TableCell>
                      <Badge className="bg-success">Sent</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">View</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2024-01-14 09:00</TableCell>
                    <TableCell className="font-medium">Parent-Teacher Meeting</TableCell>
                    <TableCell>SMS</TableCell>
                    <TableCell>850</TableCell>
                    <TableCell className="text-warning">820</TableCell>
                    <TableCell>
                      <Badge className="bg-warning">Pending</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">View</Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="templates" className="space-y-4">
            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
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
                  <Card key={i} className="p-4">
                    <div className="mb-2 flex items-start justify-between">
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
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <Card className="p-6">
              <h2 className="mb-6 text-xl font-bold">Communication Settings</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="mb-3 font-bold">SMS Configuration</h3>
                  <div className="grid gap-4 md:grid-cols-2">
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

                <div className="border-t pt-6">
                  <h3 className="mb-3 font-bold">WhatsApp Configuration</h3>
                  <div className="grid gap-4 md:grid-cols-2">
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

                <div className="border-t pt-6">
                  <h3 className="mb-3 font-bold">Notification Preferences</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg border p-3">
                      <div>
                        <p className="font-medium">Send delivery reports</p>
                        <p className="text-sm text-muted-foreground">Get notified when messages are delivered</p>
                      </div>
                      <input type="checkbox" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-3">
                      <div>
                        <p className="font-medium">Auto-retry failed messages</p>
                        <p className="text-sm text-muted-foreground">Automatically retry sending failed messages</p>
                      </div>
                      <input type="checkbox" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-3">
                      <div>
                        <p className="font-medium">Low balance alerts</p>
                        <p className="text-sm text-muted-foreground">Get notified when SMS balance is low</p>
                      </div>
                      <input type="checkbox" defaultChecked />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button>Save Settings</Button>
                  <Button variant="outline">Test Connection</Button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Communication;
