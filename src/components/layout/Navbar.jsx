import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-hard-gray/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        <div className="flex items-center gap-4">
          <div className="w-10 h-1 h-10 border-2 border-overclock-orange flex items-center justify-center">
            <span className="text-white font-bebas text-2xl">X</span>
          </div>
          <span className="font-bebas text-3xl text-white tracking-widest uppercase">THE_<span className="text-overclock-orange">OC</span></span>
        </div>

        <div className="hidden md:flex gap-10 items-center">
          {['LOGS', 'SPECS', 'STREAMS', 'UPLINK'].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-[10px] font-bold text-gray-500 hover:text-overclock-orange transition-colors tracking-[0.2em]">
              {link}
            </a>
          ))}
          <button className="px-6 py-2 border-2 border-white text-white font-bebas text-lg hover:bg-white hover:text-hard-gray transition-all">
            AUTH_USER
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;