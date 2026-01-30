import React from 'react';
import { Code, Shield, Activity, Layers } from 'lucide-react';

const streams = [
  { title: "K0RE_DEV", desc: "Low-level system architecture and compiler optimization.", icon: <Code /> },
  { title: "CYB3R_SEC", desc: "Offensive security and infrastructure hardening.", icon: <Shield /> },
  { title: "DATA_VIS", desc: "Real-time stream processing and visualization.", icon: <Activity /> },
  { title: "BL0CK_NET", desc: "Distributed ledger protocols and consensus.", icon: <Layers /> },
];

const Tracks = () => {
  return (
    <section id="tracks" className="py-32 bg-hard-gray">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-7xl font-bebas text-white mb-20 tracking-widest underline decoration-overclock-orange decoration-4 underline-offset-8">STREAMS</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {streams.map((stream, i) => (
            <div key={i} className="group p-8 bg-panel border border-white/5 hover:border-overclock-orange transition-all duration-300 relative overflow-hidden">
              <div className="text-overclock-orange mb-6 transform group-hover:scale-110 transition-transform">{stream.icon}</div>
              <h3 className="text-2xl font-bebas text-white mb-3 tracking-tighter">{stream.title}</h3>
              <p className="text-xs text-gray-500 font-mono leading-relaxed">{stream.desc}</p>
              
              {/* Terminal corner accent */}
              <div className="absolute top-0 right-0 w-8 h-8 bg-white/5 flex items-center justify-center text-[10px] text-gray-700 font-mono">
                0{i+1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tracks;