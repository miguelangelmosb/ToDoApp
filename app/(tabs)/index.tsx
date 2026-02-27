import DateTimePicker from "@react-native-community/datetimepicker";
import * as Crypto from "expo-crypto";
import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTasks } from "../../hooks/useTasks";
import { cancelNotification, scheduleNotification } from "../../services/notifications";

export default function Home() {
  const { tasks, loading, error, addTask, removeTask, editTask } = useTasks();
  const [title, setTitle] = useState("");
  const [reminderDate, setReminderDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleAdd = async () => {
    if (!title.trim()) return;

    let notifId: string | null = null;

    if (reminderDate) {
      notifId = await scheduleNotification(title.trim(), reminderDate);
    }

    await addTask({
      id: Crypto.randomUUID(),
      title: title.trim(),
      completed: false,
      reminderDate: reminderDate ? reminderDate.toISOString() : null,
      notificationId: notifId,
    });

    setTitle("");
    setReminderDate(null);
  };

  const handleRemove = async (id: string) => {
    const task = tasks.find(t => t.id === id);

    if (task?.notificationId) {
      await cancelNotification(task.notificationId);
    }

    await removeTask(id);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loadingText}>Cargando...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </SafeAreaView>
    );
  }

  const pendientes = tasks.filter(t => !t.completed).length;
  const completadas = tasks.filter(t => t.completed).length;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>// Mis Tareas</Text>
      <Text style={styles.subtitle}>ToDoApp</Text>

      <View style={styles.inputRow}>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="nueva tarea..."
          placeholderTextColor="#484E56"
          style={styles.input}
        />
        <TouchableOpacity style={styles.btnClock} onPress={() => setShowDatePicker(true)}>
          <Text style={styles.btnClockText}>⌚</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnAdd} onPress={handleAdd}>
          <Text style={styles.btnAddText}>+</Text>
        </TouchableOpacity>
      </View>

      {reminderDate && (
        <Text style={styles.reminderText}>
          ⌚ {reminderDate.toLocaleDateString()} {reminderDate.toLocaleTimeString()}
        </Text>
      )}

      {showDatePicker && (
        <DateTimePicker
          value={reminderDate || new Date()}
          mode="datetime"
          display="spinner"
          minimumDate={new Date()}
          onChange={(event, date) => {
            setShowDatePicker(false);
            if (date) setReminderDate(date);
          }}
        />
      )}

      <View style={styles.separator} />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.task}>
            <TouchableOpacity
              style={styles.taskContent}
              onPress={() => editTask({ ...item, completed: !item.completed })}
            >
              <Text style={item.completed ? styles.taskTitleDone : styles.taskTitle}>
                {item.title}
              </Text>
              <Text style={item.completed ? styles.statusDone : styles.statusPending}>
                {item.completed ? "// completada ✓" : "// pendiente"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleRemove(item.id)}>
              <Text style={styles.btnDel}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {tasks.length > 0 && (
        <Text style={styles.counter}>
          {pendientes} pendientes · {completadas} completadas
        </Text>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#0A0E14",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#39BAE6",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: "#FF79C6",
    fontFamily: "Courier",
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 18,
  },
  input: {
    flex: 1,
    backgroundColor: "#0D1016",
    borderWidth: 1,
    borderColor: "#1A1F29",
    borderRadius: 10,
    padding: 12,
    color: "#AAD94C",
    fontSize: 14,
    fontFamily: "Courier",
  },
  btnAdd: {
    backgroundColor: "#FF8F40",
    borderRadius: 10,
    paddingHorizontal: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  btnAddText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  btnClock: {
    backgroundColor: "#1A1F29",
    borderRadius: 10,
    paddingHorizontal: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1A1F29",
  },
  btnClockText: {
    fontSize: 18,
  },
  reminderText: {
    color: "#FF8F40",
    fontSize: 12,
    fontFamily: "Courier",
    marginBottom: 10,
  },
  separator: {
    height: 1,
    backgroundColor: "#1A1F29",
    marginBottom: 12,
  },
  task: {
    backgroundColor: "#0D1016",
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1A1F29",
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#D2A6FF",
    fontFamily: "Courier",
  },
  taskTitleDone: {
    fontSize: 14,
    fontWeight: "500",
    color: "#5C6370",
    fontFamily: "Courier",
    textDecorationLine: "line-through",
  },
  statusPending: {
    fontSize: 11,
    color: "#FF8F40",
    fontFamily: "Courier",
    marginTop: 3,
  },
  statusDone: {
    fontSize: 11,
    color: "#AAD94C",
    fontFamily: "Courier",
    marginTop: 3,
  },
  btnDel: {
    color: "#E06C75",
    fontSize: 16,
    fontWeight: "600",
    paddingLeft: 12,
  },
  counter: {
    color: "#5C6370",
    fontSize: 11,
    textAlign: "center",
    marginTop: 14,
    fontFamily: "Courier",
  },
  loadingText: {
    color: "#39BAE6",
    fontSize: 16,
    textAlign: "center",
    marginTop: 40,
  },
  errorText: {
    color: "#E06C75",
    fontSize: 16,
    textAlign: "center",
    marginTop: 40,
  },
});