import React, { useState, useEffect } from 'react'
import axiosapi from '../api'
import { Plus, Trash2 } from 'lucide-react'

function ServiceRecord() {
  const [records, setRecords] = useState([])
  const [services, setServices] = useState([])
  const [students, setStudents] = useState([])
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    servicerecord_id: '',
    recordnumber: '',
    servicedate: '',
    services_id: '',
    student_id: '',
    payment_id: ''
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [recordsRes, servicesRes, studentsRes, paymentsRes] = await Promise.all([
        axiosapi.get('/selectservicerecord'),
        axiosapi.get('/selectservice'),
        axiosapi.get('/selectstudent'),
        axiosapi.get('/selectpayment')
      ])
      setRecords(recordsRes.data.data || [])
      setServices(servicesRes.data.data || [])
      setStudents(studentsRes.data.data || [])
      setPayments(paymentsRes.data.data || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axiosapi.post('/servicerecord', formData)
      fetchData()
      resetForm()
    } catch (error) {
      console.error('Error saving service record:', error)
      alert('Error saving service record')
    }
  }

  const handleDelete = async (recordnumber) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await axiosapi.delete(`/servicerecord/${recordnumber}`)
        fetchData()
      } catch (error) {
        console.error('Error deleting record:', error)
        alert('Error deleting record')
      }
    }
  }

  const resetForm = () => {
    setFormData({
      servicerecord_id: '',
      recordnumber: '',
      servicedate: '',
      services_id: '',
      student_id: '',
      payment_id: ''
    })
    setShowForm(false)
  }

  const getServiceName = (servicesId) => {
    const service = services.find(s => s.services_id === servicesId)
    return service ? service.servicename : 'Unknown'
  }

  const getStudentName = (studentId) => {
    const student = students.find(s => s.student_id === studentId)
    return student ? student.studentname : 'Unknown'
  }

  const getPaymentAmount = (paymentId) => {
    const payment = payments.find(p => p.payment_id === paymentId)
    return payment ? `$${payment.amountpaid}` : 'Unknown'
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Service Records Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <Plus size={20} />
          {showForm ? 'Cancel' : 'Add Record'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">Add New Service Record</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Record ID</label>
                <input
                  type="text"
                  required
                  value={formData.servicerecord_id}
                  onChange={(e) => setFormData({...formData, servicerecord_id: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Record Number</label>
                <input
                  type="text"
                  required
                  value={formData.recordnumber}
                  onChange={(e) => setFormData({...formData, recordnumber: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Service Date</label>
                <input
                  type="date"
                  required
                  value={formData.servicedate}
                  onChange={(e) => setFormData({...formData, servicedate: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Service</label>
                <select
                  required
                  value={formData.services_id}
                  onChange={(e) => setFormData({...formData, services_id: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Service</option>
                  {services.map(service => (
                    <option key={service.services_id} value={service.services_id}>
                      {service.servicename} - ${service.serviceprice}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Student</label>
                <select
                  required
                  value={formData.student_id}
                  onChange={(e) => setFormData({...formData, student_id: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Student</option>
                  {students.map(student => (
                    <option key={student.student_id} value={student.student_id}>
                      {student.studentname} - {student.classes}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment</label>
                <select
                  required
                  value={formData.payment_id}
                  onChange={(e) => setFormData({...formData, payment_id: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Payment</option>
                  {payments.map(payment => (
                    <option key={payment.payment_id} value={payment.payment_id}>
                      {payment.paymentnumber} - ${payment.amountpaid}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition">
                Save
              </button>
              <button type="button" onClick={resetForm} className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Record Number</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {records.map((record) => (
              <tr key={record.servicerecord_id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.recordnumber}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.servicedate}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{getServiceName(record.services_id)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{getStudentName(record.student_id)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{getPaymentAmount(record.payment_id)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <button onClick={() => handleDelete(record.recordnumber)} className="text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {records.length === 0 && (
              <tr>
                <td colSpan="6" className="px-6 py-4 text-center text-gray-500">No service records found</td>
              </tr>
            )}
          </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ServiceRecord
