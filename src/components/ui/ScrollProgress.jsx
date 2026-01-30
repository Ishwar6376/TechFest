import React, { useEffect, useState } from 'react';
import { useScroll, useSpring, motion, useTransform } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  
  // Smoothed progress for the physical bar
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  const [percentage, setPercentage] = useState(0);

  // Sync the raw scroll value to a rounded percentage for the readout
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setPercentage(Math.floor(latest * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <div className="fixed right-0 top-0 bottom-0 w-16 z-50 pointer-events-none hidden md:flex flex-col items-center justify-between py-10">
      
      {/* Top Status Header */}
      <div className="flex flex-col items-center gap-1 opacity-40">
        <div className="w-1 h-1 bg-overclock-orange animate-pulse"></div>
        <span className="text-[8px] font-mono text-white vertical-text tracking-widest uppercase">UPLINK</span>
      </div>

      <div className="relative flex-1 w-full flex items-center justify-center">
        {/* The Industrial Track */}
        <div className="absolute right-6 top-0 bottom-0 w-[6px] bg-panel border border-white/5 overflow-hidden">
          {/* Subtle Grid Hatching inside track */}
          <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,white_2px,white_3px)]"></div>
          
          {/* The Moving Power Indicator */}
          <motion.div 
            className="absolute inset-0 bg-overclock-orange origin-top shadow-[0_0_15px_rgba(255,77,0,0.5)]"
            style={{ scaleY }}
          >
            {/* Lead Edge Highlight (The "Laser" point) */}
            <div className="absolute bottom-0 left-0 right-0 h-4 bg-white shadow-[0_0_20px_#fff]"></div>
          </motion.div>
        </div>

        {/* The Data Readout */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 rotate-180 flex items-center gap-4" style={{ writingMode: 'vertical-rl' }}>
           <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] font-mono text-data-blue font-bold tracking-tighter">
                {percentage === 100 ? "SYNC_COMPLETE" : `BUFFERING_${percentage}%`}
              </span>
              <div className="h-12 w-[1px] bg-white/10 relative overflow-hidden">
                <motion.div 
                    animate={{ top: ["-100%", "100%"] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="absolute h-4 w-full bg-data-blue/40"
                />
              </div>
           </div>
           
           {/* Big Industrial Percentage */}
           <div className="text-4xl font-bebas text-white/10 select-none">
                {percentage.toString().padStart(3, '0')}
           </div>
        </div>
      </div>

      {/* Bottom Status Footer */}
      <div className="flex flex-col items-center gap-1 opacity-40">
        <span className="text-[8px] font-mono text-white vertical-text tracking-widest uppercase">END_LOG</span>
        <div className="w-1 h-1 bg-data-blue"></div>
      </div>

      <style jsx>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
      `}</style>
    </div>
  );
};

export default ScrollProgress;