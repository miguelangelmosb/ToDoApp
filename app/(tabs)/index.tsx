import { FlatList, StyleSheet, Text, View } from "react-native";
import { useTasks } from "../../hooks/useTasks";

export default function Home() {
  const { tasks, loading, error, addTask, removeTask, editTask } = useTasks();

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
    <View style={styles.container}>
      <Text>Lista de tareas</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <Text>{item.title}</Text>
            <Text>{item.description}</Text>
            <Text>{item.completed ? "Completada" : "Pendiente"}</Text>
            <Text>{item.reminderDate}</Text>
            <Text>{item.notificationId}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});