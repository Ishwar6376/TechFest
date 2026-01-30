// App.jsx
import React from 'react';
import SmoothScroll from './components/ui/SmoothScroll'; // Import this
import ScrollProgress from './components/ui/ScrollProgress'; // Import this

import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Tracks from './components/sections/Tracks';
import Schedule from './components/sections/Schedule';
import Footer from './components/layout/Footer';

function App() {
  return (
    <SmoothScroll>
      <div className="bg-[#030014] min-h-screen text-white selection:bg-cyan-500/30 selection:text-cyan-200">
        
        {/* The New Custom "Sidebar" */}
        <ScrollProgress />

        <Navbar />
        <Hero />
        <About />
        <Tracks />
        <Schedule />
        <Footer />
        
      </div>
    </SmoothScroll>
  );
}

export default App;