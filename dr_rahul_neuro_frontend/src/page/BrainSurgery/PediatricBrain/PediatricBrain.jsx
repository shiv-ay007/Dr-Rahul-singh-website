import React, { useEffect } from 'react';

export default function PediatricBrain() {
  const conditions = [
    {
      id: 1,
      name: "Congenital Hydrocephalus",
      description: "Congenital hydrocephalus is a condition present at birth where excess cerebrospinal fluid (CSF) builds up within the ventricles of the brain...",
      symptoms: ["Unusually large head", "Prominent forehead", "Thin, shiny scalp with visible veins", "Downward deviation of the eyes", "Irritability", "Seizures", "Poor feeding", "Vomiting"],
      treatment: "Treatment typically involves surgical insertion of a shunt system..."
    },
    {
      id: 2,
      name: "Craniosynostosis",
      description: "Craniosynostosis is a birth defect in which one or more of the fibrous joints between the bones of a baby's skull close prematurely...",
      symptoms: ["Abnormal head shape", "Hard ridges along affected sutures", "Lack of growth in the skull", "Increased pressure", "Developmental delays"],
      treatment: "Treatment for craniosynostosis generally involves surgery..."
    },
    {
      id: 3,
      name: "Arnold Chiari Malformation",
      description: "Arnold Chiari Malformation is a condition where brain tissue extends into the spinal canal...",
      symptoms: ["Headaches", "Neck pain", "Balance problems", "Muscle weakness", "Numbness", "Dizziness", "Vision problems", "Difficulty swallowing"],
      treatment: "Treatment depends on the severity and symptoms..."
    },
    {
      id: 4,
      name: "Encephalocele",
      description: "Encephalocele is a rare type of neural tube defect characterized by sac-like protrusions of the brain through the skull...",
      symptoms: ["Visible sac", "Small head", "Facial defects", "Vision problems", "Seizures", "Coordination issues", "Developmental delays"],
      treatment: "Treatment involves surgery to place the protruding tissues back..."
    }
  ];

    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3" style={{ color: '#F3AE44' }}>
            Pediatric Neurological Conditions
          </h1>
          <div className="h-1 w-32 mx-auto" style={{ backgroundColor: '#296E7C' }}></div>
        </div>

        <div className="grid grid-cols-1 gap-10">
          {conditions.map((condition) => (
            <div
              key={condition.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="md:w-1/3 bg-[#F3AE44] flex justify-center items-center p-6">
                  <div className="w-full max-w-[600px] aspect-square bg-white p-1 shadow-md rounded-xl overflow-hidden">
                    <img
                      src={`/api/placeholder/300/300`}
                      alt={condition.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="md:w-2/3 p-6">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#F3AE44' }}>
                    {condition.name}
                  </h2>
                  <p className="text-gray-700 mb-4 leading-relaxed">{condition.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-2" style={{ color: '#296E7C' }}>
                        Common Symptoms
                      </h3>
                      <ul className="bg-gray-50 rounded-lg p-4">
                        {condition.symptoms.map((symptom, index) => (
                          <li key={index} className="mb-2 flex items-start">
                            <span
                              className="inline-block w-2 h-2 mt-2 mr-2 rounded-full"
                              style={{ backgroundColor: '#F3AE44' }}
                            ></span>
                            <span>{symptom}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2" style={{ color: '#296E7C' }}>
                        Treatment Approaches
                      </h3>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-gray-700">{condition.treatment}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
