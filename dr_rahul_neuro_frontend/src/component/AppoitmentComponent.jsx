import React from 'react';
import { Calendar, ArrowRight, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import bg from '../assets/pattern-2.png';

function AppointmentCard() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 py-14 lg:py-18 border-y border-slate-800">
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "contain",
          backgroundPosition: "center",
        }}
      ></div>
      
      <div className="w-full max-w-7xl relative z-10 mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-teal-500/15 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-3 backdrop-blur-sm border border-teal-500/25">
            Expert Neuro Consultation
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-snug">
            Book Your Consultation With <br className="hidden sm:inline" /> Lucknow's Leading Neurosurgeon
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-2 max-w-xl">
            Get personalized clinical evaluation, MRI review, and clear surgical guidance directly from Dr. Rahul Singh.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <a
            href="tel:8400136465"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold border border-white/20 transition-all cursor-pointer"
          >
            <Phone className="w-4 h-4 text-teal-300" />
            <span>Call +91 8400136465</span>
          </a>
          <button
            onClick={() => navigate("/contact")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs sm:text-sm font-semibold shadow-lg hover:shadow-teal-500/25 transition-all cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default AppointmentCard;