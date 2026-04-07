import React, { useState } from 'react';
import Section from './Section';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [sending, setSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatusMessage(null);

    if (!formData.name || !formData.email || !formData.message) {
      setStatusMessage('Please fill in all fields');
      return;
    }

    setSending(true);
    try {
      const apiBase = (import.meta.env.VITE_API_URL as string) || 'http://localhost:5001';
      const res = await fetch(`${apiBase}/send-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || data.message || 'Failed to send');
      }
      setStatusMessage('Message sent — thanks!');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatusMessage('Failed to send message. Please try again later.');
      console.error('Send message error', err);
    } finally {
      setSending(false);
    }
  };
  return (
    <Section id="contact" className="mb-20">
      <div className="relative p-8 md:p-16 rounded-3xl overflow-hidden">
        {/* Glass Background */}
        <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl border border-white/10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-gsr-red/20 blur-[100px] pointer-events-none"></div>
        
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
                <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6">JOIN THE RACE</h2>
                <p className="text-white/60 mb-8 font-light text-lg">
                    Interested in sponsoring or collaborating with Gear Shift Racing? 
                    Get in touch with our marketing department.
                </p>
                <div className="space-y-6">
                    <div className="flex items-center gap-4 text-white/80 group">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 group-hover:border-gsr-yellow/50 transition-colors">
                            <div className="w-2 h-2 bg-gsr-yellow rounded-full shadow-[0_0_10px_#FFD700]"></div>
                        </div>
                        <span className="font-light tracking-wide">vihaan.khasnis@gmail.com</span>
                    </div>
                     <div className="flex items-center gap-4 text-white/80 group">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 group-hover:border-gsr-red/50 transition-colors">
                            <div className="w-2 h-2 bg-gsr-red rounded-full shadow-[0_0_10px_#FF0033]"></div>
                        </div>
                        <span className="font-light tracking-wide">UAE, Dubai</span>
                    </div>
                     <div className="flex items-center gap-4 text-white/80 group">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 group-hover:border-blue-400/50 transition-colors">
                            <div className="w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_10px_#60A5FA]"></div>
                        </div>
                        <span className="font-light tracking-wide">The Indian High School Dubai</span>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                    <input 
                        type="text" 
                        name="name"
                        placeholder="Name" 
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 text-white placeholder-white/30 focus:outline-none focus:bg-white/10 focus:border-gsr-red/50 transition-all duration-300" 
                    />
                    <input 
                        type="email" 
                        name="email"
                        placeholder="Email" 
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 text-white placeholder-white/30 focus:outline-none focus:bg-white/10 focus:border-gsr-red/50 transition-all duration-300" 
                    />
                </div>
                <textarea 
                    name="message"
                    rows={4} 
                    placeholder="Message" 
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 text-white placeholder-white/30 focus:outline-none focus:bg-white/10 focus:border-gsr-red/50 transition-all duration-300 resize-none"
                ></textarea>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-5 bg-white text-black font-bold uppercase tracking-[0.2em] hover:bg-gsr-red hover:text-white transition-all duration-300 rounded-xl shadow-lg hover:shadow-gsr-red/50 disabled:opacity-50"
                >
                  {sending ? 'Sending…' : 'Send Message'}
                </button>
                {statusMessage && (
                  <div className="mt-3 text-center text-sm text-white/90">{statusMessage}</div>
                )}
                <a href="https://www.instagram.com/gearshift.racing_26/" target="_blank" rel="noopener noreferrer" className="w-full py-5 mt-4 bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white font-bold uppercase tracking-[0.2em] transition-all duration-300 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 inline-block text-center">
                    Instagram
                </a>
            </form>
        </div>
      </div>
    </Section>
  );
};

export default Contact;