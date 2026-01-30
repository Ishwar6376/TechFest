import React, { useRef } from 'react';
import { scheduleData } from '../../data/mockData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import CyberBackground from '../ui/CyberBackground'; // Adjust path if needed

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

    // 1. Animate the Title
    tl.fromTo(".schedule-title", 
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "back.out(1.7)" }
    );

    // 2. Animate the Central Line growing
    tl.fromTo(lineRef.current,
        { scaleY: 0, transformOrigin: "top" },
        { scaleY: 1, duration: 1.5, ease: "expo.out" },
        "-=0.5"
    );

    // 3. Stagger in the items
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
        const direction = i % 2 === 0 ? -1 : 1;
        const isMobile = window.innerWidth < 768;
        
        // On mobile, always slide from right. On desktop, alternate.
        const xOffset = isMobile ? 50 : 100 * direction;

        gsap.fromTo(item,
            { opacity: 0, x: xOffset },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

  }, { scope: container });

  return (
    <CyberBackground id="schedule" className="py-24">
      {/* Container div to hold the GSAP scope ref */}
      <div ref={container} className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="mb-20 text-center schedule-title">
            <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-fuchsia-500 rounded-full animate-pulse"></span>
                <span className="text-fuchsia-500 text-xs font-mono tracking-[0.3em] uppercase">System Sequence</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-white relative inline-block">
                EVENT TIMELINE
                {/* Decorative underline */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-2/3 h-1 bg-gradient-to-r from-transparent via-violet-500 to-transparent"></div>
            </h2>
        </div>
        
        <div className="relative">
          {/* Central Vertical Line (The Spine) */}
          <div 
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-violet-500/50 to-transparent md:-translate-x-1/2 z-0"
          >
             {/* Laser Scanning Effect */}
             <div className="absolute w-full h-[20%] bg-gradient-to-b from-transparent via-cyan-400 to-transparent blur-sm animate-scan"></div>
          </div>

          <div className="space-y-12 md:space-y-24">
            {scheduleData.map((item, index) => (
              <div 
                key={index} 
                className={`timeline-item relative flex items-center md:justify-between ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                
                {/* Center Node (The Dot) */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 z-20 flex items-center justify-center">
                    <div className="w-3 h-3 bg-violet-950 border border-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)] relative">
                        {/* Ping effect */}
                        <div className="absolute inset-0 bg-cyan-400 rounded-full animate-ping opacity-75"></div>
                    </div>
                    {/* Outer Ring */}
                    <div className="absolute inset-0 border border-violet-500/30 rounded-full w-full h-full animate-[spin_4s_linear_infinite]"></div>
                </div>

                {/* Spacer for Mobile (pushes content right) */}
                <div className="w-12 md:hidden shrink-0"></div>

                {/* Content Card */}
                <div className="w-full md:w-[45%] group perspective-1000">
                  <div className="relative bg-[#0a051e]/80 backdrop-blur-md border border-white/10 p-6 rounded-xl hover:bg-white/5 transition-all duration-300 hover:border-violet-500/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] group-hover:-translate-y-1">
                    
                    {/* Tech Corners */}
                    <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-violet-500/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-violet-500/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                    {/* Header: Phase & Time */}
                    <div className="flex justify-between items-start mb-4 border-b border-white/5 pb-3">
                        <div className="flex flex-col">
                             <span className="text-[10px] text-fuchsia-400 font-mono tracking-widest uppercase mb-1">
                                Phase 0{index + 1}
                             </span>
                             <h3 className="text-xl md:text-2xl font-bold text-white font-orbitron group-hover:text-cyan-200 transition-colors">
                                {item.title}
                             </h3>
                        </div>
                        <div className="bg-violet-500/10 px-3 py-1 rounded border border-violet-500/20 text-cyan-300 font-mono text-sm shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                            {item.time}
                        </div>
                    </div>

                    {/* Body */}
                    <p className="text-gray-400 text-sm leading-relaxed mb-3 font-light">
                        {item.description || "Join us for this segment as we dive deep into the mechanics of the future."}
                    </p>

                    {/* Location / Footer */}
                    <div className="flex items-center gap-2 text-xs text-indigo-300/60 font-mono uppercase">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {item.location || "Main Mainframe"}
                    </div>

                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Custom Keyframe for the laser scan */}
      <style>{`
        @keyframes scan {
            0% { top: 0%; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { top: 100%; opacity: 0; }
        }
        .animate-scan {
            animation: scan 3s linear infinite;
        }
      `}</style>
    </CyberBackground>
  );
};

export default Schedule;