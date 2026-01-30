import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Terminal, Cpu } from 'lucide-react';

const Hero = () => {
  const container = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(".glitch-title", { skewX: 20, opacity: 0, duration: 0.2, stagger: 0.1 })
      .from(".stats-bar", { scaleX: 0, duration: 1, ease: "expo.out" })
      .from(".cta-btn", { y: 50, opacity: 0, duration: 0.5 }, "-=0.5");
  }, { scope: container });

  return (
    <section ref={container} className="relative min-h-screen flex flex-col items-center justify-center bg-hard-gray px-6">
      {/* Background Grid Elements */}
      <div className="absolute top-20 left-20 opacity-10 font-mono text-xs hidden lg:block text-data-blue">
        {Array(10).fill("01011001 11010101 00101010").map((line, i) => <div key={i}>{line}</div>)}
      </div>

      <div className="relative z-10 text-center">
        <div className="stats-bar flex items-center gap-4 px-4 py-2 border-l-4 border-overclock-orange bg-panel mb-8">
          <Cpu className="text-overclock-orange w-5 h-5" />
          <span className="text-xs font-bold tracking-widest text-white uppercase">SYSTEM_STATUS: OVERCLOCKED_ACTIVE</span>
        </div>

        <h1 className="glitch-title text-8xl md:text-[12rem] font-bebas leading-[0.85] text-white mb-6">
          THE <span className="text-overclock-orange italic">OVERCLOCK</span>
        </h1>

        <p className="max-w-xl mx-auto text-sm md:text-base text-gray-500 font-mono mb-12 border-y border-white/5 py-4">
          <span className="text-data-blue">{`>> `}</span> 48 Hours. Zero Latency. Build the impossible or crash trying. The compiler is waiting.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="cta-btn group relative px-12 py-5 bg-overclock-orange text-white font-bold font-bebas text-2xl overflow-hidden">
            <span className="relative z-10">INITIALIZE_BUILD</span>
            <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 opacity-20"></div>
          </button>
          
          <div className="flex items-center gap-2 text-[10px] text-data-blue">
            <Terminal size={14} />
            <span className="animate-pulse">WAITING_FOR_INPUT...</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;