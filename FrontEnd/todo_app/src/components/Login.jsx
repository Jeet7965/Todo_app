import React, { useEffect } from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

export default function Login() {
    const [UserData, setUserData] = useState('')

    const navigate = useNavigate();
useEffect(()=>{
if (localStorage.getItem('login')) {
     navigate('/')
}

})

    const handldeLogin = async () => {
        console.log(UserData)
        const response = await fetch('http://localhost:3200/login', {
            method: "POST",
            body: JSON.stringify(UserData),
            headers: { "Content-Type": "application/json" },
        })
        const result = await response.json();

        if (result.success) {

            console.log(result)
            document.cookie = " token =" + result.token
            localStorage.setItem('login', UserData.email)
            navigate('/')
        } else {
            alert("try after sometime ")
        }
    }

    return (
        <div className="container">
            <h1>Log In</h1>
            <div className="container-box">
                <div className="form">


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

                    <button onClick={handldeLogin} >
                        LogIn
                    </button>
                    <br />
                    <p>if you are not login then ! <Link to='/singup'>Sing Up</Link></p>
                </div>
            </div>
        </div>
    )
}
