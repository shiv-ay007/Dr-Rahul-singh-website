import React, { useState, useEffect } from 'react';
import { Brain } from 'lucide-react';

import bgvideo from '../../assets/video.mp4'

const NeurosurgeryHero = ({data}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 500);
  }, []);

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={bgvideo} type="video/mp4" />
        {/* Real neurosurgery video URL should be placed here */}
        Your browser doesn't support video playback.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      {/* Gradient Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-center">
        <div className="text-center max-w-4xl mx-auto px-6">
          {/* Main Content */}
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {/* Icon */}
            <div className="mb-8">
              <Brain className="w-16 h-16 mx-auto animate-pulse" style={{color: '#3b628b'}} />
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-7xl font-bold text-white mb-6 leading-tight">
             {data}
              <span className="block bg-gradient-to-r bg-clip-text text-transparent" style={{backgroundImage: 'linear-gradient(to right, #3b628b, #13335b)'}}>
               By Dr.Rahul Singh
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-gray-300 mb-8 font-light leading-relaxed">
              Precision. Excellence. Life-Changing Results.
            </p>

            {/* Stats */}
            <div className="flex justify-center items-center gap-12 md:gap-16">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2" style={{color: '#3b628b'}}>1500+</div>
                <div className="text-sm md:text-base text-gray-400 uppercase tracking-wider">Surgeries</div>
              </div>
              
              <div className="w-px h-16 bg-gray-600"></div>
              
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2" style={{color: '#3b628b'}}>99.2%</div>
                <div className="text-sm md:text-base text-gray-400 uppercase tracking-wider">Success Rate</div>
              </div>
              
              <div className="w-px h-16 bg-gray-600"></div>
              
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2" style={{color: '#3b628b'}}>20+</div>
                <div className="text-sm md:text-base text-gray-400 uppercase tracking-wider">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </div>
  );
};

export default NeurosurgeryHero;