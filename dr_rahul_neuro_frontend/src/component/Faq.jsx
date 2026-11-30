import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp, User, MapPin, Calendar, Award, Brain, Stethoscope, Clock, Shield, Star, Users, HeartHandshake } from 'lucide-react';

const DrRahulSinghFAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(null);
  const navigate = useNavigate();

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "What types of neurological conditions does Dr. Rahul Singh specialize in?",
      answer: "Dr. Rahul Singh specializes in a wide range of neurological and neurosurgical conditions including brain tumors, spinal disorders, traumatic brain injuries, epilepsy surgery, cerebrovascular diseases, movement disorders, and pediatric neurosurgery.",
      icon: <Brain className="w-5 h-5 text-blue-600" />
    },
    {
      question: "Why should I choose Dr. Rahul Singh for neurosurgery in Lucknow?",
      answer: "Dr. Rahul Singh is one of Lucknow's most experienced neurosurgeons with over 15 years of expertise. He combines advanced surgical techniques with a patient-centered approach, ensuring the highest quality care.",
      icon: <Award className="w-5 h-5 text-blue-600" />
    },
    {
      question: "What is minimally invasive neurosurgery and how does it benefit patients?",
      answer: "Minimally invasive neurosurgery involves performing complex operations through smaller incisions. Benefits include reduced pain, shorter hospital stays, faster recovery times, and minimal scarring.",
      icon: <Stethoscope className="w-5 h-5 text-blue-600" />
    },
    {
      question: "How can I book an appointment with Dr. Rahul Singh?",
      answer: "You can book an appointment by calling his clinic directly, visiting the hospital in person, or using the online appointment booking system. Emergency appointments can be arranged when needed.",
      icon: <Calendar className="w-5 h-5 text-blue-600" />
    },
    {
      question: "Does Dr. Singh provide second opinions for neurological cases?",
      answer: "Yes, Dr. Rahul Singh offers comprehensive second opinion consultations for complex neurological cases. He reviews medical records, imaging studies, and previous treatment plans.",
      icon: <Shield className="w-5 h-5 text-blue-600" />
    },
    {
      question: "What should I expect during my first consultation?",
      answer: "During your first consultation, Dr. Singh will conduct a thorough neurological examination, review your medical history, and explain your condition in detail with treatment options.",
      icon: <Clock className="w-5 h-5 text-blue-600" />
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="w-full mx-auto">
        {/* Header Section */}
        {/* <div className="text-center mb-16">
          <div className="relative inline-flex items-center justify-center w-28 h-28 mb-8">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full animate-pulse"></div>
            <div className="relative bg-white rounded-full p-6 shadow-xl">
              <User className="w-16 h-16 text-blue-600" />
            </div>
          </div>
          
          <h1 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent mb-6">
            Dr. Rahul Singh
          </h1>
          
          <div className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full mb-6 shadow-lg">
            <Star className="w-5 h-5 text-yellow-300 mr-2" />
            <span className="text-xl font-semibold text-white">Leading Neurosurgeon & Brain Specialist</span>
            <Star className="w-5 h-5 text-yellow-300 ml-2" />
          </div>
          
          <div className="flex items-center justify-center text-gray-600 mb-10">
            <MapPin className="w-6 h-6 mr-3 text-blue-600" />
            <span className="text-xl font-medium">Lucknow, Uttar Pradesh</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Award, label: "Experience", value: "15+ Years", color: "from-blue-500 to-blue-600" },
              { icon: Users, label: "Surgeries", value: "2500+", color: "from-green-500 to-green-600" },
              { icon: Brain, label: "Speciality", value: "Neurosurgery", color: "from-purple-500 to-purple-600" }
            ].map((item, index) => (
              <div key={index} className="relative group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl blur-xl"></div>
                <div className="relative bg-white p-8 rounded-2xl shadow-lg border border-gray-100 group-hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
                  <div className="flex items-center justify-center mb-4">
                    <div className={`p-4 bg-gradient-to-r ${item.color} rounded-full shadow-lg`}>
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mb-2 font-medium">{item.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div> */}

        {/* FAQ Section with Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - FAQ */}
          <div className="space-y-6">
            <div className="text-center lg:text-left mb-10">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent mb-4">
                Frequently Asked Questions
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full mx-auto lg:mx-0"></div>
              <p className="text-gray-600 mt-4 text-lg">
                Get answers to common questions about Dr. Singh's neurosurgical practice
              </p>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl transform scale-0 group-hover:scale-100 transition-transform duration-300 opacity-0 group-hover:opacity-100 blur-sm"></div>
                  
                  <div className="relative border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-blue-300 bg-white backdrop-blur-sm">
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between bg-gradient-to-r from-gray-50 to-white hover:from-blue-50 hover:to-indigo-50 transition-all duration-300"
                    >
                      <div className="flex items-center pr-4">
                        <div className="flex-shrink-0 mr-4 p-2.5 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-all duration-300 border border-gray-100">
                          {faq.icon}
                        </div>
                        <span className="text-base font-semibold text-gray-900 group-hover:text-blue-900 transition-colors duration-300">
                          {faq.question}
                        </span>
                      </div>
                      <div className="flex-shrink-0 p-2 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-all duration-300">
                        {openFAQ === index ? (
                          <ChevronUp className="w-5 h-5 text-blue-600 transform group-hover:scale-110 transition-transform duration-300" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-blue-600 transform group-hover:scale-110 transition-transform duration-300" />
                        )}
                      </div>
                    </button>
                    
                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      openFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="px-6 py-5 bg-gradient-to-r from-white to-gray-50 border-t border-gray-100">
                        <div className="pl-12">
                          <p className="text-gray-700 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Medical Illustration/Image */}
          <div className="relative">
            <div className="sticky top-8">
              {/* Medical SVG Illustration */}
              <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl p-8 shadow-2xl border border-blue-100">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 rounded-3xl"></div>
                
                {/* Brain and Medical Icons Illustration */}
                <div className="relative z-10 text-center space-y-8">
                  <div className="relative inline-block">
                    <div className="absolute inset-0 bg-blue-200 rounded-full animate-ping opacity-30"></div>
                    <div className="relative bg-white p-8 rounded-full shadow-xl border-4 border-blue-100">
                      <Brain className="w-24 h-24 text-blue-600" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6 max-w-xs mx-auto">
                    {[
                      { icon: Stethoscope, label: "Advanced Care" },
                      { icon: Shield, label: "Safe Procedures" },
                      { icon: HeartHandshake, label: "Patient First" },
                      { icon: Star, label: "Excellence" }
                    ].map((item, index) => (
                      <div key={index} className="text-center group cursor-pointer">
                        <div className="bg-white p-4 rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1 border border-gray-100">
                          <item.icon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                          <p className="text-sm font-medium text-gray-700">{item.label}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Why Choose Dr. Singh?</h3>
                    <div className="space-y-3 text-left">
                      {[
                        "15+ Years of Experience",
                        "2500+ Successful Surgeries",
                        "Latest Minimally Invasive Techniques",
                        "24/7 Emergency Care Available",
                        "State-of-the-art Facilities"
                      ].map((point, index) => (
                        <div key={index} className="flex items-center">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                          <span className="text-gray-700">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Contact CTA */}
        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-3xl transform rotate-1 opacity-90"></div>
          <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-3xl p-10 text-white shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 rounded-full transform translate-x-16 -translate-y-16"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white opacity-5 rounded-full transform -translate-x-8 translate-y-8"></div>
            
            <div className="relative z-10 text-center">
              <h3 className="text-4xl font-bold mb-6">
                Ready to Get Expert Neurosurgical Care?
              </h3>
              <p className="text-blue-100 mb-10 max-w-3xl mx-auto text-xl leading-relaxed">
                Book your consultation today and take the first step towards better neurological health. 
                Dr. Singh and his team are here to provide you with world-class treatment.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-10">
                <button 
                  onClick={() => navigate("/contact")}
                  className="group relative overflow-hidden bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer"
                >
                  <Calendar className="w-5 h-5 inline mr-2" />
                  <span className="relative z-10">Book Appointment</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-blue-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>
                <button 
                  onClick={() => navigate("/contact")}
                  className="group relative overflow-hidden border-2 border-white text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer"
                >
                  <Shield className="w-5 h-5 inline mr-2" />
                  <span className="relative z-10">Emergency Contact</span>
                  <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center pt-8 border-t border-blue-500">
                <div className="flex flex-col items-center">
                  <Clock className="w-8 h-8 mb-2 text-blue-200" />
                  <span className="text-blue-100 font-medium">24/7 Emergency Care</span>
                </div>
                <div className="flex flex-col items-center">
                  <Shield className="w-8 h-8 mb-2 text-blue-200" />
                  <span className="text-blue-100 font-medium">Advanced Technology</span>
                </div>
                <div className="flex flex-col items-center">
                  <Award className="w-8 h-8 mb-2 text-blue-200" />
                  <span className="text-blue-100 font-medium">Expert Neurosurgeon</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrRahulSinghFAQ;