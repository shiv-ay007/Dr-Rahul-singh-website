import { useState, useEffect } from 'react';
import { ChevronDown, Menu, X, Phone, Mail, Clock, Facebook, Youtube, Linkedin, Sparkles, Brain, Heart, Camera, Video } from 'lucide-react';
import AppointmentModal from '../component/AppointmentModal';
import AppointmentModal2 from '../component/AppointmentModal2';
import logo from '../assets/logo1.png';
import { Link, useNavigate } from 'react-router-dom';

import neurosurgeryData from '../Data/NeurosurgeryData';  //neuro dropdown data

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const navigate=useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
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
      {/* Top Info Bar (scrolls with page) */}
      <div className="w-full relative z-40 bg-gradient-to-r from-[#13335b] via-[#3b628b] to-[#13335b]">
        <div className="bg-white/10 backdrop-blur-md border-b border-white/20 text-white py-1 px-4 md:px-8">
          <div className="w-full mx-auto flex flex-col md:flex-row md:justify-between items-center container">
            {/* Left side - Phone and Email */}
            <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6">
              <div className="flex items-center group hover:scale-105 transition-transform duration-300">
                <div className="bg-blue-400/20 p-1 rounded-full mr-2 group-hover:bg-blue-400/30 transition-all duration-300">
                  <Phone className="h-4 w-4 text-blue-300" />
                </div>
                <a href="tel:8400136465" className="text-sm hover:text-yellow-300 transition-colors duration-300">
                  +91 8400136465
                </a>
              </div>
              
              <span className="hidden md:inline-block text-white/40">|</span>
              
              <div className="flex items-center group hover:scale-105 transition-transform duration-300">
                <div className="bg-blue-400/20 p-1 rounded-full mr-2 group-hover:bg-blue-400/30 transition-all duration-300">
                  <Mail className="h-4 w-4 text-blue-300" />
                </div>
                <a href="mailto:info@drrahulneurosurgeon.com" className="text-sm hover:text-yellow-300 transition-colors duration-300">
                  info@drrahulneurosurgeon.com
                </a>
              </div>
            </div>
            
            {/* Right side - Appointment Button */}
            <button 
              onClick={() => navigate("/contact")} 
              className="relative group bg-gradient-to-r from-[#13335b] to-[#3b628b] hover:from-[#3b628b] hover:to-[#13335b] text-white font-bold py-2 px-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden mt-2 md:mt-0"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative flex items-center"  >
                <Sparkles className="h-4 w-4 mr-2 animate-spin group-hover:animate-pulse" />
                APPOINTMENT
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation - Fixed / Sticky at top */}
      <header className={`sticky top-0 z-50 w-full bg-white transition-all duration-300 ${scrolled ? 'shadow-xl shadow-[#13335b]/15' : 'shadow-md'}`}>
          <div className="w-full mx-auto flex justify-between items-center py-1 px-4">
            
            {/* Enhanced Logo Section */}
            <div className="flex items-center group">
              <Link to={"/"}>
                            <div className="relative">
                <img 
                  src={logo} 
                  alt="Dr. Rahul Logo" 
                  className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#13335b]/10 to-[#3b628b]/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              </Link>

            </div>

            {/* Mobile Menu Button with Animation */}
            <div className="lg:hidden">
              <button
                onClick={toggleMobileMenu}
                className="relative p-2 text-gray-700 hover:text-[#13335b] focus:outline-none group"
              >
                <div className="absolute inset-0 bg-[#3b628b]/10 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                <div className="relative">
                  {mobileMenuOpen ? (
                    <X className="h-6 w-6 transform rotate-180 transition-transform duration-300" />
                  ) : (
                    <Menu className="h-6 w-6 transition-transform duration-300" />
                  )}
                </div>
              </button>
            </div>

            {/* Enhanced Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-2 text-lg">
              <div className="relative group">
                <Link 
                  to="/"
                  className="flex items-center text-gray-700 hover:text-[#13335b] font-medium transition-all duration-300 hover:scale-105 py-2 px-3 rounded-lg hover:bg-[#3b628b]/10"
                >
                  Home
                </Link>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#13335b] to-[#3b628b] group-hover:w-full transition-all duration-500"></div>
              </div>

              <div className="relative group">
                <Link 
                  to="/about"
                  className="flex items-center text-gray-700 hover:text-[#13335b] font-medium transition-all duration-300 hover:scale-105 py-2 px-3 rounded-lg hover:bg-[#3b628b]/10"
                >
                  About Us
                </Link>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#13335b] to-[#3b628b] group-hover:w-full transition-all duration-500"></div>
              </div>

              {/* Treatment Offered Dropdown */}
              <div className="relative group">
                <div
                  className="flex items-center text-gray-700 hover:text-[#13335b] font-medium transition-all duration-300 hover:scale-105 py-2 px-3 rounded-lg hover:bg-[#3b628b]/10 cursor-pointer"
                >
                  Treatment Offered
                  <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
                </div>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#13335b] to-[#3b628b] group-hover:w-full transition-all duration-500"></div>
                
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <Link 
                    to="/treatments/brain-surgery" 
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#3b628b]/10 hover:text-[#13335b] transition-all duration-300"
                  >
                    {/* <Brain className="h-4 w-4 mr-2 inline" /> */}
                    Brain Surgery
                  </Link>
                  <Link 
                    to="/treatments/spine-surgery" 
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#3b628b]/10 hover:text-[#13335b] transition-all duration-300"
                  >
                    Spine Surgery
                  </Link>
                  <Link 
                    to="/treatments/neuroendoscopy" 
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#3b628b]/10 hover:text-[#13335b] transition-all duration-300"
                  >
                    Neuroendoscopy
                  </Link>
                </div>
              </div>

              <div className="relative group">
                <Link 
                  to="/testimonials"
                  className="flex items-center text-gray-700 hover:text-[#13335b] font-medium transition-all duration-300 hover:scale-105 py-2 px-3 rounded-lg hover:bg-[#3b628b]/10"
                >
                  {/* <Heart className="h-4 w-4 mr-2" /> */}
                  Testimonials
                </Link>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#13335b] to-[#3b628b] group-hover:w-full transition-all duration-500"></div>
              </div>

              {/* Gallery Dropdown */}
              <div className="relative group">
                <div
                  className="flex items-center text-gray-700 hover:text-[#13335b] font-medium transition-all duration-300 hover:scale-105 py-2 px-3 rounded-lg hover:bg-[#3b628b]/10 cursor-pointer"
                >
                  Gallery
                  <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
                </div>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#13335b] to-[#3b628b] group-hover:w-full transition-all duration-500"></div>
                
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <Link 
                    to="/gallery/photos" 
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#3b628b]/10 hover:text-[#13335b] transition-all duration-300"
                  >
                    {/* <Camera className="h-4 w-4 mr-2 inline" /> */}
                    Photo Gallery
                  </Link>
                  <Link 
                    to="/gallery/videos" 
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#3b628b]/10 hover:text-[#13335b] transition-all duration-300"
                  >
                    {/* <Video className="h-4 w-4 mr-2 inline" /> */}
                    Video Gallery
                  </Link>
                </div>
              </div>

              <div className="relative group">
                <Link 
                  to="/blog"
                  className="flex items-center text-gray-700 hover:text-[#13335b] font-medium transition-all duration-300 hover:scale-105 py-2 px-3 rounded-lg hover:bg-[#3b628b]/10"
                >
                  Blog
                </Link>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#13335b] to-[#3b628b] group-hover:w-full transition-all duration-500"></div>
              </div>

              <div className="relative group">
                <Link 
                  to="/contact"
                  className="flex items-center text-gray-700 hover:text-[#13335b] font-medium transition-all duration-300 hover:scale-105 py-2 px-3 rounded-lg hover:bg-[#3b628b]/10"
                >
                  Contact Us
                </Link>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#13335b] to-[#3b628b] group-hover:w-full transition-all duration-500"></div>
              </div>
            </nav>
          </div>

          {/* Enhanced Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-white/95 backdrop-blur-lg shadow-inner border-t border-[#3b628b]/20">
              <div className="px-4 py-4 space-y-2">
                <Link 
                  to="/" 
                  className="block py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-[#3b628b]/10 hover:to-[#13335b]/10 rounded-lg transition-all duration-300 hover:text-[#13335b] hover:scale-105 hover:shadow-md"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                
                <Link 
                  to="/about" 
                  className="block py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-[#3b628b]/10 hover:to-[#13335b]/10 rounded-lg transition-all duration-300 hover:text-[#13335b] hover:scale-105 hover:shadow-md"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About Us
                </Link>

                {/* Mobile Treatment Offered Dropdown */}
                <div>
                  <button
                    onClick={() => toggleDropdown('mobileTreatments')}
                    className="flex items-center justify-between w-full py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-[#3b628b]/10 hover:to-[#13335b]/10 rounded-lg transition-all duration-300 hover:text-[#13335b]"
                  >
                    Treatment Offered
                    <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-300 ${activeDropdown === 'mobileTreatments' ? 'transform rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === 'mobileTreatments' && (
                    <div className="pl-4 space-y-1 mt-1">
                      <Link 
                        to="/treatments/brain-surgery" 
                        className="block py-2 px-3 text-sm text-gray-600 hover:bg-[#3b628b]/10 rounded transition-all duration-300"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Brain className="h-4 w-4 mr-2 inline" />
                        Brain Surgery
                      </Link>
                      <Link 
                        to="/treatment/spine-surgery" 
                        className="block py-2 px-3 text-sm text-gray-600 hover:bg-[#3b628b]/10 rounded transition-all duration-300"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Spine Surgery
                      </Link>
                      <Link 
                        to="/treatment/neuroendoscopy" 
                        className="block py-2 px-3 text-sm text-gray-600 hover:bg-[#3b628b]/10 rounded transition-all duration-300"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Neuroendoscopy
                      </Link>
                    </div>
                  )}
                </div>

                <Link 
                  to="/testimonials" 
                  className="block py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-[#3b628b]/10 hover:to-[#13335b]/10 rounded-lg transition-all duration-300 hover:text-[#13335b] hover:scale-105 hover:shadow-md"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {/* <Heart className="h-4 w-4 mr-2 inline" /> */}
                  Testimonials
                </Link>

                {/* Mobile Gallery Dropdown */}
                <div>
                  <button
                    onClick={() => toggleDropdown('mobileGallery')}
                    className="flex items-center justify-between w-full py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-[#3b628b]/10 hover:to-[#13335b]/10 rounded-lg transition-all duration-300 hover:text-[#13335b]"
                  >
                    Gallery
                    <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-300 ${activeDropdown === 'mobileGallery' ? 'transform rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === 'mobileGallery' && (
                    <div className="pl-4 space-y-1 mt-1">
                      <Link 
                        to="/gallery/photos" 
                        className="block py-2 px-3 text-sm text-gray-600 hover:bg-[#3b628b]/10 rounded transition-all duration-300"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Camera className="h-4 w-4 mr-2 inline" />
                        Photo Gallery
                      </Link>
                      <Link 
                        to="/gallery/videos" 
                        className="block py-2 px-3 text-sm text-gray-600 hover:bg-[#3b628b]/10 rounded transition-all duration-300"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Video className="h-4 w-4 mr-2 inline" />
                        Video Gallery
                      </Link>
                    </div>
                  )}
                </div>

                <Link 
                  to="/blog" 
                  className="block py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-[#3b628b]/10 hover:to-[#13335b]/10 rounded-lg transition-all duration-300 hover:text-[#13335b] hover:scale-105 hover:shadow-md"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Blog
                </Link>

                <Link 
                  to="/contact" 
                  className="block py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-[#3b628b]/10 hover:to-[#13335b]/10 rounded-lg transition-all duration-300 hover:text-[#13335b] hover:scale-105 hover:shadow-md"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          )}
      </header>
    </>
  );
}