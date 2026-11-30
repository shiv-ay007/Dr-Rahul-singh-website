import React from 'react';
import { Link } from 'react-router-dom';
import { Info, Stethoscope, MapPin, Phone } from 'lucide-react';

const InfoCards = () => {
  const cards = [
    {
      title: "VISITOR INFORMATION",
      description: "Visiting hours, patient guidelines, and safety protocols for a smooth experience.",
      icon: <Info className="w-7 h-7" />,
      bgColor: "bg-blue-50/80 border border-blue-100/70",
      textColor: "text-[#13335b]",
      iconBg: "bg-blue-100/80",
      hoverBg: "bg-gradient-to-br from-[#13335b] to-[#2563eb]",
      link: "/about",
    },
    {
      title: "FIND A DOCTOR",
      description: "Meet Dr. Rahul Singh, Senior Neurosurgeon specializing in brain and spine treatments.",
      icon: <Stethoscope className="w-7 h-7" />,
      bgColor: "bg-emerald-50/80 border border-emerald-100/70",
      textColor: "text-emerald-800",
      iconBg: "bg-emerald-100/80",
      hoverBg: "bg-gradient-to-br from-emerald-600 to-teal-700",
      link: "/about",
    },
    {
      title: "OUR LOCATIONS",
      description: "Clinic address, hospital consultation schedules, and detailed navigation route.",
      icon: <MapPin className="w-7 h-7" />,
      bgColor: "bg-purple-50/80 border border-purple-100/70",
      textColor: "text-purple-800",
      iconBg: "bg-purple-100/80",
      hoverBg: "bg-gradient-to-br from-purple-700 to-indigo-800",
      link: "/contact",
    },
    {
      title: "CONNECT WITH US",
      description: "Direct appointment booking, tele-consultation, and 24x7 emergency neuro helpline.",
      icon: <Phone className="w-7 h-7" />,
      bgColor: "bg-rose-50/80 border border-rose-100/70",
      textColor: "text-rose-800",
      iconBg: "bg-rose-100/80",
      hoverBg: "bg-gradient-to-br from-rose-600 to-[#13335b]",
      link: "/contact",
    }
  ];

  return (
    <section className="overflow-hidden">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        {/* Subtle curved background */}
        <div className="absolute inset-0 bg-gray-50/60 rounded-full scale-[1.15] -z-10 transform -translate-y-24 h-[120%] pointer-events-none"></div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 relative z-10">
          {cards.map((card, index) => (
            <Link
              key={index}
              to={card.link}
              className={`group relative overflow-hidden rounded-3xl p-6 flex flex-col items-start ${card.bgColor} shadow-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl cursor-pointer block no-underline`}
            >
              {/* Expanding curved color wave on hover */}
              <div
                className={`absolute -bottom-20 -right-20 w-48 h-48 rounded-full ${card.hoverBg} transition-transform duration-700 ease-out transform scale-0 group-hover:scale-[4.5] pointer-events-none z-0`}
              />

              {/* Icon Container */}
              <div
                className={`relative z-10 w-14 h-14 rounded-2xl ${card.iconBg} flex items-center justify-center mb-5 transition-all duration-500 group-hover:bg-white/20 group-hover:scale-110 shadow-sm ${card.textColor} group-hover:text-white`}
              >
                {card.icon}
              </div>

              {/* Title */}
              <h3
                className={`relative z-10 font-bold text-lg mb-2 tracking-wide transition-colors duration-500 ${card.textColor} group-hover:text-white`}
              >
                {card.title}
              </h3>

              {/* Description */}
              <p className="relative z-10 text-gray-600 mb-6 text-sm leading-relaxed transition-colors duration-500 group-hover:text-white/90">
                {card.description}
              </p>

              {/* Learn More link */}
              <div
                className={`relative z-10 flex items-center mt-auto font-semibold text-sm transition-colors duration-500 ${card.textColor} group-hover:text-white`}
              >
                <span>Learn More</span>
                <svg
                  className="w-4 h-4 ml-2 transition-transform duration-500 transform group-hover:translate-x-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfoCards;
