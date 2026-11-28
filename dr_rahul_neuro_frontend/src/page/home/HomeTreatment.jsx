import { useState } from 'react';
import { ChevronRight, Brain, Activity, Zap, ArrowRight, Star, Shield, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ServiceSection() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const navigate=useNavigate()
  
  const services = [
    {
      id: 1,
      title: "Brain Surgery",
      subtitle: "Advanced Neurosurgical Excellence",
      description: "State-of-the-art brain surgery with precision microsurgical techniques, treating tumors, aneurysms, and complex neurological conditions with exceptional outcomes.",
      icon: <Brain className="w-12 h-12" />,
      features: ["Minimally Invasive", "99% Success Rate", "Advanced Technology"],
      iconColor: "text-white",
      iconBg: "bg-[#13335b]",
      link:"/treatments/brain-surgery"
    },
    {
      id: 2,
      title: "Spine Surgery",
      subtitle: "Precision Spinal Care",
      description: "Expert spinal surgery solutions including endoscopic procedures, fusion surgeries, and trauma care with focus on rapid recovery and pain relief.",
      icon: <Activity className="w-12 h-12 rotate-90" />,
      features: ["Quick Recovery", "Pain-Free Results", "Expert Care"],
      iconColor: "text-white",
            iconBg: "bg-[#13335b]",
                  link:"treatments/spine-surgery"
    },
    {
      id: 3,
      title: "Neuro Surgery",
      subtitle: "Comprehensive Neurological Solutions",
      description: "Complete neurological surgical care covering complex brain disorders, vascular conditions, and functional neurosurgery with world-class expertise.",
      icon: <Zap className="w-12 h-12" />,
      features: ["World-Class Care", "Latest Techniques", "Proven Results"],
     iconColor: "text-white",
        iconBg: "bg-[#13335b]",
        link:"treatments/neuroendoscopy"
        
    }
  ];

  return (
    <div className="w-full bg-gray-50 lg:py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorative elements */}
      {/* <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#3b628b] bg-opacity-10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#13335b] bg-opacity-10 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-[#3b628b] bg-opacity-10 rounded-full animate-pulse delay-500"></div>
      </div> */}
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center lg:mb-16 mb-6">
          <div className="inline-flex items-center gap-2 bg-white backdrop-blur-sm rounded-full px-6 py-2 shadow-lg mb-6 border border-[#3b628b] border-opacity-20">
            <Award className="w-5 h-5 text-[#3b628b]" />
            <span className="text-[#13335b] font-medium">Premium Healthcare Services</span>
          </div>
          
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-[#13335b] mb-2 leading-tight">
            Expert Medical Care
          </h2>
          
          {/* <div className="flex items-center justify-center gap-2 mb-2">
            <div className="h-1 w-16 bg-gradient-to-r from-[#3b628b] to-[#13335b] rounded-full"></div>
            <Star className="w-6 h-6 text-[#3b628b] fill-current" />
            <div className="h-1 w-16 bg-gradient-to-r from-[#13335b] to-[#3b628b] rounded-full"></div>
          </div> */}
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience world-class surgical excellence with cutting-edge technology and compassionate care
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8  lg:mb-16 mb-10">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`group relative overflow-hidden cursor-pointer rounded-3xl transition-all duration-500 transform hover:scale-105 bg-white ${
                hoveredCard === service.id ? 'shadow-2xl shadow-[#3b628b]/20' : 'shadow-xl'
              } border border-gray-100 hover:border-[#3b628b]/20`}
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                animationDelay: `${index * 200}ms`
              }}
            >
              {/* Subtle background pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#3b628b]/5 to-transparent rounded-full transform translate-x-16 -translate-y-16"></div>
              
              <div className="relative z-10 lg:p-8 p-4 h-full">
                {/* Icon Section */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-4 ${service.iconBg} rounded-2xl transition-all duration-300 ${
                    hoveredCard === service.id ? 'scale-110 rotate-6' : ''
                  }`}>
                    <div className={service.iconColor}>
                      {service.icon}
                    </div>
                  </div>
                  <Shield className="w-8 h-8 text-[#3b628b] opacity-60" />
                </div>
                
                {/* Content */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2 text-[#13335b]">{service.title}</h3>
                  <p className="text-sm font-medium text-[#3b628b] mb-4">{service.subtitle}</p>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
                
                {/* Features */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-[#3b628b] bg-opacity-10 text-[#fff] rounded-full text-xs font-medium border border-[#3b628b]/20"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* CTA Button */}
                <button className={`group/btn w-full py-3 px-6 bg-gradient-to-r from-[#13335b] to-[#3b628b] text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#3b628b]/25`}   onClick={()=>navigate(service.link)}>
                  Learn More
                  <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>

                
              </div>
              
              {/* Hover effect overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br from-[#3b628b]/5 to-[#13335b]/5 transition-opacity duration-300 rounded-3xl ${
                hoveredCard === service.id ? 'opacity-100' : 'opacity-0'
              }`}></div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bottom decorative wave */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z" fill="#3b628b" fillOpacity="0.1"/>
        </svg>
      </div>
    </div>
  );
}