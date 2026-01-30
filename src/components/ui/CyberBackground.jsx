import React, { useRef } from 'react';
import gsap from 'gsap';

const CyberBackground = ({ children, className = "", id = "" }) => {
  const bgRef = useRef();
  const floatRef = useRef();

  // --- INDUSTRIAL PARALLAX EFFECT ---
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    // Calculate mouse position relative to window center
    const x = (clientX / window.innerWidth - 0.5) * 15; // range -7.5 to 7.5
    const y = (clientY / window.innerHeight - 0.5) * 15;

    // Background Layer: Heavy Industrial Grid
    if (bgRef.current) {
        gsap.to(bgRef.current, {
            x: x, 
            y: y, 
            duration: 2.5, 
            ease: "power2.out"
        });
    }

    // Floating Layer: Hardware Specs & Terminal Data
    if (floatRef.current) {
        gsap.to(floatRef.current, {
            x: -x * 1.5,
            y: -y * 1.5,
            duration: 1.8,
            ease: "power2.out"
        });
    }
  };

  return (
    <section 
        id={id}
        onMouseMove={handleMouseMove}
        className={`relative w-full overflow-hidden bg-hard-gray ${className}`}
    >
      {/* --- LAYER 1: INDUSTRIAL GRID & NOISE --- */}
      <div ref={bgRef} className="absolute inset-0 z-0 scale-105 pointer-events-none">
        {/* Gritty Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
        
        {/* Subtle Static Grain/Noise Overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

        {/* Overclock Orange Radial Glow (Top Left) */}
        <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-overclock-orange/5 blur-[120px] rounded-full"></div>
      </div>

      {/* --- LAYER 2: TERMINAL TEXTURES & HARDWARE READOUTS --- */}
      <div ref={floatRef} className="absolute inset-0 z-0 pointer-events-none select-none">
        
        {/* Vertical Data Stream (Left) */}
        <div className="absolute top-0 left-4 h-full flex flex-col gap-8 opacity-10">
            {Array(5).fill(0).map((_, i) => (
                <div key={i} className="font-mono text-[8px] text-data-blue rotate-90 origin-left whitespace-nowrap tracking-widest">
                    MODULE_STREAM_ACTIVE // PID: {Math.floor(Math.random() * 9000)} // LATENCY: 0.002ms
                </div>
            ))}
        </div>

        {/* Hardware Frame Elements (Corners) */}
        <div className="absolute top-10 left-10 w-24 h-24 border-l border-t border-white/10"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 border-r border-b border-white/10"></div>

        {/* Floating Telemetry (Bottom Right) */}
        <div className="absolute bottom-[15%] right-[5%] font-mono text-[10px] text-overclock-orange/20 text-right leading-tight">
            <div className="border-b border-overclock-orange/10 pb-2 mb-2">HARDWARE_MONITOR_v4.0</div>
            <div>CPU_LOAD: 98.4% [OVERCLOCKED]</div>
            <div>TEMP: 84°C [CRITICAL]</div>
            <div>UPTIME: 47:59:59</div>
        </div>

        {/* Angled Divider Lines */}
        <div className="absolute top-[20%] right-[-10%] w-full h-px bg-white/5 -rotate-12"></div>
        <div className="absolute bottom-[30%] left-[-10%] w-full h-px bg-white/5 -rotate-12"></div>
      </div>

      {/* --- LAYER 3: SCANLINE OVERLAY --- */}
      <div className="absolute inset-0 pointer-events-none z-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[size:100%_4px] opacity-30"></div>

      {/* --- CONTENT SLOT --- */}
      <div className="relative z-20 h-full w-full">
        {children}
      </div>
    </section>
  );
};

export default CyberBackground;