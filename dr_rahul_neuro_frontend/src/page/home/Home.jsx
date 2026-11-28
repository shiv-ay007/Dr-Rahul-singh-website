import React from 'react'
import BannerSlider from './HomeBanner'
import InfoCards from './Treament'
import WhyChooseUs from '../../component/WhyWeChoose'
import AboutDoctor from './HomeAbout'
import TreatmentSection from './HomeTreatment'
import HowWeWork from '../../component/HowWeWork'
import CTA from '../../component/CTA'
import HomeBlogSlider from './HomeBlogSlider'
import ClinicStats from '../../component/Stats'
import HomeGallery from './HomeGallery'
import PatientStories from '../../component/Story'
import DrRahulSinghFAQ from '../../component/Faq'
import AppointmentCard from '../../component/AppoitmentComponent'
import Testinomial from '../../component/Testinomial'


const Home = () => {
  return (
    <div className=''>
      <BannerSlider />
      <InfoCards />
      <AboutDoctor />
      <TreatmentSection />
      <ClinicStats />
      {/* <CTA/> */}
      <WhyChooseUs />
      <Testinomial/>
      <HomeGallery />
      <HowWeWork />
      <AppointmentCard />
      <PatientStories />
      {/* <DrRahulSinghFAQ/> */}
      <HomeBlogSlider />
    </div>
  )
}

export default Home