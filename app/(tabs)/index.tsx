import * as Crypto from "expo-crypto";
import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTasks } from "../../hooks/useTasks";

export default function Home() {
  const { tasks, loading, error, addTask, removeTask, editTask } = useTasks();
  const [title, setTitle] = useState("");

  const handleAdd = async () => {
    if (!title.trim()) return;

    await addTask({
      id: Crypto.randomUUID(),
      title: title.trim(),
      description: "",
      completed: false,
      reminderDate: null,
      notificationId: null,
    });

    setTitle("");
  };

  if (loading) {
    return (
      <View>
        <Text>Cargando...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View>
        <Text>Error: {error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={{ color: "black" }}>Lista de tareas</Text>

      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Nueva tarea..."
        style={{ color: "black", borderWidth: 1, borderColor: "gray", padding: 10, marginVertical: 10 }}
      />
      <TouchableOpacity onPress={handleAdd} style={{ backgroundColor: "blue", padding: 10, marginBottom: 10 }}>
        <Text style={{ color: "white" }}>Agregar</Text>
      </TouchableOpacity>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 5 }}>
            <TouchableOpacity onPress={() => editTask({ ...item, completed: !item.completed })}>
              <Text style={{ color: "black" }}>{item.title}</Text>
              <Text style={{ color: item.completed ? "green" : "gray" }}>
                {item.completed ? "Completada" : "Pendiente"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeTask(item.id)}>
              <Text style={{ color: "red" }}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "white",
  },
});