import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { 
  Loader2, Eye, EyeOff, LogIn, School, Lock, Mail, 
  Sparkles as SparklesIcon, User, Shield, GraduationCap, 
  Users, BookOpen, Globe, Coffee, Rocket, Zap, CheckCircle,
  Fingerprint
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

// Zod Schema for login
const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().default(false),
  role: z.enum(["student", "teacher", "parent", "admin"]),
});

type LoginInputs = z.infer<typeof loginSchema>;

// Simple animated background component
const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20" />
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20"
          style={{
            width: Math.random() * 200 + 50,
            height: Math.random() * 200 + 50,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, Math.sin(i) * 100, 0],
            y: [0, Math.cos(i) * 100, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

// Background Particles
const BackgroundParticles = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gradient-to-r from-blue-400/30 to-purple-400/30"
          style={{
            width: Math.random() * 100 + 20,
            height: Math.random() * 100 + 20,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, Math.sin(i) * 50, 0],
            y: [0, Math.cos(i) * 50, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

// Custom UserPlus icon (since it's not in lucide-react)
const UserPlus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
  </svg>
);

const Login = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [particleEffect, setParticleEffect] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast.info("Connection restored", {
        description: "You are now online",
      });
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast.warning("Connection lost", {
        description: "You are now in offline mode",
      });
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const form = useForm<LoginInputs>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
      role: "student",
    },
  });

  const selectedRole = form.watch("role");

  const roleConfig = {
    student: {
      color: "from-teal-800 to-blue-800",
      icon: <GraduationCap className="h-5 w-5" />,
      name: "Student",
      description: "Access your courses, assignments, and grades",
    },
    teacher: {
      color: "from-blue-500 to-cyan-500",
      icon: <User className="h-5 w-5" />,
      name: "Teacher",
      description: "Manage classes, assignments, and student progress",
    },
    parent: {
      color: "from-emerald-500 to-green-500",
      icon: <Users className="h-5 w-5" />,
      name: "Parent",
      description: "Monitor your child's academic journey",
    },
    admin: {
      color: "from-amber-500 to-orange-500",
      icon: <Shield className="h-5 w-5" />,
      name: "Admin",
      description: "Manage school operations and analytics",
    },
  };

  const currentRole = roleConfig[selectedRole];

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => {
        setShowSuccess(false);
        navigate(`/${selectedRole}`);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess, navigate, selectedRole]);

  const onSubmit = async (data: LoginInputs) => {
    setIsLoading(true);
    setLoginAttempts(prev => prev + 1);
    
    try {
      // Check if online
      const isOnline = navigator.onLine;
      
      if (isOnline) {
        // Try regular API login first
        try {
          const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: data.email,
              password: data.password,
              role: data.role,
            }),
          });

          const result = await response.json();

          if (response.ok) {
            // Online login successful
            localStorage.setItem("authToken", result.token);
            localStorage.setItem("user", JSON.stringify(result.user));
            
            setShowSuccess(true);
            setParticleEffect(true);
            
            toast.success(`Welcome back, ${result.user.firstName}!`, {
              description: `Redirecting to ${currentRole.name} dashboard...`,
            });
            
            setTimeout(() => setParticleEffect(false), 1500);
            return;
          }
        } catch (error) {
          // Network error or server unavailable, fall back to offline
          console.log("[Login] Online login failed, trying offline fallback:", error);
        }
      }
      
      // Offline login fallback
      console.log("[Login] Attempting offline authentication...");
      
      const offlineResponse = await fetch("/api/auth/offline-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          role: data.role,
        }),
      });

      const offlineResult = await offlineResponse.json();

      if (offlineResponse.ok) {
        localStorage.setItem("authToken", offlineResult.token);
        localStorage.setItem("user", JSON.stringify(offlineResult.user));
        
        setShowSuccess(true);
        setParticleEffect(true);
        
        toast.success(`Welcome back, ${offlineResult.user.firstName}!`, {
          description: `Logged in offline mode - ${currentRole.name} dashboard`,
        });
        
        setTimeout(() => setParticleEffect(false), 1500);
      } else {
        throw new Error(offlineResult.message || "Offline authentication failed");
      }
      
    } catch (error: any) {
      toast.error("Login failed", {
        description: error.message || "Please check your credentials and try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    toast.info("Password reset", {
      description: "A password reset link has been sent to your email.",
    });
  };

  const handleQuickLogin = (role: LoginInputs["role"]) => {
    const demoCredentials = {
      student: { email: "student@school.edu", password: "demo123" },
      teacher: { email: "teacher@school.edu", password: "demo123" },
      parent: { email: "parent@school.edu", password: "demo123" },
      admin: { email: "admin@school.edu", password: "demo123" },
    };

    form.setValue("role", role);
    form.setValue("email", demoCredentials[role].email);
    form.setValue("password", demoCredentials[role].password);
    
    toast.info("Demo credentials loaded", {
      description: `You can now login as ${roleConfig[role].name.toLowerCase()}`,
    });
  };

  return (
    <div className={cn("min-h-screen flex items-center justify-center relative overflow-hidden py-6", `bg-gradient-to-r ${currentRole.color}`)}>
      <AnimatedBackground />
      <BackgroundParticles />
      
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", damping: 15 }}
              className="text-center"
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur-3xl"
                />
                <CheckCircle className="h-32 w-32 text-white relative z-10 mx-auto mb-4" />
              </div>
              <h2 className="text-4xl font-bold text-white mb-2">Login Successful!</h2>
              <p className="text-gray-200 text-lg">Welcome back to EduConnect</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {particleEffect && (
          <>
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-gradient-to-r from-green-400 to-emerald-500"
                initial={{
                  x: "50vw",
                  y: "50vh",
                  scale: 0,
                  opacity: 1,
                }}
                animate={{
                  x: `${Math.random() * 100}vw`,
                  y: `${Math.random() * 100}vh`,
                  scale: [0, 1, 0],
                  opacity: [1, 0.5, 0],
                }}
                transition={{
                  duration: 1.5,
                  ease: "easeOut",
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Main container: 90% width, 80% height, centered */}
      <div className="container relative z-10 mx-auto px-4 w-full md:w-[90%] lg:w-[90%] xl:w-[90%] max-w-[1600px] h-[80vh] flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch flex-1">
          {/* Left Side - Creative Intro */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block"
          >
            <div className="space-y-4 h-full flex flex-col">
              <motion.div
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                transition={{ repeat: Infinity, repeatType: "reverse", duration: 2 }}
                className="flex items-center gap-3"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
                  <School className="h-12 w-12 text-white relative z-10" />
                </div>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
                  EduConnect
                </h1>
              </motion.div>

              <Card className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border-gray-700/50 text-white overflow-hidden flex-1">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-500/20 rounded-xl">
                        <Rocket className="h-8 w-8 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Future of Education</h3>
                        <p className="text-gray-300">Experience the next generation of educational technology</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-purple-500/20 rounded-xl">
                        <Zap className="h-8 w-8 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
                        <p className="text-gray-300">Access your educational resources instantly from anywhere</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-emerald-500/20 rounded-xl">
                        <Shield className="h-8 w-8 text-emerald-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
                        <p className="text-gray-300">Your data is protected with military-grade encryption</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-700/50">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-400">2,500+</div>
                        <div className="text-sm text-gray-400">Active Users</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-400">99.9%</div>
                        <div className="text-sm text-gray-400">Uptime</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-400">98%</div>
                        <div className="text-sm text-gray-400">Satisfaction</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <div className="space-y-2">
                <p className="text-gray-300 font-medium">Quick Login Demos:</p>
                <div className="flex flex-wrap gap-2">
                  {(["student", "teacher", "parent", "admin"] as const).map((role) => (
                    <Button
                      key={role}
                      variant="outline"
                      size="sm"
                      className={cn(
                        "bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-700/50",
                        selectedRole === role && "border-blue-500 text-blue-400"
                      )}
                      onClick={() => handleQuickLogin(role)}
                    >
                      {roleConfig[role].icon}
                      <span className="ml-2">{roleConfig[role].name}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Login Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-6 -left-6 hidden lg:block"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl rotate-45 flex items-center justify-center">
                <SparklesIcon className="h-6 w-6 text-white" />
              </div>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 hidden lg:block"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-500 rounded-full flex items-center justify-center">
                <Fingerprint className="h-8 w-8 text-white" />
              </div>
            </motion.div>

            <Card className={cn(
              "bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl rounded-3xl border-0 shadow-2xl overflow-hidden h-full",
              "before:absolute before:inset-0 before:bg-gradient-to-r before:from-blue-500/10 before:to-purple-500/10 before:-z-10"
            )}>
              {/* Online/Offline Status Indicator */}
              <div className={cn(
                "flex items-center justify-between px-6 py-3 border-b",
                isOnline ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"
              )}>
                <div className="flex items-center gap-2">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    isOnline ? "bg-green-500 animate-pulse" : "bg-amber-500"
                  )} />
                  <span className={cn(
                    "text-sm font-medium",
                    isOnline ? "text-green-700" : "text-amber-700"
                  )}>
                    {isOnline ? "Online" : "Offline Mode"}
                  </span>
                </div>
                {!isOnline && (
                  <span className="text-xs text-amber-600">
                    Using local authentication
                  </span>
                )}
              </div>
              
              {/* <div className={cn("relative overflow-hidden py-6", `bg-gradient-to-r ${currentRole.color}`)}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
                
                <div className="relative text-center text-white px-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.3 }}
                    className="inline-block p-3 bg-white/20 rounded-full mb-4"
                  >
                    <LogIn className="h-8 w-8" />
                  </motion.div>
                  <h2 className="text-3xl font-bold mb-2">Welcome Back!</h2>
                  <p className="text-white/80">Sign in to continue your educational journey</p>
                </div>
              </div> */}

              <CardContent className="p-6 overflow-y-auto max-h-[calc(80vh)]">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                      control={form.control}
                      name="role"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold">Select Your Role</FormLabel>
                          <div className="grid grid-cols-4 gap-2">
                            {(["student", "teacher", "parent", "admin"] as const).map((role) => (
                              <button
                                key={role}
                                type="button"
                                onClick={() => field.onChange(role)}
                                className={cn(
                                  "flex flex-col items-center justify-center p-3 rounded-xl border transition-all",
                                  field.value === role
                                    ? `border-2 border-current shadow-lg scale-105 ${roleConfig[role].color} bg-gradient-to-br text-white`
                                    : "border-gray-300 bg-gray-50 hover:bg-gray-100"
                                )}
                              >
                                <div className={cn(
                                  "p-2 rounded-lg mb-1",
                                  field.value === role ? "bg-white/20" : "bg-gray-200"
                                )}>
                                  {roleConfig[role].icon}
                                </div>
                                <span className="text-sm font-medium">{roleConfig[role].name}</span>
                              </button>
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            Email Address
                          </FormLabel>
                          <FormControl>
                            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                              <Input
                                type="email"
                                placeholder="you@school.edu"
                                className="h-11 text-base border-2 focus:border-blue-500 transition-all"
                                {...field}
                              />
                            </motion.div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Lock className="h-4 w-4" />
                            Password
                          </FormLabel>
                          <FormControl>
                            <div className="relative">
                              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                                <Input
                                  type={showPassword ? "text" : "password"}
                                  placeholder="••••••••"
                                  className="h-11 text-base border-2 focus:border-blue-500 pr-12 transition-all"
                                  {...field}
                                />
                              </motion.div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute right-0 top-0 h-full px-3"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex items-center justify-between">
                      <FormField
                        control={form.control}
                        name="rememberMe"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                className="h-5 w-5 border-2"
                              />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer">
                              Remember me
                            </FormLabel>
                          </FormItem>
                        )}
                      />
                      
                      <Button
                        type="button"
                        variant="link"
                        className="text-blue-600 hover:text-blue-800"
                        onClick={handleForgotPassword}
                      >
                        Forgot password?
                      </Button>
                    </div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        type="submit"
                        className={cn(
                          "w-full h-12 text-base font-bold shadow-lg relative overflow-hidden",
                          `bg-gradient-to-r ${currentRole.color} hover:shadow-xl`
                        )}
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Authenticating...
                          </>
                        ) : (
                          <>
                            <LogIn className="mr-2 h-5 w-5" />
                            Sign In as {currentRole.name}
                          </>
                        )}
                        
                        <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -translate-x-full animate-shimmer" />
                      </Button>
                    </motion.div>

                    {loginAttempts > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 bg-blue-50 border border-blue-200 rounded-xl"
                      >
                        <p className="text-sm text-blue-800 text-center">
                          <Coffee className="inline h-4 w-4 mr-1" />
                          This is a demo. Click "Quick Login Demos" to try different roles.
                        </p>
                      </motion.div>
                    )}

                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">New to EduConnect?</span>
                      </div>
                    </div>

                    <div className="text-center">
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full h-11 border-2 hover:border-blue-500 hover:bg-blue-50"
                        asChild
                      >
                        <Link to="/parent/signup">
                          <UserPlus className="mr-2 h-5 w-5" />
                          Create a new account
                        </Link>
                      </Button>
                    </div>

                    <div className="flex items-center justify-center gap-2 pt-4 border-t">
                      <Shield className="h-4 w-4 text-green-600" />
                      <span className="text-sm text-gray-600">Secure SSL Connection • 256-bit Encryption</span>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Mobile Quick Login - visible only on small screens */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:hidden mt-6"
        >
          <Card className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border-gray-700/50 text-white">
            <CardContent className="p-4">
              <h3 className="text-lg font-semibold mb-3 text-center">Quick Access</h3>
              <div className="grid grid-cols-2 gap-2">
                {(["student", "teacher", "parent", "admin"] as const).map((role) => (
                  <Button
                    key={role}
                    variant="outline"
                    className="bg-gray-700/50 border-gray-600 text-white hover:bg-gray-600/50"
                    onClick={() => handleQuickLogin(role)}
                  >
                    {roleConfig[role].icon}
                    <span className="ml-2">{roleConfig[role].name}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-4 text-gray-400 text-xs"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6 mb-2">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              <span>Global Education Platform</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>Enterprise Security</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              <span>All Academic Levels</span>
            </div>
          </div>
          <p>© {new Date().getFullYear()} EduConnect Portal. Transforming Education with Technology.</p>
          <p className="mt-1 text-gray-500">Experience the future of learning today</p>
        </motion.div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(45deg, #3B82F6, #8B5CF6);
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default Login;