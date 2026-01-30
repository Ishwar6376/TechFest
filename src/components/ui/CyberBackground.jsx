import React, { useRef } from 'react';
import gsap from 'gsap';

const CyberBackground = ({ children, className = "", id = "" }) => {
  const bgRef = useRef();
  const floatRef = useRef();

  // --- MOUSE PARALLAX EFFECT (Globalized) ---
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    // Calculate mouse position relative to window center
    const x = (clientX / window.innerWidth - 0.5) * 20; // range -10 to 10
    const y = (clientY / window.innerHeight - 0.5) * 20;

    // Layer 1: Move background grid slowly
    if (bgRef.current) {
        gsap.to(bgRef.current, {
            x: x, 
            y: y, 
            duration: 2, 
            ease: "power2.out"
        });
    }

    // Layer 2: Move floating elements faster (depth effect)
    if (floatRef.current) {
        gsap.to(floatRef.current, {
            x: -x * 2,
            y: -y * 2,
            duration: 1.5,
            ease: "power2.out"
        });
    }
  };

  return (
    <section 
        id={id}
        onMouseMove={handleMouseMove}
        className={`relative w-full overflow-hidden bg-[#030014] ${className}`}
    >
      {/* --- BACKGROUND LAYERS --- */}
      
      {/* 1. Grid & Gradients (Parallax Layer 1) */}
      <div ref={bgRef} className="absolute inset-0 z-0 scale-110 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-violet-900/20 via-transparent to-transparent blur-3xl"></div>
      </div>

      {/* 2. CRT Scanline Overlay (Static Texture) */}
      <div className="absolute inset-0 pointer-events-none z-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_2px,3px_100%] opacity-20"></div>

      {/* 3. Floating Elements (Parallax Layer 2) */}
      <div ref={floatRef} className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
         {/* Top Left Code */}
         <div className="absolute top-[10%] left-[5%] md:left-[10%] text-cyan-500/10 font-mono text-[10px] md:text-xs whitespace-pre select-none">
            {`> INITIALIZING ENVIRONMENT...\n> SYNCING MODULES [100%]\n> SECURE CONNECTION ESTABLISHED`}
         </div>
         {/* Bottom Right Code */}
         <div className="absolute bottom-[20%] right-[5%] text-fuchsia-500/10 font-mono text-[10px] md:text-xs text-right whitespace-pre select-none">
            {`SYS.KERNEL.PANIC\nMEMORY_DUMP: 0x000452\nREBOOTING...`}
         </div>
         {/* Animated Circle Deco */}
         <div className="absolute top-[15%] right-[20%] w-64 h-64 border border-violet-500/10 rounded-full animate-[spin_20s_linear_infinite]"></div>
      </div>

      {/* --- CONTENT SLOT --- */}
      <div className="relative z-20 h-full w-full">
        {children}
      </div>
    </section>
  );
};

export default CyberBackground;