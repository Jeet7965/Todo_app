import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import '../Css/Home.css'

function Home() {
    const [taskData, setTaskData] = useState([])

    const [selectedTask, setSelectedTask] = useState([])

    useEffect(() => {

        getListData();

    }, [])


    async function getListData(params) {

        let list = await fetch("http://localhost:3200/task");
        list = await list.json()
        console.log(list)

        if (list.success) {
            setTaskData(list.result)

        }
    }


    async function handleDelete(_id) {
        let list = await fetch(`http://localhost:3200/task-delete/${_id}`, {
            method: 'delete'
        });
        const data = await list.text();
        if (data.success) {
            setTaskData(taskData.filter((task) => {
                task._id !== _id

            }))
         
            fetchTasks();

        }

    }


    async function MultihandleDelete() {
        let list = await fetch(`http://localhost:3200/task-deletemultiple`, {
            method: 'delete',
            body: JSON.stringify(selectedTask),
            headers: {
                'Content-Type': 'Application/Json'
            }
        });
        const data = await list.text();
        if (data.success) {
            getListData()
            

        }

    }


    const selectAll = (event) => {

        if (event.target.checked) {
            let items = taskData.map((item) => item._id)
            setSelectedTask(items)
        }
        else {
            setSelectedTask([])
        }
    }


    const SelectSingleItem = (id) => {

        console.log(id)

        if (selectedTask.includes(id)) {
            let items = selectedTask.filter((item) => item != id)
            setSelectedTask(items)
        }
        else {
            setSelectedTask(id, ...selectedTask)
        }
    }


    return (
        <>
            <div className="home-container">
                <h1 className="title">All Tasks</h1>
                <table className="task">
                    <thead>
                        <tr>
                            <tr rowSpan={2} >
                                <th><input type="checkbox" onChange={selectAll} name="" /> </th>
                                <th ><button onClick={MultihandleDelete} >Delete</button></th>
                            </tr>
                            <th>S.No</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th colSpan={2}>Operations</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            taskData && taskData.map((item, index) => (
                                <tr key={index}>
                                    <td > <input type="checkbox" onChange={() => SelectSingleItem(item._id)} checked={selectedTask.includes(item._id)} /></td>
                                    <td>{index + 1}</td>
                                    <td>{item.title}</td>
                                    <td>{item.description}</td>
                                    <td><button onClick={() => { handleDelete(item._id) }}>Delete</button></td>
                                    <td>
                                        <Link to={`/update/${item._id}`}>Update</Link>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default Home