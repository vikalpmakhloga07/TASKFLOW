import { useState } from "react";
import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, title: string) => void;
}

function TaskCard({ task, onToggle, onDelete, onEdit }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function startEditing() {
    setDraft(task.title);
    setIsEditing(true);
  }

  function save() {
    const title = draft.trim();
    // Ignore empty titles: keep the old one instead of deleting the text.
    if (title !== "" && title !== task.title) {
      onEdit(task.id, title);
    }
    setIsEditing(false);
  }

  function cancel() {
    setDraft(task.title);
    setIsEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") save();
    if (e.key === "Escape") cancel();
  }

  return (
    <div className="task-card">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${task.completed ? "not done" : "done"}`}
      />

      {isEditing ? (
        <input
          className="edit-input"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={save}
          autoFocus
          aria-label="Edit task title"
        />
      ) : (
        <span
          className={task.completed ? "completed" : ""}
          onDoubleClick={startEditing}
          title="Double-click to edit"
        >
          {task.title}
        </span>
      )}

      {!isEditing && (
        <button className="edit-btn" onClick={startEditing}>
          Edit
        </button>
      )}
      <button className="delete-btn" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default TaskCard;
