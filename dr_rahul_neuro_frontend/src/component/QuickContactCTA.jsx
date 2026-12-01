import React from 'react';
import { Phone, Calendar } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const QuickContactCTA = () => {
  const navigate = useNavigate();
  const phoneNumber = "8400136465";
  const whatsappUrl = `https://wa.me/918400136465?text=${encodeURIComponent(
    "Hello Dr. Rahul Singh's Clinic, I would like to enquire about a consultation."
  )}`;

  return (
    <>
      {/* Desktop & Tablet Floating WhatsApp Button (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:flex">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#20ba59] transition-all duration-300 hover:scale-110 active:scale-95 shadow-emerald-500/20"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25"></span>
          <FaWhatsapp className="w-6 h-6 relative z-10" />
          <span className="absolute left-14 whitespace-nowrap bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none border border-slate-700">
            Chat on WhatsApp
          </span>
        </a>
      </div>

      {/* Desktop & Tablet Floating Direct Call Button (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex">
        <a
          href={`tel:${phoneNumber}`}
          aria-label="Call Doctor"
          className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-slate-900 text-white shadow-xl hover:bg-slate-800 transition-all duration-300 hover:scale-110 active:scale-95 border border-white/20 shadow-teal-500/20"
        >
          <span className="absolute inset-0 rounded-full bg-teal-500 animate-ping opacity-30"></span>
          <Phone className="w-5 h-5 text-teal-400 relative z-10 group-hover:animate-bounce" />
          <span className="absolute right-14 whitespace-nowrap bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none border border-slate-700">
            Call Clinic: +91 8400136465
          </span>
        </a>
      </div>

      {/* Mobile Bottom Fixed Quick-Action Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 p-2 shadow-2xl flex items-center justify-around gap-2">
        <a
          href={`tel:${phoneNumber}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-900 text-white text-xs font-bold border border-slate-800 active:scale-95 transition-transform"
        >
          <Phone className="w-3.5 h-3.5 text-teal-400" />
          <span>Call Doctor</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#25D366] text-white text-xs font-bold active:scale-95 transition-transform"
        >
          <FaWhatsapp className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={() => navigate("/contact")}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-teal-600 text-white text-xs font-bold active:scale-95 transition-transform cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Visit</span>
        </button>
      </div>
    </>
  );
};

export default QuickContactCTA;
