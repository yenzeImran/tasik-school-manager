import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { Loader2, Eye, EyeOff, CheckCircle,UserPlus, GraduationCap, Users, UserCheck, School, Shield, Lock, Mail, Phone, User, BookOpen, ChevronRight, Sparkles, Star } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { motion, AnimatePresence } from "framer-motion";
import ParticlesBackground from "@/components/ui/particles-background";
import { cn } from "@/lib/utils";

// Zod Schemas for different roles
const teacherSignupSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  phone: z.string().min(10, "Please enter a valid phone number"),
  teacherId: z.string().min(3, "Teacher ID is required"),
  subjectSpecialization: z.string().optional(),
  department: z.string().optional(),
  termsAccepted: z.boolean().refine(val => val === true, {
    message: "You must accept the terms and conditions",
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const parentSignupSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  phone: z.string().min(10, "Please enter a valid phone number"),
  studentRegNo: z.string().min(3, "Student registration number is required"),
  relationship: z.string().min(2, "Relationship to student is required"),
  occupation: z.string().optional(),
  termsAccepted: z.boolean().refine(val => val === true, {
    message: "You must accept the terms and conditions",
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const studentSignupSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  phone: z.string().optional(),
  regNumber: z.string().min(3, "Registration number is required"),
  classLevel: z.string().min(1, "Class level is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["male", "female", "other"]),
  termsAccepted: z.boolean().refine(val => val === true, {
    message: "You must accept the terms and conditions",
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const adminSignupSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  phone: z.string().min(10, "Please enter a valid phone number"),
  adminCode: z.string().min(6, "Admin code is required"),
  department: z.string().min(2, "Department is required"),
  position: z.string().min(2, "Position is required"),
  termsAccepted: z.boolean().refine(val => val === true, {
    message: "You must accept the terms and conditions",
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type TeacherSignupInputs = z.infer<typeof teacherSignupSchema>;
type ParentSignupInputs = z.infer<typeof parentSignupSchema>;
type StudentSignupInputs = z.infer<typeof studentSignupSchema>;
type AdminSignupInputs = z.infer<typeof adminSignupSchema>;

const SignupPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("teacher");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const cardRef = useRef<HTMLDivElement>(null);

  // Teacher Form
  const teacherForm = useForm<TeacherSignupInputs>({
    resolver: zodResolver(teacherSignupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      teacherId: "",
      subjectSpecialization: "",
      department: "",
      termsAccepted: false,
    },
  });

  // Parent Form
  const parentForm = useForm<ParentSignupInputs>({
    resolver: zodResolver(parentSignupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      studentRegNo: "",
      relationship: "",
      occupation: "",
      termsAccepted: false,
    },
  });

  // Student Form
  const studentForm = useForm<StudentSignupInputs>({
    resolver: zodResolver(studentSignupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      regNumber: "",
      classLevel: "",
      dateOfBirth: "",
      gender: "male",
      termsAccepted: false,
    },
  });

  // Admin Form
  const adminForm = useForm<AdminSignupInputs>({
    resolver: zodResolver(adminSignupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      adminCode: "",
      department: "",
      position: "",
      termsAccepted: false,
    },
  });

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "[0.25, 0.46, 0.45, 0.94]"
      }
    }
  };

  const tabVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  // Handle Teacher Signup
  const onTeacherSubmit = async (data: TeacherSignupInputs) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/signup/teacher", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("tempToken") || ""}`
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          teacherId: data.teacherId,
          subjectSpecialization: data.subjectSpecialization,
          department: data.department,
          role: "teacher",
        }),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || "Signup failed");
      }

      // Store token and user data
      localStorage.setItem("authToken", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));
      
      setSuccessMessage("🎉 Teacher account created successfully! Redirecting...");
      toast.success("Welcome aboard, Teacher!");
      
      setTimeout(() => {
        navigate("/teacher/dashboard");
      }, 2000);
      
    } catch (error: any) {
      toast.error(error.message || "Failed to create teacher account");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Parent Signup
  const onParentSubmit = async (data: ParentSignupInputs) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/signup/parent", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("tempToken") || ""}`
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          studentRegNo: data.studentRegNo,
          relationship: data.relationship,
          occupation: data.occupation,
          role: "parent",
        }),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || "Signup failed");
      }

      localStorage.setItem("authToken", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));
      
      setSuccessMessage("👨‍👩‍👧‍👦 Parent account created successfully! Redirecting...");
      toast.success("Welcome, Parent!");
      
      setTimeout(() => {
        navigate("/parent/dashboard");
      }, 2000);
      
    } catch (error: any) {
      toast.error(error.message || "Failed to create parent account");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Student Signup
  const onStudentSubmit = async (data: StudentSignupInputs) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/signup/student", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("tempToken") || ""}`
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          regNumber: data.regNumber,
          classLevel: data.classLevel,
          dateOfBirth: data.dateOfBirth,
          gender: data.gender,
          role: "student",
        }),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || "Signup failed");
      }

      localStorage.setItem("authToken", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));
      
      setSuccessMessage("🎓 Student account created successfully! Redirecting...");
      toast.success("Welcome to the school, Student!");
      
      setTimeout(() => {
        navigate("/student/dashboard");
      }, 2000);
      
    } catch (error: any) {
      toast.error(error.message || "Failed to create student account");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Admin Signup
  const onAdminSubmit = async (data: AdminSignupInputs) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/signup/admin", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("tempToken") || ""}`
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          adminCode: data.adminCode,
          department: data.department,
          position: data.position,
        }),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || "Signup failed");
      }

      localStorage.setItem("authToken", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));
      
      setSuccessMessage("⚙️ Admin account created successfully! Redirecting...");
      toast.success("Welcome, Administrator!");
      
      setTimeout(() => {
        navigate("/admin");
      }, 2000);
      
    } catch (error: any) {
      toast.error(error.message || "Failed to create admin account");
    } finally {
      setIsLoading(false);
    }
  };

  // Role-based color schemes
  const roleColors = {
    teacher: {
      bg: "from-blue-500 to-cyan-400",
      border: "border-blue-300",
      text: "text-blue-600",
      button: "bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600",
      glow: "shadow-lg shadow-blue-500/20",
      icon: "text-blue-500"
    },
    parent: {
      bg: "from-emerald-500 to-green-400",
      border: "border-emerald-300",
      text: "text-emerald-600",
      button: "bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-700 hover:to-green-600",
      glow: "shadow-lg shadow-emerald-500/20",
      icon: "text-emerald-500"
    },
    student: {
      bg: "from-purple-500 to-pink-400",
      border: "border-purple-300",
      text: "text-purple-600",
      button: "bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600",
      glow: "shadow-lg shadow-purple-500/20",
      icon: "text-purple-500"
    },
    admin: {
      bg: "from-amber-500 to-orange-400",
      border: "border-amber-300",
      text: "text-amber-600",
      button: "bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600",
      glow: "shadow-lg shadow-amber-500/20",
      icon: "text-amber-500"
    }
  };

  const currentRole = roleColors[activeTab as keyof typeof roleColors] || roleColors.teacher;

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      {/* Animated Background Particles */}
      <ParticlesBackground />
      
      {/* Animated Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.sin(i) * 20, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container relative z-10 mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-50"></div>
              <School className="h-12 w-12 text-white relative z-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              EduConnect Portal
            </h1>
          </div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Join our educational community as a teacher, parent, student, or administrator
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Left Side - Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <Card className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border-gray-700/50 h-full text-white overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10"></div>
              <CardHeader className="relative z-10">
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-yellow-400" />
                  Why Join Our Platform?
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <GraduationCap className="h-5 w-5 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Seamless Communication</h3>
                      <p className="text-gray-300">Connect with teachers, parents, and students in real-time</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-500/20 rounded-lg">
                      <BookOpen className="h-5 w-5 text-green-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Academic Tracking</h3>
                      <p className="text-gray-300">Monitor progress, grades, and attendance effortlessly</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-500/20 rounded-lg">
                      <Shield className="h-5 w-5 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Secure Platform</h3>
                      <p className="text-gray-300">Enterprise-grade security for all your data</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-400" />
                    Platform Statistics
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-gray-900/50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-400">2,500+</div>
                      <div className="text-sm text-gray-400">Active Users</div>
                    </div>
                    <div className="text-center p-3 bg-gray-900/50 rounded-lg">
                      <div className="text-2xl font-bold text-green-400">98%</div>
                      <div className="text-sm text-gray-400">Satisfaction Rate</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-700/50">
                  <p className="text-sm text-gray-400">
                    Already have an account?{" "}
                    <Button 
                      variant="link" 
                      className="text-blue-400 hover:text-blue-300 p-0"
                      onClick={() => navigate("/login")}
                    >
                      Sign in here
                    </Button>
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Side - Signup Form */}
          <motion.div
            ref={cardRef}
            initial="hidden"
            animate="visible"
            // variants={cardVariants}
            className={cn(
              "bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl rounded-2xl border shadow-2xl overflow-hidden",
              currentRole.border
            )}
          >
            {/* Header with Animated Background */}
            <div className={cn("relative overflow-hidden", `bg-gradient-to-r ${currentRole.bg}`)}>
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                      {activeTab === "teacher" && <GraduationCap className="h-6 w-6" />}
                      {activeTab === "parent" && <Users className="h-6 w-6" />}
                      {activeTab === "student" && <User className="h-6 w-6" />}
                      {activeTab === "admin" && <Shield className="h-6 w-6" />}
                      Create {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Account
                    </h2>
                    <p className="text-white/80">Join our educational community</p>
                  </div>
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <UserPlus className="h-8 w-8 opacity-80" />
                  </motion.div>
                </div>
              </div>
            </div>

            <div className="p-6">
              {/* Role Selection Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className={cn(
                  "grid grid-cols-4 mb-6 p-1 rounded-xl bg-gray-100",
                  currentRole.glow
                )}>
                  <TabsTrigger 
                    value="teacher" 
                    className="data-[state=active]:bg-white data-[state=active]:shadow-md rounded-lg transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      <span>Teacher</span>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="parent" 
                    className="data-[state=active]:bg-white data-[state=active]:shadow-md rounded-lg transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>Parent</span>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="student" 
                    className="data-[state=active]:bg-white data-[state=active]:shadow-md rounded-lg transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>Student</span>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="admin" 
                    className="data-[state=active]:bg-white data-[state=active]:shadow-md rounded-lg transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      <span>Admin</span>
                    </div>
                  </TabsTrigger>
                </TabsList>

                <AnimatePresence mode="wait">
                  {/* Teacher Form */}
                  {activeTab === "teacher" && (
                    <motion.div
                      key="teacher"
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={tabVariants}
                    >
                      <TabsContent value="teacher" className="mt-0">
                        <Form {...teacherForm}>
                          <form onSubmit={teacherForm.handleSubmit(onTeacherSubmit)} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={teacherForm.control}
                                name="firstName"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>First Name</FormLabel>
                                    <FormControl>
                                      <div className="relative">
                                        <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input 
                                          placeholder="John" 
                                          className="pl-10" 
                                          {...field} 
                                        />
                                      </div>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={teacherForm.control}
                                name="lastName"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Last Name</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Doe" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <FormField
                              control={teacherForm.control}
                              name="email"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Email</FormLabel>
                                  <FormControl>
                                    <div className="relative">
                                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                      <Input 
                                        type="email" 
                                        placeholder="john@school.edu" 
                                        className="pl-10" 
                                        {...field} 
                                      />
                                    </div>
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={teacherForm.control}
                                name="password"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                      <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input 
                                          type={showPassword ? "text" : "password"} 
                                          placeholder="••••••••" 
                                          className="pl-10 pr-10" 
                                          {...field} 
                                        />
                                        <Button
                                          type="button"
                                          variant="ghost"
                                          size="icon"
                                          className="absolute right-0 top-0 h-full px-3"
                                          onClick={() => setShowPassword(!showPassword)}
                                        >
                                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                      </div>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={teacherForm.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Confirm Password</FormLabel>
                                    <FormControl>
                                      <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input 
                                          type={showConfirmPassword ? "text" : "password"} 
                                          placeholder="••••••••" 
                                          className="pl-10 pr-10" 
                                          {...field} 
                                        />
                                        <Button
                                          type="button"
                                          variant="ghost"
                                          size="icon"
                                          className="absolute right-0 top-0 h-full px-3"
                                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        >
                                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                      </div>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <FormField
                              control={teacherForm.control}
                              name="phone"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Phone Number</FormLabel>
                                  <FormControl>
                                    <div className="relative">
                                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                      <Input 
                                        placeholder="+256 XXX XXX XXX" 
                                        className="pl-10" 
                                        {...field} 
                                      />
                                    </div>
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={teacherForm.control}
                                name="teacherId"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Teacher ID</FormLabel>
                                    <FormControl>
                                      <Input placeholder="TCH-001" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={teacherForm.control}
                                name="subjectSpecialization"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Subject Specialization</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Mathematics" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <FormField
                              control={teacherForm.control}
                              name="department"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Department</FormLabel>
                                  <FormControl>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select department" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="science">Science Department</SelectItem>
                                        <SelectItem value="arts">Arts Department</SelectItem>
                                        <SelectItem value="commerce">Commerce Department</SelectItem>
                                        <SelectItem value="languages">Languages Department</SelectItem>
                                        <SelectItem value="physical">Physical Education</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={teacherForm.control}
                              name="termsAccepted"
                              render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value}
                                      onCheckedChange={field.onChange}
                                    />
                                  </FormControl>
                                  <div className="space-y-1 leading-none">
                                    <FormLabel>
                                      I agree to the terms and conditions
                                    </FormLabel>
                                    <p className="text-sm text-gray-500">
                                      You agree to our Terms of Service and Privacy Policy.
                                    </p>
                                  </div>
                                </FormItem>
                              )}
                            />

                            <Button 
                              type="submit" 
                              className={cn("w-full text-white font-semibold py-6", currentRole.button)}
                              disabled={isLoading}
                            >
                              {isLoading ? (
                                <>
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                  Creating Account...
                                </>
                              ) : (
                                <>
                                  Create Teacher Account
                                  <ChevronRight className="ml-2 h-4 w-4" />
                                </>
                              )}
                            </Button>
                          </form>
                        </Form>
                      </TabsContent>
                    </motion.div>
                  )}

                  {/* Parent Form */}
                  {activeTab === "parent" && (
                    <motion.div
                      key="parent"
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={tabVariants}
                    >
                      <TabsContent value="parent" className="mt-0">
                        <Form {...parentForm}>
                          <form onSubmit={parentForm.handleSubmit(onParentSubmit)} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={parentForm.control}
                                name="firstName"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>First Name</FormLabel>
                                    <FormControl>
                                      <div className="relative">
                                        <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input placeholder="John" className="pl-10" {...field} />
                                      </div>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={parentForm.control}
                                name="lastName"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Last Name</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Doe" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <FormField
                              control={parentForm.control}
                              name="email"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Email</FormLabel>
                                  <FormControl>
                                    <div className="relative">
                                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                      <Input 
                                        type="email" 
                                        placeholder="john@example.com" 
                                        className="pl-10" 
                                        {...field} 
                                      />
                                    </div>
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={parentForm.control}
                                name="password"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                      <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input 
                                          type={showPassword ? "text" : "password"} 
                                          placeholder="••••••••" 
                                          className="pl-10 pr-10" 
                                          {...field} 
                                        />
                                        <Button
                                          type="button"
                                          variant="ghost"
                                          size="icon"
                                          className="absolute right-0 top-0 h-full px-3"
                                          onClick={() => setShowPassword(!showPassword)}
                                        >
                                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                      </div>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={parentForm.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Confirm Password</FormLabel>
                                    <FormControl>
                                      <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input 
                                          type={showConfirmPassword ? "text" : "password"} 
                                          placeholder="••••••••" 
                                          className="pl-10 pr-10" 
                                          {...field} 
                                        />
                                        <Button
                                          type="button"
                                          variant="ghost"
                                          size="icon"
                                          className="absolute right-0 top-0 h-full px-3"
                                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        >
                                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                      </div>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <FormField
                              control={parentForm.control}
                              name="phone"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Phone Number</FormLabel>
                                  <FormControl>
                                    <div className="relative">
                                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                      <Input 
                                        placeholder="+256 XXX XXX XXX" 
                                        className="pl-10" 
                                        {...field} 
                                      />
                                    </div>
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={parentForm.control}
                                name="studentRegNo"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Student Registration No</FormLabel>
                                    <FormControl>
                                      <Input placeholder="STU-001" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={parentForm.control}
                                name="relationship"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Relationship to Student</FormLabel>
                                    <FormControl>
                                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger>
                                          <SelectValue placeholder="Select relationship" />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="father">Father</SelectItem>
                                          <SelectItem value="mother">Mother</SelectItem>
                                          <SelectItem value="guardian">Guardian</SelectItem>
                                          <SelectItem value="sibling">Sibling</SelectItem>
                                          <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <FormField
                              control={parentForm.control}
                              name="occupation"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Occupation (Optional)</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Your occupation" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={parentForm.control}
                              name="termsAccepted"
                              render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value}
                                      onCheckedChange={field.onChange}
                                    />
                                  </FormControl>
                                  <div className="space-y-1 leading-none">
                                    <FormLabel>
                                      I agree to the terms and conditions
                                    </FormLabel>
                                    <p className="text-sm text-gray-500">
                                      You agree to our Terms of Service and Privacy Policy.
                                    </p>
                                  </div>
                                </FormItem>
                              )}
                            />

                            <Button 
                              type="submit" 
                              className={cn("w-full text-white font-semibold py-6", currentRole.button)}
                              disabled={isLoading}
                            >
                              {isLoading ? (
                                <>
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                  Creating Account...
                                </>
                              ) : (
                                <>
                                  Create Parent Account
                                  <ChevronRight className="ml-2 h-4 w-4" />
                                </>
                              )}
                            </Button>
                          </form>
                        </Form>
                      </TabsContent>
                    </motion.div>
                  )}

                  {/* Student Form */}
                  {activeTab === "student" && (
                    <motion.div
                      key="student"
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={tabVariants}
                    >
                      <TabsContent value="student" className="mt-0">
                        <Form {...studentForm}>
                          <form onSubmit={studentForm.handleSubmit(onStudentSubmit)} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={studentForm.control}
                                name="firstName"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>First Name</FormLabel>
                                    <FormControl>
                                      <div className="relative">
                                        <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input placeholder="John" className="pl-10" {...field} />
                                      </div>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={studentForm.control}
                                name="lastName"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Last Name</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Doe" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <FormField
                              control={studentForm.control}
                              name="email"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Email</FormLabel>
                                  <FormControl>
                                    <div className="relative">
                                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                      <Input 
                                        type="email" 
                                        placeholder="john@school.edu" 
                                        className="pl-10" 
                                        {...field} 
                                      />
                                    </div>
                                  </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={studentForm.control}
                                name="password"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                      <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input 
                                          type={showPassword ? "text" : "password"} 
                                          placeholder="••••••••" 
                                          className="pl-10 pr-10" 
                                          {...field} 
                                        />
                                        <Button
                                          type="button"
                                          variant="ghost"
                                          size="icon"
                                          className="absolute right-0 top-0 h-full px-3"
                                          onClick={() => setShowPassword(!showPassword)}
                                        >
                                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                      </div>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={studentForm.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Confirm Password</FormLabel>
                                    <FormControl>
                                      <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input 
                                          type={showConfirmPassword ? "text" : "password"} 
                                          placeholder="••••••••" 
                                          className="pl-10 pr-10" 
                                          {...field} 
                                        />
                                        <Button
                                          type="button"
                                          variant="ghost"
                                          size="icon"
                                          className="absolute right-0 top-0 h-full px-3"
                                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        >
                                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                      </div>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={studentForm.control}
                                name="regNumber"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Registration Number</FormLabel>
                                    <FormControl>
                                      <Input placeholder="STU-001" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={studentForm.control}
                                name="classLevel"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Class Level</FormLabel>
                                    <FormControl>
                                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger>
                                          <SelectValue placeholder="Select class" />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="baby-class">Baby Class</SelectItem>
                                          <SelectItem value="nursery">Nursery</SelectItem>
                                          <SelectItem value="p1">Primary 1</SelectItem>
                                          <SelectItem value="p2">Primary 2</SelectItem>
                                          <SelectItem value="p3">Primary 3</SelectItem>
                                          <SelectItem value="p4">Primary 4</SelectItem>
                                          <SelectItem value="p5">Primary 5</SelectItem>
                                          <SelectItem value="p6">Primary 6</SelectItem>
                                          <SelectItem value="p7">Primary 7</SelectItem>
                                          <SelectItem value="s1">S.1</SelectItem>
                                          <SelectItem value="s2">S.2</SelectItem>
                                          <SelectItem value="s3">S.3</SelectItem>
                                          <SelectItem value="s4">S.4</SelectItem>
                                          <SelectItem value="s5">S.5</SelectItem>
                                          <SelectItem value="s6">S.6</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={studentForm.control}
                                name="dateOfBirth"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Date of Birth</FormLabel>
                                    <FormControl>
                                      <Input type="date" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={studentForm.control}
                                name="gender"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Gender</FormLabel>
                                    <FormControl>
                                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger>
                                          <SelectValue placeholder="Select gender" />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="male">Male</SelectItem>
                                          <SelectItem value="female">Female</SelectItem>
                                          <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <FormField
                              control={studentForm.control}
                              name="termsAccepted"
                              render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value}
                                      onCheckedChange={field.onChange}
                                    />
                                  </FormControl>
                                  <div className="space-y-1 leading-none">
                                    <FormLabel>
                                      I agree to the terms and conditions
                                    </FormLabel>
                                    <p className="text-sm text-gray-500">
                                      You agree to our Terms of Service and Privacy Policy.
                                    </p>
                                  </div>
                                </FormItem>
                              )}
                            />

                            <Button 
                              type="submit" 
                              className={cn("w-full text-white font-semibold py-6", currentRole.button)}
                              disabled={isLoading}
                            >
                              {isLoading ? (
                                <>
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                  Creating Account...
                                </>
                              ) : (
                                <>
                                  Create Student Account
                                  <ChevronRight className="ml-2 h-4 w-4" />
                                </>
                              )}
                            </Button>
                          </form>
                        </Form>
                      </TabsContent>
                    </motion.div>
                  )}

                  {/* Admin Form */}
                  {activeTab === "admin" && (
                    <motion.div
                      key="admin"
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={tabVariants}
                    >
                      <TabsContent value="admin" className="mt-0">
                        <Form {...adminForm}>
                          <form onSubmit={adminForm.handleSubmit(onAdminSubmit)} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={adminForm.control}
                                name="firstName"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>First Name</FormLabel>
                                    <FormControl>
                                      <div className="relative">
                                        <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input placeholder="John" className="pl-10" {...field} />
                                      </div>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={adminForm.control}
                                name="lastName"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Last Name</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Doe" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <FormField
                              control={adminForm.control}
                              name="email"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Email</FormLabel>
                                  <FormControl>
                                    <div className="relative">
                                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                      <Input 
                                        type="email" 
                                        placeholder="admin@school.edu" 
                                        className="pl-10" 
                                        {...field} 
                                      />
                                    </div>
                                  </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={adminForm.control}
                                name="password"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                      <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input 
                                          type={showPassword ? "text" : "password"} 
                                          placeholder="••••••••" 
                                          className="pl-10 pr-10" 
                                          {...field} 
                                        />
                                        <Button
                                          type="button"
                                          variant="ghost"
                                          size="icon"
                                          className="absolute right-0 top-0 h-full px-3"
                                          onClick={() => setShowPassword(!showPassword)}
                                        >
                                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                      </div>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={adminForm.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Confirm Password</FormLabel>
                                    <FormControl>
                                      <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <Input 
                                          type={showConfirmPassword ? "text" : "password"} 
                                          placeholder="••••••••" 
                                          className="pl-10 pr-10" 
                                          {...field} 
                                        />
                                        <Button
                                          type="button"
                                          variant="ghost"
                                          size="icon"
                                          className="absolute right-0 top-0 h-full px-3"
                                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        >
                                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                      </div>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <FormField
                              control={adminForm.control}
                              name="phone"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Phone Number</FormLabel>
                                  <FormControl>
                                    <div className="relative">
                                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                      <Input 
                                        placeholder="+256 XXX XXX XXX" 
                                        className="pl-10" 
                                        {...field} 
                                      />
                                    </div>
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={adminForm.control}
                              name="adminCode"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Admin Security Code</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Enter security code" type="password" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField
                                control={adminForm.control}
                                name="department"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Department</FormLabel>
                                    <FormControl>
                                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger>
                                          <SelectValue placeholder="Select department" />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="administration">Administration</SelectItem>
                                          <SelectItem value="academic">Academic Affairs</SelectItem>
                                          <SelectItem value="finance">Finance</SelectItem>
                                          <SelectItem value="human-resources">Human Resources</SelectItem>
                                          <SelectItem value="ict">ICT Department</SelectItem>
                                          <SelectItem value="examinations">Examinations</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={adminForm.control}
                                name="position"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Position</FormLabel>
                                    <FormControl>
                                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger>
                                          <SelectValue placeholder="Select position" />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="director">Director</SelectItem>
                                          <SelectItem value="headteacher">Head Teacher</SelectItem>
                                          <SelectItem value="deputy">Deputy Head Teacher</SelectItem>
                                          <SelectItem value="dean">Dean of Studies</SelectItem>
                                          <SelectItem value="bursar">Bursar</SelectItem>
                                          <SelectItem value="ict-manager">ICT Manager</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <FormField
                              control={adminForm.control}
                              name="termsAccepted"
                              render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value}
                                      onCheckedChange={field.onChange}
                                    />
                                  </FormControl>
                                  <div className="space-y-1 leading-none">
                                    <FormLabel>
                                      I agree to the terms and conditions
                                    </FormLabel>
                                    <p className="text-sm text-gray-500">
                                      You agree to our Terms of Service and Privacy Policy.
                                    </p>
                                  </div>
                                </FormItem>
                              )}
                            />

                            <Button 
                              type="submit" 
                              className={cn("w-full text-white font-semibold py-6", currentRole.button)}
                              disabled={isLoading}
                            >
                              {isLoading ? (
                                <>
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                  Creating Account...
                                </>
                              ) : (
                                <>
                                  Create Admin Account
                                  <ChevronRight className="ml-2 h-4 w-4" />
                                </>
                              )}
                            </Button>
                          </form>
                        </Form>
                      </TabsContent>
                    </motion.div>
                  )}
                </AnimatePresence>

                {successMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg text-white text-center"
                  >
                    <CheckCircle className="h-6 w-6 mx-auto mb-2" />
                    <p className="font-semibold">{successMessage}</p>
                  </motion.div>
                )}

                <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                  <p className="text-sm text-gray-600">
                    Already have an account?{" "}
                    <Button
                      variant="link"
                      className={cn("p-0 font-semibold", currentRole.text)}
                      onClick={() => navigate("/parent/login")}
                    >
                      Sign in here
                    </Button>
                  </p>
                </div>
              </Tabs>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-8 text-gray-400 text-sm"
        >
          <p>© {new Date().getFullYear()} EduConnect Portal. All rights reserved.</p>
          <p className="mt-2">Secure signup powered by advanced encryption</p>
        </motion.div>
      </div>
    </div>
  );
};

// Particle Background Component (Simplified version)
// const ParticlesBackground = () => (
//   <div className="absolute inset-0 z-0">
//     <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
//       <defs>
//         <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
//           <stop offset="0%" style={{ stopColor: "rgba(59, 130, 246, 0.2)" }} />
//           <stop offset="100%" style={{ stopColor: "rgba(139, 92, 246, 0.1)" }} />
//         </radialGradient>
//         <filter id="blur">
//           <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
//         </filter>
//       </defs>
//       <rect width="100%" height="100%" fill="url(#grad1)" />
//     </svg>
//     {/* Add some animated particles */}
//     {[...Array(30)].map((_, i) => (
//       <div
//         key={i}
//         className="absolute w-1 h-1 bg-white/20 rounded-full"
//         style={{
//           left: `${Math.random() * 100}%`,
//           top: `${Math.random() * 100}%`,
//           animation: `float ${3 + Math.random() * 4}s infinite ease-in-out`,
//           animationDelay: `${Math.random() * 2}s`,
//         }}
//       />
//     ))}
//     <style jsx>{`
//       @keyframes float {
//         0%, 100% { transform: translateY(0) translateX(0); }
//         50% { transform: translateY(-20px) translateX(10px); }
//       }
//     `}</style>
//   </div>
// );

export default SignupPage;
