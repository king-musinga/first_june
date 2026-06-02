import React, { useState, useEffect } from 'react'
import axiosapi from '../api'
import { useNavigate } from 'react-router-dom'
import { Users, CreditCard, Wrench, FileText, TrendingUp } from 'lucide-react'

function Dashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    services: 0,
    students: 0,
    payments: 0,
    serviceRecords: 0,
    totalRevenue: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const check = async () => {
      try {
        await axiosapi.get('/me')
        fetchStats()
      } catch (err) {
        // not authenticated -> redirect to login
        navigate('/')
      }
    }
    check()
  }, [])

  const fetchStats = async () => {
    try {
      const [servicesRes, studentsRes, paymentsRes, recordsRes] = await Promise.all([
        axiosapi.get('/selectservice'),
        axiosapi.get('/selectstudent'),
        axiosapi.get('/selectpayment'),
        axiosapi.get('/selectservicerecord')
      ])

      const totalRevenue = paymentsRes.data.data?.reduce((sum, payment) => sum + (parseFloat(payment.amountpaid) || 0), 0) || 0

      setStats({
        services: servicesRes.data.data?.length || 0,
        students: studentsRes.data.data?.length || 0,
        payments: paymentsRes.data.data?.length || 0,
        serviceRecords: recordsRes.data.data?.length || 0,
        totalRevenue: totalRevenue
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Services</p>
              <p className="text-3xl font-bold text-gray-800">{stats.services}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Wrench className="text-blue-500" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Students</p>
              <p className="text-3xl font-bold text-gray-800">{stats.students}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <Users className="text-green-500" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Payments</p>
              <p className="text-3xl font-bold text-gray-800">{stats.payments}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <CreditCard className="text-purple-500" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Service Records</p>
              <p className="text-3xl font-bold text-gray-800">{stats.serviceRecords}</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full">
              <FileText className="text-orange-500" size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Total Revenue</h2>
          <div className="bg-green-100 p-3 rounded-full">
            <TrendingUp className="text-green-500" size={24} />
          </div>
        </div>
        <p className="text-4xl font-bold text-green-600">RWF {Math.round(stats.totalRevenue).toLocaleString()}</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button onClick={() => navigate('/Services')} className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg transition font-medium">
            Add Service
          </button>
          <button onClick={() => navigate('/Student')} className="bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg transition font-medium">
            Add Student
          </button>
          <button onClick={() => navigate('/Payment')} className="bg-purple-500 hover:bg-purple-600 text-white py-3 px-4 rounded-lg transition font-medium">
            Record Payment
          </button>
          <button onClick={() => navigate('/ServiceRecord')} className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-lg transition font-medium">
            New Record
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
