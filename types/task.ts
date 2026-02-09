export interface Task {
    id: string;
    title: string;
    description: string;
    completed: boolean;
    reminderDate: Date | null;
    notificationId: string | null;
}