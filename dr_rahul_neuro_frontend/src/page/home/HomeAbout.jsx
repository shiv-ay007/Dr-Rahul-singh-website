import React from 'react';
import { CheckCircle, Phone, Award, Stethoscope } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutDoctor = () => {
  const primaryColor = '#13335b'; // Dark Blue
  const secondaryColor = '#3b628b'; // Light Blue

  const navigate=useNavigate()

  // Professional memberships
  const memberships = [
    "American Association of Neurological Surgeon (USA)",
    "Member of Neuroendoscopy Society of India",
    "Neurological Surgeons' Society of India"
  ];

  // Educational qualifications
  const education = [
    "MCh Neurosurgery from prestigious Institute of Medical Sciences – Banaras Hindu University, Varanasi, Uttar Pradesh",
    "MS General Surgery from King Georges' Medical University, Lucknow, Uttar Pradesh",
    "MBBS from Guwahati Medical College, Guwahati, Assam",
    "International fellow in American Association of Neurological Surgeon"
  ];

  return (
    <div className="w-full py-10 px-4 sm:px-6 lg:px-8 bg-gray-100">
      <div className="max-w-6xl mx-auto">
        {/* Main Content Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Left Side - Single Image */}
          <div className="w-full h-full min-h-[360px] sm:min-h-[420px] md:min-h-[460px]">
            <img
              src="https://www.drrahulneurosurgeon.com/Content/assets/images/img2.jpg"
              alt="Dr. Rahul Singh"
              className="w-full h-full object-cover rounded-2xl shadow-md"
            />
          </div>

          {/* Right Side - Content */}
          <div className="w-full flex flex-col justify-between py-1">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold mb-1.5 leading-tight" style={{ color: primaryColor }}>
                About Dr. Rahul Singh
              </h2>

              <h3 className="text-sm sm:text-base font-semibold mb-3" style={{ color: secondaryColor }}>
                Experienced Neurosurgeon in Lucknow
              </h3>

              <p className="text-gray-600 mb-2.5 text-xs sm:text-sm leading-relaxed">
                <span className="font-bold">Dr. Rahul Singh is an experienced neurosurgeon in Lucknow in the specialties of brain, spine and peripheral nerve surgeries.</span> He did his MCh Neurosurgery from prestigious Institute of Medical Sciences – Banaras Hindu University, Varanasi, Uttar Pradesh.
              </p>

              <p className="text-gray-600 mb-3 text-xs sm:text-sm leading-relaxed">
                MS General Surgery from King Georges' Medical University, Lucknow, Uttar Pradesh & MBBS from Guwahati Medical College, Guwahati, Assam. International fellow in American Association of Neurological Surgeon.
              </p>

              {/* Memberships */}
              <div className="mb-3.5">
                <h4 className="text-xs sm:text-sm font-bold mb-1.5" style={{ color: primaryColor }}>
                  He is a member of –
                </h4>
                <ul className="space-y-1 text-xs sm:text-sm">
                  {memberships.map((membership, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle size={16} style={{ color: primaryColor }} className="mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{membership}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Satisfaction Bar */}
              <div className="mb-4">
                <div className="flex justify-between mb-1 text-xs sm:text-sm">
                  <span className="font-bold text-gray-700">Patient Satisfaction</span>
                  <span className="font-bold" style={{ color: primaryColor }}>97%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="h-2 rounded-full" style={{ width: '97%', backgroundColor: primaryColor }}></div>
                </div>
              </div>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-1">
              <button
                className="px-5 py-2.5 text-white text-sm font-medium rounded-md shadow-md bg-gradient-to-r from-[#13335b] to-[#3b628b] hover:shadow-lg transition-all cursor-pointer"
                onClick={()=>navigate("/contact")}
              >
                BOOK APPOINTMENT
              </button>

              <div className="flex items-center cursor-pointer">
                <a href="tel:+918400136465" className="flex items-center cursor-pointer">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer" style={{ backgroundColor: secondaryColor }}>
                    <Phone size={18} className="text-white cursor-pointer" />
                  </div>
                  <div className="ml-3 cursor-pointer">
                    <p className="font-bold text-base cursor-pointer" style={{ color: primaryColor }}>
                      +91 8400136465
                    </p>
                    <p className="text-gray-600 text-xs cursor-pointer">Call for Consultation</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutDoctor;