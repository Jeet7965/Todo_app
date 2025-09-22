import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import '../Css/Home.css'

function Home() {
    const [taskData, setTaskData] = useState([])

    const [selectedTask, setSelectedTask] = useState([])

    useEffect(() => {
        getListData();

    }, [])


    // async function getListData(params) {

    //      const response = await fetch("http://localhost:3200/task", {
    //          method: 'GET',
    //         credentials: 'include', // Ensure credentials are sent with the request
    //     });
    //      const  list = await response.json()
    //     console.log(list)

    //     if (list.success) {
    //         setTaskData(list.result)

    //     }
    // }

async function getListData() {
    try {
        const response = await fetch("http://localhost:3200/task", {
            credentials: 'include',  // Include credentials in the request
        });

        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }

        const list = await response.json();
        console.log(list);

        if (list.success) {
            setTaskData(list.result);
        } else {
            console.error('No success in response:', list);
        }
    } catch (error) {
        console.error('Error:', error);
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
                            <th>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <input type="checkbox" onChange={selectAll} />
                                    <button onClick={MultihandleDelete}>Delete</button>
                                </div>
                            </th>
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