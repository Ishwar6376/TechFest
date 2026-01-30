import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const container = useRef();

  useGSAP(() => {
    gsap.from(".about-image", {
      scrollTrigger: { trigger: ".about-image", start: "top 80%" },
      scale: 1.2, opacity: 0, duration: 1.5, ease: "expo.out"
    });
    gsap.from(".about-text", {
      scrollTrigger: { trigger: ".about-text", start: "top 80%" },
      x: -50, opacity: 0, duration: 1, stagger: 0.2
    });
  }, { scope: container });

  return (
    <section ref={container} id="about" className="py-32 bg-eco-deep">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <div className="about-image relative group">
          <div className="absolute -inset-4 bg-bio-green/10 blur-3xl group-hover:bg-bio-green/20 transition-all"></div>
          <img 
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" 
            className="relative rounded-2xl border border-white/5 grayscale hover:grayscale-0 transition-all duration-700"
            alt="Bio-Technology"
          />
          <div className="absolute bottom-6 right-6 bg-eco-black/80 backdrop-blur-md border border-bio-green/30 p-4 rounded-lg">
            <div className="text-bio-green font-bold text-2xl font-syne">98%</div>
            <div className="text-[10px] text-emerald-200/50 uppercase tracking-widest">O2 Saturation</div>
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="about-text text-5xl md:text-6xl font-syne font-bold text-white">
            THE LIVING <span className="text-bio-green">ECOSYSTEM</span>
          </h2>
          <div className="about-text space-y-6 text-emerald-100/60 text-lg leading-relaxed font-space">
            <p>We are moving beyond silicon. The next era of technology is grown, not manufactured.</p>
            <p>EcoTech 2026 is a 72-hour deep-dive into sustainable engineering, where 3000+ pioneers converge to build solutions that breathe.</p>
          </div>
          <div className="about-text flex gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex-1">
              <div className="text-bio-green font-bold text-xl font-syne">₹50K</div>
              <div className="text-xs uppercase text-white/40">Organic Seed Fund</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex-1">
              <div className="text-bio-green font-bold text-xl font-syne">24/7</div>
              <div className="text-xs uppercase text-white/40">Biolum Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;