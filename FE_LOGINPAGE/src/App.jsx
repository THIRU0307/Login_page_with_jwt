import { } from 'react'
import Register from './Components/Register'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Components/Login'
import Home from './Components/Home'


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Register />} />
          <Route path="/login" element={<Login/>} />
          <Route path='/home' element={<Home/>}/>

        </Routes>


      </BrowserRouter>


    </>
  )
}

export default App
