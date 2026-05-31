import { useState } from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';

export default function TaskItem({
  task,
  onToggleTask,
  onDeleteTask,
  onUpdateTask
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanTitle = newTitle.trim();

    if (!cleanTitle) return;

    onUpdateTask(task._id, cleanTitle);
    setIsEditing(false);
  };

  return (
    <article className="task-item">
      {isEditing ? (
        <form className="edit-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={newTitle}
            onChange={(event) => setNewTitle(event.target.value)}
            autoFocus
          />

          <button type="submit">
            Save
          </button>
        </form>
      ) : (
        <>
          <label>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggleTask(task._id)}
            />

            <span
              className={task.completed ? 'completed' : ''}
              onDoubleClick={() => setIsEditing(true)}
            >
              {task.title}
            </span>
          </label>

          <span
            className={
              task.completed
                ? 'status completed'
                : 'status pending'
            }
          >
            {task.completed ? 'Completed' : 'Pending'}
          </span>

          <div className="task-actions">
            <button
              className="edit-btn"
              onClick={() => setIsEditing(true)}
            >
              <FaEdit />
            </button>

            <button
              className="delete-btn"
              onClick={() => onDeleteTask(task._id)}
            >
              <FaTrash />
            </button>
          </div>
        </>
      )}
    </article>
  );
}