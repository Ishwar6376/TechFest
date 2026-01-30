import React, { useRef } from 'react';
import { CardBody, CardContainer, CardItem } from '../ui/3d-card';

const bioscopes = [
  { id: 1, title: "Neural Flora", desc: "Mapping plant intelligence to AI networks.", icon: "🌱" },
  { id: 2, title: "Hydro-Logic", desc: "Computing through fluid dynamics and water flow.", icon: "💧" },
  { id: 3, title: "Atmosphere", desc: "Cloud-based carbon capture algorithms.", icon: "☁️" },
  { id: 4, title: "Mycelium", desc: "Decentralized networks inspired by fungal roots.", icon: "🍄" },
];

const Tracks = () => {
  return (
    <section id="tracks" className="py-32 bg-eco-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-syne font-extrabold text-white mb-4">BIOSCOPES</h2>
          <div className="h-1 w-24 bg-bio-green mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bioscopes.map((scope) => (
            <CardContainer key={scope.id} className="inter-var">
              <CardBody className="bg-eco-deep/50 border border-white/5 hover:border-bio-green/30 w-auto rounded-3xl p-8 transition-all">
                <CardItem translateZ="100" className="text-5xl mb-6">{scope.icon}</CardItem>
                <CardItem translateZ="50" className="text-2xl font-bold font-syne text-white mb-4">{scope.title}</CardItem>
                <CardItem translateZ="60" className="text-emerald-100/50 text-sm leading-relaxed mb-8">{scope.desc}</CardItem>
                <CardItem translateZ="40" as="button" className="w-full py-3 rounded-full bg-white/5 text-white font-bold hover:bg-bio-green hover:text-eco-black transition-all uppercase text-xs tracking-widest">
                  Explore Spore
                </CardItem>
              </CardBody>
            </CardContainer>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tracks;