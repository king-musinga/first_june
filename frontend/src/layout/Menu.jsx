import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import axiosapi from '../api'
import { CreditCard, LayoutDashboard, User, Wrench, FileText } from 'lucide-react'


function Menu() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await axiosapi.post('/logout')
    } catch (err) {
      console.error('Logout error', err)
    }
    localStorage.removeItem('user')
    navigate('/')
  }

  return (
    <div className='flex min-h-screen bg-white'>
      <div className='bg-gradient-to-br from-emerald-200 via-indigo-100 to-blue-200 w-64 flex-shrink-0'>
        <h1 className='text-xl font-bold p-5'>DASHBOARD</h1>
       <ul className='p-4 space-y-4 mb-4 text-xl'>
             <li>
              <Link to="/Dashboard" className='p-3 mb-3 flex items-center gap-2 hover:bg-white/30 rounded-lg transition'>
              <LayoutDashboard size={20}></LayoutDashboard>
              Dashboard</Link>
             </li>
            <li>
            <Link to="/Services" className='p-4 mb-3 flex items-center gap-2 hover:bg-white/30 rounded-lg transition'>
            <Wrench size={20}></Wrench>
             Services</Link>
            </li>
            <li>
            <Link to="/Student" className='p-4 mb-3 flex items-center gap-2 hover:bg-white/30 rounded-lg transition'>
            <User size={20}></User>
             Student</Link>
            </li>
            <li>
            <Link to="/Payment" className='p-4 mb-3 flex items-center gap-2 hover:bg-white/30 rounded-lg transition'>
            <CreditCard size={20}></CreditCard>
            Payment</Link>
            </li>
            <li>
            <Link to="/ServiceRecord" className='p-4 mb-3 flex items-center gap-2 hover:bg-white/30 rounded-lg transition'>
            <FileText size={20}></FileText>
            Service Records</Link>
            </li>
        </ul>
        <div className='mt-auto p-5 mb-6 text-center'>
          <button onClick={handleLogout} className='w-full text-lg font-semibold shadow-2xl border border-white rounded-lg bg-gradient-to-br from-blue-300 via-blue-200 to-cyan-200 cursor-pointer text-white py-2'>logout</button>
        </div>
        </div>
        <div className='flex-1 p-6 bg-gray-50'>
          <Outlet />
        </div>
      </div>
  )
}

export default Menu
