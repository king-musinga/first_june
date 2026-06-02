import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Services from './pages/Services'
import Payment from './pages/Payment'
import Student from './pages/Student'
import ServiceRecord from './pages/ServiceRecord'
import Menu from './layout/Menu'

function Routerconfig() {
  return (
  <BrowserRouter>
  <Routes>
    
    <Route path='/' element={<Login/>}></Route>
    <Route path='/register' element={<Register/>}></Route>
    <Route path='' element={<Menu/>}>
    <Route path='/Dashboard' element={<Dashboard/>}></Route>
    <Route path='/Services' element={<Services/>}></Route>
    <Route path='/Payment' element={<Payment/>}></Route>
    <Route path='/Student' element={<Student/>}></Route>
    <Route path='/ServiceRecord' element={<ServiceRecord/>}></Route>
    </Route>
  </Routes>
  </BrowserRouter>
  )
}

export default Routerconfig
