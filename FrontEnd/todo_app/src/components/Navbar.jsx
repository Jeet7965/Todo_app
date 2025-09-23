import React, { useState } from 'react'
import '../Css/Navbar.css'

import { NavLink, Link, Navigate, useNavigate } from 'react-router'
function Navbar() {

  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false);

  const [login, setLogin] = useState(localStorage.getItem('login'))


  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const LogOut = () => {
    localStorage.removeItem('login');
    setLogin(null)
    setTimeout(() => {

      navigate("/login");

    }, 0)
  }

  return (

    <nav>
      <div className='logo'>To Do App</div>
      <div
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "✖" : "☰"}
      </div>
      <ul className={isOpen ? "show" : ""} >
        {
          login ? <>
            <li><Link to='/' onClick={handleLinkClick}>List</Link></li>
            <li><Link to='/add' onClick={handleLinkClick}>Add task</Link></li>

            <li><Link onClick={LogOut} >Log Out</Link></li>

          </> : null

        }

      </ul>
    </nav>
  )
}

export default Navbar