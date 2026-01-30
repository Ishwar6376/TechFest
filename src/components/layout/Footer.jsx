import React, { useState } from 'react';
import { FaTwitter, FaGithub, FaInstagram, FaLinkedin, FaArrowRight } from 'react-icons/fa';

const Footer = () => {
  const [email, setEmail] = useState('');

  return (
    <footer className="relative bg-[#030014] pt-20 pb-10 overflow-hidden border-t border-violet-500/20">
      
      {/* Background Grid (Subtle) */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* COLUMN 1: BRANDING */}
          <div className="md:col-span-5 space-y-6">
            <h2 className="text-3xl font-orbitron font-bold text-white tracking-wider">
              TECH<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">FEST</span>
              <span className="text-xs ml-2 align-top text-gray-500 font-mono">v2.0</span>
            </h2>
            <p className="text-indigo-200/60 text-sm leading-relaxed max-w-sm font-mono">
              // The protocol for the next generation of innovators.
              <br />
              // Join the network. Break the code.
            </p>
            
            {/* Social Hexagons */}
            <div className="flex gap-4">
              {[FaTwitter, FaGithub, FaInstagram, FaLinkedin].map((Icon, i) => (
                <a key={i} href="#" className="group relative w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-lg hover:border-cyan-400 hover:bg-cyan-400/10 transition-all duration-300">
                  <Icon size={18} className="text-gray-400 group-hover:text-cyan-400 transition-colors" />
                  {/* Glitch overlay on hover */}
                  <div className="absolute inset-0 bg-cyan-400/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: LINKS (Matrix Style) */}
          <div className="md:col-span-3">
            <h3 className="text-white font-orbitron font-bold mb-6 text-sm tracking-widest border-l-2 border-fuchsia-500 pl-3 uppercase">
              System Navigation
            </h3>
            <ul className="space-y-3">
              {['About Protocol', 'Event Tracks', 'Timeline', 'Sponsors', 'FAQ'].map((item) => (
                <li key={item}>
                  <a href="#" className="group flex items-center text-sm text-gray-400 hover:text-white transition-colors font-mono">
                    <span className="w-0 overflow-hidden group-hover:w-4 transition-all duration-300 text-fuchsia-500 mr-0 group-hover:mr-2">{`>`}</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: NEWSLETTER (Command Line) */}
          <div className="md:col-span-4">
            <h3 className="text-white font-orbitron font-bold mb-6 text-sm tracking-widest border-l-2 border-cyan-500 pl-3 uppercase">
              Establish Uplink
            </h3>
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-violet-500 opacity-30 blur rounded-lg"></div>
              <div className="relative bg-[#0a051e] border border-white/10 rounded-lg p-1 flex items-center">
                <span className="pl-3 text-cyan-500 font-mono text-sm">{`$`}</span>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="enter_email_address..."
                  // FIX: Added outline-none and focus:outline-none to prevent the browser white box
                  className="w-full bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-white font-mono text-sm px-3 placeholder:text-gray-600"
                />
                <button className="p-2 bg-white/5 hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-400 rounded transition-all">
                  <FaArrowRight size={14} />
                </button>
              </div>
            </div>
            <p className="mt-4 text-[10px] text-gray-500 font-mono">
              * By subscribing, you agree to join our encrypted network channel.
            </p>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600 font-mono">
            © 2026 TECHFEST INC. [ALL RIGHTS RESERVED]
          </p>
          
          <div className="flex items-center gap-6">
             {/* Status Indicator */}
             <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-[10px] font-mono text-green-400 uppercase tracking-wider">System Standby</span>
             </div>
             
             <div className="flex gap-4 text-[10px] text-gray-500 font-mono uppercase">
                <a href="#" className="hover:text-white transition-colors">Privacy_Config</a>
                <a href="#" className="hover:text-white transition-colors">Terms_Of_Use</a>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;