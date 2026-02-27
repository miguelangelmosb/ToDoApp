import { useEffect, useState } from "react";
import { Task } from "../schemas/task.schema";
import { deleteTask, loadTasks, saveTask, updateTask } from "../storage/tasks";

export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const load = async () => {
            try {
                const tasks = await loadTasks();
                setTasks(tasks);
            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message);
                } else {
                    setError("Error desconocido al cargar las tareas");
                }
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const addTask = async (task: Task) => {
        const success = await saveTask(task);
        if (success) {
            setTasks((prevTasks) => [...prevTasks, task]);
        }
        return success;
    };

    const removeTask = async (id: string) => {
        const success = await deleteTask(id);
        if (success) {
            setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
        }
        return success;
    };

    const editTask = async (updatedTask: Task) => {
        const success = await updateTask(updatedTask);
        if (success) {
            setTasks((prevTasks) => prevTasks.map((t) => t.id === updatedTask.id ? updatedTask : t));
        }
        return success;
    };

    return { tasks, loading, error, addTask, removeTask, editTask };
}