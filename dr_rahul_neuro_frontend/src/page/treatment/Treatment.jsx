import React, { useState } from 'react';
import { AlertOctagon, Brain, Radiation, Microscope, Syringe } from 'lucide-react';

const GliomaTreatmentComponent = () => {
  const [activeSection, setActiveSection] = useState('overview');



  // Define TreatmentMethod component first
  const TreatmentMethod = ({ icon, title, description }) => (
    <div className="bg-[#296E7C] text-white p-3 rounded-lg flex items-center space-x-3">
      <div className="bg-[#F3AE44] p-2 rounded-full">{icon}</div>
      <div>
        <h4 className="font-bold">{title}</h4>
        <p className="text-sm opacity-80">{description}</p>
      </div>
    </div>
  );

  const treatmentSections = [
    {
      id: 'overview',
      title: 'Glioma Overview',
      icon: <Brain className="w-6 h-6" />,
      content: (
        <div className="text-[#02262A]">
          <h3 className="text-xl font-bold mb-3" style={{color: '#F3AE44'}}>Understanding Glioma</h3>
          <p>A glioma is a kind of brain tumor consisting of astrocytes (glial cells supporting brain neurons). Gliomas are considered the most recurrent type of elementary brain tumors developed from brain tissues.</p>
          <div className="mt-4 bg-[#296E7C] text-white p-3 rounded-lg">
            <p className="font-semibold">Key Statistic: 45% of malignant brain tumors are Glioblastoma</p>
            <p className="text-sm mt-2">Nearly 12,000 new glioma patients every year</p>
          </div>
        </div>
      )
    },
    {
      id: 'symptoms',
      title: 'Early Symptoms',
      icon: <AlertOctagon className="w-6 h-6" />,
      content: (
        <div className="text-[#02262A]">
          <h3 className="text-xl font-bold mb-3" style={{color: '#F3AE44'}}>Recognizing Glioma Symptoms</h3>
          <ul className="space-y-2 list-disc pl-5">
            <li>Weakness in specific body areas</li>
            <li>Numbness</li>
            <li>Persistent headaches</li>
            <li>Seizures</li>
            <li>Mental confusion of varying intensity</li>
          </ul>
        </div>
      )
    },
    {
      id: 'treatments',
      title: 'Treatment Options',
      icon: <Syringe className="w-6 h-6" />,
      content: (
        <div className="text-[#02262A]">
          <h3 className="text-xl font-bold mb-3" style={{color: '#F3AE44'}}>Comprehensive Treatment Approach</h3>
          <p className="mb-3">Surgery is the first preferred method to remove the tumor. Treatment can be complex due to the tumor's location.</p>
          <div className="space-y-3">
            <TreatmentMethod
              icon={<Radiation className="w-5 h-5" />} 
              title="Radiation Therapy" 
              description="Targeted radiation to attack tumor cells"
            />
            <TreatmentMethod 
              icon={<Microscope className="w-5 h-5" />} 
              title="Targeted Drug Therapy" 
              description="Precision medication to combat specific tumor characteristics"
            />
            <TreatmentMethod 
              icon={<Syringe className="w-5 h-5" />} 
              title="Surgery" 
              description="Surgical removal of the tumor when possible"
            />
          </div>
          <p className="mt-3 text-sm italic">Note: Treatments are often combined for the most effective approach</p>
        </div>
      )
    }
  ];

//   const TreatmentMethod = ({ icon, title, description }) => (
//     <div className="bg-[#296E7C] text-white p-3 rounded-lg flex items-center space-x-3">
//       <div className="bg-[#F3AE44] p-2 rounded-full">{icon}</div>
//       <div>
//         <h4 className="font-bold">{title}</h4>
//         <p className="text-sm opacity-80">{description}</p>
//       </div>
//     </div>
//   );

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
      {/* Navigation */}
      <div className="flex bg-[#02262A] text-white">
        {treatmentSections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`flex-1 p-3 flex items-center justify-center space-x-2 
              ${activeSection === section.id ? 'bg-[#F3AE44] text-[#02262A]' : 'hover:bg-[#296E7C]'}`}
          >
            {section.icon}
            <span className="hidden md:inline">{section.title}</span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="p-6">
        {treatmentSections.find(section => section.id === activeSection)?.content}
      </div>

      {/* Call to Action */}
      <div className="bg-[#296E7C] text-white p-4 text-center">
        <p className="font-bold">Need Expert Consultation?</p>
        <button className="mt-2 bg-[#F3AE44] text-[#02262A] px-6 py-2 rounded-full font-semibold hover:opacity-90 transition">
          Make an Appointment
        </button>
      </div>
    </div>
  );
};

export default GliomaTreatmentComponent;