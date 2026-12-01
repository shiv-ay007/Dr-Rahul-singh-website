import { useState } from 'react';
import {
  Calendar,
  Clipboard,
  Stethoscope,
  FileText,
  PhoneCall,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HowWeWork() {
  const [activeStep, setActiveStep] = useState(null);

  const navigate = useNavigate();

  const steps = [
    {
      icon: <Calendar strokeWidth={1.5} size={36} />,
      title: 'Schedule Consultation',
      description:
        'Book your appointment through our online portal or contact our friendly staff by phone.',
      number: '01',
    },
    {
      icon: <Clipboard strokeWidth={1.5} size={36} />,
      title: 'Initial Assessment',
      description:
        'Complete your medical history form and discuss your health concerns with our nursing team.',
      number: '02',
    },
    {
      icon: <Stethoscope strokeWidth={1.5} size={36} />,
      title: 'Doctor Consultation',
      description:
        'Meet with Dr. Rahul for a thorough examination and personalized care plan discussion.',
      number: '03',
    },
    {
      icon: <FileText strokeWidth={1.5} size={36} />,
      title: 'Treatment Plan',
      description:
        'Receive your customized treatment recommendations and prescription if needed.',
      number: '04',
    },
    {
      icon: <PhoneCall strokeWidth={1.5} size={36} />,
      title: 'Ongoing Care',
      description:
        'Get continuous support through follow-up visits and our 24/7 patient portal.',
      number: '05',
    },
  ];

  const toggleStep = (index) => {
    setActiveStep(activeStep === index ? null : index);
  };

  const primaryColor = '#0f172a'; // Slate 900
  const secondaryColor = '#0d9488'; // Teal 600

  return (
    <div className="bg-minimal-mesh py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Ambient soft mint glows */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-teal-100/35 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-100/35 rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      <div className="w-full mx-auto relative z-10">
        {/* Header */}
        <div className="lg:mb-16 mb-10 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: primaryColor }}
          >
            Your Journey to Better Health
          </h2>
          <p className="text-lg max-w-3xl mx-auto" style={{ color: secondaryColor }}>
            Dr. Rahul's patient-centered approach ensures a seamless experience from your first call to ongoing care
          </p>
          <div
            className="mt-6 w-24 h-1 mx-auto rounded-full"
            style={{
              background: `linear-gradient(to right, ${primaryColor}, ${secondaryColor})`,
            }}
          ></div>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:flex justify-between items-start mb-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center w-1/5 px-3 relative group"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="absolute top-8 left-1/2 w-full h-[2px]">
                  <div
                    className="h-full w-full"
                    style={{ backgroundColor: `${primaryColor}25` }}
                  ></div>
                </div>
              )}

              {/* Icon */}
              <div
                className="w-16 h-16 bg-white rounded-2xl border border-gray-100 shadow-sm group-hover:shadow-lg mb-4 relative z-10 flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1.5"
              >
                <div
                  className="transition-colors duration-300"
                  style={{ color: primaryColor }}
                >
                  {step.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-sm lg:text-[15px] font-bold mb-1.5 text-gray-800 group-hover:text-[#13335b] transition-colors">
                {step.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed font-normal">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Mobile Accordion */}
        <div className="lg:hidden space-y-4">
          {steps.map((step, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-4 text-left"
                onClick={() => toggleStep(index)}
              >
                <div className="flex items-center">
                  <div
                    className="p-2 rounded-full mr-3 relative"
                    style={{ backgroundColor: `${primaryColor}15` }}
                  >
                    <div style={{ color: primaryColor }}>{step.icon}</div>
                  </div>
                  <h3 className="text-lg font-semibold" style={{ color: secondaryColor }}>
                    {step.title}
                  </h3>
                </div>
                {activeStep === index ? (
                  <ChevronUp style={{ color: primaryColor }} size={20} />
                ) : (
                  <ChevronDown style={{ color: primaryColor }} size={20} />
                )}
              </button>

              {activeStep === index && (
                <div className="p-4 pt-0 border-t border-gray-100">
                  <p className="text-gray-600">{step.description}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <button
            className="inline-flex items-center gap-2 px-8 py-3.5 text-white font-semibold text-sm sm:text-base rounded-xl shadow-md hover:shadow-lg transition-all duration-200 bg-slate-900 hover:bg-slate-800 cursor-pointer"
            onClick={()=>navigate("/contact")}
          >
            <span>Schedule Your Consultation</span>
            <Calendar size={18} />
          </button>
          <p className="mt-3 text-xs sm:text-sm text-slate-500">
            Same-day appointments & second opinions available with Dr. Rahul Singh
          </p>
        </div>
      </div>
    </div>
  );
}