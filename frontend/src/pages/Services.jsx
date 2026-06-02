import React, { useState, useEffect } from 'react'
import axiosapi from '../api'
import { Plus, Edit, Trash2 } from 'lucide-react'

function Services() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingService, setEditingService] = useState(null)
  const [formData, setFormData] = useState({
    services_id: '',
    servicecode: '',
    servicename: '',
    serviceprice: ''
  })

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const res = await axiosapi.get('/selectservice')
      setServices(res.data.data || [])
    } catch (error) {
      console.error('Error fetching services:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingService) {
        await axiosapi.put(`/updateservices/${formData.services_id}`, {
          servicename: formData.servicename,
          serviceprice: formData.serviceprice
        })
      } else {
        await axiosapi.post('/services', formData)
      }
      fetchServices()
      resetForm()
    } catch (error) {
        console.error('Error saving service:', error)
        const msg = error?.response?.data?.message || error?.response?.data?.error || error.message || 'Error saving service'
        alert(msg)
    }
  }

  const handleEdit = (service) => {
    setEditingService(service)
    setFormData({
      services_id: service.services_id,
      servicecode: service.servicecode,
      servicename: service.servicename,
      serviceprice: service.serviceprice
    })
    setShowForm(true)
  }

  const handleDelete = async (services_id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await axiosapi.delete(`/services/${services_id}`)
        fetchServices()
      } catch (error) {
          console.error('Error deleting service:', error)
          const msg = error?.response?.data?.message || error?.response?.data?.error || error.message || 'Error deleting service'
          alert(msg)
      }
    }
  }

  const resetForm = () => {
    setFormData({
      services_id: '',
      servicecode: '',
      servicename: '',
      serviceprice: ''
    })
    setEditingService(null)
    setShowForm(false)
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Services Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <Plus size={20} />
          {showForm ? 'Cancel' : 'Add Service'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">{editingService ? 'Edit Service' : 'Add New Service'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Service ID</label>
                <input
                  type="text"
                  required
                  disabled={editingService}
                  value={formData.services_id}
                  onChange={(e) => setFormData({...formData, services_id: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Service Code</label>
                <input
                  type="text"
                  required
                  value={formData.servicecode}
                  onChange={(e) => setFormData({...formData, servicecode: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Service Name</label>
                <input
                  type="text"
                  required
                  value={formData.servicename}
                  onChange={(e) => setFormData({...formData, servicename: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Service Price</label>
                <input
                  type="number"
                  required
                  value={formData.serviceprice}
                  onChange={(e) => setFormData({...formData, serviceprice: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition">
                {editingService ? 'Update' : 'Save'}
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {services.map((service) => (
              <tr key={service.services_id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{service.services_id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{service.servicecode}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{service.servicename}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">RWF {Number(service.serviceprice).toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <button onClick={() => handleEdit(service)} className="text-blue-500 hover:text-blue-700 mr-3">
                    <Edit size={18} />
                  </button>
                  <button onClick={() => handleDelete(service.services_id)} className="text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {services.length === 0 && (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No services found</td>
              </tr>
            )}
          </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Services
