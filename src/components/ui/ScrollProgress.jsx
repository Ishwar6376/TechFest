import React, { useEffect, useState } from 'react';
import { useScroll, useSpring, motion } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      setPercentage(Math.floor(latest * 100));
    });
  }, [scrollYProgress]);

  return (
    <div className="fixed right-0 top-0 bottom-0 w-12 z-50 pointer-events-none hidden md:flex flex-col items-center justify-center">
      
      {/* The Track */}
      <div className="absolute right-4 top-[10%] bottom-[10%] w-[1px] bg-white/10"></div>

      {/* The Moving Indicator */}
      <motion.div 
        className="absolute right-4 top-[10%] bottom-[10%] w-[2px] bg-cyan-400 origin-top shadow-[0_0_10px_rgba(34,211,238,0.8)]"
        style={{ scaleY }}
      />
      
      {/* The Percentage Counter (Follows the bar roughly or stays fixed) */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-end gap-1">
        <span className="text-[10px] font-mono text-cyan-500/50"></span>
        <div className="text-2xl font-orbitron font-bold text-white tabular-nums">
            {percentage.toString().padStart(2, '0')}<span className="text-sm text-cyan-400">%</span>
        </div>
      </div>

    </div>
  );
};

export default ScrollProgress;