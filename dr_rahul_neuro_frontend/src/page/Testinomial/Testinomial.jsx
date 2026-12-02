import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  User,
  Award,
  Clock,
  HeartHandshake,
  MessageSquarePlus,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../component/Breadcrumb";
import CTA from "../../component/CTA";
import testimonialHeroImg from "../../assets/gallery/img9.jpg";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const testimonials = [
    {
      name: "Rajesh Rai",
      treatment: "L5/S1 Spine Surgery",
      rating: 5,
      timeAgo: "1 month ago",
      review:
        "मेरी पत्नी को L5/S1 में लगभग 10 वर्ष से प्राब्लम होने के कारण चलने/ बैठनें में काफी कठिनाई तथा पैर में दर्द बना रहता था। न्यूरो मेडिसिन से बहुत इलाज किया कोई आराम नहीं मिला। जून 2024 में डा० साहब से परामर्श लिया, इन्होंने आपरेशन किया अब पूर्ण रूप से ठीक है।",
      translation:
        "My wife had L5/S1 problems for about 10 years causing difficulty in walking/sitting and leg pain. After surgery by Dr. Sahab in June 2024, she is now completely fine.",
    },
    {
      name: "AJIT PRATAP SINGH",
      treatment: "Spine & Brain Care",
      rating: 5,
      timeAgo: "5 months ago",
      review:
        "I highly recommend Dr. Rahul Singh for spine and brain related problems. He is very genuine, humble and careful toward his patient.",
    },
    {
      name: "Sunny Singh",
      treatment: "Neuropathy Diagnosis",
      rating: 5,
      timeAgo: "1 year ago",
      review:
        "Dr Rahul is the best neurologist and highly recommended. We were tired of visiting multiple doctors in UP and Delhi for my father's treatment but when we consulted Dr Rahul, he diagnosed neuropathy in the first visit itself. My father is now completely recovered.",
    },
    {
      name: "Pratishtha Singh",
      treatment: "Neurosurgical Consultation",
      rating: 5,
      timeAgo: "1 year ago",
      review:
        "I recently had the pleasure of receiving care at Dr. Rahul Singh's clinic, and I couldn't be more satisfied with my experience. The staff were friendly and efficient, and the clinic was impeccably clean and comfortable. Dr. Rahul Singh provided exceptional care with great expertise.",
    },
    {
      name: "Kalyani Mahendra",
      treatment: "Neurosurgical Care",
      rating: 5,
      timeAgo: "3 years ago",
      review:
        "In my views, Dr Rahul Singh is the best Neurosurgeon in Lucknow and can say even in UP. His behaviour is just wow type; very friendly and helping. He is very responsible towards our patient and also very kind to themselves.",
    },
    {
      name: "Dr. Yogesh Verma",
      treatment: "Brain Tumor & Trauma",
      rating: 5,
      timeAgo: "1 year ago",
      review:
        "Landmark hospital is equipped with all modern and latest technology and equipments. Dr. Rahul singh is doing almost daily neurosurgical operation of all kind like Brain Tumor Surgery, Brain Haemorrhage surgery, Head Injury operation, Aneurysm surgery with excellent results.",
    },
    {
      name: "Deep Saurabh Singh",
      treatment: "Neurological Care",
      rating: 5,
      timeAgo: "3 years ago",
      review:
        "Best Neurosurgeon in Lucknow, Dr Rahul is very polite in nature and listens to your concerns. He made sure I am properly informed about my health and care and answered all my queries. It's rare to find a doctor that combines such personal care with professional expertise.",
    },
    {
      name: "Vipin Kumar Chand",
      treatment: "Neurosurgical Consultation",
      rating: 5,
      timeAgo: "3 years ago",
      review:
        "Dr Rahul is very highly qualified, knowledgeable & experienced Doctor. He is very professional in his field. Honest Reliable Trustworthy in his medical core activities. A good listener, listen and understands the patients problem gently & very carefully.",
    },
    {
      name: "Faisal",
      treatment: "Neurosurgery",
      rating: 5,
      timeAgo: "9 months ago",
      review:
        "Great neurosurgeon with impeccable surgical skills. I would highly recommend him for any neurological issues.",
    },
    {
      name: "Sadaf Tamanna",
      treatment: "Brain & Spine Care",
      rating: 5,
      timeAgo: "9 months ago",
      review:
        "Best neurosurgeon in lucknow. Very reliable and cost effective treatment and very good staff. Highly recommended.",
    },
  ];

  const stats = [
    {
      value: "10,000+",
      label: "Patients Consulted",
      icon: <HeartHandshake className="w-5 h-5 text-teal-600" />,
    },
    {
      value: "15+ Yrs",
      label: "Surgical Excellence",
      icon: <Clock className="w-5 h-5 text-teal-600" />,
    },
    {
      value: "4.9 / 5",
      label: "Verified Patient Rating",
      icon: <Award className="w-5 h-5 text-teal-600" />,
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  const StarRating = ({ rating }) => (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "fill-amber-400 text-amber-400" : "text-slate-200"
          }`}
        />
      ))}
    </div>
  );

  const activeItem = testimonials[currentIndex];

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Breadcrumb
        title="Patient Testimonials"
        bgImage={testimonialHeroImg}
        bgPosition="center 25%"
        items={[
          { label: "Home", link: "/" },
          { label: "Testimonials" },
        ]}
      />

      {/* Section 1: Minimal Stats & Interactive Spotlight Carousel */}
      <section className="w-full bg-minimal-mint py-14 lg:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute -top-24 right-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute -bottom-24 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Minimal 3-Column Trust Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden bg-white/95 rounded-2xl p-5 sm:p-6 border border-teal-100/80 hover:border-teal-400 shadow-xs hover:shadow-lg transition-all duration-300 flex items-center gap-4"
              >
                <div className="absolute top-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500"></div>

                <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Spotlight Carousel */}
          <div className="relative rounded-3xl bg-slate-900 text-white p-7 sm:p-10 lg:p-12 shadow-xl border border-slate-800 overflow-hidden mb-6">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-500"></div>
            <div className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent animate-shimmer-auto"></div>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                  <span>Featured Patient Review • {activeItem.treatment}</span>
                </div>

                <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-teal-400">
                  <Quote className="w-5 h-5" />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="min-h-[190px] flex flex-col justify-between"
                >
                  <div>
                    <p className="text-slate-100 text-base sm:text-lg lg:text-xl leading-relaxed font-light mb-5">
                      "{activeItem.review}"
                    </p>

                    {activeItem.translation && (
                      <p className="text-teal-200/90 text-xs sm:text-sm italic mb-6 border-l-2 border-teal-400 pl-4">
                        English Translation: {activeItem.translation}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center text-teal-300">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-base">
                          {activeItem.name}
                        </h4>
                        <p className="text-slate-400 text-xs">{activeItem.timeAgo}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <StarRating rating={activeItem.rating} />

                      <div className="flex items-center gap-2">
                        <button
                          onClick={prevTestimonial}
                          aria-label="Previous Review"
                          className="w-9 h-9 rounded-xl bg-white/10 hover:bg-teal-500 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={nextTestimonial}
                          aria-label="Next Review"
                          className="w-9 h-9 rounded-xl bg-white/10 hover:bg-teal-500 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Interactive Slide Dots */}
          <div className="flex justify-center items-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`View review ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  index === currentIndex
                    ? "w-8 bg-teal-600"
                    : "w-2 bg-teal-200 hover:bg-teal-400"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: All Verified Reviews Grid (Soft Mint Rings) */}
      <section className="w-full bg-minimal-rings py-14 lg:py-20 px-4 sm:px-6 lg:px-8 border-y border-teal-100/70">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-teal-700 text-xs font-bold uppercase tracking-[0.16em] mb-2">
                <span className="w-6 h-[1.5px] bg-teal-600"></span>
                <span>Patient Voices</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                All Verified Reviews & Stories
              </h2>
            </div>

            <button
              onClick={() => navigate("/feedback")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-teal-600 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all duration-300 cursor-pointer w-fit"
            >
              <MessageSquarePlus className="w-4 h-4 text-teal-400" />
              <span>Share Your Feedback</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => {
              const isSelected = index === currentIndex;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (index % 3) * 0.07 }}
                  whileHover={{ y: -5 }}
                  onClick={() => {
                    setCurrentIndex(index);
                    window.scrollTo({ top: 280, behavior: "smooth" });
                  }}
                  className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "bg-white border-2 border-teal-500 shadow-lg"
                      : "bg-white/95 border border-teal-100/80 hover:border-teal-400 shadow-xs hover:shadow-xl"
                  }`}
                >
                  {/* Animated Top Border Trace */}
                  <div
                    className={`absolute top-0 left-0 h-0.5 bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500 ${
                      isSelected ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  ></div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <StarRating rating={testimonial.rating} />
                      <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white group-hover:rotate-12 flex items-center justify-center transition-all duration-300">
                        <Quote className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-teal-50 text-teal-800 border border-teal-100 mb-3">
                      {testimonial.treatment}
                    </span>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5">
                      "{testimonial.review}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <div className="w-9 h-9 rounded-xl bg-slate-900 text-teal-400 group-hover:bg-teal-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                      <User className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                        {testimonial.name}
                      </h4>
                      <p className="text-slate-400 text-[11px]">{testimonial.timeAgo}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
};

export default Testimonials;
