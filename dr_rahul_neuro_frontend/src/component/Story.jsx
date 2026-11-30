import { useState } from 'react';
import { Play, User2, ChevronRight, ChevronLeft, Calendar, Clock, Heart, Award } from 'lucide-react';

const PatientStories = () => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const patientStories = [
    {
      id: 1,
      title: "Successful Removal Of Spinal Cord Tumour",
      videoId: "b2KYQmUq_S4",
      patient: "John Doe",
      duration: "4:48",
      date: "March 2024",
      description: "Complete recovery after complex spinal surgery with advanced microsurgical techniques"
    },
    {
      id: 2,
      title: "Successful Treatment Of Mrs. Aptulie",
      videoId: "A5BGMsCvCDs",
      patient: "Mrs. Aptulie",
      duration: "3:25",
      date: "February 2024",
      description: "Journey from diagnosis to full recovery with personalized care"
    },
    {
      id: 3,
      title: "Ms. Kamla Aggarwal Was Detected With A Large Tumor",

      videoId: "b2KYQmUq_S4",
      patient: "Ms. Kamla Aggarwal",
      duration: "5:12",
      date: "January 2024",
      description: "Overcoming challenges with advanced treatment and surgical excellence"
    },
    // {
    //   id: 4,
    //   title: "Heart Surgery Success Story",
    //   videoId: "oHg5SJYRHA0",
    //   patient: "Mr. Rajesh Kumar",
    //   duration: "6:30",
    //   date: "December 2023",
    //   description: "Life-saving cardiac intervention with minimally invasive techniques"
    // },
    // {
    //   id: 5,
    //   title: "Cancer Treatment Journey",
    //   videoId: "kJQP7kiw5Fk",
    //   patient: "Ms. Priya Sharma",
    //   duration: "7:45",
    //   date: "November 2023",
    //   description: "Fighting cancer with determination, expert care and innovative treatment"
    // }
  ];

  const nextVideo = () => {
    setCurrentVideoIndex((prevIndex) => 
      prevIndex === patientStories.length - 1 ? 0 : prevIndex + 1
    );
    setIsVideoLoaded(false);
  };

  const prevVideo = () => {
    setCurrentVideoIndex((prevIndex) => 
      prevIndex === 0 ? patientStories.length - 1 : prevIndex - 1
    );
    setIsVideoLoaded(false);
  };

  const selectedStory = patientStories[currentVideoIndex];

  const playVideo = () => {
    setIsVideoLoaded(true);
  };

  // YouTube thumbnail URL generator
  const getYouTubeThumbnail = (videoId, quality = 'maxresdefault') => {
    return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-100 min-h-screen">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header Section */}
        <div className="text-center lg:mb-10 mb-6 ">
          {/* <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6" style={{backgroundColor: '#13335b'}}>
            <Heart className="w-8 h-8 text-white" fill="currentColor" />
          </div> */}
          <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold mb-4" style={{color: '#13335b'}}>
            Patient Success Stories
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full mb-5" style={{backgroundColor: '#3b628b'}}></div>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed text-justify lg:text-center">
            Hear from our patients about their journey to recovery and the life-changing impact of our medical care. 
            These inspiring stories showcase the dedication and expertise that drives our mission.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Story List - Left Side */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white rounded-2xl shadow-lg lg:p-6 p-2 border border-gray-100">
                <h3 className="text-2xl font-bold mb-6 flex items-center" style={{color: '#13335b'}}>
                  <Award className="w-6 h-6 mr-2" style={{color: '#3b628b'}} />
                  All Stories
                </h3>
                <div className="space-y-4">
                  {patientStories.map((story, index) => (
                    <div 
                      key={story.id}
                      onClick={() => {
                        setCurrentVideoIndex(index);
                        setIsVideoLoaded(false);
                      }}
                      className={`group flex items-start p-4 cursor-pointer rounded-xl border-2 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg ${
                        index === currentVideoIndex 
                          ? 'shadow-lg' 
                          : 'border-gray-100 bg-white hover:border-gray-200'
                      }`}
                      style={{
                        borderColor: index === currentVideoIndex ? '#3b628b' : '',
                        backgroundColor: index === currentVideoIndex ? '#f8fafc' : '',
                        background: index === currentVideoIndex ? 'linear-gradient(135deg, rgba(19, 51, 91, 0.05) 0%, rgba(59, 98, 139, 0.05) 100%)' : ''
                      }}
                    >
                      <div className="relative w-20 h-14 min-w-20 mr-4 rounded-lg overflow-hidden group-hover:scale-105 transition-transform">
                        <img 
                          src={getYouTubeThumbnail(story.videoId, 'mqdefault')} 
                          alt={story.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = getYouTubeThumbnail(story.videoId, 'hqdefault');
                          }}
                        />
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                          <Play className="w-4 h-4 text-white fill-current" />
                        </div>
                        <div className="absolute bottom-1 right-1 bg-black/70 text-white px-1 py-0.5 rounded text-xs">
                          {story.duration}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold line-clamp-2 mb-1 ${
                          index === currentVideoIndex ? '' : 'text-gray-800'
                        }`} style={{color: index === currentVideoIndex ? '#13335b' : '#374151'}}>
                          {story.title}
                        </p>
                        <div className="flex items-center text-xs text-gray-500">
                          <Clock className="w-3 h-3 mr-1" />
                          {story.duration} • {story.date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Main Video - Right Side */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100">
              <div className="relative" style={{ paddingBottom: '56.25%' }}>
                {isVideoLoaded ? (
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${selectedStory.videoId}?autoplay=1&rel=0&modestbranding=1`}
                    title={selectedStory.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div 
                    className="absolute inset-0 cursor-pointer group"
                    onClick={playVideo}
                  >
                    <img 
                      src={getYouTubeThumbnail(selectedStory.videoId)} 
                      alt={selectedStory.title}
                      className="w-1/2 h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.target.src = getYouTubeThumbnail(selectedStory.videoId, 'hqdefault');
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center transition-all group-hover:bg-black/40">
                      <div 
                        className="rounded-full p-6 transform group-hover:scale-110 transition-all duration-300 shadow-2xl"
                        style={{background: 'linear-gradient(135deg, #13335b 0%, #3b628b 100%)'}}
                      >
                        <Play className="w-10 h-10 text-white fill-current ml-2" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-2 rounded-lg">
                      <span className="font-semibold">{selectedStory.duration}</span>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Video Info */}
              <div className="lg:p-8 p-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="lg:text-2xl text-xl font-bold mb-3" style={{color: '#13335b'}}>
                      {selectedStory.title}
                    </h3>
                    <p className="text-lg text-gray-600 leading-relaxed mb-4">
                      {selectedStory.description}
                    </p>
                    {/* <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <div className="flex items-center">
                        <User2 className="w-4 h-4 mr-2" style={{color: '#3b628b'}} />
                        <span className="font-medium">{selectedStory.patient}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" style={{color: '#3b628b'}} />
                        <span>{selectedStory.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" style={{color: '#3b628b'}} />
                        <span>{selectedStory.duration}</span>
                      </div>
                    </div> */}
                  </div>
                  
                  {/* Navigation Buttons */}
                  <div className="flex items-center space-x-3 mt-6 md:mt-0">
                    <button
                      onClick={prevVideo}
                      className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-300 group"
                      style={{background: 'linear-gradient(135deg, rgba(19, 51, 91, 0.1) 0%, rgba(59, 98, 139, 0.1) 100%)'}}
                    >
                      <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" style={{color: '#13335b'}} />
                    </button>
                    <button
                      onClick={nextVideo}
                      className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-300 group"
                      style={{background: 'linear-gradient(135deg, rgba(19, 51, 91, 0.1) 0%, rgba(59, 98, 139, 0.1) 100%)'}}
                    >
                      <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" style={{color: '#13335b'}} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Mobile Story Navigation */}
            <div className="mt-8 lg:hidden">
              <h4 className="text-lg font-semibold mb-4" style={{color: '#13335b'}}>More Stories</h4>
              <div className="flex overflow-x-auto space-x-4 pb-4">
                {patientStories.map((story, index) => (
                  <div 
                    key={story.id}
                    onClick={() => {
                      setCurrentVideoIndex(index);
                      setIsVideoLoaded(false);
                    }}
                    className={`flex-shrink-0 w-72 cursor-pointer rounded-xl overflow-hidden bg-white shadow-lg border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                      index === currentVideoIndex ? 'ring-2' : ''
                    }`}
                    style={{borderColor: index === currentVideoIndex ? '#3b628b' : '#e5e7eb'}}
                  >
                    <div className="relative h-40">
                      <img 
                        src={getYouTubeThumbnail(story.videoId)} 
                        alt={story.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = getYouTubeThumbnail(story.videoId, 'hqdefault');
                        }}
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <Play className="w-8 h-8 text-white fill-current" />
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                        {story.duration}
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm font-semibold line-clamp-2 text-gray-800 mb-2">{story.title}</p>
                      <p className="text-xs text-gray-500 mb-1">{story.patient}</p>
                      <p className="text-xs text-gray-400">{story.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientStories;