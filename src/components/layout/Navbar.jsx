import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex items-center justify-between px-8 py-4 rounded-full border transition-all ${isScrolled ? 'bg-eco-black/40 backdrop-blur-2xl border-white/10 shadow-2xl' : 'bg-transparent border-transparent'}`}>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-bio-green rounded-full shadow-[0_0_15px_#00ff66]"></div>
            <span className="font-syne font-bold text-xl tracking-tighter text-white uppercase">Eco<span className="text-bio-green">Tech</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {['Origin', 'Ecosystem', 'Bioscopes', 'Flow'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-bold uppercase tracking-widest text-emerald-100/60 hover:text-bio-green transition-colors font-space">
                {item}
              </a>
            ))}
            <button className="px-6 py-2 bg-bio-green text-eco-black rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform">
              Join Swarm
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;