import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Home,
  DollarSign,
  Users,
  GraduationCap,
  MessageSquare,
  Package,
  CheckCircle,
  Clipboard,
  Paintbrush,
  Type,
  AlignLeft,
  Save,
  Download,
  Printer,
  PlusCircle,
  Search,
  ChevronUp,
  ChevronDown,
  FileText,
  PieChart,
  Calendar,
  UserPlus,
  CreditCard,
  BarChart,
  Mail,
  Phone,
  Archive,
  Box,
  Clock,
  List,
} from "lucide-react";

type Action = {
  icon: React.ElementType;
  label: string;
};

type Group = {
  label?: string; // optional group label (like "Clipboard")
  actions: Action[];
};

// Define commands for each tab
const tabCommands: Record<string, Group[]> = {
  home: [
    {
      label: "Clipboard",
      actions: [
        { icon: Clipboard, label: "Paste" },
        { icon: Paintbrush, label: "Format Painter" },
      ],
    },
    {
      label: "Font",
      actions: [
        { icon: Type, label: "Font" },
        { icon: () => <span className="text-xs font-bold">B</span>, label: "Bold" },
        { icon: () => <span className="text-xs italic">I</span>, label: "Italic" },
        { icon: () => <span className="text-xs underline">U</span>, label: "Underline" },
      ],
    },
    {
      label: "Paragraph",
      actions: [{ icon: AlignLeft, label: "Align" }],
    },
    {
      label: "Actions",
      actions: [
        { icon: PlusCircle, label: "New" },
        { icon: Save, label: "Save" },
        { icon: Download, label: "Export" },
        { icon: Printer, label: "Print" },
      ],
    },
  ],
  finance: [
    {
      label: "Records",
      actions: [
        { icon: FileText, label: "Invoices" },
        { icon: CreditCard, label: "Payments" },
        { icon: PieChart, label: "Budget" },
      ],
    },
    {
      label: "Reports",
      actions: [
        { icon: BarChart, label: "Financial Report" },
        { icon: Download, label: "Export" },
      ],
    },
  ],
  staff: [
    {
      label: "Management",
      actions: [
        { icon: Users, label: "Directory" },
        { icon: UserPlus, label: "Hire" },
        { icon: Clock, label: "Attendance" },
      ],
    },
    {
      label: "Payroll",
      actions: [
        { icon: DollarSign, label: "Salaries" },
        { icon: FileText, label: "Payslips" },
      ],
    },
  ],
  student: [
    {
      label: "Profiles",
      actions: [
        { icon: GraduationCap, label: "All Students" },
        { icon: UserPlus, label: "Enroll" },
      ],
    },
    {
      label: "Records",
      actions: [
        { icon: FileText, label: "Grades" },
        { icon: CheckCircle, label: "Attendance" },
      ],
    },
  ],
  communication: [
    {
      label: "Send",
      actions: [
        { icon: Mail, label: "Email" },
        { icon: Phone, label: "SMS" },
        { icon: MessageSquare, label: "WhatsApp" },
      ],
    },
    {
      label: "Templates",
      actions: [{ icon: FileText, label: "Messages" }],
    },
  ],
  inventory: [
    {
      label: "Items",
      actions: [
        { icon: Package, label: "All Items" },
        { icon: PlusCircle, label: "Add Item" },
        { icon: Archive, label: "Categories" },
      ],
    },
    {
      label: "Stock",
      actions: [
        { icon: Box, label: "Stock Level" },
        { icon: List, label: "Orders" },
      ],
    },
  ],
  attendance: [
    {
      label: "Records",
      actions: [
        { icon: CheckCircle, label: "Mark Attendance" },
        { icon: Clock, label: "History" },
        { icon: BarChart, label: "Reports" },
      ],
    },
    {
      label: "Settings",
      actions: [{ icon: Calendar, label: "Schedule" }],
    },
  ],
};

const RibbonNav = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [expanded, setExpanded] = useState(true);

  const toggleExpand = () => setExpanded((prev) => !prev);

  return (
    <div className="border-b bg-muted/40 sticky top-0 z-40 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container px-4 md:px-6 ">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Tab Row with collapse toggle */}
          <div className="flex items-center">
            <TabsList className="h-12 flex-1 justify-start gap-1 rounded-none border-b bg-transparent p-0">
              <TabsTrigger
                value="home"
                className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary data-[state=active]:bg-transparent"
              >
                <Home className="mr-2 h-4 w-4" />
                Home
              </TabsTrigger>
              <TabsTrigger
                value="finance"
                className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary"
              >
                <DollarSign className="mr-2 h-4 w-4" />
                Finance
              </TabsTrigger>
              <TabsTrigger
                value="staff"
                className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary"
              >
                <Users className="mr-2 h-4 w-4" />
                Staff
              </TabsTrigger>
              <TabsTrigger
                value="student"
                className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary"
              >
                <GraduationCap className="mr-2 h-4 w-4" />
                Student
              </TabsTrigger>
              <TabsTrigger
                value="communication"
                className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary"
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Communication
              </TabsTrigger>
              <TabsTrigger
                value="inventory"
                className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary"
              >
                <Package className="mr-2 h-4 w-4" />
                Inventory
              </TabsTrigger>
              <TabsTrigger
                value="attendance"
                className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary"
              >
                <CheckCircle className="mr-2 h-4 w-4" />
                Attendance
              </TabsTrigger>
            </TabsList>
            {/* Collapse toggle button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleExpand}
              className="ml-2 h-8 w-8 p-0"
              aria-label={expanded ? "Collapse ribbon" : "Expand ribbon"}
            >
              {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>

          {/* Command area (collapsible) */}
          {expanded && (
            <div className="flex flex-wrap items-start gap-6 py-2">
              {tabCommands[activeTab]?.map((group, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  {group.label && (
                    <span className="text-xs font-medium text-muted-foreground mt-1 min-w-[60px]">
                      {group.label}
                    </span>
                  )}
                  <div className="flex items-center gap-1">
                    {group.actions.map((action, actionIdx) => (
                      <Button
                        key={actionIdx}
                        variant="ghost"
                        size="sm"
                        className="flex-col gap-0 h-auto py-1 px-2"
                      >
                        <action.icon className="h-5 w-5" />
                        <span className="text-xs">{action.label}</span>
                      </Button>
                    ))}
                  </div>
                  {idx < tabCommands[activeTab].length - 1 && (
                    <div className="h-6 w-px bg-border mx-2" />
                  )}
                </div>
              ))}

              {/* Spacer & Help Search */}
              <div className="ml-auto flex items-center">
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Tell me what you want to do"
                    className="h-8 w-[200px] pl-8 text-sm"
                  />
                </div>
              </div>
            </div>
          )}
        </Tabs>
      </div>
    </div>
  );
};

export default RibbonNav;