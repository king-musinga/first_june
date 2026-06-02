import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosapi from '../api'

function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: '', password: '', confirm: '' })

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleRegister = async (e) => {
    e.preventDefault()
    const { email, password, confirm } = formData
    const emailRegex = /^\S+@\S+\.\S+$/
    if (!email || !password) return alert('All fields are required')
    if (!emailRegex.test(email)) return alert('Enter a valid email')
    if (password.length < 6) return alert('Password must be at least 6 characters')
    if (password !== confirm) return alert('Passwords do not match')

    try {
      const res = await axiosapi.post('/register', { email, password })
      if (res.data.success) {
        alert('Registered successfully. Please login.')
        navigate('/')
      } else {
        alert(res.data.message || 'Registration failed')
      }
    } catch (err) {
      const msg = err?.response?.data?.message || err.message || 'Registration failed'
      alert(msg)
    }
  }

  return (
    <div className='flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-300 via-indigo-800 to-purple-700 p-3'>
      <div className='bg-white/20 backdrop-blur-lg border border-white/30 w-full max-w-md p-8 rounded-3xl shadow-2xl'>
        <h1 className='text-2xl font-bold text-center text-purple-300 mb-6'>Register</h1>
        <form className='space-y-4' onSubmit={handleRegister}>
          <input name='email' value={formData.email} onChange={handleChange} placeholder='Email' className='w-full border border-gray-300 p-3 rounded-xl' required />
          <input name='password' value={formData.password} onChange={handleChange} type='password' placeholder='Password' className='w-full border border-gray-300 p-3 rounded-xl' required />
          <input name='confirm' value={formData.confirm} onChange={handleChange} type='password' placeholder='Confirm password' className='w-full border border-gray-300 p-3 rounded-xl' required />
          <button type='submit' className='w-full text-xl font-semibold shadow-2xl border border-white rounded-lg bg-gradient-to-br from-green-300 to-cyan-200 text-white py-3'>Register</button>
        </form>
      </div>
    </div>
  )
}

export default Register
