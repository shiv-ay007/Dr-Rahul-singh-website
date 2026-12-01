import React from 'react';
import { CheckCircle, Phone, Award, Stethoscope } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutDoctor = () => {
  const primaryColor = '#0f172a'; // Slate 900
  const secondaryColor = '#0d9488'; // Teal 600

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
    <div className="w-full py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-minimal-mesh relative overflow-hidden">
      {/* Ambient soft mint background accents */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-teal-100/35 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main Content Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Left Side - Single Image */}
          <div className="w-full h-full min-h-[380px] sm:min-h-[440px] md:min-h-[480px]">
            <img
              src="https://www.drrahulneurosurgeon.com/Content/assets/images/img2.jpg"
              alt="Dr. Rahul Singh"
              className="w-full h-full object-cover rounded-3xl shadow-xl border border-gray-100"
            />
          </div>

          {/* Right Side - Content */}
          <div className="w-full flex flex-col justify-between py-2">
            <div>
              <div className="inline-block px-3.5 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold uppercase tracking-wider mb-3 border border-teal-200/60">
                Senior Neurosurgeon
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-bold mb-2 leading-tight text-slate-900">
                About Dr. Rahul Singh
              </h2>

              <h3 className="text-sm sm:text-base font-semibold mb-4 text-teal-700">
                Senior Brain, Spine & Peripheral Nerve Surgeon in Lucknow
              </h3>

              <p className="text-slate-600 mb-3 text-sm sm:text-base leading-relaxed">
                <span className="font-semibold text-slate-900">Dr. Rahul Singh is an experienced neurosurgeon in Lucknow specializing in brain, spine, and peripheral nerve surgeries.</span> He completed his MCh Neurosurgery from the prestigious Institute of Medical Sciences – Banaras Hindu University (BHU), Varanasi.
              </p>

              <p className="text-slate-600 mb-4 text-xs sm:text-sm leading-relaxed">
                MS General Surgery from King George's Medical University (KGMU), Lucknow & MBBS from Guwahati Medical College, Assam. International Fellow in the American Association of Neurological Surgeons (USA).
              </p>

              {/* Memberships */}
              <div className="mb-5 bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
                <h4 className="text-xs sm:text-sm font-bold mb-2 text-slate-900">
                  Professional Memberships:
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm">
                  {memberships.map((membership, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle size={15} className="text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700">{membership}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Satisfaction Bar */}
              <div className="mb-5">
                <div className="flex justify-between mb-1.5 text-xs sm:text-sm">
                  <span className="font-semibold text-slate-700">Patient Satisfaction & Successful Recovery</span>
                  <span className="font-bold text-teal-700">98%</span>
                </div>
                <div className="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
                  <div className="h-2 rounded-full bg-teal-600 transition-all duration-1000" style={{ width: '98%' }}></div>
                </div>
              </div>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
              <button
                className="px-6 py-3.5 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-md bg-slate-900 hover:bg-slate-800 transition-all cursor-pointer hover:shadow-lg hover:-translate-y-0.5"
                onClick={()=>navigate("/contact")}
              >
                BOOK APPOINTMENT
              </button>

              <div className="flex items-center cursor-pointer group">
                <a href="tel:+918400136465" className="flex items-center cursor-pointer">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer shadow-sm group-hover:scale-105 transition-transform bg-teal-600">
                    <Phone size={18} className="text-white cursor-pointer" />
                  </div>
                  <div className="ml-3 cursor-pointer">
                    <p className="font-bold text-sm sm:text-base cursor-pointer text-slate-900 group-hover:text-teal-700 transition-colors">
                      +91 8400136465
                    </p>
                    <p className="text-slate-500 text-xs cursor-pointer">Call for Consultation</p>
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