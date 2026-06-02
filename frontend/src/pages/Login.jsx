import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosapi from '../api'
import { Link } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  useEffect(() => {
    const user = localStorage.getItem('user')
    if (user) {
      navigate('/Dashboard')
    }
  }, [navigate])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    // client-side validations
    const { email, password } = formData
    const emailRegex = /^\S+@\S+\.\S+$/
    if (!email || !password) return alert('Email and password are required')
    if (!emailRegex.test(email)) return alert('Enter a valid email')
    if (password.length < 6) return alert('Password must be at least 6 characters')

    try {
      const result = await axiosapi.post("/login", formData)
      if (result.data.success) {
        localStorage.setItem("user", JSON.stringify(result.data.user))
        navigate("/Dashboard")
      } else {
        alert(result.data.message || 'Login failed')
      }
    } catch (error) {
      console.log(error)
      const msg = error?.response?.data?.message || error.message || 'login failed'
      alert(msg)
    }
  }

  return (
    <div className='flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-300 via-indigo-800 to-purple-700 p-3'>
      <div className='bg-white/20 backdrop-blur-lg border border-white/30 w-full max-w-md p-8 rounded-3xl shadow-2xl'>
        <h1 className='text-2xl font-bold text-center text-purple-300 mb-6'>KASS</h1>
        <form className='space-y-4' onSubmit={handleLogin}>
          <input
            type="email"
            name='email'
            placeholder='Email'
            className='w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500'
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name='password'
            placeholder='Password'
            className='w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500'
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button
            type='submit'
            className='w-full text-xl font-semibold shadow-2xl border border-white rounded-lg bg-gradient-to-br from-blue-300 via-blue-200 to-cyan-200 cursor-pointer text-white py-3'
          >
            Login
          </button>
          <div className='text-center mt-3 text-sm'>
            Don't have an account? <Link to="/register" className='text-blue-200 underline'>Register</Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
