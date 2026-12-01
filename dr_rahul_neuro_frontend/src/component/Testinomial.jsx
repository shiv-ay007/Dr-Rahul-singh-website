import React from 'react';
import Slider from 'react-slick';
import { 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Testinomial = () => {
  const navigate = useNavigate();

  const testimonials = [
    {
      name: "Rajesh Rai",
      treatment: "L5/S1 Spine Surgery",
      rating: 5,
      date: "Verified Patient",
      review: "मेरी पत्नी को L5/S1 में लगभग 10 वर्ष से प्राब्लम होने के कारण चलने/ बैठनें में काफी कठिनाई तथा पैर में दर्द बना रहता था। जून 2024 में डा० साहब से परामर्श लिया, इन्होंने आपरेशन किया अब पूर्ण रूप से ठीक है।",
      highlight: "10 years chronic pain resolved successfully"
    },
    {
      name: "AJIT PRATAP SINGH",
      treatment: "Spine & Brain Care",
      rating: 5,
      date: "Verified Patient",
      review: "I highly recommend Dr. Rahul Singh for spine and brain related problems. He is very genuine, humble, and thorough in his diagnostic approach. One of the finest neurosurgeons in Uttar Pradesh.",
      highlight: "Very genuine, humble and careful toward patients"
    },
    {
      name: "Sunny Singh",
      treatment: "Complex Neuropathy Diagnosis",
      rating: 5,
      date: "Verified Family Member",
      review: "We were tired of visiting multiple doctors in UP and Delhi for my father's treatment. When we consulted Dr. Rahul, he accurately diagnosed neuropathy in the very first visit. My father is now completely recovered.",
      highlight: "Diagnosed accurately in the first visit itself"
    },
    {
      name: "Pratishtha Singh",
      treatment: "Neurosurgical Consultation",
      rating: 5,
      date: "Verified Patient",
      review: "I recently had the pleasure of receiving care at Dr. Rahul Singh's clinic, and I couldn't be more satisfied. The staff was friendly, the facility was clean, and Dr. Singh provided exceptional care with great expertise.",
      highlight: "Exceptional clinical care and patient communication"
    },
    {
      name: "Dr. Yogesh Verma",
      treatment: "Brain Tumor & Neurotrauma",
      rating: 5,
      date: "Doctor Peer Review",
      review: "Landmark hospital is equipped with state-of-the-art infrastructure. Dr. Rahul Singh is doing complex neurosurgical operations of all kinds with excellent results — Brain Tumor, Aneurysms, and Head Injuries.",
      highlight: "Excellent surgical results in complex cranial cases"
    },
    {
      name: "Deep Saurabh Singh",
      treatment: "Neurological Care",
      rating: 5,
      date: "Verified Patient",
      review: "Best Neurosurgeon in Lucknow. Dr. Rahul is very polite, listens patiently to every concern, and answers all questions clearly. Rare combination of personal empathy and supreme surgical mastery.",
      highlight: "Combines personal care with professional surgical mastery"
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 5000,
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
    <section className="bg-minimal-mesh py-16 lg:py-24 relative overflow-hidden">
      {/* Ambient soft mint background glows */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-teal-100/35 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/60 text-xs font-semibold uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
            <span>Verified Patient Feedback</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            What Our Patients Say About Us
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Real experiences and reviews from patients treated by Dr. Rahul Singh for complex brain and spine conditions.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative mb-12">
          <Slider {...settings} className="testimonial-slider -mx-3">
            {testimonials.map((item, index) => (
              <div key={index} className="px-3 pb-4">
                <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-[360px] relative group hover:-translate-y-1">
                  
                  {/* Card Top: Stars & Quote */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      {/* 5-star rating */}
                      <div className="flex items-center gap-1">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>

                      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-teal-600 group-hover:bg-teal-50 transition-colors">
                        <Quote className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Tag / Treatment Badge */}
                    <div className="inline-block px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium mb-3">
                      {item.treatment}
                    </div>

                    {/* Review text */}
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-5">
                      "{item.review}"
                    </p>
                  </div>

                  {/* Card Bottom: User Meta */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-slate-800 to-slate-700 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                        {item.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-teal-600 flex items-center gap-1 mt-0.5">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{item.date}</span>
                        </div>
                      </div>
                    </div>

                    <span className="text-[10px] text-slate-400 font-medium bg-slate-50 px-2 py-0.5 rounded">
                      Google Review
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Bottom Trust & Navigation Bar */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div className="text-xs sm:text-sm text-slate-700 font-medium">
              <span className="font-bold text-slate-900">4.9/5 Rating</span> based on 500+ Google Reviews
            </div>
          </div>

          <button
            onClick={() => navigate("/testimonials")}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900 hover:text-teal-700 hover:gap-3 transition-all cursor-pointer group"
          >
            <span>Read All Patient Reviews</span>
            <ArrowRight className="w-4 h-4 text-teal-600 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

const NextBtn = ({ onClick }) => (
  <button
    onClick={onClick}
    aria-label="Next review"
    className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center text-slate-700 hover:text-teal-600 hover:scale-105 active:scale-95 transition-all cursor-pointer"
  >
    <ChevronRight className="w-5 h-5" />
  </button>
);

const PrevBtn = ({ onClick }) => (
  <button
    onClick={onClick}
    aria-label="Previous review"
    className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center text-slate-700 hover:text-teal-600 hover:scale-105 active:scale-95 transition-all cursor-pointer"
  >
    <ChevronLeft className="w-5 h-5" />
  </button>
);

export default Testinomial;