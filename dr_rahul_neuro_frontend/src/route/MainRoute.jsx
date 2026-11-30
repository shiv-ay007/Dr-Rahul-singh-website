import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import PageTransition from '../component/PageTransition';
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
import NotFound from '../page/NotFound';

const MainRoute = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
            <Route path="/gallery/photos" element={<PageTransition><Gallery /></PageTransition>} />
            <Route path="/gallery/videos" element={<PageTransition><VideoGallery /></PageTransition>} />
            <Route path="/about" element={<PageTransition><DrRahulSinghProfile /></PageTransition>} />
            <Route path="/blog" element={<PageTransition><BlogPage /></PageTransition>} />
            <Route path="/blog/:slug" element={<PageTransition><BlogDetail /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
            <Route path="/feedback" element={<PageTransition><FeedbackPage /></PageTransition>} />
            <Route path="/testimonials" element={<PageTransition><Testimonials /></PageTransition>} />

            <Route path="/treatments/brain-surgery" element={<PageTransition><BrainSurgery /></PageTransition>} />
            <Route path="/treatments/spine-surgery" element={<PageTransition><SpineSurgeryPage /></PageTransition>} />
            <Route path="/treatments/neuroendoscopy" element={<PageTransition><NeurosurgeryPage /></PageTransition>} />
            <Route path="/brain-tumor/brain-surgery" element={<PageTransition><BrainTumor /></PageTransition>} />
            <Route path="/brain-tumor/pediatric-brain-disorders" element={<PageTransition><PediatricBrain /></PageTransition>} />
            <Route path="/brain-tumor/infective-brain-disorders" element={<PageTransition><InfectiveBrain /></PageTransition>} />

            <Route path="/neurosurgery/:slug" element={<PageTransition><NeurosurgeryPage /></PageTransition>} />
            <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default MainRoute;
