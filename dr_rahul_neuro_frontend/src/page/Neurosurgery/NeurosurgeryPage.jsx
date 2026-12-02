import { useState, useEffect } from "react";
import { ChevronRight, ArrowRight, Phone, Mail, Clock, MapPin } from "lucide-react";


import neurosurgeryData from '../../Data/NeurosurgeryData'
import Breadcrumb from "../../component/Breadcrumb";
import neuroBgImg from "../../assets/background.jpg";
export default function NeurosurgeryPage() {
  const [selectedSlug, setSelectedSlug] = useState("neuroendoscopy");
  const [selectedItem, setSelectedItem] = useState(neurosurgeryData[0]);
  
  useEffect(() => {
    // Find the selected item based on slug
    const item = neurosurgeryData.find(item => item.slug === selectedSlug);
    if (item) {
      setSelectedItem(item);
    }
  }, [selectedSlug]);


    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <>
    <Breadcrumb
        title="Advanced Neurosurgery Care"
        bgImage={neuroBgImg}
        items={[
          { label: "Home", link: "/" },
          { label: `${selectedItem.title}`, link: `/neurosurgery/${selectedItem.slug}` },
        ]}
      />

    <div className="min-h-screen bg-white">
    
      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-1/4">
            <div className="bg-gray-50 rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-bold mb-4 text-gray-800">Neurosurgery Services</h2>
              <nav className="space-y-1">
                {neurosurgeryData.map((item) => (
                  <button
                    key={item.slug}
                    onClick={() => setSelectedSlug(item.slug)}
                    className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between transition-colors ${
                      selectedSlug === item.slug
                        ? "bg-blue-100 text-blue-700 font-medium"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <span>{item.title}</span>
                    <ArrowRight className={`h-4 w-4 transition-opacity ${
                      selectedSlug === item.slug ? "opacity-100" : "opacity-0"
                    }`} />
                  </button>
                ))}
              </nav>
              
              <div className="mt-8 bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">Need Consultation?</h3>
                <div className="flex items-center text-sm text-gray-700 mb-2">
                  <Phone className="h-4 w-4 mr-2 text-blue-600" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center text-sm text-gray-700 mb-2">
                  <Mail className="h-4 w-4 mr-2 text-blue-600" />
                  <span>info@neuroclinic.com</span>
                </div>
                <div className="flex items-center text-sm text-gray-700 mb-2">
                  <Clock className="h-4 w-4 mr-2 text-blue-600" />
                  <span>Mon-Fri: 9am - 5pm</span>
                </div>
                <div className="flex items-center text-sm text-gray-700">
                  <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                  <span>Clinic Location, City</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:w-3/4">
            <div className="bg-white rounded-xl overflow-hidden shadow-md">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-64 md:h-80 object-cover"
              />
              
              <div className="p-6 md:p-8">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                  {selectedItem.title}
                </h1>
                
                <div className="mb-6 md:mb-8">
                  {/* <div className="w-20 h-1 bg-blue-500 rounded mb-6"></div> */}
                  <p className="text-gray-700 leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>
                
                {selectedItem?.otherDetails?.length > 0 && (
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Key Information</h3>
                    <ul className="space-y-3">
                      {selectedItem.otherDetails.map((detail, index) => (
                        <li key={index} className="flex items-start">
                          <div className="flex-shrink-0 w-5 h-5 mt-1 bg-blue-500 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <span className="ml-3 text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
               
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
        </>
  );
}