import React, { useState, useEffect, useRef } from "react";
import { Users, Clock, Activity, HeartPulse, CheckCircle2 } from "lucide-react";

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
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const ClinicStats = () => {
  const stats = [
    {
      id: 1,
      icon: <Users className="text-teal-700 h-5 w-5 sm:h-6 sm:w-6" />,
      end: 10000,
      duration: 2200,
      prefix: "+",
      suffix: "",
      title: "Patients Consulted",
      subtitle: "Compassionate brain & spine care",
    },
    {
      id: 2,
      icon: <Clock className="text-teal-700 h-5 w-5 sm:h-6 sm:w-6" />,
      end: 15,
      duration: 1500,
      prefix: "+",
      suffix: "",
      title: "Years Experience",
      subtitle: "Dedicated neurosurgical excellence",
    },
    {
      id: 3,
      icon: <Activity className="text-teal-700 h-5 w-5 sm:h-6 sm:w-6" />,
      end: 2500,
      duration: 2000,
      prefix: "+",
      suffix: "",
      title: "Successful Surgeries",
      subtitle: "Precision micro-neurosurgery",
    },
    {
      id: 4,
      icon: <CheckCircle2 className="text-teal-700 h-5 w-5 sm:h-6 sm:w-6" />,
      end: 98,
      duration: 1800,
      prefix: "",
      suffix: "%",
      title: "Satisfaction Rate",
      subtitle: "Verified patient recovery trust",
    },
    {
      id: 5,
      icon: <HeartPulse className="text-teal-700 h-5 w-5 sm:h-6 sm:w-6" />,
      end: 24,
      duration: 1200,
      prefix: "",
      suffix: "/7",
      title: "Emergency Neuro Care",
      subtitle: "Rapid trauma & critical response",
    },
  ];

  return (
    <section className="py-16 lg:py-20 relative overflow-hidden bg-minimal-rings border-y border-teal-100/70">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Header Matching Clean Mint Aesthetic */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <div className="inline-flex items-center gap-3 text-teal-700 text-xs font-bold uppercase tracking-[0.18em] mb-3">
            <span className="w-8 h-[1.5px] bg-teal-600/60"></span>
            <span>Our Track Record of Success</span>
            <span className="w-8 h-[1.5px] bg-teal-600/60"></span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3 leading-tight tracking-tight">
            Thousands of happy patients and years of trusted neurosurgical experience.
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Delivering evidence-based brain and spine surgery with ethical care, precision diagnostics, and faster recovery.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {stats.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3.5 group p-3 rounded-2xl hover:bg-white/60 transition-all duration-300"
            >
              {/* Soft White Circular Icon */}
              <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-teal-100/80 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-teal-300 transition-all duration-300">
                {item.icon}
              </div>

              {/* Number & Copy */}
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-none mb-1">
                  {item.prefix}
                  <Counter end={item.end} duration={item.duration} suffix={item.suffix} />
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-800 mb-0.5">
                  {item.title}
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 leading-snug">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClinicStats;
