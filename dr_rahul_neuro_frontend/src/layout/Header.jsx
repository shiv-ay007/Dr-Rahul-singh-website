import { useState, useEffect } from 'react';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  Clock, 
  Calendar,
  Camera, 
  Video, 
  ArrowRight
} from 'lucide-react';
import AppointmentModal2 from '../component/AppointmentModal2';
import logo from '../assets/logo1.png';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;

  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    if (path === '/gallery') return pathname.startsWith('/gallery');
    if (path === '/blog') return pathname.startsWith('/blog');
    if (path === '/treatments/brain-surgery') {
      return pathname.startsWith('/treatments/brain-surgery') || pathname.startsWith('/brain-tumor');
    }
    if (path === '/treatments/spine-surgery') {
      return pathname === '/treatments/spine-surgery';
    }
    if (path === '/treatments/neuroendoscopy') {
      return pathname.startsWith('/treatments/neuroendoscopy') || pathname.startsWith('/neurosurgery');
    }
    return pathname === path || pathname.startsWith(path + '/');
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <>
      <AppointmentModal2
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Top Info Bar (Minimal Dark Slate / Charcoal) */}
      <div className="w-full relative z-40 bg-slate-900 text-slate-300 text-xs py-1.5 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between items-center gap-2">
          {/* Left: Contact Info */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-xs">
            <a href="tel:8400136465" className="flex items-center gap-1.5 hover:text-teal-400 transition-colors">
              <Phone className="h-3.5 w-3.5 text-teal-400" />
              <span>+91 8400136465</span>
            </a>
            
            <span className="hidden sm:inline text-slate-700">|</span>
            
            <a href="mailto:info@drrahulneurosurgeon.com" className="flex items-center gap-1.5 hover:text-teal-400 transition-colors">
              <Mail className="h-3.5 w-3.5 text-teal-400" />
              <span>info@drrahulneurosurgeon.com</span>
            </a>

            <span className="hidden lg:inline text-slate-700">|</span>

            <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
              <Clock className="h-3.5 w-3.5 text-teal-400" />
              <span>Mon - Sat: 10:00 AM - 8:00 PM</span>
            </div>
          </div>
          
          {/* Right: Quick Action Pill */}
          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-teal-300 bg-teal-950/60 px-2.5 py-0.5 rounded-full border border-teal-800/40">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
              Emergency Neuro Helpline Available
            </span>
            <button 
              onClick={() => navigate("/contact")} 
              className="inline-flex items-center gap-1.5 bg-teal-600 hover:bg-teal-500 text-white font-medium text-xs py-1 px-3.5 rounded-full shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
            >
              <Calendar className="h-3 w-3" />
              <span>BOOK APPOINTMENT</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-all duration-300 ${scrolled ? 'shadow-md border-b border-slate-100' : 'shadow-xs border-b border-slate-100/60'}`}>
        <div className="w-full max-w-7xl mx-auto flex justify-between items-center py-2 px-4 sm:px-6 lg:px-8">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center group shrink-0 mr-3">
            <img 
              src={logo} 
              alt="Dr. Rahul Singh Neurosurgeon" 
              className="h-13 sm:h-15 w-auto object-contain transition-transform duration-300 group-hover:scale-102" 
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1 text-[13px] xl:text-[14px]">
            {/* 1. Home */}
            <Link 
              to="/"
              className={`py-2 px-2 xl:px-2.5 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                isActive('/') 
                  ? 'text-slate-900 font-semibold bg-slate-100' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            {/* 2. About Us */}
            <Link 
              to="/about"
              className={`py-2 px-2 xl:px-2.5 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                isActive('/about') 
                  ? 'text-slate-900 font-semibold bg-slate-100' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              About Us
            </Link>

            {/* 3. Brain Surgery */}
            <Link 
              to="/treatments/brain-surgery"
              className={`py-2 px-2 xl:px-2.5 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                isActive('/treatments/brain-surgery') 
                  ? 'text-slate-900 font-semibold bg-slate-100' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Brain Surgery
            </Link>

            {/* 4. Spine Surgery */}
            <Link 
              to="/treatments/spine-surgery"
              className={`py-2 px-2 xl:px-2.5 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                isActive('/treatments/spine-surgery') 
                  ? 'text-slate-900 font-semibold bg-slate-100' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Spine Surgery
            </Link>

            {/* 5. Neuroendoscopy */}
            <Link 
              to="/treatments/neuroendoscopy"
              className={`py-2 px-2 xl:px-2.5 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                isActive('/treatments/neuroendoscopy') 
                  ? 'text-slate-900 font-semibold bg-slate-100' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Neuroendoscopy
            </Link>

            {/* 6. Testimonials */}
            <Link 
              to="/testimonials"
              className={`py-2 px-2 xl:px-2.5 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                isActive('/testimonials') 
                  ? 'text-slate-900 font-semibold bg-slate-100' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Testimonials
            </Link>

            {/* 7. Gallery Dropdown */}
            <div className="relative group">
              <button
                className={`inline-flex items-center gap-1 py-2 px-2 xl:px-2.5 rounded-lg font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActive('/gallery')
                    ? 'text-slate-900 font-semibold bg-slate-100'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <span>Gallery</span>
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
              </button>
              
              <div className="absolute top-full left-0 mt-1 w-44 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                <Link 
                  to="/gallery/photos" 
                  className={`flex items-center gap-2 px-4 py-2 text-xs transition-colors ${
                    pathname === '/gallery/photos' || pathname === '/gallery'
                      ? 'bg-slate-100 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5 text-slate-500" />
                  <span>Photo Gallery</span>
                </Link>
                <Link 
                  to="/gallery/videos" 
                  className={`flex items-center gap-2 px-4 py-2 text-xs transition-colors ${
                    pathname === '/gallery/videos'
                      ? 'bg-slate-100 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Video className="w-3.5 h-3.5 text-slate-500" />
                  <span>Video Gallery</span>
                </Link>
              </div>
            </div>

            {/* 8. Blog */}
            <Link 
              to="/blog"
              className={`py-2 px-2 xl:px-2.5 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                isActive('/blog') 
                  ? 'text-slate-900 font-semibold bg-slate-100' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Blog
            </Link>

            {/* 9. Contact Us */}
            <Link 
              to="/contact"
              className={`py-2 px-2 xl:px-2.5 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                isActive('/contact') 
                  ? 'text-slate-900 font-semibold bg-slate-100' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Desktop Right CTA: Consult Now Button */}
          <div className="hidden lg:flex items-center shrink-0 ml-2">
            <button
              onClick={() => navigate("/contact")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-sm hover:shadow transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Consult Now</span>
              <ArrowRight className="w-3.5 h-3.5 text-teal-400" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center gap-2">
            <a 
              href="tel:8400136465" 
              className="p-2 text-slate-700 bg-slate-100 rounded-lg hover:text-teal-600 transition-colors"
              aria-label="Call Now"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              onClick={toggleMobileMenu}
              className="p-2 text-slate-800 hover:text-slate-950 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl max-h-[85vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-1 text-sm">
              <Link 
                to="/" 
                className={`block py-2 px-3 rounded-lg font-medium transition-colors ${
                  isActive('/') ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              
              <Link 
                to="/about" 
                className={`block py-2 px-3 rounded-lg font-medium transition-colors ${
                  isActive('/about') ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>

              <Link 
                to="/treatments/brain-surgery" 
                className={`block py-2 px-3 rounded-lg font-medium transition-colors ${
                  isActive('/treatments/brain-surgery') ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Brain Surgery
              </Link>

              <Link 
                to="/treatments/spine-surgery" 
                className={`block py-2 px-3 rounded-lg font-medium transition-colors ${
                  isActive('/treatments/spine-surgery') ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Spine Surgery
              </Link>

              <Link 
                to="/treatments/neuroendoscopy" 
                className={`block py-2 px-3 rounded-lg font-medium transition-colors ${
                  isActive('/treatments/neuroendoscopy') ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Neuroendoscopy
              </Link>

              <Link 
                to="/testimonials" 
                className={`block py-2 px-3 rounded-lg font-medium transition-colors ${
                  isActive('/testimonials') ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Testimonials
              </Link>

              {/* Mobile Gallery Accordion */}
              <div>
                <button
                  onClick={() => toggleDropdown('mobileGallery')}
                  className={`flex items-center justify-between w-full py-2 px-3 rounded-lg font-medium transition-colors ${
                    isActive('/gallery') ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>Gallery</span>
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === 'mobileGallery' ? 'transform rotate-180' : ''}`} />
                </button>

                {activeDropdown === 'mobileGallery' && (
                  <div className="pl-4 pr-2 py-2 mt-1 space-y-1 bg-slate-50/70 rounded-xl border border-slate-100">
                    <Link 
                      to="/gallery/photos" 
                      className={`block py-1.5 px-3 text-xs rounded transition-colors ${
                        pathname === '/gallery/photos' || pathname === '/gallery' ? 'text-teal-700 font-semibold' : 'text-slate-600'
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Photo Gallery
                    </Link>
                    <Link 
                      to="/gallery/videos" 
                      className={`block py-1.5 px-3 text-xs rounded transition-colors ${
                        pathname === '/gallery/videos' ? 'text-teal-700 font-semibold' : 'text-slate-600'
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Video Gallery
                    </Link>
                  </div>
                )}
              </div>

              <Link 
                to="/blog" 
                className={`block py-2 px-3 rounded-lg font-medium transition-colors ${
                  isActive('/blog') ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Blog
              </Link>

              <Link 
                to="/contact" 
                className={`block py-2 px-3 rounded-lg font-medium transition-colors ${
                  isActive('/contact') ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </Link>

              <div className="pt-3 mt-2 border-t border-slate-100">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/contact");
                  }}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-center rounded-xl text-sm transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Consult Now</span>
                  <ArrowRight className="w-4 h-4 text-teal-400" />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}