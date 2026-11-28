import React, { useState, useEffect } from 'react';
import { Play, X, Clock, Video, Sparkles, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../component/Breadcrumb';

const videoList = [
  {
    id: 1,
    title: "Successful Removal Of Spinal Cord Tumour",
    category: "Spine Surgery",
    videoId: "b2KYQmUq_S4",
    duration: "4:48",
    description: "Complete recovery after complex spinal surgery with advanced microsurgical techniques by Dr. Rahul Singh.",
  },
  {
    id: 2,
    title: "Successful Treatment Of Mrs. Aptulie - Brain Tumor Care",
    category: "Brain Surgery",
    videoId: "A5BGMsCvCDs",
    duration: "3:25",
    description: "Patient journey from diagnosis to full recovery with personalized neurosurgical care and rehabilitation.",
  },
  {
    id: 3,
    title: "Large Skull Base Tumor Excision & Post-Op Recovery",
    category: "Brain Surgery",
    videoId: "b2KYQmUq_S4",
    duration: "5:12",
    description: "Overcoming complex neurosurgical challenges with advanced treatment, navigation, and surgical excellence.",
  },
  {
    id: 4,
    title: "Endoscopic Brain Surgery - Minimally Invasive Procedure",
    category: "Neuroendoscopy",
    videoId: "A5BGMsCvCDs",
    duration: "4:15",
    description: "Overview of advanced neuroendoscopic approaches for minimal scarring, reduced pain, and faster recovery.",
  },
  {
    id: 5,
    title: "Minimally Invasive Spine Surgery - Patient Experience",
    category: "Spine Surgery",
    videoId: "b2KYQmUq_S4",
    duration: "6:20",
    description: "Step-by-step patient walkthrough explaining endoscopic spine decompression and lifestyle restoration.",
  },
  {
    id: 6,
    title: "Pediatric Neurosurgery & Comprehensive Care",
    category: "Pediatric",
    videoId: "A5BGMsCvCDs",
    duration: "3:50",
    description: "Dedicated surgical care for children with congenital neurological conditions and hydrocephalus.",
  },
];

const categories = ["All", "Brain Surgery", "Spine Surgery", "Neuroendoscopy", "Pediatric"];

const VideoGallery = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredVideos = activeCategory === "All"
    ? videoList
    : videoList.filter((v) => v.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumb
        title="Video Gallery"
        items={[
          { label: "Home", link: "/" },
          { label: "Gallery", link: "/gallery/photos" },
          { label: "Video Gallery", link: "/gallery/videos" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Navigation Tabs between Photos and Videos */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white p-1.5 rounded-2xl shadow-md border border-gray-100">
            <Link
              to="/gallery/photos"
              className="px-6 py-2.5 rounded-xl font-semibold text-sm text-gray-600 hover:text-[#13335b] transition-all"
            >
              Photo Gallery
            </Link>
            <Link
              to="/gallery/videos"
              className="px-6 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#13335b] to-[#3b628b] text-white shadow-md transition-all flex items-center space-x-2"
            >
              <Video className="w-4 h-4 mr-1.5" />
              <span>Video Gallery</span>
            </Link>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#13335b] text-white shadow-md shadow-[#13335b]/20 scale-105"
                  : "bg-white text-gray-700 hover:bg-blue-50 border border-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col border border-gray-100 cursor-pointer hover:-translate-y-1.5"
              onClick={() => setSelectedVideo(video)}
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video overflow-hidden bg-gray-900">
                <img
                  src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                  {/* Pulsing Play Button */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#13335b] shadow-xl group-hover:scale-110 group-hover:bg-[#13335b] group-hover:text-white transition-all duration-300">
                    <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-1 fill-current" />
                  </div>
                </div>

                {/* Duration Tag */}
                <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-xs font-medium flex items-center space-x-1">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>{video.duration}</span>
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 left-3 bg-[#13335b]/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {video.category}
                </div>
              </div>

              {/* Video Info */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-[#13335b] group-hover:text-[#3b628b] transition-colors line-clamp-2 mb-2">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                    {video.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#13335b]">
                  <span className="flex items-center group-hover:underline">
                    Watch Procedure
                  </span>
                  <Play className="w-3.5 h-3.5 text-[#3b628b] fill-current" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Player Modal */}
        {selectedVideo && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedVideo(null)}
          >
            <div
              className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 bg-gray-900 text-white border-b border-gray-800">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#3b628b]">
                    {selectedVideo.category}
                  </span>
                  <h4 className="font-bold text-sm sm:text-base line-clamp-1">
                    {selectedVideo.title}
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="p-1.5 rounded-full hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Video Iframe */}
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1&rel=0&modestbranding=1`}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoGallery;
