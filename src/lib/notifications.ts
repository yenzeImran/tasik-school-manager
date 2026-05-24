export type NotificationType = "achievement" | "attendance" | "grade" | "assignment" | "general";

export interface NotificationPayload {
  parentId: string;
  studentId: string;
  type: NotificationType;
  title: string;
  message: string;
  relatedId?: string;
  createdBy: string;
}

export const createNotification = (
  type: NotificationType,
  studentName: string,
  details: string
): { title: string; message: string } => {
  const notifications: Record<NotificationType, (name: string, details: string) => { title: string; message: string }> = {
    achievement: (name, details) => ({
      title: "New Achievement! 🏆",
      message: `${name} has achieved: ${details}`,
    }),
    attendance: (name, details) => ({
      title: "Attendance Update 📋",
      message: `${name} ${details}`,
    }),
    grade: (name, details) => ({
      title: "Grade Posted 📊",
      message: `${name} received a new grade: ${details}`,
    }),
    assignment: (name, details) => ({
      title: "New Assignment 📝",
      message: `${name} has a new assignment: ${details}`,
    }),
    general: (name, details) => ({
      title: "School Notification 📢",
      message: `${details}`,
    }),
  };

  return notifications[type](studentName, details);
};

export const notificationIcons = {
  achievement: "🏆",
  attendance: "📋",
  grade: "📊",
  assignment: "📝",
  general: "📢",
};

export const notificationColors = {
  achievement: "bg-yellow-50 border-yellow-200",
  attendance: "bg-blue-50 border-blue-200",
  grade: "bg-purple-50 border-purple-200",
  assignment: "bg-green-50 border-green-200",
  general: "bg-gray-50 border-gray-200",
};
