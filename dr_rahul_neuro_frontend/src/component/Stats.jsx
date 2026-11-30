import React, { useState, useEffect, useRef } from "react";
import { Users, Clock, Award, Activity, HeartPulse, CheckCircle2 } from "lucide-react";

// Smooth Counting Animation Component
const Counter = ({ end, duration = 2000, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime = null;

          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            // Smooth ease-out cubic curve
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOut * end));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(end);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.15 }
    );

    const currentElem = elementRef.current;
    if (currentElem) {
      observer.observe(currentElem);
    }

    return () => {
      if (currentElem) observer.unobserve(currentElem);
    };
  }, [end, duration]);

  return (
    <span ref={elementRef}>
      {count}
      {suffix}
    </span>
  );
};

const ClinicStats = () => {
  const stats = [
    {
      id: 1,
      icon: <Users className="text-teal-600 h-6 w-6 sm:h-7 sm:w-7" />,
      end: 10000,
      duration: 2200,
      suffix: "+",
      label: "PATIENTS CONSULTED",
      numberColor: "text-white",
    },
    {
      id: 2,
      icon: <Clock className="text-teal-600 h-6 w-6 sm:h-7 sm:w-7" />,
      end: 15,
      duration: 1500,
      suffix: "+",
      label: "YEARS EXPERIENCE",
      numberColor: "text-teal-400",
    },
    {
      id: 3,
      icon: <Activity className="text-teal-600 h-6 w-6 sm:h-7 sm:w-7" />,
      end: 2500,
      duration: 2000,
      suffix: "+",
      label: "SUCCESSFUL SURGERIES",
      numberColor: "text-white",
    },
    {
      id: 4,
      icon: <CheckCircle2 className="text-teal-600 h-6 w-6 sm:h-7 sm:w-7" />,
      end: 98,
      duration: 1800,
      suffix: "%",
      label: "SATISFACTION RATE",
      numberColor: "text-teal-400",
    },
    {
      id: 5,
      icon: <HeartPulse className="text-teal-600 h-6 w-6 sm:h-7 sm:w-7" />,
      end: 24,
      duration: 1200,
      suffix: "/7",
      label: "EMERGENCY NEURO CARE",
      numberColor: "text-white",
      hiddenOnMobile: false,
    },
  ];

  return (
    <section className="py-14 lg:py-18 relative overflow-hidden bg-slate-900 border-y border-slate-800">
      {/* Subtle ambient glows */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 lg:gap-8 text-center w-full">
          {stats.map((item) => (
            <div
              key={item.id}
              className={`p-3 group hover:transform hover:-translate-y-1 transition-all duration-300 cursor-pointer ${
                item.hiddenOnMobile ? "hidden md:block" : ""
              }`}
            >
              {/* Icon Container */}
              <div className="mb-4 flex justify-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:bg-white/15 transition-all duration-300">
                  {item.icon}
                </div>
              </div>

              {/* Animated Counting Number */}
              <div
                className={`${item.numberColor} lg:text-3xl sm:text-2xl text-xl font-bold mb-1 tracking-tight transition-colors duration-300`}
              >
                <Counter end={item.end} duration={item.duration} suffix={item.suffix} />
              </div>

              {/* Stat Label */}
              <div className="text-slate-400 font-medium text-[11px] sm:text-xs tracking-wider uppercase">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClinicStats;