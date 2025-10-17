import { Notification } from '@/components/NotificationBell';

export const addNotification = (
  userId: string,
  message: string,
  type: 'enrollment' | 'submission'
) => {
  const storageKey = `learntrack_notifications_${userId}`;
  const notifications = JSON.parse(localStorage.getItem(storageKey) || '[]');
  
  const newNotification: Notification = {
    id: Math.random().toString(36).substr(2, 9),
    message,
    timestamp: new Date().toISOString(),
    read: false,
    type,
  };
  
  notifications.unshift(newNotification);
  localStorage.setItem(storageKey, JSON.stringify(notifications));
};

export const notifyTeacherOfEnrollment = (
  teacherId: string,
  studentName: string,
  courseName: string
) => {
  addNotification(
    teacherId,
    `${studentName} enrolled in your course "${courseName}"`,
    'enrollment'
  );
};

export const notifyTeacherOfSubmission = (
  teacherId: string,
  studentName: string,
  assignmentName: string,
  courseName: string
) => {
  addNotification(
    teacherId,
    `${studentName} submitted "${assignmentName}" in "${courseName}"`,
    'submission'
  );
};

export const notifyStudentOfEnrollment = (
  studentId: string,
  courseName: string
) => {
  addNotification(
    studentId,
    `Successfully enrolled in "${courseName}"`,
    'enrollment'
  );
};
