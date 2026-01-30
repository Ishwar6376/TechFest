import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Leaf, ArrowRight } from 'lucide-react';

const Hero = () => {
  const container = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(".hero-title span", { y: 120, stagger: 0.1, duration: 1, ease: "power4.out" })
      .from(".hero-sub", { opacity: 0, y: 20, duration: 0.8 }, "-=0.5")
      .from(".bio-ring", { scale: 0, opacity: 0, duration: 1.5, ease: "elastic.out(1, 0.5)" }, "-=1");
  }, { scope: container });

  return (
    <section ref={container} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,_#0a210a_0%,_#040d04_100%)]">
      {/* Decorative Bio-Rings */}
      <div className="bio-ring absolute w-[500px] h-[500px] border border-bio-green/10 rounded-full animate-[spin_20s_linear_infinite]"></div>
      <div className="bio-ring absolute w-[700px] h-[700px] border border-bio-green/5 rounded-full animate-[spin_30s_linear_infinite_reverse]"></div>

      <div className="relative z-10 text-center px-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-bio-green/20 bg-bio-green/5 backdrop-blur-xl mb-6">
          <Leaf className="w-3 h-3 text-bio-green animate-pulse" />
          <span className="text-[10px] font-bold tracking-[0.3em] text-bio-green uppercase font-space">Protocol: Regeneration</span>
        </div>

        <h1 className="hero-title text-7xl md:text-9xl font-extrabold font-syne leading-none tracking-tighter text-white mb-8">
          <div className="overflow-hidden"><span>ROOTING</span></div>
          <div className="overflow-hidden text-transparent bg-clip-text bg-gradient-to-r from-bio-green to-emerald-300 italic"><span>THE_FUTURE</span></div>
        </h1>

        <p className="hero-sub text-lg md:text-xl text-emerald-100/60 max-w-2xl mx-auto font-light leading-relaxed mb-10">
          Where biology meets bits. Join the world's first bio-synthetic hackathon to solve planetary challenges through organic code.
        </p>

        <div className="hero-sub flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="px-10 py-4 bg-bio-green text-eco-black font-bold font-syne hover:shadow-[0_0_30px_rgba(0,255,102,0.4)] transition-all duration-300 rounded-full flex items-center gap-2">
            INITIALIZE GROWTH <ArrowRight size={18} />
          </button>
          <button className="px-10 py-4 border border-white/10 hover:border-bio-green/50 text-white font-syne rounded-full transition-colors">
            VIEW MANIFESTO
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;