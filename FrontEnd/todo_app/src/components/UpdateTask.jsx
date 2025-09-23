import { useParams, useNavigate } from "react-router";
import "../Css/Addtask.css";
import { useEffect, useState } from "react";

export const UpdateTask = () => {
    const [taskData, setTaskData] = useState({ title: "", description: "" });
    const { id } = useParams();
    const navigate = useNavigate()

    useEffect(() => {
        if (id) {
            fetchTask(id);
        }
    }, [id]);


    const fetchTask = async (_id) => {
        try {
            let task = await fetch(`http://localhost:3200/task-found/${_id}`, {
                credentials: "include"
            });
            task = await task.json();
            if (task.success) {
                setTaskData(task.result);
            }

            else {
                alert("try afetr some times..")
            }

        } catch (err) {
            console.error("Error fetching task:", err);
        }
    };

    const handleUpdate = async () => {
        console.log(taskData);
        const response = await fetch("http://localhost:3200/task-update/", {
            method: 'PUT',
            body: JSON.stringify(taskData),
            credentials:"include",
            headers: { 'Content-Type': 'application/json' }
        });
        const result = await response.json();
        if (result) {
            navigate('/')
            alert("Task updated successfully!");
        }
        else{
            alert("try afetr some times..")
        }

    };

    return (
        <div className="container">
            <h1>Update Task</h1>
            <div className="container-box">
                <div className="form">
                    <label htmlFor="title">Title:</label>
                    <input
                        value={taskData?.title || ""}
                        onChange={(e) => setTaskData({ ...taskData, title: e.target.value })}
                        type="text"
                        placeholder="Enter task title"
                    />

                    <label htmlFor="description">Description:</label>
                    <textarea
                        value={taskData?.description || ""}
                        onChange={(e) =>
                            setTaskData({ ...taskData, description: e.target.value })
                        }
                        placeholder="Enter task description"
                    ></textarea>

                    <button type="button" onClick={handleUpdate} >
                        Update Task
                    </button>
                </div>
            </div>
        </div>
    );
};
