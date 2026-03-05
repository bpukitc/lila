import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import BoardPreview from './components/BoardPreview';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0f0a1a] text-purple-100 font-sans overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <BoardPreview />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </div>
  );
}
