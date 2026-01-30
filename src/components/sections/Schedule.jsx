import React, { useRef } from 'react';
import { scheduleData } from '../../data/mockData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Terminal, Clock, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Schedule = () => {
  const container = useRef();
  const lineRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 70%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });

    // 1. Animate Header Elements
    tl.fromTo(".schedule-header-item", 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: "power2.out" }
    );

    // 2. Animate the Vertical "Power Line"
    tl.fromTo(lineRef.current,
      { scaleY: 0, transformOrigin: "top" },
      { scaleY: 1, duration: 1.2, ease: "expo.out" },
      "-=0.4"
    );

    // 3. Staggered reveal for Timeline Blocks
    gsap.utils.toArray('.timeline-block').forEach((block) => {
      gsap.fromTo(block,
        { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
        {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.7,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: block,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

  }, { scope: container });

  return (
    <section id="schedule" className="py-32 bg-hard-gray relative overflow-hidden">
      {/* Background Data Stream (Visual Only) */}
      <div className="absolute right-0 top-0 h-full w-32 opacity-[0.03] font-mono text-[10px] overflow-hidden whitespace-nowrap leading-none select-none pointer-events-none">
        {Array(100).fill("0xCC_FF_88_22_00_AA_BB_11").map((val, i) => <div key={i}>{val}</div>)}
      </div>

      <div ref={container} className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="mb-24 flex flex-col items-center">
          <div className="schedule-header-item flex items-center gap-3 mb-4">
            <span className="h-[2px] w-12 bg-overclock-orange"></span>
            <span className="text-overclock-orange font-mono text-xs font-bold tracking-[0.4em] uppercase">Operations Timeline</span>
            <span className="h-[2px] w-12 bg-overclock-orange"></span>
          </div>
          <h2 className="schedule-header-item text-6xl md:text-8xl font-bebas text-white tracking-wider">
            SYSTEM_<span className="text-data-blue">SEQUENCE</span>
          </h2>
        </div>
        
        <div className="relative">
          {/* Central Power Line */}
          <div 
            ref={lineRef}
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[4px] bg-panel border-x border-white/5 md:-translate-x-1/2 z-0"
          >
             {/* Data Pulse Effect */}
             <div className="absolute w-full h-32 bg-gradient-to-b from-transparent via-overclock-orange to-transparent animate-pulse-down"></div>
          </div>

          <div className="space-y-16 md:space-y-32">
            {scheduleData.map((item, index) => (
              <div 
                key={index} 
                className={`timeline-block relative flex items-start md:justify-between ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                
                {/* Connection Node (Industrial Bolt) */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 z-20 flex items-center justify-center">
                    <div className="w-4 h-4 bg-hard-gray border-2 border-data-blue rotate-45 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-data-blue animate-ping"></div>
                    </div>
                </div>

                {/* Mobile Spacer */}
                <div className="w-16 md:hidden shrink-0"></div>

                {/* Technical Content Card */}
                <div className="w-full md:w-[42%] group">
                  <div className="relative bg-panel border border-white/10 p-8 clip-path-panel hover:border-overclock-orange/50 transition-all duration-300">
                    
                    {/* Corner Tag */}
                    <div className="absolute top-0 right-0 px-3 py-1 bg-white/5 text-[10px] font-mono text-gray-500 border-b border-l border-white/10">
                      MOD_0{index + 1}
                    </div>

                    {/* Meta Info: Time & Phase */}
                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex items-center gap-2 px-3 py-1 bg-overclock-orange/10 border border-overclock-orange/20 rounded-sm">
                            <Clock size={12} className="text-overclock-orange" />
                            <span className="text-overclock-orange font-mono text-xs font-bold">{item.time}</span>
                        </div>
                        <div className="h-px flex-1 bg-white/5"></div>
                    </div>

                    <h3 className="text-3xl font-bebas text-white mb-4 tracking-tight group-hover:text-data-blue transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-gray-500 font-mono text-xs leading-relaxed mb-8">
                      {`// `}{item.description || "Segment execution initiated. Processing logic parameters for optimized output."}
                    </p>

                    {/* Footer: Location & Action */}
                    <div className="flex justify-between items-center border-t border-white/5 pt-6">
                        <div className="flex items-center gap-2 text-[10px] text-gray-400 font-mono uppercase tracking-tighter">
                            <MapPin size={10} className="text-data-blue" />
                            {item.location || "CORE_SECTOR_01"}
                        </div>
                        <div className="flex gap-1">
                          <div className="w-1.5 h-1.5 bg-white/10"></div>
                          <div className="w-1.5 h-1.5 bg-overclock-orange"></div>
                        </div>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        .clip-path-panel {
          clip-path: polygon(0 0, 95% 0, 100% 15%, 100% 100%, 5% 100%, 0 85%);
        }
        @keyframes pulse-down {
          0% { top: -10%; opacity: 0; }
          50% { opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
        .animate-pulse-down {
          animation: pulse-down 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
  );
};

export default Schedule;