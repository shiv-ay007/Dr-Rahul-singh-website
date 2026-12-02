import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  Camera,
  Video,
} from "lucide-react";
import Breadcrumb from "../component/Breadcrumb";
import CTA from "../component/CTA";

import img1 from "../assets/gallery/img1.jpg";
import img2 from "../assets/gallery/img2.jpg";
import img3 from "../assets/gallery/img3.jpg";
import img4 from "../assets/gallery/img4.jpg";
import img5 from "../assets/gallery/img5.jpg";
import img6 from "../assets/gallery/img6.jpg";
import img7 from "../assets/gallery/img7.jpg";
import img8 from "../assets/gallery/img8.jpg";
import img9 from "../assets/gallery/img9.jpg";
import img10 from "../assets/gallery/img10.jpg";
import img11 from "../assets/gallery/img11.png";
import img12 from "../assets/gallery/img12.jpg";

const galleryData = [
  { id: 1, src: img1, caption: "Patient OPD Consultation" },
  { id: 2, src: img2, caption: "Clinic Consultation Care" },
  { id: 3, src: img3, caption: "Microsurgical Procedure" },
  { id: 4, src: img4, caption: "Clinical Practice" },
  { id: 5, src: img5, caption: "Academic & Surgical Highlight" },
  { id: 6, src: img6, caption: "Landmark Neurospine Reception" },
  { id: 7, src: img7, caption: "Dr. Rahul Singh Consultation Desk" },
  { id: 8, src: img8, caption: "KGMU Gold Medal Convocation" },
  { id: 9, src: img9, caption: "University Convocation Honor" },
  { id: 10, src: img10, caption: "Neuroendoscopy Fellowship Workshop" },
  { id: 11, src: img11, caption: "Medical Conference Highlight" },
  { id: 12, src: img12, caption: "Clinical Outreach & Care" },
];

export default function Gallery() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openModal = (index) => {
    setCurrentImageIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const goToPrevious = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? galleryData.length - 1 : prevIndex - 1
    );
  };

  const goToNext = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) =>
      prevIndex === galleryData.length - 1 ? 0 : prevIndex + 1
    );
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Breadcrumb
        title="Photo Gallery"
        items={[
          { label: "Home", link: "/" },
          { label: "Gallery", link: "/gallery" },
        ]}
      />

      <section className="w-full bg-minimal-mint py-14 lg:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute -top-24 right-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute -bottom-24 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Minimal Navigation Tabs between Photos and Videos */}
          <div className="flex flex-col items-center text-center mb-10">
            <div className="inline-flex bg-white/95 p-1.5 rounded-2xl shadow-sm border border-teal-100/80 mb-5">
              <Link
                to="/gallery/photos"
                className="px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-slate-900 text-white shadow-sm transition-all flex items-center gap-2"
              >
                <Camera className="w-4 h-4 text-teal-400" />
                <span>Photo Gallery</span>
              </Link>
              <Link
                to="/gallery/videos"
                className="px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-all flex items-center gap-2"
              >
                <Video className="w-4 h-4 text-teal-600" />
                <span>Video Gallery</span>
              </Link>
            </div>

            <p className="text-slate-600 text-xs sm:text-sm max-w-xl">
              Glimpses of surgical excellence, academic workshops, and clinical care at Landmark Advance Neurospine Care.
            </p>
          </div>

          {/* Aperture Viewfinder Animated Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryData.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
                onClick={() => openModal(index)}
                className="group relative rounded-2xl bg-white p-2 border border-teal-100/80 hover:border-teal-400 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
                  <img
                    src={image.src}
                    alt={image.caption}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />

                  {/* Subtle Dark Tint on Hover */}
                  <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/45 transition-colors duration-300"></div>

                  {/* Animated Corner Viewfinder Brackets */}
                  <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-teal-400 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 pointer-events-none"></span>
                  <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-teal-400 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 pointer-events-none"></span>
                  <span className="absolute bottom-12 left-3 w-5 h-5 border-b-2 border-l-2 border-teal-400 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 pointer-events-none"></span>
                  <span className="absolute bottom-12 right-3 w-5 h-5 border-b-2 border-r-2 border-teal-400 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 pointer-events-none"></span>

                  {/* Center Zoom Pulse Trigger */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                      <ZoomIn className="w-5 h-5 text-teal-700" />
                    </div>
                  </div>

                  {/* Sliding Frosted Bottom Caption Drawer */}
                  <div className="absolute bottom-0 left-0 right-0 px-3.5 py-2.5 bg-slate-950/80 backdrop-blur-md text-white flex items-center justify-between translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-xs font-medium truncate">{image.caption}</span>
                    <span className="text-[11px] font-bold text-teal-400 shrink-0 ml-2">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-5xl w-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                aria-label="Close modal"
                className="absolute -top-12 right-0 text-white p-2.5 rounded-full bg-white/10 hover:bg-teal-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                onClick={goToPrevious}
                aria-label="Previous image"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 text-white p-3 rounded-full bg-slate-900/75 hover:bg-teal-600 border border-white/15 transition-colors z-10 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={goToNext}
                aria-label="Next image"
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 text-white p-3 rounded-full bg-slate-900/75 hover:bg-teal-600 border border-white/15 transition-colors z-10 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <img
                src={galleryData[currentImageIndex].src}
                alt={galleryData[currentImageIndex].caption}
                className="max-h-[80vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/10"
              />

              <div className="mt-4 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs sm:text-sm font-medium border border-white/15">
                {galleryData[currentImageIndex].caption} •{" "}
                <span className="text-teal-300">
                  {currentImageIndex + 1} / {galleryData.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CTA />
    </div>
  );
}
