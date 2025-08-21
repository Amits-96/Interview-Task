
import React, { useState } from "react";
import "./TaskForm.css"; 

export default function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [description, setDescription] = useState("");
const [error, setError] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError(" Task title is required.");
      return;
    }
    if (!dueDate) {
      setError(" Due date is required.");
      return;
    }

    setError(""); 
    addTask({ title, dueDate, description });

    setTitle("");
    setDueDate("");
    setDescription("");
  };
  return (
    <form className="task-form" onSubmit={handleSubmit}>
     {error && <p className="error-message">{error}</p>}
      <input
        type="text"
        placeholder="Enter task title...!"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <textarea
        placeholder="Task description (optional)...!"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit"> Add Task</button>
    </form>
  );
}