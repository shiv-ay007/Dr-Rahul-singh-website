import React, { useEffect, useState } from 'react';
import { Star, Heart, ThumbsUp, CheckCircle, Send, User } from 'lucide-react';
import Breadcrumb from '../component/Breadcrumb';
import feedbackHeroImg from '../assets/gallery/img7.jpg';

const FeedbackPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    rating: 5,
    treatmentType: '',
    visitDate: '',
    message: '',
  });
  
  const [submitted, setSubmitted] = useState(false);
  
  const handleChange = (e) => {
    const value = e.target.name === 'rating' ? parseInt(e.target.value) : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
  };
  
  const handleSubmit = () => {
    // Form submission logic would go here
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: '',
        email: '',
        rating: 5,
        treatmentType: '',
        visitDate: '',
        message: '',
      });
    }, 3000);
  };
  
  // Sample recent feedback data
  const recentFeedback = [
    {
      id: 1,
      name: "Priya Sharma",
      rating: 5,
      date: "April 25, 2025",
      comment: "Dr. Singh is extremely professional and caring. He took time to explain my condition and treatment options thoroughly. The clinic is modern and well-maintained. Highly recommend!"
    },
    {
      id: 2,
      name: "Raj Malhotra",
      rating: 5,
      date: "April 18, 2025",
      comment: "I've been seeing Dr. Singh for over a year now, and I'm very satisfied with the care I've received. He's knowledgeable, patient, and genuinely cares about his patients' wellbeing."
    },
    {
      id: 3,
      name: "Anita Patel",
      rating: 4,
      date: "April 10, 2025",
      comment: "The staff is friendly and the waiting time is minimal. Dr. Singh provided me with detailed information about my condition and answered all my questions patiently."
    },
    {
      id: 4,
      name: "Vikram Mehta",
      rating: 5,
      date: "April 5, 2025",
      comment: "Excellent doctor who takes time to listen to patients. The clinic is clean and modern with all the latest equipment. Dr. Singh explained everything in detail and made me feel at ease."
    }
  ];
  
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star 
          key={i} 
          className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
        />
      );
    }
    return stars;
  };



    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <>
    <Breadcrumb
        title="Patient Feedback"
        bgImage={feedbackHeroImg}
        bgPosition="center 25%"
        items={[
          { label: "Home", link: "/" },
          { label: `Feedback`, link: `/feedback` },
        ]}
      />
  
    <div className="bg-gray-50 min-h-screen">
    
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Feedback Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-blue-800 mb-6">Recent Patient Feedback</h2>
              
              <div className="space-y-6">
                {recentFeedback.map((feedback) => (
                  <div key={feedback.id} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <div className="bg-blue-100 p-2 rounded-full mr-3">
                          <User className="text-blue-700 h-5 w-5" />
                        </div>
                        <span className="font-medium text-gray-800">{feedback.name}</span>
                      </div>
                      <span className="text-sm text-gray-500">{feedback.date}</span>
                    </div>
                    
                    <div className="flex mb-2">
                      {renderStars(feedback.rating)}
                    </div>
                    
                    <p className="text-gray-600">{feedback.comment}</p>
                    
                    <div className="mt-3 flex items-center">
                      <div className="flex items-center text-blue-600 mr-4">
                        <ThumbsUp className="w-4 h-4 mr-1" />
                        <span className="text-sm">Helpful</span>
                      </div>
                      <div className="flex items-center text-blue-600">
                        <Heart className="w-4 h-4 mr-1" />
                        <span className="text-sm">Thank</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <button className="text-blue-600 font-medium hover:text-blue-800 transition-colors">
                  View All Feedback
                </button>
              </div>
            </div>
            
            
          </div>
          
          {/* Feedback Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-blue-800 mb-6">Share Your Experience</h2>
              
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 flex items-center">
                  <CheckCircle className="text-green-500 h-8 w-8 mr-4" />
                  <div>
                    <h3 className="font-semibold text-green-800 text-lg">Thank you for your feedback!</h3>
                    <p className="text-green-700">We appreciate you taking the time to share your experience with us.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Your Rating *</label>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormData({...formData, rating: star})}
                          className="focus:outline-none"
                        >
                          <Star 
                            className={`w-8 h-8 ${star <= formData.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Treatment Type</label>
                      <select
                        name="treatmentType"
                        value={formData.treatmentType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      >
                        <option value="">Select treatment type</option>
                        <option value="consultation">General Consultation</option>
                        <option value="checkup">Regular Check-up</option>
                        <option value="emergency">Emergency Care</option>
                        <option value="followup">Follow-up Visit</option>
                        <option value="procedure">Medical Procedure</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Visit Date</label>
                      <input
                        type="date"
                        name="visitDate"
                        value={formData.visitDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Your Experience *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      placeholder="Please share your experience with Dr. Rahul Singh and our clinic..."
                    ></textarea>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="publish"
                      className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    />
                    <label htmlFor="publish" className="ml-2 block text-gray-700">
                      I agree to have my feedback published on the website
                    </label>
                  </div>
                  
                  <button
                    onClick={handleSubmit}
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    Submit Feedback
                  </button>
                </div>
              )}
            </div>
            
            {/* Feedback Guidelines */}
            <div className="bg-white rounded-lg shadow-md p-6 mt-6">
              <h3 className="font-semibold text-blue-800 mb-4">Feedback Guidelines</h3>
              
              <div className="space-y-4 text-gray-600">
                <p>
                  We value your honest feedback as it helps us improve our services. When sharing your experience, please consider the following guidelines:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-3 mt-1">
                      <CheckCircle className="text-blue-700 h-4 w-4" />
                    </div>
                    <p className="text-sm">Be specific about your experience, including what went well and areas for improvement.</p>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-3 mt-1">
                      <CheckCircle className="text-blue-700 h-4 w-4" />
                    </div>
                    <p className="text-sm">Focus on your personal experience rather than sharing medical details.</p>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-3 mt-1">
                      <CheckCircle className="text-blue-700 h-4 w-4" />
                    </div>
                    <p className="text-sm">Maintain respectful language and constructive criticism if applicable.</p>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-3 mt-1">
                      <CheckCircle className="text-blue-700 h-4 w-4" />
                    </div>
                    <p className="text-sm">Your feedback may be published but your personal information will remain confidential.</p>
                  </div>
                </div>
                
                <p className="text-sm italic mt-4">
                  Note: For urgent medical concerns or complaints, please contact our office directly at +91 98765 43210.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
     
    </div>
      </>
  );
};

export default FeedbackPage;