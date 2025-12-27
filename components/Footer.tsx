
import React from 'react';

const Footer: React.FC = () => {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 py-24">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-16">
          <a 
            href="#" 
            onClick={scrollToTop}
            className="text-2xl font-serif font-bold tracking-widest text-white uppercase inline-block mb-4"
          >
            Lumina<span className="text-blue-500">Lens</span>
          </a>
          <p className="text-gray-500 text-sm max-w-xs mx-auto">Elevating visual narratives through a blend of technical mastery and artistic vision.</p>
        </div>

        <h2 className="text-3xl font-serif font-bold mb-8">Ready to collaborate?</h2>
        <a 
          href="mailto:hello@luminalens.studio" 
          className="text-3xl md:text-6xl font-light underline decoration-blue-500 decoration-2 underline-offset-[12px] hover:text-blue-500 transition-all duration-500 block mb-20"
        >
          hello@luminalens.studio
        </a>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 text-gray-500 text-[10px] tracking-widest uppercase font-bold">
          <p className="mb-8 md:mb-0">© 2024 LuminaLens Studio. Built with Vision.</p>
          <div className="flex flex-wrap justify-center gap-8">
            {['Instagram', 'Behance', 'Unsplash', 'LinkedIn'].map((platform) => (
              <a 
                key={platform}
                href={`#${platform.toLowerCase()}`} 
                onClick={(e) => e.preventDefault()}
                className="hover:text-white transition-colors relative group"
              >
                {platform}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-500 transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
