import React, { useState, useEffect, useRef } from "react";
import { Hospital, Clock, Microscope, Baby, Activity } from "lucide-react";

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
      icon: <Hospital className="text-[#13335b] h-8 w-8" />,
      end: 10000,
      duration: 2200,
      suffix: "+",
      label: "HAPPY PATIENTS",
      numberColor: "text-white",
    },
    {
      id: 2,
      icon: <Clock className="text-[#13335b] h-8 w-8" />,
      end: 4,
      duration: 1500,
      suffix: "+",
      label: "YEARS EXPERIENCE",
      numberColor: "text-yellow-400",
    },
    {
      id: 3,
      icon: <Microscope className="text-[#13335b] h-8 w-8" />,
      end: 10000,
      duration: 2200,
      suffix: "+",
      label: "TOTAL CASES SOLVED",
      numberColor: "text-white",
    },
    {
      id: 4,
      icon: <Activity className="text-[#13335b] h-8 w-8" />,
      end: 5000,
      duration: 2000,
      suffix: "+",
      label: "SUCCESSFUL SURGERIES",
      numberColor: "text-white",
    },
    {
      id: 5,
      icon: <Baby className="text-[#13335b] h-8 w-8" />,
      end: 7000,
      duration: 2100,
      suffix: "+",
      label: "DELIVERIES",
      numberColor: "text-white",
      hiddenOnMobile: true,
    },
  ];

  return (
    <section
      className="py-10 relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${hexToRgba('#13335b', 0.95)}, ${hexToRgba('#3b628b', 0.88)})`,
      }}
    >
      <div className="container mx-auto px-4 flex items-center justify-center flex-col">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 lg:gap-8 text-center mx-auto w-full max-w-6xl">
          {stats.map((item) => (
            <div
              key={item.id}
              className={`p-4 group hover:transform hover:-translate-y-1.5 transition-all duration-300 cursor-pointer ${
                item.hiddenOnMobile ? "hidden md:block" : ""
              }`}
            >
              {/* Icon in Pure White Circle */}
              <div className="mb-4 flex justify-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-white/20 transition-all duration-300">
                  {item.icon}
                </div>
              </div>

              {/* Animated Counting Number */}
              <div
                className={`${item.numberColor} lg:text-5xl text-3xl sm:text-4xl font-bold mb-2 tracking-tight group-hover:text-yellow-300 transition-colors duration-300`}
              >
                <Counter end={item.end} duration={item.duration} suffix={item.suffix} />
              </div>

              {/* Stat Label */}
              <div className="text-white font-semibold text-xs sm:text-sm lg:text-sm tracking-wider uppercase opacity-90">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Helper function to convert hex to rgba for gradient backgrounds
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default ClinicStats;
