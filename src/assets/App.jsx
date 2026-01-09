import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import VehicleSection from './components/VehicleSection.jsx';
import BookingSection from './components/BookingSection.jsx';
import Gallery from './components/Gallery.jsx';
import VideoSection from './components/VideoSection.jsx';
import OurDetailsSection from './components/OurDetailsSection.jsx';
import Feedback from './components/Feedback.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import Packages from './pages/Packages.jsx';
import './styles/main.scss';
import useRevealOnScroll from './hooks/useRevealOnScroll';

function App() {
  useRevealOnScroll();

  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <VehicleSection />
              <BookingSection />
              <Gallery />
              <VideoSection />
              <OurDetailsSection />
              <Feedback />
            </>
          } />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/packages" element={<Packages />} />
        </Routes>
        <WhatsAppButton />
        <Footer />
      </div>
    </Router>
  );
}

export default App;