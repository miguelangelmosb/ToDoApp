export interface Task {
    id: string;
    title: string;
    description: string;
    completed: boolean;
    reminderDate: string | null;
    notificationId: string | null;
}