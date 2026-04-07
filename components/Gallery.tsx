import React from 'react';
import Section from './Section';

const Gallery: React.FC = () => {
  return (
    <Section id="gallery" className="!max-w-none">
        <div className="max-w-7xl mx-auto mb-8 px-6">
             <h3 className="text-gsr-red font-display text-xl tracking-widest mb-2">THE DEVELOPMENT</h3>
             <h2 className="text-4xl font-bold text-white section-title">MORE CAR VIEWS</h2>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Large Item */}
            <div className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                <img src="/inv1.jpeg" className="w-full h-full object-cover transition-transform duration-700" />
            </div>

            {/* Grid Items (inv2.jpeg - inv5.jpeg) */}
            {['inv2','inv3','inv4','inv5'].map((name, i) => (
              <div key={name} className="relative group overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                <img src={`/${name}.jpeg`} className="w-full h-48 md:h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-60 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-4xl font-display font-bold text-white">{i+1}</div>
                </div>
              </div>
            ))}
        </div>
    </Section>
  );
};

export default Gallery;