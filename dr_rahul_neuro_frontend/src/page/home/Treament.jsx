import React from 'react';
import { Link } from 'react-router-dom';
import { Info, Stethoscope, MapPin, Phone, ArrowRight } from 'lucide-react';

const InfoCards = () => {
  const cards = [
    {
      title: "VISITOR INFORMATION",
      description: "Visiting hours, patient guidelines, and safety protocols for a smooth clinic visit.",
      icon: <Info className="w-5 h-5 text-teal-600 group-hover:text-white transition-colors duration-300" />,
      iconBg: "bg-teal-50/80 border border-teal-100/80",
      overlayGradient: "bg-gradient-to-bl from-teal-600 via-teal-700 to-slate-900",
      accentBorder: "hover:border-teal-400",
      link: "/about",
    },
    {
      title: "FIND A DOCTOR",
      description: "Meet Dr. Rahul Singh, Senior Neurosurgeon specializing in brain and spine treatments.",
      icon: <Stethoscope className="w-5 h-5 text-indigo-600 group-hover:text-white transition-colors duration-300" />,
      iconBg: "bg-indigo-50/80 border border-indigo-100/80",
      overlayGradient: "bg-gradient-to-bl from-indigo-600 via-indigo-700 to-slate-900",
      accentBorder: "hover:border-indigo-400",
      link: "/about",
    },
    {
      title: "OUR CLINIC LOCATION",
      description: "Hospital address, OPD consultation schedule, and direct Google Maps directions.",
      icon: <MapPin className="w-5 h-5 text-amber-600 group-hover:text-white transition-colors duration-300" />,
      iconBg: "bg-amber-50/80 border border-amber-100/80",
      overlayGradient: "bg-gradient-to-bl from-amber-600 via-amber-700 to-slate-900",
      accentBorder: "hover:border-amber-400",
      link: "/contact",
    },
    {
      title: "CONNECT WITH US",
      description: "Direct appointment booking, tele-consultation, and 24x7 emergency neuro helpline.",
      icon: <Phone className="w-5 h-5 text-rose-600 group-hover:text-white transition-colors duration-300" />,
      iconBg: "bg-rose-50/80 border border-rose-100/80",
      overlayGradient: "bg-gradient-to-bl from-rose-600 via-rose-700 to-slate-900",
      accentBorder: "hover:border-rose-400",
      link: "/contact",
    }
  ];

  return (
    <section className="overflow-hidden bg-minimal-mint relative py-12 lg:py-16">
      {/* Ambient decorative soft mint glows */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <Link
              key={index}
              to={card.link}
              className={`group relative overflow-hidden rounded-2xl p-6 lg:p-7 flex flex-col items-start bg-white border border-slate-100 ${card.accentBorder} shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer block no-underline`}
            >
              {/* Animated Color Overlay sweeping from Top-Right Corner to Bottom-Left Corner */}
              <div 
                className={`absolute inset-0 ${card.overlayGradient} transition-transform duration-500 ease-out transform scale-0 group-hover:scale-100 origin-top-right pointer-events-none rounded-2xl z-0`}
              >
                {/* Corner light shine */}
                <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/20 rounded-full blur-2xl"></div>
              </div>

              {/* Card Foreground Content */}
              <div className="relative z-10 flex flex-col items-start h-full w-full">
                {/* Icon Container */}
                <div
                  className={`w-12 h-12 rounded-xl ${card.iconBg} group-hover:bg-white/20 group-hover:border-white/30 backdrop-blur-md flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 shadow-xs`}
                >
                  {card.icon}
                </div>

                {/* Title */}
                <h3 className="font-bold text-xs sm:text-sm mb-2 tracking-wider uppercase text-slate-900 group-hover:text-white transition-colors duration-300">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-slate-500 group-hover:text-white/90 mb-6 text-xs sm:text-sm leading-relaxed font-normal transition-colors duration-300">
                  {card.description}
                </p>

                {/* Learn More link */}
                <div className="flex items-center mt-auto font-semibold text-xs sm:text-sm text-slate-800 group-hover:text-white transition-all duration-300">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfoCards;