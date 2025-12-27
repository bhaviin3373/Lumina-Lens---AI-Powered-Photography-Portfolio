
import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover scale-100 animate-slow-zoom" 
          alt="Modern Architectural Photography"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black/95"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <span className="text-blue-400 uppercase tracking-[0.5em] text-[10px] md:text-sm font-black mb-6 block animate-pulse">
          Cinematic Realism
        </span>
        <h1 className="text-5xl md:text-8xl font-serif font-bold mb-8 text-white leading-[1.1]">
          Capturing the <br /> 
          <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">Soul of Light</span>
        </h1>
        <p className="text-gray-300 text-base md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          Award-winning architectural and street photographer. Weaving narratives through pixels and perspective.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="#portfolio" 
            onClick={(e) => scrollToSection(e, '#portfolio')}
            className="bg-white text-black px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-[10px] hover:bg-blue-600 hover:text-white hover:scale-105 transition-all duration-300 w-full sm:w-auto text-center shadow-2xl shadow-white/5"
          >
            Explore Work
          </a>
          <a 
            href="#ai-studio" 
            onClick={(e) => scrollToSection(e, '#ai-studio')}
            className="group border border-white/20 text-white px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-[10px] backdrop-blur-md hover:bg-white/10 hover:border-white/50 transition-all w-full sm:w-auto text-center flex items-center justify-center gap-2"
          >
            Try AI Studio
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <span className="text-[8px] uppercase tracking-[0.4em] font-bold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>

      <style>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 30s ease-in-out infinite alternate;
        }
      `}</style>
    </section>
  );
};

export default Hero;
