import React from 'react';
import Slider from 'react-slick';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  Phone, 
  ShieldCheck, 
  Award, 
  Activity, 
  CheckCircle2, 
  ArrowRight,
  Brain,
  Stethoscope
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BannerSlider = () => {
  const navigate = useNavigate();

  const slides = [
    {
      id: 1,
      image: "https://www.drrahulneurosurgeon.com/Content/assets/slider/banner-0.jpg",
      badge: "Senior Neurosurgeon | Lucknow",
      title: "Precision Brain & Spine Surgery by Dr. Rahul Singh",
      subtitle: "Dedicated to cutting-edge minimally invasive techniques, compassionate patient care, and superior surgical outcomes with over 15+ years of excellence.",
      primaryBtn: "Book Consultation",
      primaryLink: "/contact",
      secondaryBtn: "Call 24/7 Helpline",
      secondaryLink: "tel:8400136465",
      isCall: true,
      highlights: [
        "15+ Years Clinical Experience",
        "2500+ Successful Surgeries",
        "KGMU & BHU Alumni"
      ]
    },
    {
      id: 2,
      image: "https://www.drrahulneurosurgeon.com/Content/assets/slider/baner1.jpeg",
      badge: "Minimally Invasive Spine Care",
      title: "Fast Recovery & Relief From Chronic Spine & Disc Pain",
      subtitle: "Endoscopic discectomy, spinal fusion, and decompression with minimal incisions, reduced muscle trauma, and faster return to active life.",
      primaryBtn: "Explore Spine Care",
      primaryLink: "/treatments/spine-surgery",
      secondaryBtn: "Book Consultation",
      secondaryLink: "/contact",
      highlights: [
        "Smaller Keyhole Incisions",
        "Minimal Blood Loss",
        "Rapid Hospital Discharge"
      ]
    },
    {
      id: 3,
      image: "https://www.drrahulneurosurgeon.com/Content/assets/slider/banner-1.jpg",
      badge: "Advanced Neuroendoscopy",
      title: "Specialized Brain Tumor & Skull Base Surgery",
      subtitle: "High-definition endoscopic visualization and microsurgical expertise for complex brain tumors, pituitary adenomas, and hydrocephalus.",
      primaryBtn: "Neuroendoscopy Details",
      primaryLink: "/treatments/neuroendoscopy",
      secondaryBtn: "Contact Clinic",
      secondaryLink: "/contact",
      highlights: [
        "High-Definition Endoscopy",
        "Comprehensive Neuro-ICU",
        "24x7 Trauma Response"
      ]
    },
    {
      id: 4,
      image: "https://www.drrahulneurosurgeon.com/Content/assets/slider/banner-3.jpg",
      badge: "Patient-First Healthcare",
      title: "Compassionate Care For Complex Neurological Conditions",
      subtitle: "Personalized pre-operative counseling, transparent diagnosis, and continuous post-operative rehabilitation for every patient and family.",
      primaryBtn: "Schedule Your Visit",
      primaryLink: "/contact",
      secondaryBtn: "Patient Stories",
      secondaryLink: "/testimonials",
      highlights: [
        "Clear Diagnosis & Second Opinions",
        "Personalized Treatment Plans",
        "Continuous Post-Op Support"
      ]
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    autoplay: true,
    autoplaySpeed: 5500,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    customPaging: (i) => (
      <div className="w-2.5 h-2.5 rounded-full bg-white/40 hover:bg-white transition-all duration-300"></div>
    ),
    dotsClass: "slick-dots !bottom-6 !flex !justify-center !items-center !gap-2",
    responsive: [
      { breakpoint: 768, settings: { arrows: false } },
    ],
  };

  return (
    <div className="relative w-full overflow-hidden bg-slate-950">
      <Slider {...settings} className="relative">
        {slides.map((slide) => (
          <div key={slide.id} className="relative outline-none">
            {/* Background Image Container */}
            <div className="relative min-h-[540px] sm:min-h-[580px] lg:min-h-[640px] flex items-center">
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading="eager"
              />

              {/* Sophisticated Dual Gradient Overlay (Slate / Charcoal Luxury) */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30"></div>

              {/* Foreground Content */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
                <div className="max-w-2xl lg:max-w-3xl space-y-5">
                  {/* Doctor Credential Badge */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/15 backdrop-blur-md border border-teal-400/30 text-teal-300 text-xs font-semibold tracking-wide uppercase">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                    <span>{slide.badge}</span>
                  </div>

                  {/* Main Headline */}
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.18] sm:leading-[1.15]">
                    {slide.title}
                  </h1>

                  {/* Subtitle */}
                  <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed font-light max-w-2xl">
                    {slide.subtitle}
                  </p>

                  {/* Key Highlights / Badges */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {slide.highlights.map((highlight, hIdx) => (
                      <span 
                        key={hIdx} 
                        className="inline-flex items-center gap-1.5 text-xs text-slate-200 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-lg border border-white/10"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                        <span>{highlight}</span>
                      </span>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-3">
                    <button
                      onClick={() => navigate(slide.primaryLink)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm sm:text-base shadow-lg hover:shadow-teal-500/25 transition-all duration-200 cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{slide.primaryBtn}</span>
                    </button>

                    {slide.isCall ? (
                      <a
                        href={slide.secondaryLink}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm sm:text-base backdrop-blur-md border border-white/20 transition-all duration-200 cursor-pointer"
                      >
                        <Phone className="w-4 h-4 text-teal-300" />
                        <span>{slide.secondaryBtn}</span>
                      </a>
                    ) : (
                      <button
                        onClick={() => navigate(slide.secondaryLink)}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm sm:text-base backdrop-blur-md border border-white/20 transition-all duration-200 cursor-pointer"
                      >
                        <span>{slide.secondaryBtn}</span>
                        <ArrowRight className="w-4 h-4 text-teal-300" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Quick Specialties Strip Below Hero */}
      <div className="relative z-20 bg-slate-900 border-t border-slate-800 text-white py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-800">
          <div 
            onClick={() => navigate("/treatments/brain-surgery")}
            className="flex items-center gap-3 px-3 py-2 cursor-pointer group hover:bg-slate-800/40 rounded-lg transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0 group-hover:bg-teal-500/20 transition-colors">
              <Brain className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 group-hover:text-teal-300 transition-colors">Brain Surgery</div>
              <div className="text-[11px] text-slate-400">Tumors, trauma & aneurysms</div>
            </div>
          </div>

          <div 
            onClick={() => navigate("/treatments/spine-surgery")}
            className="flex items-center gap-3 px-3 py-2 cursor-pointer group hover:bg-slate-800/40 rounded-lg transition-colors pt-3 md:pt-2"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 group-hover:bg-indigo-500/20 transition-colors">
              <Activity className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 group-hover:text-indigo-300 transition-colors">Spine Surgery</div>
              <div className="text-[11px] text-slate-400">Endoscopic & micro-spine</div>
            </div>
          </div>

          <div 
            onClick={() => navigate("/treatments/neuroendoscopy")}
            className="flex items-center gap-3 px-3 py-2 cursor-pointer group hover:bg-slate-800/40 rounded-lg transition-colors pt-3 md:pt-2"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/20 transition-colors">
              <Stethoscope className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">Neuroendoscopy</div>
              <div className="text-[11px] text-slate-400">Keyhole skull base care</div>
            </div>
          </div>

          <div 
            onClick={() => navigate("/contact")}
            className="flex items-center gap-3 px-3 py-2 cursor-pointer group hover:bg-slate-800/40 rounded-lg transition-colors pt-3 md:pt-2"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shrink-0 group-hover:bg-rose-500/20 transition-colors">
              <Award className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 group-hover:text-rose-300 transition-colors">24/7 Trauma Care</div>
              <div className="text-[11px] text-slate-400">Emergency response ready</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SampleNextArrow = ({ onClick }) => (
  <button 
    className="absolute top-1/2 right-4 lg:right-8 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-white backdrop-blur-md border border-white/10 flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95" 
    onClick={onClick}
    aria-label="Next slide"
  >
    <ChevronRight className="w-5 h-5" />
  </button>
);

const SamplePrevArrow = ({ onClick }) => (
  <button 
    className="absolute top-1/2 left-4 lg:left-8 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-white backdrop-blur-md border border-white/10 flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95" 
    onClick={onClick}
    aria-label="Previous slide"
  >
    <ChevronLeft className="w-5 h-5" />
  </button>
);

export default BannerSlider;