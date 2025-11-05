
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Register from './pages/Register'
import Login from './pages/Login'
import Header from './Header'

function App() {
  

  return (
    <>
    <Header/>
   <Routes>
    <Route path ='/' element={<Register/>}/>
    <Route path ='login' element={<Login/>}/>
   </Routes>
    </>
  )
}

export default App
