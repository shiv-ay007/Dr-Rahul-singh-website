import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle } from 'lucide-react';

const AppointmentModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    date: '',
    timeSlot: '',
    appointmentType: '',
    symptoms: '',
    newPatient: 'yes',
    insuranceProvider: '',
    preferredDoctor: 'Dr. Rahul Singh',
    additionalNotes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Get current date in YYYY-MM-DD format for min date attribute
  const today = new Date().toISOString().split('T')[0];
  
  // Available time slots
  const morningSlots = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'];
  const afternoonSlots = ['12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM'];
  const eveningSlots = ['03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM'];
  
  const appointmentTypes = [
    'General Consultation',
    'Follow-up Visit',
    'Annual Check-up',
    'Vaccination',
    'Lab Test',
    'Specialist Referral',
    'Emergency'
  ];
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  const handleSubmit = () => {
    // Handle form submission logic here
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    
    // Reset after showing success message
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
      // Reset form data
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        date: '',
        timeSlot: '',
        appointmentType: '',
        symptoms: '',
        newPatient: 'yes',
        insuranceProvider: '',
        preferredDoctor: 'Dr. Rahul Singh',
        additionalNotes: ''
      });
      setStep(1);
    }, 3000);
  };
  
  const nextStep = () => {
    setStep(step + 1);
  };
  
  const prevStep = () => {
    setStep(step - 1);
  };
  
  // Close modal if Escape key is pressed
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);
  
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50 bg-opacity-50 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-xl max-h-[98vh] overflow-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-3 border-b border-gray-200 bg-blue-700 text-white rounded-t-lg">
          <h2 className="text-xl font-semibold flex items-center">
            <Calendar className="mr-2 h-6 w-6" />
            Book Appointment with Dr. Rahul Singh
          </h2>
          <button 
            onClick={onClose}
            className="text-white hover:bg-blue-800 rounded-full p-2 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        {/* Modal Body */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="bg-green-100 p-3 rounded-full mb-4">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-green-700 mb-2">Appointment Requested!</h3>
              <p className="text-gray-600 mb-6 max-w-md">
                Thank you for scheduling an appointment. We'll confirm your appointment shortly via email and SMS.
              </p>
              <div className="bg-blue-50 rounded-lg p-4 w-full max-w-md">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{formData.date}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">{formData.timeSlot}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Doctor:</span>
                  <span className="font-medium">{formData.preferredDoctor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Appointment ID:</span>
                  <span className="font-medium">{Math.random().toString(36).substring(2, 10).toUpperCase()}</span>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Progress Steps */}
              <div className="mb-8">
                <div className="flex items-center justify-between">
                  <div 
                    className={`flex items-center justify-center w-10 h-10 rounded-full ${
                      step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    1
                  </div>
                  <div className={`flex-1 h-1 mx-2 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                  <div 
                    className={`flex items-center justify-center w-10 h-10 rounded-full ${
                      step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    2
                  </div>
                  <div className={`flex-1 h-1 mx-2 ${step >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                  <div 
                    className={`flex items-center justify-center w-10 h-10 rounded-full ${
                      step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    3
                  </div>
                </div>
                <div className="flex justify-between mt-2 text-sm">
                  <span className={step >= 1 ? 'text-blue-600 font-medium' : 'text-gray-500'}>Personal Info</span>
                  <span className={step >= 2 ? 'text-blue-600 font-medium' : 'text-gray-500'}>Date & Time</span>
                  <span className={step >= 3 ? 'text-blue-600 font-medium' : 'text-gray-500'}>Medical Info</span>
                </div>
              </div>
              
              {/* Step 1: Personal Information */}
              {step === 1 && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Personal Information</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        <span className="flex items-center">
                          <User className="mr-2 h-4 w-4" />
                          Full Name*
                        </span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        <span className="flex items-center">
                          <Phone className="mr-2 h-4 w-4" />
                          Phone Number*
                        </span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        <span className="flex items-center">
                          <Mail className="mr-2 h-4 w-4" />
                          Email Address*
                        </span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        placeholder="Enter your email address"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Are you a new patient?</label>
                      <div className="flex space-x-4">
                        <label className="inline-flex items-center">
                          <input
                            type="radio"
                            name="newPatient"
                            value="yes"
                            checked={formData.newPatient === 'yes'}
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-600"
                          />
                          <span className="ml-2">Yes</span>
                        </label>
                        <label className="inline-flex items-center">
                          <input
                            type="radio"
                            name="newPatient"
                            value="no"
                            checked={formData.newPatient === 'no'}
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-600"
                          />
                          <span className="ml-2">No</span>
                        </label>
                      </div>
                    </div>
                    
                   
                  </div>
                </div>
              )}
              
              {/* Step 2: Appointment Date and Time */}
              {step === 2 && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Select Date & Time</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        <span className="flex items-center">
                          <Calendar className="mr-2 h-4 w-4" />
                          Preferred Date*
                        </span>
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        min={today}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        <span className="flex items-center">
                          <Clock className="mr-2 h-4 w-4" />
                          Preferred Time Slot*
                        </span>
                      </label>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-sm font-medium text-gray-600 mb-2">Morning</h4>
                          <div className="grid grid-cols-3 gap-2">
                            {morningSlots.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                className={`py-2 px-2 text-sm rounded-md border ${
                                  formData.timeSlot === slot 
                                    ? 'bg-blue-600 text-white border-blue-600' 
                                    : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50'
                                }`}
                                onClick={() => setFormData({...formData, timeSlot: slot})}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-medium text-gray-600 mb-2">Afternoon</h4>
                          <div className="grid grid-cols-3 gap-2">
                            {afternoonSlots.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                className={`py-2 px-2 text-sm rounded-md border ${
                                  formData.timeSlot === slot 
                                    ? 'bg-blue-600 text-white border-blue-600' 
                                    : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50'
                                }`}
                                onClick={() => setFormData({...formData, timeSlot: slot})}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-medium text-gray-600 mb-2">Evening</h4>
                          <div className="grid grid-cols-3 gap-2">
                            {eveningSlots.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                className={`py-2 px-2 text-sm rounded-md border ${
                                  formData.timeSlot === slot 
                                    ? 'bg-blue-600 text-white border-blue-600' 
                                    : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50'
                                }`}
                                onClick={() => setFormData({...formData, timeSlot: slot})}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Step 3: Medical Information */}
              {step === 3 && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Medical Information</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Appointment Type*</label>
                      <select
                        name="appointmentType"
                        value={formData.appointmentType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        required
                      >
                        <option value="">Select appointment type</option>
                        {appointmentTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        <span className="flex items-center">
                          <MessageSquare className="mr-2 h-4 w-4" />
                          Symptoms or Concerns
                        </span>
                      </label>
                      <textarea
                        name="symptoms"
                        value={formData.symptoms}
                        onChange={handleChange}
                        rows="3"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        placeholder="Please describe your symptoms or health concerns..."
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Additional Notes (Optional)</label>
                      <textarea
                        name="additionalNotes"
                        value={formData.additionalNotes}
                        onChange={handleChange}
                        rows="2"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        placeholder="Any additional information you'd like to provide..."
                      />
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium text-blue-800 mb-2">Appointment Summary</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="text-gray-600">Name:</div>
                        <div className="font-medium">{formData.fullName || '-'}</div>
                        
                        <div className="text-gray-600">Date:</div>
                        <div className="font-medium">{formData.date || '-'}</div>
                        
                        <div className="text-gray-600">Time:</div>
                        <div className="font-medium">{formData.timeSlot || '-'}</div>
                        
                        <div className="text-gray-600">Doctor:</div>
                        <div className="font-medium">{formData.preferredDoctor}</div>
                        
                        <div className="text-gray-600">Type:</div>
                        <div className="font-medium">{formData.appointmentType || '-'}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Form Navigation */}
              <div className="flex justify-between mt-8 border-t border-gray-200 pt-4">
                {step > 1 ? (
                  <button
                    onClick={prevStep}
                    className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Back
                  </button>
                ) : (
                  <button
                    onClick={onClose}
                    className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                )}
                
                {step < 3 ? (
                  <button
                    onClick={nextStep}
                    className="px-6 py-2 bg-blue-600 border border-blue-600 rounded-md text-white hover:bg-blue-700 transition-colors"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    className="px-6 py-2 bg-blue-600 border border-blue-600 rounded-md text-white hover:bg-blue-700 transition-colors"
                  >
                    Book Appointment
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentModal