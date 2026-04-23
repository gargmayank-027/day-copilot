import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Modal,
  TextInput
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const T = {
  bg: "#09090F",
  card: "#18181F",
  text: "#F0EFF8",
  sub: "#8B8A9E",
  violet: "#7C3AED",
};

export default function App() {
  const [tab, setTab] = useState("home");
  const [tasks, setTasks] = useState([
    { id: 1, title: "Review sprint goals", done: true },
    { id: 2, title: "Reply to team messages", done: false },
  ]);
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState("");

  const toggle = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  const addTask = () => {
    if (!newTask) return;
    setTasks([...tasks, { id: Date.now(), title: newTask, done: false }]);
    setNewTask("");
    setShowAdd(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Header */}
        <Text style={styles.heading}>Day Copilot</Text>

        {/* Tasks */}
        {tasks.map((task) => (
          <Pressable
            key={task.id}
            style={styles.card}
            onPress={() => toggle(task.id)}
          >
            <Text style={[styles.task, task.done && styles.done]}>
              {task.title}
            </Text>
          </Pressable>
        ))}

      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.nav}>
        <Tab icon="flash" active={tab === "home"} onPress={() => setTab("home")} />
        
        <Pressable style={styles.fab} onPress={() => setShowAdd(true)}>
          <Ionicons name="add" size={28} color="white" />
        </Pressable>

        <Tab icon="person" active={tab === "profile"} onPress={() => setTab("profile")} />
      </View>

      {/* Add Task Modal */}
      <Modal visible={showAdd} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <Text style={styles.heading}>New Task</Text>

            <TextInput
              placeholder="Task..."
              placeholderTextColor="#888"
              value={newTask}
              onChangeText={setNewTask}
              style={styles.input}
            />

            <Pressable style={styles.addBtn} onPress={addTask}>
              <Text style={{ color: "white", fontWeight: "bold" }}>
                Add Task
              </Text>
            </Pressable>

            <Pressable onPress={() => setShowAdd(false)}>
              <Text style={{ color: "#aaa", marginTop: 10 }}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* ─── Components ─── */

function Tab({ icon, active, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.tab}>
      <Ionicons
        name={icon}
        size={22}
        color={active ? "#7C3AED" : "#666"}
      />
    </Pressable>
  );
}

/* ─── Styles ─── */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#09090F",
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  heading: {
    fontSize: 26,
    color: "white",
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#18181F",
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
  },
  task: {
    color: "white",
    fontSize: 16,
  },
  done: {
    textDecorationLine: "line-through",
    opacity: 0.5,
  },

  /* NAV */
  nav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: "#111118",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  tab: {
    padding: 10,
  },
  fab: {
    backgroundColor: "#7C3AED",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -30,
  },

  /* MODAL */
  modal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#18181F",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  input: {
    backgroundColor: "#222",
    color: "white",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  addBtn: {
    backgroundColor: "#7C3AED",
    padding: 14,
    borderRadius: 12,
    marginTop: 12,
    alignItems: "center",
  },
});