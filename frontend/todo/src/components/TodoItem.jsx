export default function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${task.done ? "done" : ""}`}>
      <div className="checkbox-wrapper">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        <div className="checkbox-custom">
          {task.done && (
            <svg viewBox="0 0 16 16">
              <polyline points="3 8 7 12 13 4" />
            </svg>
          )}
        </div>
      </div>
      <span onClick={() => onToggle(task.id)}>{task.text}</span>
      <button className="delete-btn" onClick={(e) => { e.stopPropagation(); onDelete(task.id); }} title="Delete task">
        <svg viewBox="0 0 24 24">
          <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </li>
  );
}