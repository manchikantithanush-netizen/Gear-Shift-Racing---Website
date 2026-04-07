import React from 'react';
import Section from './Section';

const Mission: React.FC = () => {
  return (
    <Section id="mission">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start border-b border-white/10 pb-8">
        <div>
          <h2 className="text-gsr-red font-display text-sm tracking-[0.5em] mb-6">OUR MANIFESTO</h2>
          <p className="text-3xl md:text-5xl font-light leading-tight text-white">
            We don't just build cars. <br/>
            We engineer <span className="font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">victory</span>.
          </p>
        </div>
        <div className="flex flex-col gap-8">
          <p className="text-white/60 leading-relaxed text-justify">
            At Gear Shift Racing, we operate at the intersection of precision engineering and creative design. Every curve of our chassis is calculated, every gram of weight is justified, and every member of our team is driven by a singular goal: speed.
          </p>
            <div className="flex gap-12">
                <div>
                    <div className="text-2xl md:text-4xl font-display font-bold text-white whitespace-nowrap">1 month 14 days</div>
                      <div className="text-xs text-gsr-red uppercase tracking-widest mt-2">Time Spent</div>
                </div>
                <div>
                    <div className="text-4xl font-display font-bold text-white">6</div>
                    <div className="text-xs text-gsr-red uppercase tracking-widest mt-2">Core Members</div>
                </div>
                <div>
                    <div className="text-4xl font-display font-bold text-white">1</div>
                    <div className="text-xs text-gsr-red uppercase tracking-widest mt-2">Shared Vision</div>
                </div>
            </div>
        </div>
      </div>
    </Section>
  );
};

export default Mission;