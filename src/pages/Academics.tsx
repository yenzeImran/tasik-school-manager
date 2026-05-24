import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calculator, BookOpen, FileText, GraduationCap, TrendingUp, Download, Info, Users, User, Plus, Trash2, Edit, Save, X, Check, AlertCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
  AlertDialogTrigger,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Link } from "react-router-dom";

// Types
interface Student {
  id: string;
  name: string;
  regNo: string;
  class: string;
  level: string;
  gender: string;
  avatar?: string;
  status: 'active' | 'graduated';
}

interface Subject {
  id: string;
  name: string;
  code: string;
  category: 'core' | 'elective' | 'extracurricular';
  maxScore: number;
  level: string[];
}

interface AcademicRecord {
  id: string;
  studentId: string;
  term: number;
  year: number;
  level: string;
  subjects: {
    subjectId: string;
    scores: {
      test1?: number;
      test2?: number;
      test3?: number;
      final?: number;
    };
    grade?: string;
    points?: number;
    position?: number;
  }[];
  totalScore: number;
  average: number;
  position: number;
  teacherComment: string;
  headTeacherComment: string;
  createdAt: string;
}

interface GradeScale {
  level: string;
  type: 'percentage' | 'points' | 'descriptor';
  grades: {
    min: number;
    max: number;
    grade: string;
    points?: number;
    descriptor: string;
    wesConversion?: string;
  }[];
}

// Mock data
const mockStudents: Student[] = [
  { id: "1", name: "Rogers Mukalele", regNo: "U0001", class: "S1E", level: "o-level", gender: "Male", status: "active" },
  { id: "2", name: "Kaiden Binokugumisiriza", regNo: "U0002", class: "P4E", level: "primary", gender: "Male", status: "active" },
  { id: "3", name: "Kabasinguzi Rita", regNo: "U0003", class: "S5 Sc", level: "a-level", gender: "Female", status: "active" },
  { id: "4", name: "John Doe", regNo: "U0004", class: "Baby Class", level: "nursery", gender: "Male", status: "active" },
  { id: "5", name: "Jane Smith", regNo: "U0005", class: "S6 Sc", level: "a-level", gender: "Female", status: "graduated" },
];

const initialSubjects: Subject[] = [
  // Nursery subjects
  { id: "n1", name: "Language Development", code: "LANG", category: 'core', maxScore: 100, level: ["nursery"] },
  { id: "n2", name: "Numeracy", code: "NUM", category: 'core', maxScore: 100, level: ["nursery"] },
  { id: "n3", name: "Discovery of the World", code: "DISC", category: 'core', maxScore: 100, level: ["nursery"] },
  { id: "n4", name: "Social & Emotional Development", code: "SOCIAL", category: 'core', maxScore: 100, level: ["nursery"] },
  
  // Primary subjects
  { id: "p1", name: "English Language", code: "ENG", category: 'core', maxScore: 100, level: ["primary", "o-level", "a-level"] },
  { id: "p2", name: "Mathematics", code: "MATH", category: 'core', maxScore: 100, level: ["primary", "o-level", "a-level"] },
  { id: "p3", name: "Science", code: "SCI", category: 'core', maxScore: 100, level: ["primary", "o-level"] },
  { id: "p4", name: "Social Studies", code: "SST", category: 'core', maxScore: 100, level: ["primary", "o-level"] },
  
  // O-Level subjects
  { id: "o1", name: "Physics", code: "PHY", category: 'core', maxScore: 100, level: ["o-level", "a-level"] },
  { id: "o2", name: "Chemistry", code: "CHEM", category: 'core', maxScore: 100, level: ["o-level", "a-level"] },
  { id: "o3", name: "Biology", code: "BIO", category: 'core', maxScore: 100, level: ["o-level", "a-level"] },
  { id: "o4", name: "History", code: "HIST", category: 'elective', maxScore: 100, level: ["o-level", "a-level"] },
  { id: "o5", name: "Geography", code: "GEO", category: 'elective', maxScore: 100, level: ["o-level", "a-level"] },
  { id: "o6", name: "Entrepreneurship", code: "ENT", category: 'elective', maxScore: 100, level: ["o-level", "a-level"] },
  { id: "o7", name: "ICT", code: "ICT", category: 'core', maxScore: 100, level: ["o-level", "a-level"] },
  
  // A-Level subjects
  { id: "a1", name: "Literature in English", code: "LIT", category: 'elective', maxScore: 100, level: ["a-level"] },
  { id: "a2", name: "Computer Studies", code: "COMP", category: 'core', maxScore: 100, level: ["a-level"] },
  { id: "a3", name: "Physical Education", code: "PE", category: 'extracurricular', maxScore: 100, level: ["a-level", "o-level"] },
  { id: "a4", name: "Chinese Hot Food", code: "CHF", category: 'elective', maxScore: 100, level: ["a-level"] },
  { id: "a5", name: "General Paper", code: "GP", category: 'core', maxScore: 100, level: ["a-level"] },
];

const gradeScales: GradeScale[] = [
  {
    level: "primary",
    type: "percentage",
    grades: [
      { min: 85, max: 100, grade: "D1", points: 1, descriptor: "Distinction 1" },
      { min: 80, max: 84, grade: "D2", points: 2, descriptor: "Distinction 2" },
      { min: 75, max: 79, grade: "C3", points: 3, descriptor: "Credit 3" },
      { min: 70, max: 74, grade: "C4", points: 4, descriptor: "Credit 4" },
      { min: 65, max: 69, grade: "C5", points: 5, descriptor: "Credit 5" },
      { min: 60, max: 64, grade: "C6", points: 6, descriptor: "Credit 6" },
      { min: 55, max: 59, grade: "P7", points: 7, descriptor: "Pass 7" },
      { min: 50, max: 54, grade: "P8", points: 8, descriptor: "Pass 8" },
      { min: 0, max: 49, grade: "F9", points: 9, descriptor: "Fail 9" },
    ]
  },
  {
    level: "o-level",
    type: "percentage",
    grades: [
      { min: 80, max: 100, grade: "A", points: 1, descriptor: "Excellent", wesConversion: "A" },
      { min: 60, max: 79, grade: "B", points: 2, descriptor: "Very Good", wesConversion: "B" },
      { min: 40, max: 59, grade: "C", points: 3, descriptor: "Good", wesConversion: "C" },
      { min: 20, max: 39, grade: "D", points: 4, descriptor: "Fair", wesConversion: "D" },
      { min: 0, max: 19, grade: "E", points: 5, descriptor: "Poor", wesConversion: "F" },
    ]
  },
  {
    level: "a-level",
    type: "percentage",
    grades: [
      { min: 85, max: 100, grade: "A", points: 6, descriptor: "Principal Pass", wesConversion: "A" },
      { min: 80, max: 84, grade: "B", points: 5, descriptor: "Principal Pass", wesConversion: "B" },
      { min: 75, max: 79, grade: "C", points: 4, descriptor: "Subsidiary Pass", wesConversion: "C" },
      { min: 70, max: 74, grade: "D", points: 3, descriptor: "Fail", wesConversion: "F" },
      { min: 65, max: 69, grade: "E", points: 2, descriptor: "Fail", wesConversion: "F" },
      { min: 0, max: 64, grade: "F", points: 1, descriptor: "Fail", wesConversion: "F" },
    ]
  }
];

const Academics = () => {
  // State
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [students] = useState<Student[]>(mockStudents);
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [newSubject, setNewSubject] = useState<Omit<Subject, 'id'>>({
    name: "",
    code: "",
    category: 'core',
    maxScore: 100,
    level: []
  });
  const [activeTab, setActiveTab] = useState("students");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [studentScores, setStudentScores] = useState<{[key: string]: {[subjectId: string]: number}}>({});
  const [academicRecords, setAcademicRecords] = useState<AcademicRecord[]>([]);
  const [currentTerm, setCurrentTerm] = useState(3);
  const [currentYear, setCurrentYear] = useState(2024);

  // Filter subjects by level
  const filteredSubjects = selectedLevel === "all" 
    ? subjects 
    : subjects.filter(subject => subject.level.includes(selectedLevel));

  // Filter students by level
  const filteredStudents = selectedLevel === "all"
    ? students
    : students.filter(student => student.level === selectedLevel);

  // Calculate grade based on score and level
  const calculateGrade = (score: number, level: string) => {
    const scale = gradeScales.find(s => s.level === level);
    if (!scale) return { grade: "N/A", points: 0, descriptor: "Not Graded" };
    
    const grade = scale.grades.find(g => score >= g.min && score <= g.max);
    return grade || { grade: "N/A", points: 0, descriptor: "Not Graded" };
  };

  // Add new subject
  const handleAddSubject = () => {
    if (!newSubject.name || !newSubject.code || newSubject.level.length === 0) {
      alert("Please fill all required fields and select at least one level");
      return;
    }

    const subject: Subject = {
      id: Date.now().toString(),
      ...newSubject
    };

    setSubjects([...subjects, subject]);
    setNewSubject({
      name: "",
      code: "",
      category: 'core',
      maxScore: 100,
      level: []
    });
  };

  // Update subject
  const handleUpdateSubject = () => {
    if (!editingSubject) return;

    setSubjects(subjects.map(subject => 
      subject.id === editingSubject.id ? editingSubject : subject
    ));
    setEditingSubject(null);
  };

  // Delete subject
  const handleDeleteSubject = (id: string) => {
    setSubjects(subjects.filter(subject => subject.id !== id));
  };

  // Handle score input
  const handleScoreChange = (studentId: string, subjectId: string, score: string) => {
    const numericScore = parseInt(score) || 0;
    setStudentScores(prev => ({
      ...prev,
      [studentId]: {
        ...(prev[studentId] || {}),
        [subjectId]: Math.min(numericScore, subjects.find(s => s.id === subjectId)?.maxScore || 100)
      }
    }));
  };

  // Generate academic record for student
  const generateAcademicRecord = (student: Student) => {
    if (!student) return null;

    const studentScoresData = studentScores[student.id] || {};
    const studentSubjects = filteredSubjects.filter(sub => sub.level.includes(student.level));
    
    let totalScore = 0;
    let subjectCount = 0;

    const subjectRecords = studentSubjects.map(subject => {
      const score = studentScoresData[subject.id] || 0;
      const gradeInfo = calculateGrade(score, student.level);
      totalScore += score;
      subjectCount++;

      return {
        subjectId: subject.id,
        scores: { final: score },
        grade: gradeInfo.grade,
        points: gradeInfo.points,
        position: Math.floor(Math.random() * 40) + 1 // Mock position
      };
    });

    const average = subjectCount > 0 ? totalScore / subjectCount : 0;

    return {
      id: Date.now().toString(),
      studentId: student.id,
      term: currentTerm,
      year: currentYear,
      level: student.level,
      subjects: subjectRecords,
      totalScore,
      average: parseFloat(average.toFixed(2)),
      position: Math.floor(Math.random() * 40) + 1, // Mock position
      teacherComment: `${student.name} has shown good progress this term. Keep up the good work!`,
      headTeacherComment: `Excellent performance. Continue striving for excellence.`,
      createdAt: new Date().toISOString()
    };
  };

  // Save academic record
  const saveAcademicRecord = () => {
    if (!selectedStudent) {
      alert("Please select a student first");
      return;
    }

    const record = generateAcademicRecord(selectedStudent);
    if (record) {
      setAcademicRecords([...academicRecords, record]);
      alert(`Academic record saved for ${selectedStudent.name}`);
    }
  };

  // Get level name
  const getLevelName = (levelId: string) => {
    switch (levelId) {
      case "nursery": return "Nursery (Pre-Primary)";
      case "primary": return "Primary (P1-P7)";
      case "o-level": return "O-Level (S1-S4)";
      case "a-level": return "A-Level (S5-S6)";
      default: return levelId;
    }
  };

  // Render grade scale table
  const renderGradeScale = (level: string) => {
    const scale = gradeScales.find(s => s.level === level);
    if (!scale) return null;

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Score Range</TableHead>
            <TableHead>Grade</TableHead>
            <TableHead>Points</TableHead>
            <TableHead>Descriptor</TableHead>
            {scale.grades[0].wesConversion && <TableHead>WES Conversion</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {scale.grades.map((grade, idx) => (
            <TableRow key={idx}>
              <TableCell>{grade.min} - {grade.max}</TableCell>
              <TableCell className="font-bold">{grade.grade}</TableCell>
              <TableCell>{grade.points}</TableCell>
              <TableCell>{grade.descriptor}</TableCell>
              {grade.wesConversion && <TableCell>{grade.wesConversion}</TableCell>}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white shadow-sm">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold">Academic Records Management</span>
              <p className="text-sm text-gray-600">Uganda Education System - Competency Based Curriculum</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" asChild>
              <Link to="/dashboard">
                <span>Back to Dashboard</span>
              </Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-2 text-2xl font-bold">Uganda Advanced Certificate of Education (UACE) Management</h1>
          <p className="text-gray-600">
            Manage academic records, subjects, and grading systems for all education levels
          </p>
        </div>

        {/* Student Selection Card */}
        <Card className="p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold mb-2">Select Student to Manage Records</h2>
              <p className="text-sm text-gray-600">
                Choose a student to view or input academic records
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="nursery">Nursery</SelectItem>
                  <SelectItem value="primary">Primary</SelectItem>
                  <SelectItem value="o-level">O-Level</SelectItem>
                  <SelectItem value="a-level">A-Level</SelectItem>
                </SelectContent>
              </Select>

              <Select 
                value={selectedStudent?.id || ""} 
                onValueChange={(value) => {
                  const student = students.find(s => s.id === value);
                  setSelectedStudent(student || null);
                }}
              >
                <SelectTrigger className="w-full sm:w-64">
                  <SelectValue placeholder="Select student" />
                </SelectTrigger>
                <SelectContent>
                  {filteredStudents.map(student => (
                    <SelectItem key={student.id} value={student.id}>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback>
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span>{student.name} - {student.regNo}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {selectedStudent && (
            <div className="mt-4 p-4 bg-primary/5 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary text-white">
                      {selectedStudent.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{selectedStudent.name}</h3>
                    <div className="flex gap-4 text-sm text-gray-600">
                      <span>Reg No: {selectedStudent.regNo}</span>
                      <span>Class: {selectedStudent.class}</span>
                      <span>Level: {getLevelName(selectedStudent.level)}</span>
                    </div>
                  </div>
                </div>
                <Badge className={
                  selectedStudent.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-blue-100 text-blue-800'
                }>
                  {selectedStudent.status}
                </Badge>
              </div>
            </div>
          )}
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="students" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Students</span>
            </TabsTrigger>
            <TabsTrigger value="subjects" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              <span>Subjects</span>
            </TabsTrigger>
            <TabsTrigger value="grading" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>Grading</span>
            </TabsTrigger>
            <TabsTrigger value="records" className="flex items-center gap-2">
              <Calculator className="h-4 w-4" />
              <span>Records</span>
            </TabsTrigger>
          </TabsList>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Student Directory</h2>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Registration No</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Level</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map(student => (
                      <TableRow 
                        key={student.id}
                        className={selectedStudent?.id === student.id ? "bg-primary/5" : ""}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback>
                                {student.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{student.name}</p>
                              <p className="text-sm text-gray-600">{student.gender}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono">{student.regNo}</TableCell>
                        <TableCell>{student.class}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{getLevelName(student.level)}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={
                            student.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-blue-100 text-blue-800'
                          }>
                            {student.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant={selectedStudent?.id === student.id ? "default" : "outline"}
                              onClick={() => setSelectedStudent(student)}
                            >
                              {selectedStudent?.id === student.id ? (
                                <>
                                  <Check className="h-4 w-4 mr-1" />
                                  Selected
                                </>
                              ) : (
                                <>
                                  <User className="h-4 w-4 mr-1" />
                                  Select
                                </>
                              )}
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          {/* Subjects Tab */}
          <TabsContent value="subjects" className="space-y-6">
            <Card className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-semibold">Subject Management</h2>
                  <p className="text-gray-600">Customize subjects for each education level</p>
                </div>
                <div className="flex gap-3">
                  <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="nursery">Nursery</SelectItem>
                      <SelectItem value="primary">Primary</SelectItem>
                      <SelectItem value="o-level">O-Level</SelectItem>
                      <SelectItem value="a-level">A-Level</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Subject
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Add New Subject</DialogTitle>
                        <DialogDescription>
                          Create a new subject for the curriculum
                        </DialogDescription>
                      </DialogHeader>
                      
                      <div className="space-y-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Subject Name *</Label>
                            <Input 
                              value={newSubject.name}
                              onChange={(e) => setNewSubject({...newSubject, name: e.target.value})}
                              placeholder="e.g., Mathematics"
                            />
                          </div>
                          <div>
                            <Label>Subject Code *</Label>
                            <Input 
                              value={newSubject.code}
                              onChange={(e) => setNewSubject({...newSubject, code: e.target.value})}
                              placeholder="e.g., MATH"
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
                                <SelectItem value="core">Core Subject</SelectItem>
                                <SelectItem value="elective">Elective Subject</SelectItem>
                                <SelectItem value="extracurricular">Extracurricular</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Maximum Score</Label>
                            <Input 
                              type="number"
                              value={newSubject.maxScore}
                              onChange={(e) => setNewSubject({...newSubject, maxScore: parseInt(e.target.value) || 100})}
                            />
                          </div>
                        </div>
                        
                        <div>
                          <Label>Education Levels *</Label>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {["nursery", "primary", "o-level", "a-level"].map(level => (
                              <Button
                                key={level}
                                type="button"
                                variant={newSubject.level.includes(level) ? "default" : "outline"}
                                size="sm"
                                onClick={() => {
                                  const newLevels = newSubject.level.includes(level)
                                    ? newSubject.level.filter(l => l !== level)
                                    : [...newSubject.level, level];
                                  setNewSubject({...newSubject, level: newLevels});
                                }}
                              >
                                {getLevelName(level)}
                                {newSubject.level.includes(level) && (
                                  <Check className="h-3 w-3 ml-1" />
                                )}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <DialogFooter>
                        <Button onClick={handleAddSubject}>
                          <Save className="h-4 w-4 mr-2" />
                          Add Subject
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject Name</TableHead>
                      <TableHead>Code</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Levels</TableHead>
                      <TableHead>Max Score</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSubjects.map(subject => (
                      <TableRow key={subject.id}>
                        <TableCell className="font-medium">{subject.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{subject.code}</Badge>
                        </TableCell>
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
                          <div className="flex gap-1">
                            {subject.level.map(level => (
                              <Badge key={level} variant="outline" className="text-xs">
                                {level.charAt(0).toUpperCase()}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>{subject.maxScore}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setEditingSubject(subject)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Delete Subject</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Are you sure you want to delete "{subject.name}"? This action cannot be undone.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction
                                    className="bg-red-600 hover:bg-red-700"
                                    onClick={() => handleDeleteSubject(subject.id)}
                                  >
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {filteredSubjects.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No subjects found for {selectedLevel === "all" ? "any level" : getLevelName(selectedLevel)}</p>
                  <p className="text-sm mt-2">Add a new subject to get started</p>
                </div>
              )}
            </Card>

            {/* Edit Subject Dialog */}
            {editingSubject && (
              <Dialog open={!!editingSubject} onOpenChange={(open) => !open && setEditingSubject(null)}>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Edit Subject</DialogTitle>
                    <DialogDescription>
                      Modify subject details
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Subject Name *</Label>
                        <Input 
                          value={editingSubject.name}
                          onChange={(e) => setEditingSubject({...editingSubject, name: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label>Subject Code *</Label>
                        <Input 
                          value={editingSubject.code}
                          onChange={(e) => setEditingSubject({...editingSubject, code: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label>Category</Label>
                        <Select 
                          value={editingSubject.category}
                          onValueChange={(value: any) => setEditingSubject({...editingSubject, category: value})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="core">Core Subject</SelectItem>
                            <SelectItem value="elective">Elective Subject</SelectItem>
                            <SelectItem value="extracurricular">Extracurricular</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Maximum Score</Label>
                        <Input 
                          type="number"
                          value={editingSubject.maxScore}
                          onChange={(e) => setEditingSubject({...editingSubject, maxScore: parseInt(e.target.value) || 100})}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label>Education Levels *</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {["nursery", "primary", "o-level", "a-level"].map(level => (
                          <Button
                            key={level}
                            type="button"
                            variant={editingSubject.level.includes(level) ? "default" : "outline"}
                            size="sm"
                            onClick={() => {
                              const newLevels = editingSubject.level.includes(level)
                                ? editingSubject.level.filter(l => l !== level)
                                : [...editingSubject.level, level];
                              setEditingSubject({...editingSubject, level: newLevels});
                            }}
                          >
                            {getLevelName(level)}
                            {editingSubject.level.includes(level) && (
                              <Check className="h-3 w-3 ml-1" />
                            )}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setEditingSubject(null)}>
                      Cancel
                    </Button>
                    <Button onClick={handleUpdateSubject}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            )}
          </TabsContent>

          {/* Grading Tab */}
          <TabsContent value="grading" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-6">Grading Systems</h2>
              
              <Tabs defaultValue="primary" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="primary">Primary</TabsTrigger>
                  <TabsTrigger value="o-level">O-Level (UCE)</TabsTrigger>
                  <TabsTrigger value="a-level">A-Level (UACE)</TabsTrigger>
                  <TabsTrigger value="comparison">Comparison</TabsTrigger>
                </TabsList>

                <TabsContent value="primary" className="space-y-4">
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Primary grading follows the D1-F9 system with divisions based on aggregate points
                    </AlertDescription>
                  </Alert>
                  {renderGradeScale("primary")}
                  
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Primary Division System</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="font-bold text-lg">Div 1</div>
                        <div className="text-sm">4 - 12 Points</div>
                        <div className="text-xs text-gray-600">Best Division</div>
                      </div>
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="font-bold text-lg">Div 2</div>
                        <div className="text-sm">13 - 23 Points</div>
                        <div className="text-xs text-gray-600">Good</div>
                      </div>
                      <div className="text-center p-3 bg-yellow-50 rounded-lg">
                        <div className="font-bold text-lg">Div 3</div>
                        <div className="text-sm">24 - 29 Points</div>
                        <div className="text-xs text-gray-600">Average</div>
                      </div>
                      <div className="text-center p-3 bg-red-50 rounded-lg">
                        <div className="font-bold text-lg">Div 4</div>
                        <div className="text-sm">30 - 34 Points</div>
                        <div className="text-xs text-gray-600">Needs Improvement</div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-4">
                      <strong>Note:</strong> F9 in English or Mathematics pushes student to next division
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="o-level" className="space-y-4">
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      O-Level follows the A-E grading system under the revised Competency Based Curriculum
                    </AlertDescription>
                  </Alert>
                  {renderGradeScale("o-level")}
                  
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-2">UNEB Explains New Grading System Under Revised Curriculum</h4>
                    <div className="space-y-2 text-sm">
                      <p>The new grading system for O-Level (UCE) is as follows:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li><strong>80-100%:</strong> A (Excellent)</li>
                        <li><strong>60-79%:</strong> B (Very Good)</li>
                        <li><strong>40-59%:</strong> C (Good)</li>
                        <li><strong>20-39%:</strong> D (Fair)</li>
                        <li><strong>0-19%:</strong> E (Poor)</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="a-level" className="space-y-4">
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      A-Level (UACE) uses the Principal/Subsidiary Pass system with points 6-1
                    </AlertDescription>
                  </Alert>
                  {renderGradeScale("a-level")}
                  
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-2">World Education Services (WES) Conversion</h4>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>UACE Grade</TableHead>
                            <TableHead>Classification</TableHead>
                            <TableHead>WES Conversion</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-bold">A</TableCell>
                            <TableCell>Principal Pass</TableCell>
                            <TableCell>A</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-bold">B</TableCell>
                            <TableCell>Principal Pass</TableCell>
                            <TableCell>B</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-bold">C</TableCell>
                            <TableCell>Subsidiary Pass</TableCell>
                            <TableCell>C</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-bold">D</TableCell>
                            <TableCell>Fail</TableCell>
                            <TableCell>F</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                    <p className="text-xs text-gray-600 mt-4 text-center">
                      © 2020 World Education Services
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="comparison" className="space-y-4">
                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">Grading System Comparison</h3>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Level</TableHead>
                            <TableHead>System</TableHead>
                            <TableHead>Best Grade</TableHead>
                            <TableHead>Passing Grade</TableHead>
                            <TableHead>Points System</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell>Primary</TableCell>
                            <TableCell>D1-F9</TableCell>
                            <TableCell>D1 (85-100%)</TableCell>
                            <TableCell>P7 (55-59%)</TableCell>
                            <TableCell>1-9 (1 best)</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>O-Level</TableCell>
                            <TableCell>A-E</TableCell>
                            <TableCell>A (80-100%)</TableCell>
                            <TableCell>C (40-59%)</TableCell>
                            <TableCell>1-5 (1 best)</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>A-Level</TableCell>
                            <TableCell>A-F</TableCell>
                            <TableCell>A (85-100%)</TableCell>
                            <TableCell>C (75-79%)</TableCell>
                            <TableCell>6-1 (6 best)</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </Card>
          </TabsContent>

          {/* Records Tab */}
          <TabsContent value="records" className="space-y-6">
            <Card className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-semibold">Academic Records Input</h2>
                  <p className="text-gray-600">
                    {selectedStudent 
                      ? `Input scores for ${selectedStudent.name} (${selectedStudent.class})`
                      : "Select a student to input academic records"}
                  </p>
                </div>
                
                {selectedStudent && (
                  <div className="flex gap-3">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="term" className="text-sm">Term:</Label>
                      <Select value={currentTerm.toString()} onValueChange={(v) => setCurrentTerm(parseInt(v))}>
                        <SelectTrigger className="w-24">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Term 1</SelectItem>
                          <SelectItem value="2">Term 2</SelectItem>
                          <SelectItem value="3">Term 3</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Label htmlFor="year" className="text-sm">Year:</Label>
                      <Select value={currentYear.toString()} onValueChange={(v) => setCurrentYear(parseInt(v))}>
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
                    
                    <Button onClick={saveAcademicRecord}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Record
                    </Button>
                  </div>
                )}
              </div>

              {!selectedStudent ? (
                <div className="text-center py-12">
                  <User className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                  <h3 className="text-lg font-semibold mb-2">No Student Selected</h3>
                  <p className="text-gray-600 mb-6">Please select a student from the Students tab to input academic records</p>
                  <Button onClick={() => setActiveTab("students")}>
                    <Users className="h-4 w-4 mr-2" />
                    Go to Students
                  </Button>
                </div>
              ) : (
                <>
                  <div className="mb-6 overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Subject</TableHead>
                          <TableHead>Code</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Max Score</TableHead>
                          <TableHead>Score</TableHead>
                          <TableHead>Grade</TableHead>
                          <TableHead>Points</TableHead>
                          <TableHead>Position</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredSubjects
                          .filter(sub => sub.level.includes(selectedStudent.level))
                          .map(subject => {
                            const score = studentScores[selectedStudent.id]?.[subject.id] || 0;
                            const gradeInfo = calculateGrade(score, selectedStudent.level);
                            
                            return (
                              <TableRow key={subject.id}>
                                <TableCell className="font-medium">{subject.name}</TableCell>
                                <TableCell>
                                  <Badge variant="outline">{subject.code}</Badge>
                                </TableCell>
                                <TableCell>
                                  <Badge className={
                                    subject.category === 'core' ? 'bg-blue-100 text-blue-800' :
                                    subject.category === 'elective' ? 'bg-green-100 text-green-800' :
                                    'bg-purple-100 text-purple-800'
                                  }>
                                    {subject.category}
                                  </Badge>
                                </TableCell>
                                <TableCell>{subject.maxScore}</TableCell>
                                <TableCell>
                                  <Input
                                    type="number"
                                    min="0"
                                    max={subject.maxScore}
                                    value={score}
                                    onChange={(e) => handleScoreChange(selectedStudent.id, subject.id, e.target.value)}
                                    className="w-24"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Badge className={
                                    gradeInfo.grade.includes('A') || gradeInfo.grade.includes('D1') || gradeInfo.grade.includes('1') 
                                      ? 'bg-green-100 text-green-800' :
                                    gradeInfo.grade.includes('B') || gradeInfo.grade.includes('D2') || gradeInfo.grade.includes('2')
                                      ? 'bg-blue-100 text-blue-800' :
                                    gradeInfo.grade.includes('C') || gradeInfo.grade.includes('P')
                                      ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-red-100 text-red-800'
                                  }>
                                    {gradeInfo.grade}
                                  </Badge>
                                </TableCell>
                                <TableCell className="font-bold">{gradeInfo.points}</TableCell>
                                <TableCell>
                                  <Input
                                    type="number"
                                    min="1"
                                    max="50"
                                    placeholder="Position"
                                    className="w-20"
                                  />
                                </TableCell>
                              </TableRow>
                            );
                          })}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Summary Section */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <Card className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Total Score</p>
                          <p className="text-2xl font-bold">
                            {Object.values(studentScores[selectedStudent.id] || {}).reduce((a, b) => a + b, 0)}
                          </p>
                        </div>
                        <Calculator className="h-8 w-8 text-primary" />
                      </div>
                    </Card>
                    
                    <Card className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Average Score</p>
                          <p className="text-2xl font-bold">
                            {(() => {
                              const scores = Object.values(studentScores[selectedStudent.id] || {});
                              const avg = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
                              return avg.toFixed(1);
                            })()}%
                          </p>
                        </div>
                        <TrendingUp className="h-8 w-8 text-green-600" />
                      </div>
                    </Card>
                    
                    <Card className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Subjects</p>
                          <p className="text-2xl font-bold">
                            {filteredSubjects.filter(sub => sub.level.includes(selectedStudent.level)).length}
                          </p>
                        </div>
                        <BookOpen className="h-8 w-8 text-blue-600" />
                      </div>
                    </Card>
                    
                    <Card className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Division</p>
                          <p className="text-2xl font-bold">Div 2</p>
                        </div>
                        <GraduationCap className="h-8 w-8 text-purple-600" />
                      </div>
                    </Card>
                  </div>

                  {/* Comments Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label>Teacher's Comment</Label>
                      <Textarea 
                        placeholder="Enter teacher's comments..."
                        className="min-h-[100px]"
                        defaultValue={`${selectedStudent.name} has shown good progress this term. Keep up the good work!`}
                      />
                    </div>
                    <div>
                      <Label>Head Teacher's Comment</Label>
                      <Textarea 
                        placeholder="Enter head teacher's comments..."
                        className="min-h-[100px]"
                        defaultValue="Excellent performance. Continue striving for excellence."
                      />
                    </div>
                  </div>

                  {/* Historical Records */}
                  {academicRecords.filter(r => r.studentId === selectedStudent.id).length > 0 && (
                    <div className="mt-8">
                      <h3 className="text-lg font-semibold mb-4">Historical Records</h3>
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Term/Year</TableHead>
                              <TableHead>Total Score</TableHead>
                              <TableHead>Average</TableHead>
                              <TableHead>Position</TableHead>
                              <TableHead>Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {academicRecords
                              .filter(r => r.studentId === selectedStudent.id)
                              .map(record => (
                                <TableRow key={record.id}>
                                  <TableCell>Term {record.term}, {record.year}</TableCell>
                                  <TableCell>{record.totalScore}</TableCell>
                                  <TableCell>{record.average}%</TableCell>
                                  <TableCell>{record.position}</TableCell>
                                  <TableCell>
                                    <Button size="sm" variant="outline">
                                      <FileText className="h-4 w-4 mr-1" />
                                      View
                                    </Button>
                                  </TableCell>
                                </TableRow>
                              ))}
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  )}
                </>
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t bg-white mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <div className="p-2 bg-primary rounded-lg">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-medium">Uganda Education System</p>
                <p className="text-sm text-gray-600">Competency Based Curriculum Implementation</p>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              © {new Date().getFullYear()} Academic Management System
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Academics;