import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Team from './components/Team';
import Engineering from './components/Engineering';
import Gallery from './components/Gallery';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Particles from './components/Particles';

// scroll to top whenver route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {

  return (
    <Router>
      <ScrollToTop />
      <main className="min-h-screen relative overflow-x-hidden selection:bg-gsr-red selection:text-white bg-black transition-colors duration-500">
        <style>{`
          @keyframes blob1 {
            0% { transform: translate(-20%, -10%) scale(1); }
            50% { transform: translate(10%, 8%) scale(1.05); }
            100% { transform: translate(-20%, -10%) scale(1); }
          }
          @keyframes blob2 {
            0% { transform: translate(20%, 10%) scale(1); }
            50% { transform: translate(-10%, -12%) scale(1.06); }
            100% { transform: translate(20%, 10%) scale(1); }
          }
          @keyframes fade-in {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          .animate-fade-in {
            animation: fade-in 0.3s ease-in;
          }
        `}</style>
        
        {/* backgroud effects and particles */}
        <Particles />
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]" />
          <div
            className="absolute left-0 top-0 w-[1000px] h-[1000px] rounded-full filter blur-2xl opacity-60"
            style={{
              background: 'linear-gradient(135deg, rgba(255,0,51,0.40), rgba(255,215,0,0.30))',
              animation: 'blob1 16s linear infinite',
              transformOrigin: 'center',
            }}
          />
          <div
            className="absolute right-0 bottom-0 w-[950px] h-[950px] rounded-full filter blur-2xl opacity-55"
            style={{
              background: 'linear-gradient(135deg, rgba(255,100,0,0.35), rgba(255,215,0,0.28))',
              animation: 'blob2 18s linear infinite',
              transformOrigin: 'center',
            }}
          />
          <div
            className="absolute left-1/3 -bottom-32 w-[800px] h-[800px] rounded-full filter blur-2xl opacity-40"
            style={{
              background: 'linear-gradient(135deg, rgba(255,0,51,0.25), rgba(255,215,0,0.20))',
              animation: 'blob2 24s linear infinite reverse',
              transformOrigin: 'center',
            }}
          />
          <div
            className="absolute right-1/4 top-1/3 w-[850px] h-[850px] rounded-full filter blur-2xl opacity-45"
            style={{
              background: 'linear-gradient(135deg, rgba(255,215,0,0.25), rgba(255,100,0,0.20))',
              animation: 'blob1 22s linear infinite reverse',
              transformOrigin: 'center',
            }}
          />
        </div>

        {/* global UI stuff - nav */}
        <Navbar />
        
        {/* main routes */}
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <Mission />
              <Partners />
            </>
          } />
          <Route path="/team" element={
            <div className="pt-32 min-h-screen">
              <Team />
            </div>
          } />
          <Route path="/innovation" element={
            <div className="pt-32 min-h-screen">
              <Engineering />
              <Gallery />
            </div>
          } />
          <Route path="/contact" element={
            <div className="pt-32 min-h-screen">
              <Contact />
            </div>
          } />
        </Routes>
        
        {/* footer section */}
        <footer className="py-12 border-t border-white/5 relative bg-transparent mt-10">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-2xl font-display font-bold tracking-widest text-white">
                  GSR<span className="text-gsr-red">.</span>
              </div>
              {/* Instagram link moved to the Contact section */}
              <div className="text-white/20 text-xs uppercase tracking-widest">
                  &copy; {new Date().getFullYear()} Gear Shift Racing.
              </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 mt-8 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
            <div className="w-12 h-[2px] bg-gradient-to-r from-transparent via-gsr-red to-transparent"></div>
            <p className="text-white/60 text-sm tracking-widest">
              Crafted by <a href="https://www.instagram.com/t4nushhh/" target="_blank" rel="noopener noreferrer" className="text-transparent bg-clip-text bg-gradient-to-r from-gsr-red to-gsr-yellow font-bold hover:opacity-80 transition-opacity">Thanush</a>
            </p>
            <div className="w-12 h-[2px] bg-gradient-to-r from-transparent via-gsr-red to-transparent"></div>
          </div>
        </footer>
      </main>
    </Router>
  );
};

export default App;