import React, { useEffect } from 'react';

export default function infectiveBrain() {
  const infections = [
    {
      id: 1,
      name: "Brain Abscess",
      description:
        "A brain abscess is a collection of pus caused by an infection in the brain tissue. It usually results from bacteria or fungi that reach the brain through the bloodstream, direct trauma, or nearby infections such as ear or sinus infections.",
      symptoms: [
        "Severe headache",
        "Fever and chills",
        "Neurological deficits",
        "Nausea and vomiting",
        "Seizures",
        "Altered mental status",
      ],
      treatment:
        "Treatment typically includes high-dose intravenous antibiotics or antifungal medications, and in some cases, surgical drainage of the abscess.",
      image: "/api/placeholder/400/400",
    },
    {
      id: 2,
      name: "Postinfective Hydrocephalus",
      description:
        "This condition develops after an infection like meningitis and results in impaired cerebrospinal fluid (CSF) absorption or obstruction, causing accumulation of fluid in the brain.",
      symptoms: [
        "Enlarged head in infants",
        "Headache",
        "Nausea and vomiting",
        "Irritability",
        "Seizures",
        "Poor feeding or lethargy",
      ],
      treatment:
        "Management often involves the placement of a ventriculoperitoneal (VP) shunt or endoscopic third ventriculostomy (ETV) to relieve pressure.",
      image: "/api/placeholder/400/400",
    },
    {
      id: 3,
      name: "Meningitis",
      description:
        "Meningitis is the inflammation of the protective membranes (meninges) covering the brain and spinal cord. It can be caused by bacterial, viral, or fungal infections.",
      symptoms: [
        "High fever",
        "Neck stiffness",
        "Headache",
        "Sensitivity to light",
        "Seizures",
        "Confusion or difficulty concentrating",
      ],
      treatment:
        "Bacterial meningitis requires immediate antibiotic treatment. Viral meningitis usually resolves on its own with supportive care.",
      image: "/api/placeholder/400/400",
    },
    {
      id: 4,
      name: "Encephalitis",
      description:
        "Encephalitis is inflammation of the brain tissue, most commonly due to viral infections. It can also result from autoimmune reactions.",
      symptoms: [
        "Fever",
        "Severe headache",
        "Confusion or hallucinations",
        "Seizures",
        "Muscle weakness",
        "Problems with speech or hearing",
      ],
      treatment:
        "Treatment often includes antiviral medications, corticosteroids, and supportive care depending on the underlying cause.",
      image: "/api/placeholder/400/400",
    },
  ];

    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3" style={{ color: '#F3AE44' }}>
            Neurological Infections in Pediatrics
          </h1>
          <div className="h-1 w-32 mx-auto" style={{ backgroundColor: '#296E7C' }}></div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {infections.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden transition hover:shadow-2xl"
            >
              <div className="flex flex-col md:flex-row">
                {/* Image Section */}
                <div className="md:w-1/3 p-4 flex justify-center items-center" style={{ backgroundColor: '#F3AE44' }}>
                  <div className="w-48 h-48 bg-white rounded-xl overflow-hidden shadow-md">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content Section */}
                <div className="md:w-2/3 p-6">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#F3AE44' }}>
                    {item.name}
                  </h2>

                  <div className="mb-4">
                    <h3 className="text-lg font-semibold mb-1" style={{ color: '#296E7C' }}>
                      Description
                    </h3>
                    <p className="text-gray-700">{item.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-1" style={{ color: '#296E7C' }}>
                        Symptoms
                      </h3>
                      <ul className="bg-gray-50 rounded-lg p-4">
                        {item.symptoms.map((symptom, i) => (
                          <li key={i} className="flex items-start mb-2">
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
                      <h3 className="text-lg font-semibold mb-1" style={{ color: '#296E7C' }}>
                        Treatment
                      </h3>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-gray-700">{item.treatment}</p>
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
