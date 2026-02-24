import AsyncStorage from "@react-native-async-storage/async-storage";
import { deleteTask, loadTasks, saveTask, updateTask } from "../storage/tasks";

describe("saveTask", () => {
    beforeEach(async () => {
        await AsyncStorage.clear();
    });

    test("guarda una tarea correctamente", async () => {
        const task = {
            id: "1",
            title: "Entrega Trabajo Final",
            description: "ToDoApp",
            completed: false,
            reminderDate: null,
            notificationId: null,
        };

        const result = await saveTask(task);
        expect(result).toBe(true);

        const tasks = await loadTasks();
        expect(tasks.length).toBe(1);
        expect(tasks[0].title).toBe("Entrega Trabajo Final");
    });

    test("no guarda tareas duplicadas", async () => {
        const task = {
            id: "1",
            title: "Entrega Trabajo Final",
            description: "ToDoApp",
            completed: false,
            reminderDate: null,
            notificationId: null,
        };

        await saveTask(task);
        const result = await saveTask(task);
        expect(result).toBe(false);

        const tasks = await loadTasks();
        expect(tasks.length).toBe(1);
    });

    test("elimina una tarea correctamente", async () => {
        const task = {
            id: "1",
            title: "Entrega Trabajo Final",
            description: "ToDoApp",
            completed: false,
            reminderDate: null,
            notificationId: null,
        };

        await saveTask(task);
        const result = await deleteTask("1");

        expect(result).toBe(true);

        const tasks = await loadTasks();
        expect(tasks.length).toBe(0);
    });

    test("no elimina si el id no existe", async () => {
        const task = {
            id: "1",
            title: "Entrega Trabajo Final",
            description: "ToDoApp",
            completed: false,
            reminderDate: null,
            notificationId: null,
        };

        await saveTask(task);
        const result = await deleteTask("999");

        expect(result).toBe(false);

        const tasks = await loadTasks();
        expect(tasks.length).toBe(1);
    });

    test("actualiza una tarea correctamente", async () => {
        const task = {
            id: "1",
            title: "Entrega Trabajo Final",
            description: "ToDoApp",
            completed: false,
            reminderDate: null,
            notificationId: null,
        };

        await saveTask(task);

        const updated = { ...task, completed: true };
        const result = await updateTask(updated);

        expect(result).toBe(true);

        const tasks = await loadTasks();
        expect(tasks[0].completed).toBe(true);
    });

    test("no actualiza si la tarea no existe", async () => {
        const taskFantasma = {
            id: "999",
            title: "No existo",
            description: "",
            completed: false,
            reminderDate: null,
            notificationId: null,
        };

        const result = await updateTask(taskFantasma);
        expect(result).toBe(false);
    });
});