"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(navRef.current, {
      y: -50,
      opacity: 0,
      duration: 1,
      delay: 1.5,
      ease: "power4.out",
    });
  }, []);

  return (
    <nav ref={navRef} className="fixed top-0 left-0 w-full z-[100] px-8 py-6 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent backdrop-blur-[2px]">
      <div className="flex items-center gap-2 group cursor-pointer">
        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform">
          <span className="text-black font-black text-lg">Z</span>
        </div>
        <span className="text-xl font-bold tracking-tighter hover:text-accent transition-colors uppercase">ITZFIZZ</span>
      </div>
      
      <div className="hidden md:flex gap-12 items-center">
        {["Home", "Models", "Design", "Contact"].map((item) => (
          <span key={item} className="text-xs uppercase tracking-widest font-medium text-zinc-400 hover:text-accent cursor-pointer transition-all">
            {item}
          </span>
        ))}
      </div>

      <button className="px-5 py-2 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest hover:border-accent hover:text-accent transition-all">
        Build Yours
      </button>
    </nav>
  );
}
