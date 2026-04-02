"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Zap, Cpu, Shield, Waves } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(sectionRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "top 20%",
          toggleActions: "play none none reverse",
          scrub: 1,
        },
        y: 100,
        opacity: 0,
        duration: 1.5,
      });

      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
          },
          y: 50,
          opacity: 0,
          stagger: 0.15,
          duration: 1,
          ease: "power2.out",
        });
      }
    },
    { scope: sectionRef }
  );

  const features = [
    { icon: <Zap className="w-6 h-6" />, title: "Instant Response", desc: "Lower latency interactions for a more tactile feel." },
    { icon: <Cpu className="w-6 h-6" />, title: "Neural Motion", desc: "AI-driven easing paths for natural object behavior." },
    { icon: <Shield className="w-6 h-6" />, title: "Safe Logic", desc: "Encapsulated state management for production stability." },
    { icon: <Waves className="w-6 h-6" />, title: "Fluid Design", desc: "Responsive architectures that adapt to any screen." }
  ];

  return (
    <section ref={sectionRef} className="relative py-16 px-8 bg-zinc-950/50 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-12">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[11px] uppercase tracking-[0.3em] font-black text-accent shadow-[0_0_20px_rgba(0,242,255,0.1)]">
              <div className="w-2 h-2 rounded-full bg-accent animate-ping" />
              Evolution 02
            </div>
            
            <h2 className="text-6xl md:text-8xl font-black leading-[0.85] tracking-tighter uppercase select-none">
              REDEFINING <br />
              <span className="text-accent underline decoration-accent/20 underline-offset-12 text-accent-glow italic">AESTHETIC</span> <br />
              ENGINEERING
            </h2>
            
            <p className="text-xl text-zinc-500 leading-relaxed max-w-xl font-medium border-l-2 border-white/10 pl-8">
              We blend raw performance with digital elegance. Every line of code, 
              every pixel, and every animation is crafted to evoke a sense of 
              future-forward luxury and technical superiority.
            </p>
            
            <div className="flex flex-wrap gap-8">
              <button className="group relative px-12 py-5 overflow-hidden">
                <div className="absolute inset-0 bg-white group-hover:bg-accent transition-colors duration-300" />
                <span className="relative text-black font-black uppercase tracking-widest text-[10px]">Start Project</span>
              </button>
              <button className="px-12 py-5 border border-white/10 text-white font-black uppercase tracking-widest text-[10px] hover:border-white/40 hover:bg-white/5 transition-all duration-300">
                The Story
              </button>
            </div>
          </div>

          <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 lg:mt-0">
            {features.map((feature, i) => (
              <div key={i} className="group p-10 rounded-[2.5rem] border border-white/5 bg-zinc-900/30 hover:bg-zinc-900/50 hover:border-accent/20 transition-all duration-700 backdrop-blur-md">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-accent group-hover:text-black group-hover:rotate-6 transition-all duration-500 shadow-xl">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-black mb-3 uppercase tracking-tighter group-hover:text-accent transition-colors">{feature.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed font-medium group-hover:text-zinc-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/5 blur-[120px] rounded-full" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 blur-[120px] rounded-full" />
    </section>
  );
}
