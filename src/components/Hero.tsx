"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const carRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const chars = textRef.current?.querySelectorAll(".char");
      if (chars) {
        gsap.from(chars, {
          y: 100,
          opacity: 0,
          filter: "blur(20px)",
          duration: 1.5,
          stagger: 0.1,
          ease: "power4.out",
          delay: 0.2,
        });
      }

      gsap.to(carRef.current, {
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
        scale: 1.8,
        y: 400,
        x: 100,
        rotate: 15,
        opacity: 0.4,
        ease: "none",
      });

      gsap.to(textRef.current, {
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
        scale: 0.8,
        opacity: 0.2,
        y: -100,
        ease: "none",
      });

      gsap.from(".stat-card", {
        y: 60,
        opacity: 0,
        scale: 0.8,
        duration: 1,
        stagger: 0.2,
        ease: "expo.out",
        delay: 1,
      });
    },
    { scope: container }
  );

  const headline = "WELCOME ITZFIZZ";

  return (
    <section ref={container} className="relative h-[180vh] w-full bg-black">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        
        <h1 
          ref={textRef}
          className="relative z-0 text-[12vw] font-black tracking-tighter text-center select-none uppercase leading-[0.8] opacity-80"
        >
          {headline.split("").map((char, i) => (
            <span key={i} className="char inline-block min-w-[0.2em] transform-gpu">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        <div 
          ref={carRef}
          className="absolute z-10 w-full max-w-5xl px-8 pointer-events-none drop-shadow-[0_0_100px_rgba(0,242,255,0.2)]"
        >
          <Image
            src="/car.png"
            alt="Hero Car"
            width={1200}
            height={800}
            className="w-full h-auto drop-shadow-2xl"
            priority
          />
        </div>

        <div className="absolute bottom-16 w-full max-w-7xl px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 z-20">
          {[
            { label: "Performance", value: "98%" },
            { label: "Efficiency", value: "100%" },
            { label: "Precision", value: "95%" },
            { label: "Integrity", value: "99%" },
          ].map((stat, i) => (
            <div key={i} className="stat-card group relative p-6 rounded-2xl border border-white/5 bg-zinc-900/40 backdrop-blur-xl hover:border-accent/40 transition-colors duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-4xl lg:text-5xl font-black text-accent group-hover:scale-105 transition-transform duration-500">{stat.value}</p>
              <p className="text-[10px] text-white/40 uppercase tracking-[0.3em] mt-2 font-bold group-hover:text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-20 hover:opacity-100 transition-opacity cursor-default z-30">
          <span className="text-[10px] uppercase tracking-[0.5em] font-medium">Dive In</span>
          <div className="w-px h-10 bg-gradient-to-b from-white to-transparent" />
        </div>
      </div>
    </section>
  );
}
