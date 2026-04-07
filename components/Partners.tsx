import React, { useState } from 'react';
import Section from './Section';

interface Partner {
  id: number;
  name: string;
  logo: string;
  category: string;
  accentColor: string;
  size: 'small' | 'large';
}

const Partners: React.FC = () => {
  const [hoveredPartner, setHoveredPartner] = useState<number | null>(null);

  const partners: Partner[] = [
    {
      id: 1,
      name: 'ANSYS',
      logo: '16.png',
      category: 'Simulation',
      accentColor: 'from-gsr-yellow/10 to-gsr-yellow/5',
      size: 'large'
    },
    {
      id: 2,
      name: 'Autodesk',
      logo: '17.png',
      category: 'Design',
      accentColor: 'from-blue-500/10 to-blue-500/5',
      size: 'large'
    },
    {
      id: 3,
      name: 'IHS Cybernest',
      logo: '18.png',
      category: 'Manufacturing',
      accentColor: 'from-gsr-red/10 to-gsr-red/5',
      size: 'small'
    }
  ];

  const getSizeClasses = (size: 'small' | 'large') => {
    return size === 'large' ? 'h-40 w-40' : 'h-28 w-28';
  };

  return (
    <Section id="partners" className="-mt-20 md:-mt-24">
      <div className="border-t border-white/10 pt-16">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
                 <h3 className="text-gsr-red font-display text-sm tracking-[0.5em] mb-2">ECOSYSTEM</h3>
                 <h2 className="text-3xl font-bold text-white section-title">OUR PARTNERS</h2>
            </div>
            <p className="text-white/40 text-sm max-w-md text-right mt-4 md:mt-0 card-desc">
                Collaborating with industry leaders to push the boundaries of performance.
            </p>
        </div>
      
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="group h-40 bg-white/5 border border-white/5 hover:border-white/20 rounded-xl flex items-center justify-center relative overflow-hidden transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setHoveredPartner(partner.id)}
                onMouseLeave={() => setHoveredPartner(null)}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${partner.accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Logo */}
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className={`${getSizeClasses(partner.size)} object-contain z-10 transition-all duration-300`}
                />
                
                {/* Hover tooltip */}
                {hoveredPartner === partner.id && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm rounded-xl z-20 animate-fade-in">
                    <div className="text-center">
                      <h3 className="text-white font-bold text-lg mb-1">{partner.name}</h3>
                      <p className="text-white/60 text-xs uppercase tracking-widest">{partner.category}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
    </Section>
  );
};

export default Partners;