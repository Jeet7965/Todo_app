import React, { useState } from 'react'
import '../Css/Addtask.css'
import { useEffect } from 'react';


function AddTask() {

    const [taskData, setTaskData] = useState({ title: "", description: "" });

    const HandleaddTask = async() => {

        const response = await fetch("http://localhost:3200/add-task",{
            method:'Post',
            body:JSON.stringify(taskData),
            credentials:"include",
            headers:{
                'Content-Type':'Application/Json'
            }
        })
       const result= await response.json();
        if (result.success) {
            alert(" New  Task Added successfully!");
            setTaskData({ title: "", description: "" })
            
        }else{
            alert("Try after some time")
        }
    }


    return (
        <>

            <div className='container'>
                <h1>Add New Task</h1>
                <div className='container-box'>
                    {/* <form action="/add-task" method="post"> */}
                    <div className='form'>
                        <label htmlFor="title">Title:</label>

                        <input  value={taskData.title}  onChange={(e) => setTaskData({...taskData, title: e.target.value })} type="text" name='title' placeholder='Enter task title' />


                        <label htmlFor="des">Description:</label>
                        <textarea   value={taskData.description} name="description" onChange={(e) => setTaskData({ ...taskData, description: e.target.value })}  placeholder='Enter task descrption'> </textarea>



                        <button onClick={HandleaddTask}>Add Task</button>
                    </div>
                    {/* </form> */}
                </div>
            </div>

        </>
    )
}

export default AddTask