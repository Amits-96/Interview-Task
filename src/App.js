
import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { format } from "date-fns";
import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";
import "./App.css";
export default function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: uuidv4(), status: "Pending", remark: ""}]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const markAsCompleted = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: "Completed",
              completion: format(new Date(), "yyyy-MM-dd"),
              remark: getRemark(task.dueDate),
            }
          : task
      )
    );
  };

  const getRemark = (dueDate) => {
  const today = new Date();
  const due = new Date(dueDate);

  const todayStr = format(today, "yyyy-MM-dd");
  const dueStr = format(due, "yyyy-MM-dd");

  if (todayStr === dueStr) return "On time";
  if (todayStr > dueStr) return "After time";
  if (todayStr < dueStr) return "Before time";
};

  return (
    <div className="App">
      <h1> Task Manager</h1>
      <TaskForm addTask={addTask} />
      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        markAsCompleted={markAsCompleted}
      />
    </div>
  );
}

