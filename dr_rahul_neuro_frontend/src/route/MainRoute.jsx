import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import Home from '../page/home/Home';
import Gallery from '../page/Gallery';
import VideoGallery from '../page/VideoGallery';
import DrRahulSinghProfile from '../page/about/AboutPage';
import BlogPage from '../page/BlogPage';
import BlogDetail from '../page/BlogDetail';
import ContactPage from '../page/ContactUs';
import FeedbackPage from '../page/FeedbackPage';
import Testimonials from '../page/Testinomial/Testinomial';
import BrainSurgery from '../page/treatment/BrainTumor';
import SpineSurgeryPage from '../page/treatment/SpineSurgery';
import NeurosurgeryPage from '../page/treatment/NeuroSurgery';
import BrainTumor from '../page/BrainSurgery/BrainTumor/BrainTumor';
import PediatricBrain from '../page/BrainSurgery/PediatricBrain/PediatricBrain';
import InfectiveBrain from '../page/BrainSurgery/InfectiveBrain/InfectiveBrain';

const MainRoute = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/gallery/photos" element={<Gallery />} />
        <Route path="/gallery/videos" element={<VideoGallery />} />
        <Route path="/about" element={<DrRahulSinghProfile />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
        <Route path="/testimonials" element={<Testimonials />} />

        <Route path="/treatments/brain-surgery" element={<BrainSurgery />} />
        <Route path="/treatments/spine-surgery" element={<SpineSurgeryPage />} />
        <Route path="/treatments/neuroendoscopy" element={<NeurosurgeryPage />} />
        <Route path="/brain-tumor/brain-surgery" element={<BrainTumor />} />
        <Route path="/brain-tumor/pediatric-brain-disorders" element={<PediatricBrain />} />
        <Route path="/brain-tumor/infective-brain-disorders" element={<InfectiveBrain />} />

        <Route path="/neurosurgery/:slug" element={<NeurosurgeryPage />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default MainRoute;
