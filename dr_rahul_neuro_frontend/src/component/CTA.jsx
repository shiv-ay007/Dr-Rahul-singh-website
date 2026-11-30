import React, { useEffect } from "react";
import { 
  Calendar, 
  Phone, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Activity, 
  Brain, 
  Award, 
  HeartPulse 
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";
import bgimg from "../assets/background.jpg";

const CTA = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const navigate = useNavigate();

  return (
    <section
      className="relative py-20 lg:py-24 flex items-center bg-cover bg-center px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{ backgroundImage: `url(${bgimg})` }}
    >
      {/* Dark Minimal Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/98 via-slate-950/90 to-slate-900/85 backdrop-blur-[2px]"></div>

      <div className="relative w-full max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Heading, Subheading & Action Buttons */}
          <div className="lg:col-span-7">
            {/* Subtle Pill Tag */}
            <div 
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-teal-300 text-xs font-semibold mb-6"
              data-aos="fade-up"
            >
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
              Emergency & Routine Neuro Consultations Available
            </div>

            {/* Heading */}
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight tracking-tight"
              data-aos="fade-up"
            >
              Schedule Your Consultation Today
            </h2>

            {/* Subheading */}
            <p
              className="text-sm md:text-base lg:text-lg text-slate-300 mb-8 max-w-2xl font-light leading-relaxed"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              World-class surgical care by Dr. Rahul Singh. Book your in-person OPD appointment or emergency consultation now.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row justify-start gap-4 mb-8"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <button
                className="inline-flex items-center justify-center gap-2.5 bg-teal-600 hover:bg-teal-500 text-white py-3.5 px-8 rounded-xl transition-all duration-200 text-sm sm:text-base font-semibold shadow-lg hover:shadow-teal-500/25 cursor-pointer"
                onClick={() => navigate("/contact")}
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a 
                href="tel:8400136465"
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/25 text-white py-3.5 px-8 rounded-xl hover:bg-white hover:text-slate-900 transition-all duration-200 text-sm sm:text-base font-medium cursor-pointer"
              >
                <Phone className="w-4 h-4 text-teal-300" />
                <span>Call Helpline Directly</span>
              </a>
            </div>

            {/* Additional Info Checklist */}
            <div 
              className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-slate-300 text-xs sm:text-sm font-light"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400" /> Same-day appointments available
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400" /> Minimal hospital wait times
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400" /> Transparent second opinions
              </span>
            </div>
          </div>

          {/* Right Column: Animated Doctor Visual & Clinical Monitor Card */}
          <div 
            className="lg:col-span-5 w-full relative"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            {/* Ambient background blur glows */}
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-teal-500/15 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div>

            {/* Main Glassmorphic Card */}
            <div className="relative rounded-3xl bg-slate-900/80 backdrop-blur-xl border border-white/15 p-6 sm:p-7 shadow-2xl overflow-hidden group">
              
              {/* Animated Neural/Pulse Glow Strip along top border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-300 to-indigo-500 animate-pulse"></div>

              {/* Doctor Profile Header with Live Status */}
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div className="flex items-center gap-3.5">
                  <div className="relative">
                    <img 
                      src="https://www.drrahulneurosurgeon.com/Content/assets/images/img2.jpg" 
                      alt="Dr. Rahul Singh" 
                      className="w-13 h-13 rounded-2xl object-cover border-2 border-teal-400/60 shadow-md"
                    />
                    <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-slate-900"></span>
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base flex items-center gap-1.5">
                      <span>Dr. Rahul Singh</span>
                      <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
                    </h4>
                    <p className="text-teal-300 text-xs font-medium">MCh Neurosurgery (BHU, Varanasi)</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Active OPD
                </span>
              </div>

              {/* Animated ECG Pulse Heartbeat Monitor */}
              <div className="py-4 relative">
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                  <span className="flex items-center gap-1.5 font-mono text-teal-300 font-semibold tracking-wider">
                    <Activity className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
                    NEURO MONITOR
                  </span>
                  <span className="text-emerald-400 font-mono font-bold tracking-wider">LIVE STATUS: READY</span>
                </div>

                {/* SVG Animated ECG Line */}
                <div className="relative h-12 w-full overflow-hidden bg-slate-950/70 rounded-xl border border-white/10 flex items-center px-2">
                  <svg className="w-full h-8 stroke-teal-400 fill-none" viewBox="0 0 320 32" preserveAspectRatio="none">
                    <path
                      d="M0,16 L40,16 L50,16 L58,4 L66,28 L74,10 L82,22 L90,16 L140,16 L150,16 L158,4 L166,28 L174,10 L182,22 L190,16 L240,16 L250,16 L258,4 L266,28 L274,10 L282,22 L290,16 L320,16"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="animate-pulse"
                    />
                  </svg>
                </div>
              </div>

              {/* Today's Consultation Schedule Cards */}
              <div className="space-y-2.5 pt-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Today's Consultation Schedule
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-teal-400/40 transition-colors flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-xs font-bold">Morning OPD</span>
                      <span className="text-[10px] font-bold text-teal-400 bg-teal-950/60 border border-teal-800/40 px-1.5 py-0.5 rounded">
                        Available
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400">10:00 AM - 01:00 PM</div>
                  </div>

                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-teal-400/40 transition-colors flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-xs font-bold">Evening OPD</span>
                      <span className="text-[10px] font-bold text-teal-400 bg-teal-950/60 border border-teal-800/40 px-1.5 py-0.5 rounded">
                        Available
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400">05:00 PM - 08:00 PM</div>
                  </div>
                </div>
              </div>

              {/* Micro-Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-4 mt-4 border-t border-white/10 text-[11px]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                  <Brain className="w-3.5 h-3.5 text-teal-400" />
                  Minimally Invasive
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  2500+ Surgeries
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                  <HeartPulse className="w-3.5 h-3.5 text-rose-400" />
                  24/7 Trauma Care
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTA;