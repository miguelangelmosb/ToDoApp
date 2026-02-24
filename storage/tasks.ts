import AsyncStorage from "@react-native-async-storage/async-storage";
import { z } from "zod";
import { Task, taskSchema } from "../schemas/task.schema";

const TASKS_KEY = "tasks";

export const loadTasks = async (): Promise<Task[]> => {
    try {
        const tasks = await AsyncStorage.getItem(TASKS_KEY);
        if (!tasks) return [];

        const parsed = JSON.parse(tasks);

        const result = z.array(taskSchema).safeParse(parsed);

        if (!result.success) {
            console.error("Error al validar las tareas:", result.error);
            return [];
        }

        return result.data;
    } catch (error) {
        console.error("Error al cargar las tareas:", error);
        return [];
    }
};

export const saveTasks = async (tasks: Task[]) => {
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

export const saveTask = async (task: Task): Promise<boolean> => {
    try {
        const tasks = await loadTasks();

        if (tasks.some((t) => t.id === task.id)) {
            console.warn("Tarea duplicada", task.id);
            return false;
        }

        tasks.push(task);
        await saveTasks(tasks);
        return true;

    } catch (error) {
        console.error("Error al guardar la tarea:", error);
        return false;
    }
};

export const deleteTask = async (id: string): Promise<boolean> => {
    try {
        const tasks = await loadTasks();
        const filteredTasks = tasks.filter((t) => t.id !== id);

        if (filteredTasks.length === tasks.length) {
            console.warn("Tarea no encontrada", id);
            return false;
        }
        await saveTasks(filteredTasks);
        return true;
    } catch (error) {
        console.error("Error al eliminar la tarea:", error);
        return false;
    }
};

export const updateTask = async (updatedTask: Task): Promise<boolean> => {
    try {
        const tasks = await loadTasks();
        const index = tasks.findIndex((t) => t.id === updatedTask.id);
        if (index === -1) {
            console.warn("Tarea no encontrada", updatedTask.id);
            return false;
        }
        tasks[index] = updatedTask;
        await saveTasks(tasks);
        return true;
    } catch (error) {
        console.error("Error al actualizar la tarea:", error);
        return false;
    }
};
