import AsyncStorage from "@react-native-async-storage/async-storage";
import { Task } from "../types/task";

const TASKS_KEY = "tasks";

export const loadTasks = async (): Promise<Task[]> => {
    try {
        const tasks = await AsyncStorage.getItem(TASKS_KEY);
        return tasks ? JSON.parse(tasks) : [];
    } catch (error) {
        console.error("Error al cargar las tareas:", error);
        return [];
    }
};

export const saveTasks = async (tasks: Task[]) => {
    try {
        await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch (error) {
        console.error("Error al guardar las tareas:", error);
    }
};

export const saveTask = async (task: Task) => {
    const tasks = await loadTasks();
    tasks.push(task);
    await saveTasks(tasks);
};

export const deleteTask = async (id: string) => {
    const tasks = await loadTasks();
    const filteredTasks = tasks.filter((t) => t.id !== id);
    await saveTasks(filteredTasks);
};

export const updateTask = async (updatedTask: Task) => {
    const tasks = await loadTasks();
    const index = tasks.findIndex((t) => t.id === updatedTask.id);
    if (index !== -1) {
        tasks[index] = updatedTask;
        await saveTasks(tasks);
    }
};
