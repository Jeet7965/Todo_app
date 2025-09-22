
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import AddTask from './components/AddTask'
import { UpdateTask } from './components/UpdateTask'
import { Singup } from './components/Singup'
import Login from './components/Login'

function App() {
   return (
    <>

      <Navbar></Navbar>
      <Routes>
        <Route path='' element={<Home/>} />
        <Route path='/add' element={<AddTask/>} />
        <Route path="/update/:id" element={<UpdateTask />} />
        <Route path="/singup" element={<Singup/>} />
        <Route path="/login" element={<Login/>} />
      </Routes>
    </>
  )
}

export default App
