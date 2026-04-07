import React from 'react';
import Section from './Section';
import { TECH_SPECS } from '../constants';

const Engineering: React.FC = () => {
  return (
    <Section id="engineering" className="bg-white/5 rounded-[3rem] my-20 backdrop-blur-md border border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div>
          <h3 className="text-gsr-red font-display text-xl tracking-widest mb-2">INNOVATION</h3>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">AERODYNAMICS & <br />MATERIAL SCIENCE</h2>
          
          <p className="text-white/70 text-lg leading-relaxed mb-6 font-light">
            <strong className="text-white">The rear wing and front wings</strong> are perfected after <strong>40+</strong> simulations across multiple CFD tools including <strong>Autodesk CFD</strong>, <strong>Ansys</strong>, and <strong>Simscale</strong>. These iterations ensure optimal lift-to-drag balance and stability at high speeds.
          </p>

          <p className="text-white/70 text-lg leading-relaxed mb-6 font-light">
            The <strong>outside pod behind the wheel</strong> is sculpted into a unique waveform profile so that airflow does not travel in a straight line but instead <strong>oscillates</strong>, increasing the velocity magnitude of the air as it approaches the rear of the car.
          </p>

          <p className="text-white/70 text-lg leading-relaxed mb-8 font-light">
            Our chassis is precision-milled from high-density <strong>Balsa Wood</strong>, chosen for its superior strength-to-weight ratio. We utilize computational fluid dynamics (CFD) to optimize airflow, reducing turbulent wakes and maximizing velocity.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: 'Drag Coefficient', value: '0.143' },
              { label: 'Projected Simulation Time', value: '1.28s' },
              { label: 'Simulations', value: '40+' },
              { label: 'Software', value: 'Autodesk CFD, Ansys, Simscale' },
              { label: 'Material', value: 'Balsa Wood' }
            ].map((spec, idx) => (
              <div key={idx} className="p-4 bg-black/40 rounded-xl border border-white/10">
                <div className="text-white/50 text-xs uppercase tracking-wider mb-1">{spec.label}</div>
                <div className="text-lg md:text-2xl font-display font-bold text-white">{spec.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual/Tech Graphic */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gsr-red/20 blur-3xl rounded-full"></div>
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
            <video
              src="/15.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </Section>
  );
};

export default Engineering;