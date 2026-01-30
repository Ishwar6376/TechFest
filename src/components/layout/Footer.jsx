import React, { useState } from 'react';
import { FaTwitter, FaGithub, FaInstagram, FaLinkedin, FaArrowRight } from 'react-icons/fa';

const Footer = () => {
  const [email, setEmail] = useState('');

  return (
    <footer className="relative bg-hard-gray pt-24 pb-12 overflow-hidden border-t border-white/5">
      
      {/* Background Grid - Industrial Texture */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      
      {/* Top Warning Line - Safety Orange */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-overclock-orange to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          
          {/* COLUMN 1: BRANDING - THE MONOLITH */}
          <div className="md:col-span-5 space-y-8">
            <div className="flex items-end gap-3">
               <h2 className="text-5xl font-bebas font-bold text-white tracking-widest leading-none">
                 THE_<span className="text-overclock-orange italic">OC</span>
               </h2>
               <span className="text-[10px] text-data-blue font-mono mb-1 animate-pulse">[ v4.0.0_STABLE ]</span>
            </div>
            
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm font-mono border-l-2 border-white/10 pl-4">
              {`// `} HIGH-PERFORMANCE HACKING PROTOCOL.
              <br />
              {`// `} ESTABLISHED_2026. LATEST_BUILD: 31-01-26.
              <br />
              {`// `} SYSTEM_STATUS: UNLOCKED.
            </p>
            
            {/* Social Terminals */}
            <div className="flex gap-3">
              {[FaTwitter, FaGithub, FaInstagram, FaLinkedin].map((Icon, i) => (
                <a key={i} href="#" className="group relative w-12 h-12 flex items-center justify-center bg-panel border border-white/5 hover:border-overclock-orange transition-all duration-300">
                  <Icon size={20} className="text-gray-600 group-hover:text-white transition-colors z-10" />
                  {/* Industrial corner accent on hover */}
                  <div className="absolute top-0 right-0 w-2 h-2 bg-overclock-orange opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: DIRECTORY (Terminal Style) */}
          <div className="md:col-span-3">
            <h3 className="text-white font-bebas text-xl mb-8 tracking-widest flex items-center gap-2">
               <span className="w-1.5 h-1.5 bg-data-blue"></span>
               DIRECTORY
            </h3>
            <ul className="space-y-4">
              {['About_Specs', 'Hack_Tracks', 'System_Log', 'Sponsors_v2', 'FAQ_Debug'].map((item) => (
                <li key={item}>
                  <a href="#" className="group flex items-center text-xs text-gray-500 hover:text-white transition-colors font-mono tracking-tighter">
                    <span className="text-overclock-orange opacity-0 group-hover:opacity-100 transition-all mr-0 group-hover:mr-2">0x</span>
                    {item.toUpperCase()}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: UPLINK (Command Input) */}
          <div className="md:col-span-4">
            <h3 className="text-white font-bebas text-xl mb-8 tracking-widest flex items-center gap-2">
               <span className="w-1.5 h-1.5 bg-overclock-orange"></span>
               ESTABLISH_UPLINK
            </h3>
            <div className="relative group">
              <div className="relative bg-panel border border-white/10 p-2 flex items-center group-focus-within:border-data-blue transition-colors">
                <span className="pl-3 text-data-blue font-mono text-sm">{`ROOT@OC:~$`}</span>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="enter_auth_email..."
                  className="w-full bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-white font-mono text-xs px-3 placeholder:text-gray-700"
                />
                <button className="p-3 bg-white/5 hover:bg-overclock-orange text-gray-500 hover:text-white transition-all">
                  <FaArrowRight size={14} />
                </button>
              </div>
            </div>
            <p className="mt-4 text-[9px] text-gray-600 font-mono leading-tight">
              * BY INITIALIZING UPLINK, YOU CONSENT TO COMPILER-LEVEL NOTIFICATIONS AND DATA TELEMETRY.
            </p>
          </div>
        </div>

        {/* BOTTOM TELEMETRY BAR */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <p className="text-[10px] text-gray-600 font-mono tracking-widest">
              © 2026 OVERCLOCK_SYSTEMS_INTL // [ 42.124.09.1 ]
            </p>
            <div className="hidden md:block h-4 w-px bg-white/5"></div>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 bg-data-blue rounded-full"></div>
               <span className="text-[9px] font-mono text-gray-500 uppercase">Latency: 14ms</span>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
             {/* Security Status */}
             <div className="flex items-center gap-3 px-4 py-1.5 bg-panel border border-white/5">
                <div className="flex gap-1">
                   <div className="w-1 h-3 bg-overclock-orange"></div>
                   <div className="w-1 h-3 bg-overclock-orange/30"></div>
                   <div className="w-1 h-3 bg-overclock-orange/10"></div>
                </div>
                <span className="text-[10px] font-mono text-white font-bold uppercase tracking-widest">SEC_VERIFIED</span>
             </div>
             
             <div className="flex gap-6 text-[9px] text-gray-500 font-mono uppercase tracking-widest">
                <a href="#" className="hover:text-data-blue transition-colors underline decoration-white/5 underline-offset-4">PRIVACY_CONFIG</a>
                <a href="#" className="hover:text-data-blue transition-colors underline decoration-white/5 underline-offset-4">TERMS_OF_USE</a>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;