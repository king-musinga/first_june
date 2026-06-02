import React, { useState, useEffect } from 'react'
import axiosapi from '../api'
import { Plus, Edit, Trash2 } from 'lucide-react'

function Payment() {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingPayment, setEditingPayment] = useState(null)
  const [formData, setFormData] = useState({
    payment_id: '',
    paymentnumber: '',
    amountpaid: '',
    payementdate: ''
  })

  useEffect(() => {
    fetchPayments()
  }, [])

  const fetchPayments = async () => {
    try {
      const res = await axiosapi.get('/selectpayment')
      setPayments(res.data.data || [])
    } catch (error) {
      console.error('Error fetching payments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingPayment) {
        await axiosapi.put(`/updatepayment/${formData.payment_id}`, {
          amountpaid: formData.amountpaid,
          payementdate: formData.payementdate
        })
      } else {
        await axiosapi.post('/payment', formData)
      }
      fetchPayments()
      resetForm()
    } catch (error) {
      console.error('Error saving payment:', error)
      const msg = error?.response?.data?.error || error?.response?.data?.message || error.message || 'Error saving payment'
      alert(msg)
    }
  }

  const handleEdit = (payment) => {
    setEditingPayment(payment)
    setFormData({
      payment_id: payment.payment_id,
      paymentnumber: payment.paymentnumber,
      amountpaid: payment.amountpaid,
      payementdate: payment.payementdate
    })
    setShowForm(true)
  }

  const handleDelete = async (payment_id) => {
    if (window.confirm('Are you sure you want to delete this payment?')) {
      try {
        await axiosapi.delete(`/payment/${payment_id}`)
        fetchPayments()
      } catch (error) {
        console.error('Error deleting payment:', error)
        alert('Error deleting payment')
      }
    }
  }

  const resetForm = () => {
    setFormData({
      payment_id: '',
      paymentnumber: '',
      amountpaid: '',
      payementdate: ''
    })
    setEditingPayment(null)
    setShowForm(false)
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Payment Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <Plus size={20} />
          {showForm ? 'Cancel' : 'Add Payment'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">{editingPayment ? 'Edit Payment' : 'Add New Payment'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment ID</label>
                <input
                  type="text"
                  required
                  disabled={editingPayment}
                  value={formData.payment_id}
                  onChange={(e) => setFormData({...formData, payment_id: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Number</label>
                <input
                  type="text"
                  required
                  value={formData.paymentnumber}
                  onChange={(e) => setFormData({...formData, paymentnumber: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount Paid</label>
                <input
                  type="number"
                  required
                  value={formData.amountpaid}
                  onChange={(e) => setFormData({...formData, amountpaid: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Date</label>
                <input
                  type="date"
                  required
                  value={formData.payementdate}
                  onChange={(e) => setFormData({...formData, payementdate: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition">
                {editingPayment ? 'Update' : 'Save'}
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Number</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {payments.map((payment) => (
              <tr key={payment.payment_id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.payment_id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.paymentnumber}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">RWF {Number(payment.amountpaid).toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.payementdate}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <button onClick={() => handleEdit(payment)} className="text-blue-500 hover:text-blue-700 mr-3">
                    <Edit size={18} />
                  </button>
                  <button onClick={() => handleDelete(payment.payment_id)} className="text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {payments.length === 0 && (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No payments found</td>
              </tr>
            )}
          </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Payment
