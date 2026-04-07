import React from 'react';
import Section from './Section';
import { TEAM_MEMBERS } from '../constants';

const Team: React.FC = () => {
  return (
    <Section id="team">
      <div className="flex flex-col items-start mb-16">
        <h3 className="text-gsr-red font-display text-xl tracking-widest mb-2">THE CREW</h3>
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 section-title">MEET THE TEAM</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-gsr-red to-transparent"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TEAM_MEMBERS.map((member) => (
          <div
            key={member.id}
            className="group relative rounded-2xl overflow-hidden bg-black border border-white/10 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:-translate-y-2 team-card"
          >
            {/* Image Area - keep full image visible using object-contain */}
            <div className="w-full h-56 md:h-72 bg-black/5 flex items-center justify-center overflow-hidden">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Content Area */}
            <div className="p-6 md:p-8">
              <div className="text-gsr-red text-xs font-bold tracking-widest uppercase mb-2">{member.role}</div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-3 card-title">{member.name}</h3>

              <p className="text-white/70 text-sm font-light leading-relaxed mb-4 card-desc transition-opacity duration-300">{member.description}</p>

              {/* Fun Fact Reveal */}
              <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 transform translate-y-2 group-hover:translate-y-0">
                    <div className="h-[1px] w-12 bg-gsr-yellow mb-3"></div>
                    <p className="text-gsr-yellow text-sm font-bold uppercase tracking-wider mb-1">Personalised Quote</p>
                    <p className="text-white text-lg font-display leading-tight">{member.funFact}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Team;