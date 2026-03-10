import TodoItem from "./TodoItem";

export default function TodoList({ tasks, onToggle, onDelete, filter }) {
  if (tasks.length === 0) {
    return (
      <div className="empty">
        <span className="empty-icon">✓</span>
        <p>{filter === "done" ? "Nothing completed yet" : filter === "active" ? "All caught up!" : "No tasks yet"}</p>
        <small>{filter === "all" ? "Add a new task above to get started." : "Try changing the filter."}</small>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}