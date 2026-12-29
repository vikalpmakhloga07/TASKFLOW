import { useState } from "react";
import type { Task, FilterType } from "../types/task";
import TaskList from "./TaskList";

interface TaskBoardProps {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, title: string) => void;
}

function TaskBoard({ tasks, onToggle, onDelete, onEdit }: TaskBoardProps) {
  const [filter, setFilter] = useState<FilterType>("All");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Active") return !task.completed;
    if (filter === "Done") return task.completed;
    return true;
  });

  const openTasks = tasks.filter((task) => !task.completed).length;

  return (
    <section className="task-board">
      <h2>My Tasks</h2>

      <p className="task-count">
        {openTasks} open task(s) remaining
      </p>

      <div className="filters">
        {(["All", "Active", "Done"] as FilterType[]).map((item) => (
          <button
            key={item}
            className={filter === item ? "active-filter" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty-message">
          {tasks.length === 0
            ? "No tasks yet. Add one above to get started!"
            : `No ${filter.toLowerCase()} tasks.`}
        </p>
      ) : (
        <TaskList
          tasks={filteredTasks}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      )}
    </section>
  );
}

export default TaskBoard;
