import { useState, useEffect } from "react";
import TodoInput from "./components/TodoInput";
import TodoFilters from "./components/Todofilters"; // Notice lowercase 'f' in filename per the filesystem
import TodoList from "./components/TodoList";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem("tasks") || "[]"); }
    catch { return []; }
  });
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) =>
    setTasks([{ id: Date.now(), text, done: false }, ...tasks]);

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id) =>
    setTasks(tasks.filter((t) => t.id !== id));

  const clearDone = () =>
    setTasks(tasks.filter((t) => !t.done));

  const remaining = tasks.filter((t) => !t.done).length;

  const visible = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  const progressPercentage = tasks.length
    ? (tasks.filter((t) => t.done).length / tasks.length) * 100
    : 0;

  return (
    <>
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
      
      <div className="app-container-wrapper">
        <div className="app">
          <div className="app-header">
            <h1>Todo <span>List</span></h1>
            <div className="header-meta">
              <span className="badge">{remaining} tasks left</span>
              <div className="progress-bar-wrap">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          </div>

          <div className="app-body">
            <TodoInput onAdd={addTask} />
            <TodoFilters filter={filter} onFilter={setFilter} />
            
            <div className="todo-list-container">
              <TodoList 
                tasks={visible} 
                onToggle={toggleTask} 
                onDelete={deleteTask} 
                filter={filter} 
              />
            </div>

            <div className="app-footer">
              <p className="stats"><strong>{remaining}</strong> active tasks</p>
              {tasks.some((t) => t.done) && (
                <button className="clear-btn" onClick={clearDone}>
                  Clear completed
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}