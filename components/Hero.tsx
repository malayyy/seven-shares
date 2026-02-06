import React from 'react';
import { ChevronRight, ArrowDown, Cpu, Network, Terminal } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020617]">
      {/* Digital Grid Layer */}
      <div className="absolute inset-0 digital-grid z-0 opacity-40"></div>
      
      {/* Background Visuals */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.08),transparent_70%)]"></div>
        
        {/* Abstract Digital Nodes */}
        <div className="absolute top-[10%] left-[15%] opacity-20 animate-float" style={{ animationDelay: '0s' }}>
          <Network size={120} className="text-amber-500/30" strokeWidth={0.5} />
        </div>
        <div className="absolute bottom-[20%] right-[10%] opacity-20 animate-float" style={{ animationDelay: '2s' }}>
          <Cpu size={180} className="text-amber-500/20" strokeWidth={0.5} />
        </div>
        <div className="absolute top-[40%] right-[15%] opacity-10 animate-pulse">
          <Terminal size={80} className="text-blue-500/40" strokeWidth={1} />
        </div>

        {/* Scanner Line */}
        <div className="absolute inset-0 scanner-line opacity-20"></div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 glass rounded-full border border-amber-500/30 backdrop-blur-xl animate-pulse">
            <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></div>
            <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">Digital Infrastructure Excellence</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-display font-bold mb-8 leading-[1.1] tracking-tight text-white">
            Architecting the <br />
            <span className="gold-gradient filter drop-shadow-[0_0_30px_rgba(245,158,11,0.3)]">Digital Frontier</span>
          </h1>
          
          <p className="max-w-3xl mx-auto text-lg md:text-2xl text-gray-400 mb-12 leading-relaxed font-light">
            Seven Shores IT Solutions FZE crafts bespoke <span className="text-white font-medium">high-performance systems</span> and <span className="text-white font-medium">intelligent software</span> for Sharjah's most visionary enterprises.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="group relative flex items-center gap-3 bg-amber-500 text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-amber-400 transition-all transform hover:-translate-y-1 shadow-[0_0_30px_rgba(245,158,11,0.3)]">
              Initialize Project
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              <div className="absolute -inset-1 rounded-full blur-xl bg-amber-500/20 group-hover:bg-amber-500/40 transition-all -z-10"></div>
            </button>
            <button className="glass px-10 py-5 rounded-full font-semibold border border-white/10 hover:border-amber-500/50 hover:bg-white/5 transition-all text-white backdrop-blur-md">
              System Capabilities
            </button>
          </div>

          {/* Dynamic Stats/Tags */}
          <div className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 text-sm tracking-widest font-mono uppercase">
            <div className="flex flex-col items-center gap-2">
              <span className="text-amber-500 font-bold text-xl">01</span>
              <span>Software Design</span>
            </div>
            <div className="hidden md:block w-px h-10 bg-white/10 mt-2"></div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-amber-500 font-bold text-xl">02</span>
              <span>System Integration</span>
            </div>
            <div className="hidden md:block w-px h-10 bg-white/10 mt-2"></div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-amber-500 font-bold text-xl">03</span>
              <span>Cloud Ecosystems</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 opacity-30">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.3em] mb-2 font-mono">Decrypt Scroll</span>
          <ArrowDown className="animate-bounce" size={20} />
        </div>
      </div>

      {/* Atmospheric Glows */}
      <div className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] bg-amber-500/5 rounded-full blur-[120px]"></div>
      <div className="absolute -bottom-[10%] -right-[5%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px]"></div>
    </section>
  );
};

export default Hero;