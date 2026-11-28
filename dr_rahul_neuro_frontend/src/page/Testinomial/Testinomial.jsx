import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote, User } from 'lucide-react';
import Breadcrumb from '../../component/Breadcrumb';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Rajesh Rai",
      rating: 5,
      timeAgo: "1 month ago",
      review: "मेरी पत्नी को L5/S1 में लगभग 10 वर्ष से प्राब्लम होने के कारण चलने/ बैठनें में काफी कठिनाई तथा पैर में दर्द बना रहता था। न्यूरो मेडिसिन से बहुत इलाज किया कोई आराम नहीं मिला। जून 2024 में डा० साहब से परामर्श लिया, इन्होंने आपरेशन किया अब पूर्ण रूप से ठीक है।",
      translation: "My wife had L5/S1 problems for about 10 years causing difficulty in walking/sitting and leg pain. After surgery by Dr. Sahab in June 2024, she is now completely fine."
    },
    {
      name: "AJIT PRATAP SINGH",
      rating: 5,
      timeAgo: "5 months ago",
      review: "I highly recommend Dr. Rahul Singh for spine and brain related problems. He is very genuine, humble and careful toward his patient."
    },
    {
      name: "Sunny Singh",
      rating: 5,
      timeAgo: "1 year ago",
      review: "Dr Rahul is the best neurologist and highly recommended. We were tired of visiting multiple doctors in UP and Delhi for my father's treatment but when we consulted Dr Rahul, he diagnosed neuropathy in the first visit itself. My father is now completely recovered."
    },
    {
      name: "Pratishtha Singh",
      rating: 5,
      timeAgo: "1 year ago",
      review: "I recently had the pleasure of receiving care at Dr. Rahul Singh's clinic, and I couldn't be more satisfied with my experience. The staff were friendly and efficient, and the clinic was impeccably clean and comfortable. Dr. Rahul Singh provided exceptional care with great expertise."
    },
    {
      name: "Kalyani Mahendra",
      rating: 5,
      timeAgo: "3 years ago",
      review: "In my views, Dr Rahul Singh is the best Neurosurgeon in Lucknow and can say even in UP. His behaviour is just wow type; very friendly and helping. He is very responsible towards our patient and also very kind to themselves."
    },
    {
      name: "Dr. Yogesh Verma",
      rating: 5,
      timeAgo: "1 year ago",
      review: "Landmark hospital is equipped with all modern and latest technology and equipments. Dr. Rahul singh is doing almost daily neurosurgical operation of all kind like Brain Tumor Surgery, Brain Haemorrhage surgery, Head Injury operation, Aneurysm surgery with excellent results."
    },
    {
      name: "Deep Saurabh Singh",
      rating: 5,
      timeAgo: "3 years ago",
      review: "Best Neurosurgeon in Lucknow, Dr Rahul is very polite in nature and listens to your concerns. He made sure I am properly informed about my health and care and answered all my queries. It's rare to find a doctor that combines such personal care with professional expertise."
    },
    {
      name: "Vipin Kumar Chand",
      rating: 5,
      timeAgo: "3 years ago",
      review: "Dr Rahul is very highly qualified, knowledgeable & experienced Doctor. He is very professional in his field. Honest Reliable Trustworthy in his medical core activities. A good listener, listen and understands the patients problem gently & very carefully."
    },
    {
      name: "Faisal",
      rating: 5,
      timeAgo: "9 months ago",
      review: "Great neurosurgeon with impeccable surgical skills. I would highly recommend him for any neurological issues."
    },
    {
      name: "Sadaf Tamanna",
      rating: 5,
      timeAgo: "9 months ago",
      review: "Best neurosurgeon in lucknow. Very reliable and cost effective treatment and very good staff. Highly recommended."
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const StarRating = ({ rating }) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <section>
               <Breadcrumb
        title="Testimonial"
        items={[
          { label: "Home", link: "/" },
          { label: "Testimonial" },
        ]}
      />
    <div className="min-h-screen py-12 px-4" >

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        {/* <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#3b628b] mb-4">
            Patient Testimonials
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#3b628b] mb-2">
            Dr. Rahul Singh
          </h2>
          <p className="text-lg text-[#3b628b] max-w-2xl mx-auto">
            Neurosurgeon in Lucknow | Brain, Spine & Peripheral Nerve Surgeon
          </p>
          <div className="w-24 h-1 mx-auto mt-6" style={{ backgroundColor: '#3b628b' }}></div>
        </div> */}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="text-center p-6 rounded-lg" style={{ backgroundColor: '#3b628b' }}>
            <div className="text-3xl font-bold text-white mb-2">500+</div>
            <div className="text-gray-200">Happy Patients</div>
          </div>
          <div className="text-center p-6 rounded-lg" style={{ backgroundColor: '#3b628b' }}>
            <div className="text-3xl font-bold text-white mb-2">10+</div>
            <div className="text-gray-200">Years Experience</div>
          </div>
          <div className="text-center p-6 rounded-lg" style={{ backgroundColor: '#3b628b' }}>
            <div className="text-3xl font-bold text-white mb-2">4.9/5</div>
            <div className="text-gray-200">Patient Rating</div>
          </div>
        </div>

        {/* Main Testimonial Carousel */}
        <div className="relative bg-white rounded-2xl shadow-2xl p-8 md:p-12 mb-8">
          <Quote className="absolute top-4 left-4 w-8 h-8 text-gray-300" />
          
          <div className="min-h-[300px] flex flex-col justify-between">
            <div>
              <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-6">
                "{testimonials[currentIndex].review}"
              </p>
              
              {testimonials[currentIndex].translation && (
                <p className="text-gray-600 text-sm md:text-base italic mb-6 border-l-4 pl-4" style={{ borderColor: '#3b628b' }}>
                  Translation: {testimonials[currentIndex].translation}
                </p>
              )}
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold" style={{ backgroundColor: '#3b628b' }}>
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{testimonials[currentIndex].name}</h4>
                  <p className="text-gray-500 text-sm">{testimonials[currentIndex].timeAgo}</p>
                </div>
              </div>
              
              <StarRating rating={testimonials[currentIndex].rating} />
            </div>
          </div>
          
          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full text-white shadow-lg hover:shadow-xl transition-all duration-300"
            style={{ backgroundColor: '#13335b' }}
          >
            <ChevronLeft className="w-5 h-5 mx-auto" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full text-white shadow-lg hover:shadow-xl transition-all duration-300"
            style={{ backgroundColor: '#13335b' }}
          >
            <ChevronRight className="w-5 h-5 mx-auto" />
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-2 mb-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-8' : ''
              }`}
              style={{ 
                backgroundColor: index === currentIndex ? '#3b628b' : 'rgba(255, 255, 255, 0.3)' 
              }}
            />
          ))}
        </div>

        {/* Grid of All Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              onClick={() => setCurrentIndex(index)}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-medium text-sm" style={{ backgroundColor: '#3b628b' }}>
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-sm">{testimonial.name}</h4>
                  <p className="text-gray-500 text-xs">{testimonial.timeAgo}</p>
                </div>
              </div>
              
              <StarRating rating={testimonial.rating} />
              
              <p className="text-gray-600 text-sm mt-3 leading-relaxed line-clamp-4">
                {testimonial.review.length > 120 
                  ? testimonial.review.substring(0, 120) + "..." 
                  : testimonial.review}
              </p>
            </div>
          ))}
        </div>

    

      </div>
    </div>
    </section>
  );
};

export default Testimonials;