import { z } from "zod";

export const taskSchema = z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    completed: z.boolean(),
    reminderDate: z.string().nullable(),
    notificationId: z.string().nullable(),
});

export type Task = z.infer<typeof taskSchema>; 
