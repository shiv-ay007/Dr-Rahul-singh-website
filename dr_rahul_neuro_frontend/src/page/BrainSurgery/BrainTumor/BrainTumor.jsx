import { useEffect, useState } from "react";
import { Menu, ChevronRight, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function BrainTumor() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const sidebarItems = [
    { id: "brain-surgery", name: "Brain Tumor" },
    { id: "pediatric-brain-disorders", name: "Pediatric Brain Disorders" },
    { id: "infective-brain-disorders", name: "Infective Brain Disorders" },
    { id: "csf-rhinorrhea-repair", name: "CSF Rhinorrhea Repair" },
    { id: "cerebrovascular-disorders", name: "Cerebrovascular Disorders (Aneurysm/AVMs)" },
    { id: "hydrocephalus", name: "Hydrocephalus" },
    { id: "geriatric-brain-disorders", name: "Geriatric Brain Disorders" },
    { id: "chronic-subdural-hematoma", name: "Chronic Subdural Hematoma" },
    { id: "traumatic-brain-injury", name: "Traumatic Brain Injury" },
    { id: "functional-neurosurgery", name: "Functional Neurosurgery" },
  ];

  const tumorTypes = [
    {
      id: "glioma",
      title: "Glioma Surgery",
      description: "Gliomas are tumors that originate from glial cells in the brain and spinal cord. Treatment typically involves surgical removal when possible, followed by radiation therapy and/or chemotherapy depending on the grade and type of glioma. Dr. Rahul Singh specializes in advanced microsurgical techniques to maximize tumor removal while minimizing damage to surrounding healthy brain tissue.",
      bulletPoints: [
        "State-of-the-art navigation and mapping technologies",
        "Awake craniotomy options for tumors in eloquent areas",
        "Integrated treatment planning with neuro-oncology team",
        "Minimally invasive approaches when appropriate"
      ]
    },
    {
      id: "meningioma",
      title: "Meningioma Surgery",
      description: "Meningiomas are typically benign tumors that arise from the meninges - the protective layers surrounding the brain and spinal cord. While many meningiomas grow slowly and may not require immediate treatment, surgical intervention is often recommended for symptomatic or large tumors. Dr. Singh employs advanced techniques for complete resection while preserving neurological function.",
      bulletPoints: [
        "Precision microsurgical resection techniques",
        "Simpson grading system for extent of removal",
        "Endoscopic approaches for skull base meningiomas",
        "Long-term follow-up and monitoring protocols"
      ]
    },
    {
      id: "cp-angle",
      title: "CP Angle Tumor",
      description: "Cerebellopontine angle (CP angle) tumors develop in the small space between the cerebellum and pons of the brainstem. Common types include vestibular schwannomas (acoustic neuromas) and meningiomas. These tumors can affect hearing, balance, and facial nerve function. Dr. Singh specializes in microsurgical approaches to preserve cranial nerve function.",
      bulletPoints: [
        "Intraoperative cranial nerve monitoring",
        "Hearing preservation techniques when possible",
        "Facial nerve protection strategies",
        "Collaborative approach with ENT specialists when needed"
      ]
    },
    {
      id: "intraventricular",
      title: "Intraventricular Tumor",
      description: "Intraventricular tumors grow within the ventricular system of the brain. These tumors can cause hydrocephalus by blocking CSF flow and may present with increased intracranial pressure. Dr. Singh offers comprehensive surgical management with approaches tailored to tumor location and patient characteristics.",
      bulletPoints: [
        "Endoscopic and microsurgical techniques",
        "CSF diversion procedures when necessary",
        "Minimally invasive options for biopsy and treatment",
        "Management of associated hydrocephalus"
      ]
    },
    {
      id: "pituitary",
      title: "Pituitary Adenoma",
      description: "Pituitary adenomas are benign tumors that develop in the pituitary gland at the base of the brain. They can cause hormonal imbalances and visual disturbances if they compress the optic nerves. Treatment options include transsphenoidal surgery, medication, and radiation therapy depending on tumor characteristics.",
      bulletPoints: [
        "Endoscopic transsphenoidal approach",
        "Preservation of normal pituitary function",
        "Interdisciplinary care with endocrinologists",
        "Post-operative hormonal management planning"
      ]
    },
    {
      id: "craniopharyngioma",
      title: "Craniopharyngioma",
      description: "Craniopharyngiomas are rare, usually benign brain tumors that develop near the pituitary gland and hypothalamus. Though histologically benign, their location makes them challenging to treat. Dr. Singh employs individualized surgical strategies based on tumor size, extension, and patient factors.",
      bulletPoints: [
        "Extended transsphenoidal approaches",
        "Transcranial microsurgical techniques",
        "Management of associated endocrine disorders",
        "Combined surgical and radiotherapy approaches when indicated"
      ]
    },
    {
      id: "medulloblastoma",
      title: "Medulloblastoma",
      description: "Medulloblastoma is a malignant brain tumor that typically originates in the cerebellum. It is one of the most common brain tumors in children but can occur in adults as well. Treatment typically involves surgery followed by radiation therapy and chemotherapy. Dr. Singh works with pediatric and neuro-oncology specialists to deliver comprehensive care.",
      bulletPoints: [
        "Maximum safe resection strategies",
        "CSF sampling for tumor staging",
        "Coordination with pediatric oncology for adjuvant therapy",
        "Long-term surveillance and rehabilitation planning"
      ]
    },
    {
      id: "pediatric-brain-tumor",
      title: "Pediatric Brain Tumor",
      description: "Brain tumors are the most common solid tumors in children. Treatment approaches must consider the developing brain and long-term outcomes. Dr. Singh has special expertise in pediatric neurosurgery, employing gentle techniques and age-appropriate perioperative care.",
      bulletPoints: [
        "Child-friendly perioperative protocols",
        "Minimally invasive approaches when possible",
        "Collaboration with pediatric oncologists and neurologists",
        "Focus on quality of life and developmental outcomes"
      ]
    },
    {
      id: "orbitaltumor",
      title: "Orbital Tumor",
      description: "Orbital tumors develop in or around the eye socket and can affect vision and eye movement. These tumors require careful surgical planning to preserve visual function. Dr. Singh works closely with ophthalmologists to achieve optimal outcomes for patients with orbital tumors.",
      bulletPoints: [
        "Combined neurosurgical-ophthalmological approaches",
        "Orbital decompression techniques",
        "Vision preservation strategies",
        "Cosmetic considerations in surgical planning"
      ]
    },
    {
      id: "metastasis",
      title: "Metastasis",
      description: "Brain metastases are cancer cells that have spread to the brain from primary tumors elsewhere in the body. Treatment options include surgery, radiation therapy, and systemic therapy. Dr. Singh offers surgical treatment for accessible metastases causing significant symptoms or when tissue diagnosis is needed.",
      bulletPoints: [
        "Single and multiple metastasis management",
        "Minimally invasive surgical options",
        "Coordination with oncology for comprehensive care",
        "Integration with stereotactic radiosurgery when appropriate"
      ]
    }
  ];

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };


    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header with breadcrumb */}
      <div className="bg-white shadow">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center text-sm">
            <a href="#" className="text-gray-500 hover:text-gray-700">Home</a>
            <ChevronRight size={14} className="mx-1 text-gray-400" />
            <a href="#" className="text-gray-500 hover:text-gray-700">Treatments Offered</a>
            <ChevronRight size={14} className="mx-1 text-gray-400" />
            <span className="font-medium text-gray-900">Brain Tumor</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-grow container mx-auto px-4 py-8 flex flex-col lg:flex-row">

        {/* Mobile sidebar toggle */}
        <button
          className="lg:hidden flex items-center gap-2 mb-4 bg-white border border-gray-200 px-4 py-2 rounded-md text-gray-700"
          onClick={toggleSidebar}
        >
          <Menu size={18} />
          <span>Brain Related Categories</span>
        </button>

        {/* Sidebar for categories */}
        <div className={`lg:w-1/4 lg:block ${isSidebarOpen ? 'block' : 'hidden'} mb-6 lg:mb-0 lg:mr-8`}>
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="font-bold text-lg text-gray-800 border-b border-gray-200 pb-2 mb-4">Brain Related Categories</h3>
            <ul className="space-y-2">
              {sidebarItems.map((item) => (
                <li key={item.id}>
                  <Link
                  
                    className="flex items-center text-gray-700 hover:text-green-600 hover:bg-gray-50 p-2 rounded transition-colors"
                  >
                    <ChevronRight size={16} className="mr-2 text-gray-400" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

          </div>
        </div>

        {/* Main content area */}
        <div className="lg:w-3/4">
          {/* Brain Tumor header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Brain Tumor</h1>
            <div className="h-1 w-24 bg-yellow-500 rounded mb-4"></div>
            <p className="text-gray-700">
              Brain tumors are growths of abnormal cells in the brain. Dr. Rahul Singh provides comprehensive treatment for various types of brain tumors with advanced surgical techniques and personalized care plans.
            </p>
          </div>

          {/* Vertical scrolling tumor type section */}
          <div className="max-h-screen overflow-y-auto pr-2 space-y-8">
            {tumorTypes.map((tumor,index) => (
              <div
                key={tumor.id}
                id={tumor.id}
                className="bg-white rounded-lg shadow-md overflow-hidden mb-6"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5">
                    <img
                      src={`https://picsum.photos/800/500?random=${index+1}`}
                      alt={tumor.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/5 p-6">
                    <div className="bg-blue-600 text-white px-4 py-2 rounded-t-md mb-4 inline-block">
                      <h2 className="text-2xl font-bold text-[#fff] mb-0">{tumor.title}</h2>
                    </div>
                    <p className="text-gray-700 mb-4">{tumor.description}</p>
                    <h3 className="font-semibold text-lg text-blue-600 mb-2">Treatment Highlights:</h3>
                    <ul className="space-y-2">
                      {tumor.bulletPoints.map((point, index) => (
                        <li key={index} className="flex items-start">
                          <div className="mt-1 mr-2 bg-blue-600 rounded-full p-1 flex items-center justify-center">
                            <ChevronRight size={12} className="text-[#fff]" />
                          </div>
                          <span className="text-gray-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                    {/* <div className="mt-6">
                      <button className="bg-blue-600 hover:bg-yellow-600 text-[#02262A] font-semibold px-6 py-2 rounded-md transition-colors">
                        Book Appointment
                      </button>
                    </div> */}
                  </div>
                </div>
              </div>
            ))}
          </div>


        </div>
      </div>
    </div>
  );
}