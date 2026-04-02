import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Features from "@/components/Features";

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen text-white selection:bg-accent selection:text-black">
      <Navbar />
      <div className="grain-overlay" />
      
      <Hero />
      <Features />

      <section className="h-[60vh] w-full flex items-center justify-center bg-black relative overflow-hidden border-y border-white/5">
        <h2 className="text-[20vw] font-black text-stroke opacity-5 select-none whitespace-nowrap pointer-events-none tracking-tighter">
          ITZFIZZ ITZFIZZ ITZFIZZ
        </h2>
      </section>

      <footer className="py-24 px-8 border-t border-white/5 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-accent" />
                <span className="text-2xl font-black tracking-tighter uppercase italic">ITZFIZZ</span>
              </div>
              <p className="text-zinc-600 text-xs tracking-widest uppercase font-bold">© 2024 DIGITAL HERO. ALL RIGHTS RESERVED.</p>
            </div>
            
            <div className="flex flex-wrap gap-12">
              {["INSTAGRAM", "TWITTER", "LINKEDIN", "DRIBBBLE"].map((social) => (
                <span key={social} className="text-zinc-500 hover:text-accent transition-colors cursor-pointer text-[10px] font-black tracking-widest">
                  {social}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
