import type { Task } from "./types/task";
import useLocalStorage from "./hooks/useLocalStorage";
import Header from "./components/Header";
import AddTaskForm from "./components/AddTaskForm";
import TaskBoard from "./components/TaskBoard";
import "./App.css";

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("taskflow-tasks", []);

  // Add a new task
  function handleAddTask(title: string) {
    const newTask: Task = {
      id: Date.now(),
      title,
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  }

  // Toggle task completion
  function handleToggleTask(id: number) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Delete a task
  function handleDeleteTask(id: number) {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  }

  // Edit task title
  function handleEditTask(id: number, title: string) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, title } : task
      )
    );
  }

  return (
    <div className="app">
      <Header title="TaskFlow" />

      <AddTaskForm onAddTask={handleAddTask} />

      <TaskBoard
        tasks={tasks}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
        onEdit={handleEditTask}
      />
    </div>
  );
}

export default App;
