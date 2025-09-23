
import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import '../Css/Addtask.css'
import { useState } from 'react'

export  const Singup = () => {

    const [UserData, setUserData] = useState(" ")


 const navigate =useNavigate()

    useEffect(() => {
        if (localStorage.getItem('login')) {
            navigate('/')
        }
    })
    const handldeSinup = async () => {
        // console.log(UserData)
         const existingToken = document.cookie
        .split('; ')
        .find(row => row.startsWith('token='));

    if (existingToken) {
        alert("You are already logged in!");
        return;
    }

        const response = await fetch('http://localhost:3200/sinup', {
            method: "POST",
            body: JSON.stringify(UserData),
            headers: { "Content-Type": "application/json" },
        })
        const result = await response.json();


        if (result.success) {

            document.cookie = "token = " + result.token
            console.log(result)
            localStorage.setItem('login', UserData.email)
            navigate('/')


        } else {
            console.error(" Task not added:", result.message);
        }

    }

    return (
        <>

            <div className="container">
                <h1>Sing Up</h1>
                <div className="container-box">
                    <div className="form">
                        <label htmlFor="title">Name:</label>
                        <input
                            onChange={(e) => setUserData({ ...UserData, name: e.target.value })}
                            name='name'
                            type="text"
                            placeholder="Enter name"
                        />

                        <label htmlFor="email">Email:</label>
                        <input
                            onChange={(e) => setUserData({ ...UserData, email: e.target.value })}
                            name='email'
                            type="text"
                            placeholder="Enter email address"
                        />

                        <label htmlFor="password">Password:</label>
                        <input
                            onChange={(e) => setUserData({ ...UserData, password: e.target.value })}
                            name='password'
                            type="password"
                            placeholder="Enter password "
                        />

                        <button onClick={handldeSinup} >
                            Singup
                        </button>
                        <br />
                        <p>if you are already login then ! <Link to='/login'>Login</Link></p>
                    </div>
                </div>
            </div>

        </>
    )
}