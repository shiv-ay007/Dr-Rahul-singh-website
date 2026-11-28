import { useState } from 'react';
import { Calendar, FileText, Phone, User, X } from 'lucide-react';

export default function AppointmentModal2({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    concern: ''
  });
  const today = new Date().toISOString().split('T')[0];
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Appointment submitted:', formData);
    alert('Appointment request submitted!');
    setFormData({
      name: '',
      phone: '',
      date: '',
      concern: ''
    });
    onClose(); // Close the modal using parent handler
  };

  if (!isOpen) return null; // Only render modal if open

  return (
    <div className="fixed inset-0 bg-black/50  flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md relative">
        {/* Header */}
        <div className="bg-blue-100 p-4 rounded-t-lg border-b border-blue-200">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-blue-800">Book an Appointment</h2>
            <button onClick={onClose} className="text-blue-500 hover:text-blue-700">
              <X size={24} />
            </button>
          </div>
          <p className="text-blue-600 mt-1">Dr. Rahul Singh</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="flex items-center space-x-2 text-gray-700 mb-2">
              <User size={18} className="text-blue-500" />
              <span>Full Name</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="flex items-center space-x-2 text-gray-700 mb-2">
              <Phone size={18} className="text-blue-500" />
              <span>Phone Number</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full p-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Enter your phone number"
            />
          </div>

          <div>
            <label className="flex items-center space-x-2 text-gray-700 mb-2">
              <Calendar size={18} className="text-blue-500" />
              <span>Preferred Date & Time</span>
            </label>
            <input
              type="datetime-local"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={today}
              required
              className="w-full p-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          <div>
            <label className="flex items-center space-x-2 text-gray-700 mb-2">
              <FileText size={18} className="text-blue-500" />
              <span>Concern</span>
            </label>
            <textarea
              name="concern"
              value={formData.concern}
              onChange={handleChange}
              required
              rows="3"
              className="w-full p-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Briefly describe your medical concern"
            ></textarea>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="mr-2 px-4 py-2 border border-blue-300 text-blue-600 rounded-md hover:bg-blue-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Book Appointment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
