
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import AddTask from './components/AddTask'
import { UpdateTask } from './components/UpdateTask'
import { Singup } from './components/Singup'
import Login from './components/Login'
import Protect from './components/Protected'

function App() {
   return (
    <>

      <Navbar></Navbar>
      <Routes>
        <Route path='' element={<Protect><Home/></Protect>} />
        <Route path='/add' element={<Protect><AddTask/></Protect>} />
        <Route path="/update/:id" element={<Protect><UpdateTask /></Protect>} />
        <Route path="/singup" element={<Singup/>} />
        <Route path="/login" element={<Login/>} />
      </Routes>
    </>
  )
}

export default App
