import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const About = () => {
  const container = useRef();

  useGSAP(() => {
    gsap.from(".spec-card", {
      scrollTrigger: { trigger: container.current, start: "top 70%" },
      y: 100, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power4.out"
    });
  }, { scope: container });

  return (
    <section ref={container} id="about" className="py-32 bg-panel">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h2 className="text-6xl font-bebas text-white">THE <span className="text-data-blue">PROTOCOL</span></h2>
          <div className="font-mono text-sm text-gray-400 space-y-4">
            <p><span className="text-overclock-orange">{`# `}</span>This isn't a conference. It's a high-pressure environment designed to push your technical boundaries to the breaking point.</p>
            <p><span className="text-overclock-orange">{`# `}</span>We provide the power, the bandwidth, and the hardware. You provide the logic.</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 border border-white/10 bg-hard-gray">
              <div className="text-3xl font-bebas text-white">5K+</div>
              <div className="text-[10px] uppercase text-gray-600">Active Nodes</div>
            </div>
            <div className="p-6 border border-white/10 bg-hard-gray">
              <div className="text-3xl font-bebas text-white">100Gbps</div>
              <div className="text-[10px] uppercase text-gray-600">Uplink Speed</div>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          {[
            { label: "MEMORY", val: "100% UNLOCKED" },
            { label: "THROUGHPUT", val: "UNLIMITED" },
            { label: "PRIZE_POOL", val: "₹1,000,000" }
          ].map((spec, i) => (
            <div key={i} className="spec-card p-4 border-r-4 border-data-blue bg-hard-gray flex justify-between items-center">
              <span className="text-xs text-gray-500 font-bold">{spec.label}</span>
              <span className="text-white font-bebas text-xl italic">{spec.val}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;