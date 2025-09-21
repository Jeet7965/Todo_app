import React, { useState } from "react";
import "../Css/Addtask.css";

function AddTask() {
  const [taskData, setTaskData] = useState({ title: "", description: "" });

  const HandleaddTask = async () => {
    if (!taskData.title.trim()) {
      alert("Task title cannot be empty");
      return;
    }

    try {
      const response = await fetch("http://localhost:3200/add-task", {
        method: "POST",
        body: JSON.stringify(taskData),
        headers: { "Content-Type": "application/json" },
      });

      const result = await response.json();

      if (result.success) {
        alert("Task updated successfully!");
        setTaskData({ title: "", description: "" }); 
        
      } else {
        console.error(" Task not added:", result.message);
      }
    } catch (err) {
      console.error(" Error:", err.message);
    }
  };

  return (
    <div className="container">
      <h1>Add New Task</h1>
      <div className="container-box">
        <div className="form">
          <label htmlFor="title">Title:</label>
          <input
            value={taskData.title}
            onChange={(e) => setTaskData({ ...taskData, title: e.target.value })}
            type="text"
            name="title"
            placeholder="Enter task title"
          />

          <label htmlFor="des">Description:</label>
          <textarea
            value={taskData.description}
            onChange={(e) =>
              setTaskData({ ...taskData, description: e.target.value })
            }
            name="description"
            placeholder="Enter task description"
          ></textarea>

          <button onClick={HandleaddTask}>Add Task</button>
        </div>
      </div>
    </div>
  );
}

export default AddTask;
