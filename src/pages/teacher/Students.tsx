import React from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Users, GraduationCap, TrendingUp, UserPlus, FileText, Plus, 
  Trash2, Download, Printer, Save, School, DollarSign, BookOpen,
  Upload, Settings, LayoutTemplate, Image as ImageIcon, FileCode,
  Eye, Copy, Check, Calendar, Clock, BarChart, Award, Users as UsersIcon,
  Mail, Phone, MapPin, Globe, CreditCard, Calculator, Bell
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useRef } from "react";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface Subject {
  id: string;
  name: string;
  code: string;
  maxScore: number;
  category?: 'core' | 'elective' | 'extracurricular';
}

interface SchoolInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  motto: string;
  logo: File | null;
  website: string;
  established: string;
  principalName: string;
  principalSignature: File | null;
}

interface BudgetInfo {
  totalBudget: string;
  academicYear: string;
  perStudent: string;
  expenses: string;
  termFees: string;
}

interface ReportTemplate {
  id: string;
  name: string;
  level: string;
  subjects: Subject[];
  gradingSystem: {
    type: 'percentage' | 'competency' | 'letter';
    scales: Array<{
      min: number;
      max: number;
      grade: string;
      descriptor: string;
    }>;
  };
  branding: {
    primaryColor: string;
    secondaryColor: string;
    logoPosition: 'left' | 'center' | 'right';
  };
}

interface Student {
  id: string;
  name: string;
  regNo: string;
  class: string;
  gender: string;
  guardian: string;
  email: string;
  avatar?: string;
  status: 'active' | 'graduated' | 'pending';
}

const Students = () => {
  // State Management
  const [activeTab, setActiveTab] = useState("profiles");
  const [selectedLevel, setSelectedLevel] = useState("primary");
  const [schoolInfo, setSchoolInfo] = useState<SchoolInfo>({
    name: "Sharebility High School",
    address: "212 Kampala, Uganda",
    phone: "+256 776960740",
    email: "info@sharebility.net",
    motto: "Excellence Through Knowledge",
    logo: null,
    website: "www.sharebility.net",
    established: "2010",
    principalName: "Dr. John Walimbwa",
    principalSignature: null,
  });
  
  const [budgetInfo, setBudgetInfo] = useState<BudgetInfo>({
    totalBudget: "50000000",
    academicYear: "2024/2025",
    perStudent: "250000",
    expenses: "42000000",
    termFees: "450000",
  });
 
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: "1", name: "Mathematics", code: "MATH", maxScore: 100, category: 'core' },
    { id: "2", name: "English", code: "ENG", maxScore: 100, category: 'core' },
    { id: "3", name: "Science", code: "SCI", maxScore: 100, category: 'core' },
    { id: "4", name: "Social Studies", code: "SST", maxScore: 100, category: 'core' },
    { id: "5", name: "Religious Education", code: "RE", maxScore: 100, category: 'elective' },
    { id: "6", name: "Physical Education", code: "PE", maxScore: 100, category: 'extracurricular' },
  ]);
 
  const [newSubject, setNewSubject] = useState<Omit<Subject, 'id'>>({
    name: "",
    code: "",
    maxScore: 100,
    category: 'core'
  });

  const [gradingScales, setGradingScales] = useState([
    { min: 85, max: 100, grade: "A", descriptor: "Exceptional" },
    { min: 75, max: 84, grade: "B", descriptor: "Outstanding" },
    { min: 65, max: 74, grade: "C", descriptor: "Satisfactory" },
    { min: 50, max: 64, grade: "D", descriptor: "Basic" },
    { min: 0, max: 49, grade: "E", descriptor: "Elementary" },
  ]);

  const [reportTemplates, setReportTemplates] = useState<ReportTemplate[]>([
    {
      id: "1",
      name: "Primary Level Template",
      level: "primary",
      subjects: [],
      gradingSystem: {
        type: 'percentage',
        scales: []
      },
      branding: {
        primaryColor: "#003366",
        secondaryColor: "#FF6600",
        logoPosition: 'left'
      }
    }
  ]);

  const [activeTemplate, setActiveTemplate] = useState<string>("1");
  const [previewMode, setPreviewMode] = useState(false);
  const [templateName, setTemplateName] = useState("New Report Template");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Education Levels
  const educationLevels = [
    { id: "nursery", name: "Nursery", grades: ["Baby Class", "Middle Class", "Top Class"] },
    { id: "primary", name: "Primary", grades: ["P1", "P2", "P3", "P4", "P5", "P6", "P7"] },
    { id: "o-level", name: "O-Level", grades: ["S1", "S2", "S3", "S4"] },
    { id: "a-level", name: "A-Level", grades: ["S5", "S6"] }
  ];

  // Mock Students Data
  const students: Student[] = [
    { id: "1", name: "Adewale Johnson", regNo: "STU001", class: "JSS 1", gender: "Male", guardian: "Mr. Johnson", email: "adewale.j@school.edu", status: "active" },
    { id: "2", name: "Chiamaka Okonkwo", regNo: "STU002", class: "SSS 2", gender: "Female", guardian: "Mrs. Okonkwo", email: "chiamaka.o@school.edu", status: "active" },
    { id: "3", name: "Ibrahim Musa", regNo: "STU003", class: "JSS 3", gender: "Male", guardian: "Alhaji Musa", email: "ibrahim.m@school.edu", status: "active" },
    { id: "4", name: "Fatima Abubakar", regNo: "STU004", class: "JSS 1", gender: "Female", guardian: "Mr. Abubakar", email: "fatima.a@school.edu", status: "pending" },
    { id: "5", name: "Emeka Nwankwo", regNo: "STU005", class: "SSS 3", gender: "Male", guardian: "Dr. Nwankwo", email: "emeka.n@school.edu", status: "graduated" },
  ];

  // Handlers
  const addSubject = () => {
    if (newSubject.name && newSubject.code) {
      setSubjects([...subjects, {
        id: Date.now().toString(),
        ...newSubject
      }]);
      setNewSubject({ name: "", code: "", maxScore: 100, category: 'core' });
    }
  };

  const removeSubject = (id: string) => {
    setSubjects(subjects.filter(subject => subject.id !== id));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSchoolInfo({...schoolInfo, logo: e.target.files[0]});
    }
  };

  const handleSaveTemplate = () => {
    const newTemplate: ReportTemplate = {
      id: Date.now().toString(),
      name: templateName,
      level: selectedLevel,
      subjects: [...subjects],
      gradingSystem: {
        type: 'percentage',
        scales: gradingScales
      },
      branding: {
        primaryColor: "#003366",
        secondaryColor: "#FF6600",
        logoPosition: 'left'
      }
    };
    setReportTemplates([...reportTemplates, newTemplate]);
    alert(`Template "${templateName}" saved successfully!`);
  };

  const handleGenerateReport = () => {
    alert("Report generation functionality would be implemented here with PDF generation");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    alert("PDF download functionality would be implemented here");
  };

  const handleBulkGenerate = () => {
    alert("Bulk report generation for selected students would be implemented here");
  };

  const addGradingScale = () => {
    setGradingScales([...gradingScales, { min: 0, max: 0, grade: "", descriptor: "" }]);
  };

  const updateGradingScale = (index: number, field: string, value: string) => {
    const updated = [...gradingScales];
    updated[index] = { ...updated[index], [field]: field === 'min' || field === 'max' ? parseInt(value) || 0 : value };
    setGradingScales(updated);
  };

  // Template Preview Component
  const TemplatePreview = () => (
    <div className="border rounded-lg p-6 bg-white shadow-sm">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
            {schoolInfo.logo ? (
              <img 
                src={URL.createObjectURL(schoolInfo.logo)} 
                alt="School Logo" 
                className="w-full h-full object-contain"
              />
            ) : (
              <School className="h-8 w-8 text-gray-400" />
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{schoolInfo.name}</h2>
            <p className="text-sm text-gray-600">{schoolInfo.address}</p>
            <p className="text-sm text-gray-600">{schoolInfo.phone} | {schoolInfo.email}</p>
          </div>
        </div>
        <div className="text-right">
          <Badge className="bg-blue-100 text-blue-800">{selectedLevel.toUpperCase()} REPORT CARD</Badge>
          <p className="text-sm text-gray-600 mt-1">Term 3, 2024</p>
        </div>
      </div>

      {/* Student Info */}
      <div className="grid grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
        <div>
          <Label className="text-xs text-gray-500">STUDENT NAME</Label>
          <p className="font-medium">John Doe</p>
        </div>
        <div>
          <Label className="text-xs text-gray-500">REGISTRATION NO</Label>
          <p className="font-medium">STU001</p>
        </div>
        <div>
          <Label className="text-xs text-gray-500">CLASS</Label>
          <p className="font-medium">{educationLevels.find(l => l.id === selectedLevel)?.grades[0]}</p>
        </div>
        <div>
          <Label className="text-xs text-gray-500">ATTENDANCE</Label>
          <p className="font-medium">55/60 Days</p>
        </div>
      </div>

      {/* Grades Table */}
      <Table className="mb-6">
        <TableHeader>
          <TableRow className="bg-gray-800">
            <TableHead className="text-white">SUBJECT</TableHead>
            <TableHead className="text-white">SCORE</TableHead>
            <TableHead className="text-white">GRADE</TableHead>
            <TableHead className="text-white">POSITION</TableHead>
            <TableHead className="text-white">REMARKS</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {subjects.slice(0, 4).map((subject) => (
            <TableRow key={subject.id}>
              <TableCell className="font-medium">{subject.name}</TableCell>
              <TableCell>85/100</TableCell>
              <TableCell>
                <Badge className="bg-green-100 text-green-800">A</Badge>
              </TableCell>
              <TableCell>2/45</TableCell>
              <TableCell className="text-sm">Excellent performance</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Grading Scale */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">GRADING SCALE</h4>
        <div className="grid grid-cols-5 gap-2">
          {gradingScales.map((scale, idx) => (
            <div key={idx} className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="font-bold text-lg">{scale.grade}</div>
              <div className="text-sm text-gray-600">{scale.min} - {scale.max}</div>
              <div className="text-xs text-gray-500">{scale.descriptor}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Comments Section */}
      <div className="border-t pt-6">
        <h4 className="font-semibold mb-3">TEACHER'S COMMENTS</h4>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <Label className="text-sm text-gray-500">Class Teacher</Label>
            <p className="text-gray-700">John has shown remarkable improvement this term. Keep up the good work!</p>
          </div>
          <div>
            <Label className="text-sm text-gray-500">Head Teacher</Label>
            <p className="text-gray-700">Excellent performance. Continue striving for excellence.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 pt-6 border-t flex justify-between">
        <div>
          <p className="text-sm text-gray-600">Date of Issue: 29 November 2024</p>
          <p className="text-sm text-gray-600">Next Term Begins: 15 January 2025</p>
        </div>
        <div className="text-right">
          <div className="w-32 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-xs text-gray-600">Principal Signature</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white shadow-sm">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold">Academic Management System</span>
              <p className="text-sm text-gray-600">Student Profiles & Report Generation</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="flex items-center gap-2">
              <UsersIcon className="h-4 w-4" />
              <span>856 Students</span>
            </Badge>
            <Button variant="outline" asChild>
              <Link to="/dashboard">
                <span className="hidden md:inline">Back to Dashboard</span>
              </Link>
            </Button>
          </div>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profiles" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Student Profiles</span>
            </TabsTrigger>
            <TabsTrigger value="registration" className="flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              <span>Registration</span>
            </TabsTrigger>
            <TabsTrigger value="report" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>Report Templates</span>
            </TabsTrigger>
            <TabsTrigger value="academic" className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              <span>Academic Records</span>
            </TabsTrigger>
          </TabsList>

          {/* Student Profiles Tab */}
          <TabsContent value="profiles" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-3xl font-bold mt-1">856</p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-sm">
                    <span>Active</span>
                    <span className="font-medium">842</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span>Graduated</span>
                    <span className="font-medium">14</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">New This Term</p>
                    <p className="text-3xl font-bold mt-1 text-green-600">48</p>
                  </div>
                  <div className="p-3 bg-green-100 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full w-3/4"></div>
                    </div>
                    <span>74% increase</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Average Score</p>
                    <p className="text-3xl font-bold mt-1">78.5%</p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <BarChart className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full w-3/5"></div>
                    </div>
                    <span>Class Average</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Attendance Rate</p>
                    <p className="text-3xl font-bold mt-1">92%</p>
                  </div>
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <Calendar className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4" />
                    <span>Avg. 55 days/term</span>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold">Student Directory</h2>
                  <p className="text-gray-600">Manage and view all student profiles</p>
                </div>
                <div className="flex gap-3">
                  <Input 
                    placeholder="Search by name, reg no, or class..." 
                    className="w-full md:w-64"
                  />
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>
                        <UserPlus className="mr-2 h-4 w-4" />
                        Add Student
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>Register New Student</DialogTitle>
                        <DialogDescription>
                          Fill in all required information to register a new student.
                        </DialogDescription>
                      </DialogHeader>
                      {/* Registration form would go here */}
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Reg. No</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Gender</TableHead>
                    <TableHead>Guardian</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>
                              {student.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{student.name}</p>
                            <p className="text-sm text-muted-foreground">{student.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono">{student.regNo}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{student.class}</Badge>
                      </TableCell>
                      <TableCell>{student.gender}</TableCell>
                      <TableCell>{student.guardian}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Mail className="h-4 w-4 text-gray-400" />
                          <Phone className="h-4 w-4 text-gray-400" />
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={
                          student.status === 'active' ? 'bg-green-100 text-green-800' :
                          student.status === 'graduated' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }>
                          {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">View</Button>
                          <Button size="sm" variant="ghost">Edit</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* Registration Tab */}
          <TabsContent value="registration" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-2">Student Registration Portal</h2>
              <p className="text-gray-600 mb-6">Register new students and manage pending applications</p>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-4">Student Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label>First Name *</Label>
                          <Input placeholder="Enter first name" />
                        </div>
                        <div>
                          <Label>Last Name *</Label>
                          <Input placeholder="Enter last name" />
                        </div>
                        <div>
                          <Label>Date of Birth *</Label>
                          <Input type="date" />
                        </div>
                        <div>
                          <Label>Gender *</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Class Level *</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select class" />
                            </SelectTrigger>
                            <SelectContent>
                              {educationLevels.flatMap(level => 
                                level.grades.map(grade => (
                                  <SelectItem key={`${level.id}-${grade}`} value={`${level.id}-${grade}`}>
                                    {grade}
                                  </SelectItem>
                                ))
                              )}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Registration Number</Label>
                          <Input placeholder="Auto-generated" disabled />
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-6">
                      <h3 className="font-semibold mb-4">Guardian Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label>Guardian Name *</Label>
                          <Input placeholder="Full name" />
                        </div>
                        <div>
                          <Label>Relationship *</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select relationship" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="father">Father</SelectItem>
                              <SelectItem value="mother">Mother</SelectItem>
                              <SelectItem value="guardian">Guardian</SelectItem>
                              <SelectItem value="sibling">Sibling</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Phone Number *</Label>
                          <Input placeholder="+256 XXX XXX XXX" />
                        </div>
                        <div>
                          <Label>Email Address</Label>
                          <Input type="email" placeholder="email@example.com" />
                        </div>
                        <div className="md:col-span-2">
                          <Label>Address</Label>
                          <Input placeholder="Complete residential address" />
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-6">
                      <h3 className="font-semibold mb-4">Medical Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label>Blood Group</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select blood group" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="a+">A+</SelectItem>
                              <SelectItem value="a-">A-</SelectItem>
                              <SelectItem value="b+">B+</SelectItem>
                              <SelectItem value="b-">B-</SelectItem>
                              <SelectItem value="o+">O+</SelectItem>
                              <SelectItem value="o-">O-</SelectItem>
                              <SelectItem value="ab+">AB+</SelectItem>
                              <SelectItem value="ab-">AB-</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Allergies</Label>
                          <Input placeholder="List any allergies" />
                        </div>
                        <div className="md:col-span-2">
                          <Label>Medical Conditions</Label>
                          <Textarea placeholder="Any pre-existing medical conditions" />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button className="flex-1">Register Student</Button>
                      <Button variant="outline">Save as Draft</Button>
                      <Button variant="ghost">Cancel</Button>
                    </div>
                  </div>
                </div>

                <div>
                  <Card className="p-4">
                    <h4 className="font-semibold mb-4">Registration Status</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Total Registered</span>
                        <Badge>856</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Pending Review</span>
                        <Badge variant="outline" className="bg-yellow-50">12</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">This Month</span>
                        <Badge variant="outline" className="bg-green-50">24</Badge>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <h4 className="font-semibold mb-3">Quick Actions</h4>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full justify-start">
                          <Copy className="mr-2 h-4 w-4" />
                          Duplicate Last Entry
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Upload className="mr-2 h-4 w-4" />
                          Bulk Upload CSV
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Printer className="mr-2 h-4 w-4" />
                          Print Admission Form
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Report Templates Tab */}
          <TabsContent value="report" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">Report Card Template Builder</h2>
                <p className="text-gray-600">Design and customize report card templates for different academic levels</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setPreviewMode(!previewMode)}>
                  <Eye className="mr-2 h-4 w-4" />
                  {previewMode ? 'Edit Template' : 'Preview'}
                </Button>
                <Button onClick={handleSaveTemplate}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Template
                </Button>
              </div>
            </div>

            {previewMode ? (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Template Preview</h3>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={handleDownloadPDF}>
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF
                    </Button>
                    <Button onClick={handlePrint}>
                      <Printer className="mr-2 h-4 w-4" />
                      Print
                    </Button>
                    <Button onClick={() => setPreviewMode(false)}>
                      <Settings className="mr-2 h-4 w-4" />
                      Edit Template
                    </Button>
                  </div>
                </div>
                <TemplatePreview />
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Configuration */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Template Selection */}
                  <Card className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">Template Configuration</h3>
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Template Name" 
                          value={templateName}
                          onChange={(e) => setTemplateName(e.target.value)}
                          className="w-48"
                        />
                        <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {educationLevels.map((level) => (
                              <SelectItem key={level.id} value={level.id}>
                                {level.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Tabs defaultValue="school">
                      <TabsList className="grid grid-cols-4">
                        <TabsTrigger value="school">
                          <School className="h-4 w-4 mr-2" />
                          School
                        </TabsTrigger>
                        <TabsTrigger value="subjects">
                          <BookOpen className="h-4 w-4 mr-2" />
                          Subjects
                        </TabsTrigger>
                        <TabsTrigger value="grading">
                          <Calculator className="h-4 w-4 mr-2" />
                          Grading
                        </TabsTrigger>
                        <TabsTrigger value="branding">
                          <LayoutTemplate className="h-4 w-4 mr-2" />
                          Branding
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="school" className="space-y-4 pt-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label>School Name</Label>
                            <Input 
                              value={schoolInfo.name}
                              onChange={(e) => setSchoolInfo({...schoolInfo, name: e.target.value})}
                            />
                          </div>
                          <div>
                            <Label>Principal Name</Label>
                            <Input 
                              value={schoolInfo.principalName}
                              onChange={(e) => setSchoolInfo({...schoolInfo, principalName: e.target.value})}
                            />
                          </div>
                          <div className="md:col-span-2">
                            <Label>Address</Label>
                            <Input 
                              value={schoolInfo.address}
                              onChange={(e) => setSchoolInfo({...schoolInfo, address: e.target.value})}
                            />
                          </div>
                          <div>
                            <Label>Phone</Label>
                            <Input 
                              value={schoolInfo.phone}
                              onChange={(e) => setSchoolInfo({...schoolInfo, phone: e.target.value})}
                            />
                          </div>
                          <div>
                            <Label>Email</Label>
                            <Input 
                              type="email"
                              value={schoolInfo.email}
                              onChange={(e) => setSchoolInfo({...schoolInfo, email: e.target.value})}
                            />
                          </div>
                          <div>
                            <Label>School Motto</Label>
                            <Input 
                              value={schoolInfo.motto}
                              onChange={(e) => setSchoolInfo({...schoolInfo, motto: e.target.value})}
                            />
                          </div>
                          <div>
                            <Label>Established Year</Label>
                            <Input 
                              value={schoolInfo.established}
                              onChange={(e) => setSchoolInfo({...schoolInfo, established: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                          <div>
                            <Label>School Logo</Label>
                            <div 
                              className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-primary"
                              onClick={() => fileInputRef.current?.click()}
                            >
                              <input 
                                type="file" 
                                ref={fileInputRef}
                                className="hidden"
                                accept="image/*"
                                onChange={handleLogoUpload}
                              />
                              {schoolInfo.logo ? (
                                <div className="flex items-center justify-center">
                                  <img 
                                    src={URL.createObjectURL(schoolInfo.logo)} 
                                    alt="Logo preview" 
                                    className="h-20 w-20 object-contain"
                                  />
                                </div>
                              ) : (
                                <>
                                  <ImageIcon className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                                  <p className="text-sm text-gray-600">Click to upload logo</p>
                                  <p className="text-xs text-gray-500">PNG, JPG up to 2MB</p>
                                </>
                              )}
                            </div>
                          </div>
                          <div>
                            <Label>Principal Signature</Label>
                            <div className="border-2 border-dashed rounded-lg p-6 text-center">
                              <Upload className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                              <p className="text-sm text-gray-600">Upload signature image</p>
                              <p className="text-xs text-gray-500">PNG with transparent background</p>
                            </div>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="subjects" className="space-y-4 pt-4">
                        <div className="p-4 border rounded-lg bg-gray-50">
                          <h4 className="font-medium mb-3">Add New Subject</h4>
                          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                            <div>
                              <Label>Subject Name</Label>
                              <Input
                                value={newSubject.name}
                                onChange={(e) => setNewSubject({...newSubject, name: e.target.value})}
                                placeholder="Mathematics"
                              />
                            </div>
                            <div>
                              <Label>Code</Label>
                              <Input
                                value={newSubject.code}
                                onChange={(e) => setNewSubject({...newSubject, code: e.target.value})}
                                placeholder="MATH"
                              />
                            </div>
                            <div>
                              <Label>Max Score</Label>
                              <Input
                                type="number"
                                value={newSubject.maxScore}
                                onChange={(e) => setNewSubject({...newSubject, maxScore: parseInt(e.target.value) || 100})}
                              />
                            </div>
                            <div>
                              <Label>Category</Label>
                              <Select 
                                value={newSubject.category}
                                onValueChange={(value: any) => setNewSubject({...newSubject, category: value})}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="core">Core</SelectItem>
                                  <SelectItem value="elective">Elective</SelectItem>
                                  <SelectItem value="extracurricular">Extracurricular</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="flex items-end">
                              <Button onClick={addSubject} className="w-full">
                                <Plus className="h-4 w-4 mr-2" />
                                Add
                              </Button>
                            </div>
                          </div>
                        </div>

                        <div className="overflow-x-auto">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Subject Name</TableHead>
                                <TableHead>Code</TableHead>
                                <TableHead>Max Score</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Actions</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {subjects.map((subject) => (
                                <TableRow key={subject.id}>
                                  <TableCell className="font-medium">{subject.name}</TableCell>
                                  <TableCell>
                                    <Badge variant="outline">{subject.code}</Badge>
                                  </TableCell>
                                  <TableCell>{subject.maxScore}</TableCell>
                                  <TableCell>
                                    <Badge className={
                                      subject.category === 'core' ? 'bg-blue-100 text-blue-800' :
                                      subject.category === 'elective' ? 'bg-green-100 text-green-800' :
                                      'bg-purple-100 text-purple-800'
                                    }>
                                      {subject.category}
                                    </Badge>
                                  </TableCell>
                                  <TableCell>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => removeSubject(subject.id)}
                                      className="text-destructive hover:text-destructive"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </TabsContent>

                      <TabsContent value="grading" className="space-y-4 pt-4">
                        <div className="p-4 border rounded-lg bg-gray-50 mb-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium">Grading Scale</h4>
                            <Button variant="outline" size="sm" onClick={addGradingScale}>
                              <Plus className="h-4 w-4 mr-2" />
                              Add Grade
                            </Button>
                          </div>
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Grade</TableHead>
                                <TableHead>Min Score</TableHead>
                                <TableHead>Max Score</TableHead>
                                <TableHead>Descriptor</TableHead>
                                <TableHead></TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {gradingScales.map((scale, index) => (
                                <TableRow key={index}>
                                  <TableCell>
                                    <Input
                                      value={scale.grade}
                                      onChange={(e) => updateGradingScale(index, 'grade', e.target.value)}
                                      className="w-20"
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Input
                                      type="number"
                                      value={scale.min}
                                      onChange={(e) => updateGradingScale(index, 'min', e.target.value)}
                                      className="w-24"
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Input
                                      type="number"
                                      value={scale.max}
                                      onChange={(e) => updateGradingScale(index, 'max', e.target.value)}
                                      className="w-24"
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Input
                                      value={scale.descriptor}
                                      onChange={(e) => updateGradingScale(index, 'descriptor', e.target.value)}
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => setGradingScales(gradingScales.filter((_, i) => i !== index))}
                                      className="text-destructive"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>

                        <div className="p-4 border rounded-lg">
                          <h4 className="font-medium mb-3">Grading System Type</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <Button variant="outline" className="h-auto py-4">
                              <div className="text-center">
                                <div className="text-lg font-bold">100%</div>
                                <div className="text-sm">Percentage</div>
                              </div>
                            </Button>
                            <Button variant="outline" className="h-auto py-4">
                              <div className="text-center">
                                <div className="text-lg font-bold">A-F</div>
                                <div className="text-sm">Letter Grades</div>
                              </div>
                            </Button>
                            <Button variant="outline" className="h-auto py-4">
                              <div className="text-center">
                                <div className="text-lg font-bold">✓✗</div>
                                <div className="text-sm">Competency</div>
                              </div>
                            </Button>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="branding" className="space-y-4 pt-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label>Primary Color</Label>
                            <div className="flex gap-2">
                              <input 
                                type="color" 
                                value="#003366"
                                className="w-12 h-12"
                              />
                              <Input value="#003366" readOnly />
                            </div>
                          </div>
                          <div>
                            <Label>Secondary Color</Label>
                            <div className="flex gap-2">
                              <input 
                                type="color" 
                                value="#FF6600"
                                className="w-12 h-12"
                              />
                              <Input value="#FF6600" readOnly />
                            </div>
                          </div>
                          <div>
                            <Label>Logo Position</Label>
                            <Select defaultValue="left">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="left">Left Aligned</SelectItem>
                                <SelectItem value="center">Centered</SelectItem>
                                <SelectItem value="right">Right Aligned</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Font Style</Label>
                            <Select defaultValue="inter">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="inter">Inter (Modern)</SelectItem>
                                <SelectItem value="serif">Serif (Traditional)</SelectItem>
                                <SelectItem value="mono">Monospace (Technical)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="p-4 border rounded-lg mt-4">
                          <h4 className="font-medium mb-3">Report Elements</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <Label>Include Attendance Section</Label>
                              <div className="h-6 w-12 bg-primary rounded-full relative">
                                <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <Label>Include Co-curricular Activities</Label>
                              <div className="h-6 w-12 bg-gray-300 rounded-full relative">
                                <div className="absolute left-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <Label>Include Teacher Signatures</Label>
                              <div className="h-6 w-12 bg-primary rounded-full relative">
                                <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <Label>Show Student Photo</Label>
                              <div className="h-6 w-12 bg-primary rounded-full relative">
                                <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </Card>
                </div>

                {/* Right Column - Templates & Actions */}
                <div className="space-y-6">
                  {/* Saved Templates */}
                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">Saved Templates</h3>
                    <div className="space-y-3">
                      {reportTemplates.map((template) => (
                        <div 
                          key={template.id}
                          className={`p-3 border rounded-lg cursor-pointer transition-all hover:border-primary ${
                            activeTemplate === template.id ? 'border-primary bg-primary/5' : ''
                          }`}
                          onClick={() => setActiveTemplate(template.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{template.name}</p>
                              <p className="text-sm text-gray-600">{template.level}</p>
                            </div>
                            {activeTemplate === template.id && (
                              <Check className="h-5 w-5 text-primary" />
                            )}
                          </div>
                          <div className="mt-2 flex gap-2">
                            <Badge variant="outline" className="text-xs">
                              {template.subjects.length} subjects
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {template.gradingSystem.type}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      <Plus className="h-4 w-4 mr-2" />
                      New Template
                    </Button>
                  </Card>

                  {/* Quick Actions */}
                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <Button className="w-full justify-start" onClick={handleGenerateReport}>
                        <FileText className="mr-3 h-5 w-5" />
                        Generate Sample Report
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={handleBulkGenerate}>
                        <Users className="mr-3 h-5 w-5" />
                        Bulk Generate Reports
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={handlePrint}>
                        <Printer className="mr-3 h-5 w-5" />
                        Print Preview
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={handleDownloadPDF}>
                        <Download className="mr-3 h-5 w-5" />
                        Export as PDF
                      </Button>
                    </div>
                  </Card>

                  {/* Budget Summary */}
                  <Card className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <CreditCard className="h-5 w-5 text-gray-600" />
                      <h3 className="font-semibold">Budget Summary</h3>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total Budget</span>
                        <span className="font-bold">UGX {parseInt(budgetInfo.totalBudget).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Expenses</span>
                        <span className="font-bold text-red-600">UGX {parseInt(budgetInfo.expenses).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Term Fees</span>
                        <span className="font-bold">UGX {parseInt(budgetInfo.termFees).toLocaleString()}</span>
                      </div>
                      <div className="pt-3 border-t">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Remaining</span>
                          <span className="font-bold text-green-600">
                            UGX {(parseInt(budgetInfo.totalBudget) - parseInt(budgetInfo.expenses)).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Academic Records Tab */}
          <TabsContent value="academic" className="space-y-6">
            <Card className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold">Academic Performance Dashboard</h2>
                  <p className="text-gray-600">Track and analyze student academic performance</p>
                </div>
                <div className="flex gap-3">
                  <Select defaultValue="term3">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="term1">Term 1</SelectItem>
                      <SelectItem value="term2">Term 2</SelectItem>
                      <SelectItem value="term3">Term 3</SelectItem>
                      <SelectItem value="year">Full Year</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select defaultValue="2024">
                    <SelectTrigger className="w-28">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2022">2022</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">School Average</p>
                      <p className="text-3xl font-bold text-green-600">78.5%</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="mt-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full w-3/4"></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">+2.3% from last term</p>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Top Performers</p>
                      <p className="text-3xl font-bold">124</p>
                    </div>
                    <Award className="h-8 w-8 text-blue-600" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Students with A grades</p>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Need Support</p>
                      <p className="text-3xl font-bold text-yellow-600">45</p>
                    </div>
                    <Bell className="h-8 w-8 text-yellow-600" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Below 50% average</p>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Attendance Rate</p>
                      <p className="text-3xl font-bold">92%</p>
                    </div>
                    <Calendar className="h-8 w-8 text-purple-600" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Average attendance</p>
                </Card>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rank</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Average Score</TableHead>
                      <TableHead>Mathematics</TableHead>
                      <TableHead>English</TableHead>
                      <TableHead>Science</TableHead>
                      <TableHead>Overall Grade</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[1, 2, 3, 4, 5].map((rank) => (
                      <TableRow key={rank}>
                        <TableCell>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            rank === 1 ? 'bg-yellow-100 text-yellow-800' :
                            rank === 2 ? 'bg-gray-100 text-gray-800' :
                            rank === 3 ? 'bg-orange-100 text-orange-800' :
                            'bg-blue-50 text-blue-800'
                          }`}>
                            {rank}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback>JD</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">John Doe</p>
                              <p className="text-sm text-gray-600">STU00{rank}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">SSS {rank}</Badge>
                        </TableCell>
                        <TableCell className="font-bold text-lg">
                          {95 - rank * 2}.{5 - rank}%
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">92%</span>
                            <Badge className="bg-green-100 text-green-800">A</Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">88%</span>
                            <Badge className="bg-green-100 text-green-800">A</Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">90%</span>
                            <Badge className="bg-green-100 text-green-800">A</Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800">A+</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-green-600">+{5 - rank}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">View Details</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h3 className="font-semibold mb-4">Subject Performance</h3>
                  <div className="space-y-4">
                    {['Mathematics', 'English', 'Science', 'Social Studies'].map((subject, idx) => (
                      <div key={subject} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-blue-600" />
                          </div>
                          <span className="font-medium">{subject}</span>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">{(85 + idx * 3)}.5%</p>
                          <p className="text-sm text-gray-600">Class Average</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold mb-4">Performance Trends</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Term 1</span>
                        <span className="text-sm font-medium">74.2%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full w-3/4"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Term 2</span>
                        <span className="text-sm font-medium">78.5%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full w-4/5"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Term 3</span>
                        <span className="text-sm font-medium">82.1%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full w-5/6"></div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="border-t bg-white mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <GraduationCap className="h-6 w-6 text-primary" />
              <div>
                <p className="font-medium">Academic Management System</p>
                <p className="text-sm text-gray-600">© 2024 All rights reserved</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Button variant="ghost" size="sm">Privacy Policy</Button>
              <Button variant="ghost" size="sm">Terms of Service</Button>
              <Button variant="ghost" size="sm">Help Center</Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Students;