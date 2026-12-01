import React, { useState } from 'react';
import Slider from 'react-slick';
import { 
  Play, 
  X, 
  Clock, 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Award, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PatientStories = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const navigate = useNavigate();

  const patientStories = [
    {
      id: 1,
      title: "Successful Removal Of Spinal Cord Tumour",
      videoId: "b2KYQmUq_S4",
      patient: "Spine Surgery Patient",
      duration: "4:48",
      date: "March 2024",
      procedure: "Microsurgical Spine Resection",
      description: "Complete recovery after complex spinal surgery with advanced microsurgical techniques and zero neurological deficit."
    },
    {
      id: 2,
      title: "Neurosurgical Recovery: Mrs. Aptulie's Journey",
      videoId: "A5BGMsCvCDs",
      patient: "Mrs. Aptulie",
      duration: "3:25",
      date: "February 2024",
      procedure: "Cranial Surgery & Rehabilitation",
      description: "Inspiring journey from critical neurological diagnosis to full independence with personalized surgical care."
    },
    {
      id: 3,
      title: "Successful Resection of Large Brain Tumor",
      videoId: "b2KYQmUq_S4",
      patient: "Ms. Kamla Aggarwal",
      duration: "5:12",
      date: "January 2024",
      procedure: "Keyhole Skull Base Surgery",
      description: "Overcoming a life-threatening large brain tumor with high-definition neuroendoscopy and precision surgical care."
    },
    {
      id: 4,
      title: "Minimally Invasive Lumbar Spine Recovery",
      videoId: "A5BGMsCvCDs",
      patient: "Severe Disc Herniation Patient",
      duration: "4:15",
      date: "December 2023",
      procedure: "Endoscopic Discectomy",
      description: "Relief from years of disabling sciatica pain through keyhole spine surgery and same-day mobilization."
    }
  ];

  const getYouTubeThumbnail = (videoId, quality = 'hqdefault') => {
    return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 5500,
    slidesToShow: 3,
    slidesToScroll: 1,
    pauseOnHover: true,
    nextArrow: <NextBtn />,
    prevArrow: <PrevBtn />,
    customPaging: (i) => (
      <div className="w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-teal-600 transition-all duration-300"></div>
    ),
    dotsClass: "slick-dots !bottom-[-35px] !flex !justify-center !items-center !gap-2",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false
        }
      }
    ]
  };

  return (
    <section className="bg-minimal-mint py-16 lg:py-24 relative overflow-hidden">
      {/* Ambient soft mint background glows */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/60 text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-teal-600" />
            <span>Real Recovery Journeys</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Patient Success Stories & Case Studies
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Watch real patient testimonials and surgical outcome walkthroughs highlighting Dr. Rahul Singh's precision care.
          </p>
        </div>

        {/* Stories Slider */}
        <div className="relative mb-12">
          <Slider {...settings} className="stories-slider -mx-3">
            {patientStories.map((story) => (
              <div key={story.id} className="px-3 pb-4">
                <div 
                  onClick={() => setActiveVideo(story)}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-[420px] group cursor-pointer hover:-translate-y-1.5"
                >
                  {/* Video Thumbnail Header */}
                  <div className="relative h-52 overflow-hidden bg-slate-900 shrink-0">
                    <img 
                      src={getYouTubeThumbnail(story.videoId)} 
                      alt={story.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20"></div>

                    {/* Play Button Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-13 h-13 rounded-full bg-teal-600/90 group-hover:bg-teal-500 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-all duration-300 pl-0.5">
                        <Play className="w-5 h-5 fill-current" />
                      </div>
                    </div>

                    {/* Duration badge */}
                    <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1 border border-white/10">
                      <Clock className="w-3 h-3 text-teal-400" />
                      <span>{story.duration}</span>
                    </div>

                    {/* Procedure Tag */}
                    <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-teal-300 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-white/10">
                      {story.procedure}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-2 group-hover:text-teal-700 transition-colors line-clamp-2 leading-snug">
                        {story.title}
                      </h3>

                      <p className="text-slate-500 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                        {story.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                        <span>{story.patient}</span>
                      </span>

                      <span className="text-xs font-semibold text-teal-600 group-hover:text-teal-700 flex items-center gap-1">
                        <span>Watch Video</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Video Playback Modal */}
        {activeVideo && (
          <div 
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveVideo(null)}
          >
            <div 
              className="relative w-full max-w-4xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 bg-slate-900/90 border-b border-white/10 text-white">
                <div>
                  <h4 className="font-bold text-sm sm:text-base">{activeVideo.title}</h4>
                  <p className="text-xs text-slate-400">{activeVideo.procedure} • {activeVideo.patient}</p>
                </div>
                <button 
                  onClick={() => setActiveVideo(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close video"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1&rel=0&modestbranding=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

const NextBtn = ({ onClick }) => (
  <button
    onClick={onClick}
    aria-label="Next story"
    className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center text-slate-700 hover:text-teal-600 hover:scale-105 active:scale-95 transition-all cursor-pointer"
  >
    <ChevronRight className="w-5 h-5" />
  </button>
);

const PrevBtn = ({ onClick }) => (
  <button
    onClick={onClick}
    aria-label="Previous story"
    className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center text-slate-700 hover:text-teal-600 hover:scale-105 active:scale-95 transition-all cursor-pointer"
  >
    <ChevronLeft className="w-5 h-5" />
  </button>
);

export default PatientStories;