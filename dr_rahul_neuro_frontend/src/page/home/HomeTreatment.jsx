import { useState } from 'react';
import { ChevronRight, Brain, Activity, Zap, ArrowRight, ShieldCheck, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ServiceSection() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const navigate = useNavigate();
  
  const services = [
    {
      id: 1,
      title: "Brain Surgery",
      subtitle: "Microsurgical & Cranial Care",
      description: "State-of-the-art brain surgery with precision microsurgical techniques, treating brain tumors, aneurysms, and complex neurological trauma with exceptional recovery outcomes.",
      icon: <Brain className="w-8 h-8" />,
      features: ["Minimally Invasive", "Advanced Navigation", "High Success Rate"],
      iconColor: "text-white",
      iconBg: "bg-teal-600",
      link: "/treatments/brain-surgery"
    },
    {
      id: 2,
      title: "Spine Surgery",
      subtitle: "Endoscopic & Spinal Fusion",
      description: "Expert spinal surgery solutions including endoscopic procedures, microdiscectomy, fusion surgeries, and trauma care focused on rapid recovery and permanent pain relief.",
      icon: <Activity className="w-8 h-8" />,
      features: ["Quick Recovery", "Minimal Blood Loss", "Keyhole Incisions"],
      iconColor: "text-white",
      iconBg: "bg-indigo-600",
      link: "/treatments/spine-surgery"
    },
    {
      id: 3,
      title: "Neuroendoscopy",
      subtitle: "Skull Base & Ventricular Care",
      description: "Complete keyhole endoscopic surgical care covering complex intraventricular lesions, skull base tumors, and hydrocephalus with superior safety and precision.",
      icon: <Zap className="w-8 h-8" />,
      features: ["HD Endoscopy", "Reduced Hospital Stay", "Less Tissue Trauma"],
      iconColor: "text-white",
      iconBg: "bg-slate-900",
      link: "/treatments/neuroendoscopy"
    }
  ];

  return (
    <section className="w-full bg-minimal-grid py-16 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background ambient soft mint orbs */}
      <div className="absolute -top-16 -right-16 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-emerald-100/35 rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      <div className="w-full max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/60 text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-teal-600" />
            <span>Specialized Clinical Procedures</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3 tracking-tight">
            Expert Neurosurgical Treatments
          </h2>
          
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Experience world-class surgical excellence with cutting-edge technology, precision instrumentation, and compassionate patient care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              onClick={() => navigate(service.link)}
              className={`group relative overflow-hidden cursor-pointer rounded-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white ${
                hoveredCard === service.id ? 'shadow-xl border-teal-200' : 'shadow-sm border-slate-100'
              } border flex flex-col justify-between`}
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Subtle top indicator bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-slate-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  {/* Icon Section */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3.5 ${service.iconBg} rounded-xl shadow-xs transition-transform duration-300 group-hover:scale-105`}>
                      <div className={service.iconColor}>
                        {service.icon}
                      </div>
                    </div>
                    <ShieldCheck className="w-5 h-5 text-slate-300 group-hover:text-teal-600 transition-colors" />
                  </div>
                  
                  {/* Content */}
                  <div className="mb-5">
                    <h3 className="text-xl font-bold mb-1.5 text-slate-900 group-hover:text-teal-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-3">
                      {service.subtitle}
                    </p>
                    <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
                      {service.description}
                    </p>
                  </div>
                  
                  {/* Features */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, idx) => (
                        <span 
                          key={idx}
                          className="px-2.5 py-1 bg-slate-50 text-slate-700 rounded-md text-[11px] font-medium border border-slate-200/70"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* CTA Button */}
                <button 
                  className="w-full py-2.5 px-5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 hover:shadow-md cursor-pointer mt-auto" 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    navigate(service.link); 
                  }}
                >
                  <span>Learn More</span>
                  <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}