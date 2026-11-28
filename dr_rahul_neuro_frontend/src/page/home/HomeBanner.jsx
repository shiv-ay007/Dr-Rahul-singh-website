import React from 'react';
import Slider from 'react-slick';

import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const BannerSlider = () => {
  // Slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />, 
    prevArrow: <SamplePrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { arrows: false } },
      { breakpoint: 600, settings: { arrows: false } },
      { breakpoint: 480, settings: { dots: false, arrows: false } },
    ],
  };


  const b1="https://www.drrahulneurosurgeon.com/Content/assets/slider/banner-0.jpg"
  const b2="https://www.drrahulneurosurgeon.com/Content/assets/slider/baner1.jpeg"
  const b3="https://www.drrahulneurosurgeon.com/Content/assets/slider/banner-1.jpg"
  const b4="https://www.drrahulneurosurgeon.com/Content/assets/slider/banner-3.jpg"

  return (
    <div className="relative  mx-auto w-full">

     
      {/* Slider */}
      <Slider {...settings} className="relative h-fit">
        <div className="relative">
          <img
            src={b1}
            alt="Gastroenterology Specialist - Book Your Appointment"
            className="w-full  object-cover"
            loading="lazy"
          />
        </div>
        <div className="relative">
          <img
            src={b2}
            alt="Advanced Medical Treatments - Consult Our Experts"
            className="w-full  object-cover"
            loading="lazy"
          />
        </div>
        <div className="relative">
          <img
            src={b3}
            alt="Advanced Medical Treatments - Consult Our Experts"
            className="w-full  object-cover"
            loading="lazy"
          />
        </div>
        <div className="relative">
          <img
            src={b4}
            alt="Advanced Medical Treatments - Consult Our Experts"
            className="w-full  object-cover"
            loading="lazy"
          />
        </div>
      </Slider>

    </div>
  );
};

const SampleNextArrow = ({ onClick }) => (
  <div className="absolute top-1/2 right-6 transform -translate-y-1/2 bg-[#13335b] text-white rounded-full p-3 cursor-pointer  z-10" onClick={onClick}>
    <FaArrowRight size={20} />
  </div>
);

const SamplePrevArrow = ({ onClick }) => (
  <div className="absolute top-1/2 left-6 transform -translate-y-1/2 bg-[#13335b] text-white rounded-full p-3 cursor-pointer  z-10" onClick={onClick}>
    <FaArrowLeft size={20} />
  </div>
);

export default BannerSlider;
