import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Clock, Video, Camera, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Breadcrumb from "../component/Breadcrumb";
import CTA from "../component/CTA";

const videoList = [
  {
    id: 1,
    title: "Successful Removal Of Spinal Cord Tumour",
    category: "Spine Surgery",
    videoId: "b2KYQmUq_S4",
    duration: "4:48",
    description:
      "Complete recovery after complex spinal surgery with advanced microsurgical techniques by Dr. Rahul Singh.",
  },
  {
    id: 2,
    title: "Successful Treatment Of Mrs. Aptulie - Brain Tumor Care",
    category: "Brain Surgery",
    videoId: "A5BGMsCvCDs",
    duration: "3:25",
    description:
      "Patient journey from diagnosis to full recovery with personalized neurosurgical care and rehabilitation.",
  },
  {
    id: 3,
    title: "Large Skull Base Tumor Excision & Post-Op Recovery",
    category: "Brain Surgery",
    videoId: "b2KYQmUq_S4",
    duration: "5:12",
    description:
      "Overcoming complex neurosurgical challenges with advanced treatment, navigation, and surgical excellence.",
  },
  {
    id: 4,
    title: "Endoscopic Brain Surgery - Minimally Invasive Procedure",
    category: "Neuroendoscopy",
    videoId: "A5BGMsCvCDs",
    duration: "4:15",
    description:
      "Overview of advanced neuroendoscopic approaches for minimal scarring, reduced pain, and faster recovery.",
  },
  {
    id: 5,
    title: "Minimally Invasive Spine Surgery - Patient Experience",
    category: "Spine Surgery",
    videoId: "b2KYQmUq_S4",
    duration: "6:20",
    description:
      "Step-by-step patient walkthrough explaining endoscopic spine decompression and lifestyle restoration.",
  },
  {
    id: 6,
    title: "Pediatric Neurosurgery & Comprehensive Care",
    category: "Pediatric",
    videoId: "A5BGMsCvCDs",
    duration: "3:50",
    description:
      "Dedicated surgical care for children with congenital neurological conditions and hydrocephalus.",
  },
];

const categories = [
  "All",
  "Brain Surgery",
  "Spine Surgery",
  "Neuroendoscopy",
  "Pediatric",
];

const VideoGallery = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredVideos =
    activeCategory === "All"
      ? videoList
      : videoList.filter((v) => v.category === activeCategory);

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Breadcrumb
        title="Video Gallery"
        bgImage="https://www.drrahulneurosurgeon.com/Content/assets/slider/banner-1.jpg"
        bgPosition="center 25%"
        items={[
          { label: "Home", link: "/" },
          { label: "Gallery", link: "/gallery/photos" },
          { label: "Video Gallery", link: "/gallery/videos" },
        ]}
      />

      <section className="w-full bg-minimal-rings py-14 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-teal-100/70">
        <div className="max-w-7xl mx-auto">
          {/* Navigation Tabs */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="inline-flex bg-white/95 p-1.5 rounded-2xl shadow-sm border border-teal-100/80">
              <Link
                to="/gallery/photos"
                className="px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-all flex items-center gap-2"
              >
                <Camera className="w-4 h-4 text-teal-600" />
                <span>Photo Gallery</span>
              </Link>
              <Link
                to="/gallery/videos"
                className="px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-slate-900 text-white shadow-sm transition-all flex items-center gap-2"
              >
                <Video className="w-4 h-4 text-teal-400" />
                <span>Video Gallery</span>
              </Link>
            </div>
          </div>

          {/* Sliding Pill Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "bg-white/90 text-slate-600 hover:text-slate-900 border border-teal-100/80"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="videoCategoryPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-teal-600 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Radar-Pulse Video Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filteredVideos.map((video) => (
              <motion.div
                layout
                key={video.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedVideo(video)}
                className="group relative bg-white/95 rounded-2xl overflow-hidden shadow-xs hover:shadow-2xl transition-all duration-300 flex flex-col border border-teal-100/80 hover:border-teal-400 cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden bg-slate-900">
                  <img
                    src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-slate-950/35 group-hover:bg-slate-950/55 transition-colors duration-300 flex items-center justify-center">
                    {/* Triple-Ring Radar Play Button */}
                    <div className="relative flex items-center justify-center">
                      <span className="absolute w-16 h-16 rounded-full bg-teal-400/30 animate-ping opacity-0 group-hover:opacity-100"></span>
                      <span className="absolute w-16 h-16 rounded-full border border-white/40 scale-90 group-hover:scale-125 opacity-0 group-hover:opacity-100 transition-all duration-500"></span>
                      <div className="relative z-10 w-13 h-13 rounded-full bg-white/95 group-hover:bg-teal-600 text-slate-900 group-hover:text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-300">
                        <Play className="w-5 h-5 ml-0.5 fill-current" />
                      </div>
                    </div>
                  </div>

                  {/* Duration Tag */}
                  <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md text-white px-2.5 py-1 rounded-lg text-[11px] font-medium flex items-center gap-1 border border-white/10">
                    <Clock className="w-3 h-3 text-teal-400" />
                    <span>{video.duration}</span>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-md text-teal-300 border border-white/15 px-3 py-1 rounded-full text-[11px] font-semibold">
                    {video.category}
                  </div>
                </div>

                {/* Video Info */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base sm:text-lg text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-2 mb-2">
                      {video.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                      {video.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700">
                    <span>Watch Video Story</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </div>
                </div>

                {/* Gliding Bottom Border */}
                <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Video Player Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-white/15"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 bg-slate-900 text-white border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-teal-600 text-white">
                    {selectedVideo.category}
                  </span>
                  <h4 className="font-bold text-sm sm:text-base line-clamp-1">
                    {selectedVideo.title}
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="p-1.5 rounded-full hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1&rel=0&modestbranding=1`}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CTA />
    </div>
  );
};

export default VideoGallery;
