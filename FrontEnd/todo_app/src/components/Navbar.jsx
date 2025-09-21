import React from 'react'
import '../Css/Navbar.css'

import { NavLink,Link } from 'react-router'
function Navbar() {
  return (
<nav>
    <div className='logo'>To Do App</div>
    <ul>
        <li><Link to='/'>List</Link></li>
        <li><Link to='/add'>Add task</Link></li>
    </ul>
</nav>
  )
}

export default Navbar