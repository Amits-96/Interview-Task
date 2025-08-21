// Components/TaskList.js
import React from "react";
import "./TaskList.css";

export default function TaskList({ tasks, deleteTask, markAsCompleted }) {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p className="empty-msg">No tasks yet! 🎉</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task.id}
            className={`task-card ${task.status === "Completed" ? "completed" : ""}`}
          >
            <h3>{task.title}</h3>
            <small>Due: {task.dueDate}</small>
            {task.completion && (
              <small>  Completed on: {task.completion} ({task.remark})</small>
            )}
            <p>{task.description}</p>

            <div className="task-actions">
              {task.status !== "Completed" && (
                <button className="complete" onClick={() => markAsCompleted(task.id)}>
                   Complete
                </button>
              )}
              <button className="delete" onClick={() => deleteTask(task.id)}>
                 Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
