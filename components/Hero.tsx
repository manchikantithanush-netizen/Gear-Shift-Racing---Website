import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const finalText = 'Our Racecar Argo';
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

  useEffect(() => {
    if (!isHovered) {
      setDisplayText('');
      return;
    }

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        finalText
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return finalText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iteration >= finalText.length) {
        clearInterval(interval);
      }

      iteration += 1 / 3;
    }, 30);

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div className="relative min-h-screen w-full overflow-visible flex items-center justify-center">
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
      `}</style>
      {/* Background with overlay and decorative transparent hero graphic */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-gsr-dark via-gsr-dark/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-gsr-dark/90 via-transparent to-gsr-dark/90" />

        {/* Animated color blobs for subtle motion */}
        <div
          className="absolute left-0 top-0 w-[1000px] h-[1000px] rounded-full filter blur-2xl opacity-60 z-0"
          style={{
            background: 'linear-gradient(135deg, rgba(255,0,51,0.40), rgba(255,215,0,0.30))',
            animation: 'blob1 16s linear infinite',
            transformOrigin: 'center',
          }}
        />

        <div
          className="absolute right-0 bottom-0 w-[950px] h-[950px] rounded-full filter blur-2xl opacity-55 z-0"
          style={{
            background: 'linear-gradient(135deg, rgba(255,100,0,0.35), rgba(255,215,0,0.28))',
            animation: 'blob2 18s linear infinite',
            transformOrigin: 'center',
          }}
        />

        <div
          className="absolute left-1/3 -bottom-32 w-[800px] h-[800px] rounded-full filter blur-2xl opacity-40 z-0"
          style={{
            background: 'linear-gradient(135deg, rgba(255,0,51,0.25), rgba(255,215,0,0.20))',
            animation: 'blob2 24s linear infinite reverse',
            transformOrigin: 'center',
          }}
        />

        <div
          className="absolute right-1/4 top-1/3 w-[850px] h-[850px] rounded-full filter blur-2xl opacity-45 z-0"
          style={{
            background: 'linear-gradient(135deg, rgba(255,215,0,0.25), rgba(255,100,0,0.20))',
            animation: 'blob1 22s linear infinite reverse',
            transformOrigin: 'center',
          }}
        />
      </div>

      <div className="relative z-10 text-center max-w-5xl px-6 pt-20 md:pt-28">
        <h2 className="text-gsr-red font-display tracking-[0.3em] text-sm md:text-lg mb-4 animate-pulse">
          TEAM GEARSHIFT RACING
        </h2>
        <h1 className="text-5xl md:text-8xl font-black font-display text-white mb-6 leading-tight text-glow mix-blend-overlay">
          FROM <span className="text-transparent bg-clip-text bg-gradient-to-r from-gsr-red to-gsr-yellow">CONCEPT</span>
          <br />
          TO <span className="relative inline-block">
            <span className="absolute inset-0 bg-gradient-to-r from-gsr-red via-gsr-yellow to-gsr-red rounded-lg blur-lg opacity-50"></span>
            <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-gsr-yellow via-white to-gsr-red animate-pulse">CIRCUIT</span>
          </span>.
        </h1>
        <p className="text-white/60 max-w-3xl mx-auto text-lg md:text-xl font-light tracking-wide text-center">
          Engineering speed, precision, and innovation at the edge of performance. Gear Shift Racing is an F1 in Schools team designing the future of motorsport engineering.
        </p>

        <div className="mt-12 flex justify-center gap-6">
          <Link to="/innovation" className="px-8 py-3 bg-gsr-red text-white font-bold font-display uppercase tracking-wider skew-x-[-12deg] hover:bg-white hover:text-black transition-all duration-300 inline-block">
            <span className="block skew-x-[12deg]">Explore Now</span>
          </Link>
        </div>
      
        {/* Centered hero graphic below the text (non-overlapping) */}
        <div className="mt-10 mb-12 md:mb-20 flex justify-center px-6">
          <div 
            className="relative w-full md:w-2/3 max-w-4xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-4 md:p-8 flex items-center justify-center shadow-xl transition-all duration-300 hover:bg-white/10 hover:border-white/20 cursor-pointer group overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Hover text at top */}
            <div className={`absolute top-6 left-0 right-0 z-10 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
              <h3 className="text-xl md:text-2xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-gsr-red via-gsr-yellow to-white tracking-widest">
                {displayText}
              </h3>
            </div>

            <img src="/main1.png" alt="Hero Graphic" className="w-5/6 md:w-3/4 lg:w-2/3 mx-auto object-contain pointer-events-none" style={{display:'block', position:'relative', left:'1.0rem', top:'2rem'}} />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 right-10 flex gap-2">
        <div className="w-16 h-1 bg-gsr-red"></div>
        <div className="w-4 h-1 bg-white/50"></div>
        <div className="w-2 h-1 bg-white/20"></div>
      </div>
    </div>
  );
};

export default Hero;