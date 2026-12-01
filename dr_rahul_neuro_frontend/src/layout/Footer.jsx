import { useState } from 'react';
import {
  Facebook,
  Youtube,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Clock,
  ShieldCheck,
  Brain,
  ExternalLink
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import codecrafterLogo from '../assets/codecrafter-logo.webp';
import logo from '../assets/logo1.png';

export default function Footer() {
  const [year] = useState(new Date().getFullYear());

  return (
    <footer className="relative bg-[#0a0a0a] text-slate-300 border-t border-neutral-900">
      {/* Decorative Accent Top Line */}
      <div className="h-1 bg-gradient-to-r from-teal-500 via-neutral-700 to-teal-500"></div>

      {/* Main Footer Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-5 lg:pt-12 lg:pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

          {/* Column 1: Doctor Profile & Brand */}
          <div className="space-y-6">
            <NavLink to="/" className="inline-flex items-center gap-3.5 group">
              <img 
                src={logo} 
                alt="Dr. Rahul Singh Neurosurgeon" 
                className="h-14 w-auto object-contain bg-white rounded-xl p-1.5 shadow-sm group-hover:scale-102 transition-transform" 
              />
            </NavLink>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Dr. Rahul Singh is a Senior Neurosurgeon in Lucknow with over 15+ years of surgical expertise in brain tumors, complex spine disorders, and minimally invasive neuroendoscopy.
            </p>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                Connect With Us
              </span>
              <div className="flex items-center space-x-2.5">
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-neutral-900 hover:bg-teal-600 text-slate-300 hover:text-white flex items-center justify-center border border-neutral-800 transition-all duration-200"
                  aria-label="Facebook"
                >
                  <Facebook size={16} />
                </a>
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-neutral-900 hover:bg-rose-600 text-slate-300 hover:text-white flex items-center justify-center border border-neutral-800 transition-all duration-200"
                  aria-label="YouTube"
                >
                  <Youtube size={16} />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-neutral-900 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center border border-neutral-800 transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-neutral-900 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center border border-neutral-800 transition-all duration-200"
                  aria-label="Instagram"
                >
                  <Instagram size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Specialties & Treatments */}
          <div>
            <h3 className="text-white text-base font-bold mb-5 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-teal-500 rounded-full"></span>
              <span>Treatments</span>
            </h3>

            <ul className="space-y-2.5 text-xs sm:text-sm">
              {[
                { label: "Brain Tumor Surgery", link: "/brain-tumor/brain-surgery" },
                { label: "Spine Surgery", link: "/treatments/spine-surgery" },
                { label: "Minimally Invasive Spine Surgery", link: "/neurosurgery/minimally-invasive-spine-surgery" },
                { label: "Neuroendoscopy", link: "/treatments/neuroendoscopy" },
                { label: "Pediatric Brain Disorders", link: "/brain-tumor/pediatric-brain-disorders" },
                { label: "Infective Brain Disorders", link: "/brain-tumor/infective-brain-disorders" },
              ].map((item, index) => (
                <li key={index}>
                  <NavLink
                    to={item.link}
                    className={({ isActive }) =>
                      `flex items-center gap-2 text-slate-400 hover:text-white transition-colors duration-200 ${
                        isActive ? 'text-teal-400 font-semibold' : ''
                      }`
                    }
                  >
                    <ChevronRight size={13} className="text-teal-500 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div>
            <h3 className="text-white text-base font-bold mb-5 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-teal-500 rounded-full"></span>
              <span>Quick Links</span>
            </h3>

            <ul className="space-y-2.5 text-xs sm:text-sm">
              {[
                { label: "About Dr. Rahul Singh", link: "/about" },
                { label: "Patient Testimonials", link: "/testimonials" },
                { label: "Photo Gallery", link: "/gallery/photos" },
                { label: "Video Gallery", link: "/gallery/videos" },
                { label: "Neurosurgery Blog", link: "/blog" },
                { label: "Contact & OPD Schedule", link: "/contact" },
                { label: "Feedback Form", link: "/feedback" },
              ].map((item, index) => (
                <li key={index}>
                  <NavLink
                    to={item.link}
                    className={({ isActive }) =>
                      `flex items-center gap-2 text-slate-400 hover:text-white transition-colors duration-200 ${
                        isActive ? 'text-teal-400 font-semibold' : ''
                      }`
                    }
                  >
                    <ChevronRight size={13} className="text-neutral-600 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Clinic Info & Map */}
          <div>
            <h3 className="text-white text-base font-bold mb-5 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-teal-500 rounded-full"></span>
              <span>Find & Contact Us</span>
            </h3>

            <div className="space-y-3.5 text-xs sm:text-sm">
              <a
                href="https://www.google.co.in/maps/place/Dr+Rahul+Singh,+Neurosurgeon+in+Lucknow+(Brain,+Spine+%26+Peripheral+nerve+Surgeon)/@26.9227029,80.9444065,17z"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-slate-400 hover:text-white transition-colors group"
              >
                <MapPin size={16} className="text-teal-500 shrink-0 mt-0.5" />
                <span className="leading-snug">
                  Landmark Advance Neurospine Care Hospital, Jankipuram, Lucknow, UP
                </span>
              </a>

              <a 
                href="tel:8400136465" 
                className="flex items-center gap-2.5 text-slate-400 hover:text-teal-400 transition-colors"
              >
                <Phone size={15} className="text-teal-500 shrink-0" />
                <span>+91 8400136465</span>
              </a>

              <a 
                href="mailto:info@drrahulneurosurgeon.com" 
                className="flex items-center gap-2.5 text-slate-400 hover:text-teal-400 transition-colors break-all"
              >
                <Mail size={15} className="text-teal-500 shrink-0" />
                <span>info@drrahulneurosurgeon.com</span>
              </a>

              <div className="flex items-center gap-2.5 text-slate-400">
                <Clock size={15} className="text-teal-500 shrink-0" />
                <span>Mon - Sat: 10:00 AM - 8:00 PM</span>
              </div>

              {/* Map embed thumbnail */}
              <div className="rounded-xl overflow-hidden h-28 border border-neutral-800 mt-2">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.3945773634146!2d80.94440647489535!3d26.922702859662163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bff512d12f739%3A0x36467f3f86abd718!2sDr%20Rahul%20Singh%2C%20Neurosurgeon%20in%20Lucknow!5e0!3m2!1sen!2sin!4v1748343420506!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  allowFullScreen=""
                  loading="lazy"
                  title="Dr. Rahul Singh Clinic Location"
                ></iframe>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Centered White Powered By */}
        <div className="border-t border-neutral-900 mt-8 pt-4 grid grid-cols-1 md:grid-cols-3 items-center gap-3 text-xs text-slate-400">
          <p className="text-center md:text-left">
            © {year} Dr. Rahul Singh Neurosurgeon. All rights reserved.
          </p>

          <div className="flex justify-center">
            <a 
              href="https://codecrafter.co.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors group"
            >
              <span className="font-medium">Powered by:</span>
              <img 
                src={codecrafterLogo} 
                alt="Code Crafter" 
                className="h-8 sm:h-9 w-auto object-contain brightness-0 invert opacity-95 group-hover:opacity-100 transition-opacity" 
              />
            </a>
          </div>

          <div className="hidden md:block"></div>
        </div>
      </div>
    </footer>
  );
}