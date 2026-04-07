import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={`fixed top-0 left-0 w-full flex justify-center z-50 transition-all duration-500 ${scrolled ? 'pt-4' : 'pt-8'}`}>
      <nav 
        className={`
          flex items-center justify-between px-8 py-4 rounded-full 
          backdrop-blur-md border shadow-2xl
          transition-all duration-700 ease-in-out
          ${scrolled 
            ? 'w-[90%] md:w-[60%] bg-black/80 border-white/10 dark-nav-scrolled' 
            : 'w-[95%] md:w-[80%] bg-white/5 border-white/5 hover:border-white/10 dark-nav-top'
          }
        `}
      >
        <Link to="/" className="text-xl font-display font-bold tracking-widest text-white flex items-center gap-1 nav-logo">
          GSR<span className="w-2 h-2 bg-gsr-red rounded-full animate-pulse"></span>
        </Link>
        
        <div className="hidden md:flex gap-10 text-[10px] font-bold tracking-[0.2em] uppercase text-white/70 nav-links">
          {[
            { label: 'Home', path: '/' },
            { label: 'Team', path: '/team' },
            { label: 'Innovation', path: '/innovation' },
            { label: 'Contact', path: '/contact' }
          ].map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`hover:text-white transition-colors duration-300 relative group py-2 ${isActive(item.path) ? 'text-white' : ''}`}
            >
              {item.label}
              {/* Underline - constrained to width of text via group-hover on the parent Link */}
              <span className={`absolute bottom-0 left-0 h-[2px] bg-gsr-red transition-all duration-300 ease-out ${isActive(item.path) ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          ))}
        </div>

          <Link 
            to="/innovation"
            className={`
              px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest
              transition-all duration-300 border border-transparent
              ${scrolled 
                  ? 'bg-gsr-red text-white hover:bg-white hover:text-black nav-btn-scrolled' 
                  : 'bg-white text-black hover:bg-gsr-red hover:text-white nav-btn-top'
              }
            `}
          >
            Explore Now
          </Link>
      </nav>
    </div>
  );
};

export default Navbar;