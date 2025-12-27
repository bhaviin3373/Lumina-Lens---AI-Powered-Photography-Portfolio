
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import AIStudio from './components/AIStudio';
import Footer from './components/Footer';
import ContactSection from './components/ContactSection';

const App: React.FC = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0a0a0a]">
      <Navbar />
      <main>
        <Hero />
        
        {/* About Me Section */}
        <section id="about" className="py-24 bg-[#0a0a0a] scroll-mt-24">
          <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-600/10 blur-[100px] rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=1000" 
                alt="Photographer at work" 
                className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl relative z-10 w-full object-cover"
              />
            </div>
            <div className="flex-1">
              <span className="text-blue-500 text-sm font-bold tracking-[0.3em] uppercase mb-4 block">About Me</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">Capturing Life's <br /><span className="italic text-gray-400">Fleeting Essence</span></h2>
              <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
                <p>
                  My journey behind the lens began fifteen years ago in the vibrant streets of London. What started as a fascination with architecture quickly evolved into a lifelong passion for documenting the human condition in all its raw, unscripted beauty.
                </p>
                <p>
                  My style is characterized by a "Cinematic Realism" — I look for the dramatic light in everyday scenes and the quiet narratives that unfold in crowded rooms. Whether it's the stillness of a mountain range or the chaotic energy of a live event, my mission is to freeze a moment so its soul remains visible forever.
                </p>
                <p>
                  I believe photography is a bridge between the seen and the felt. Every shutter click is an opportunity to tell a story that words might fail to capture.
                </p>
              </div>
              <div className="mt-12 grid grid-cols-3 gap-8 text-center border-t border-white/5 pt-12">
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">15y</h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Experience</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">12k+</h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Frames Shot</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">98%</h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Gallery />
        <AIStudio />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
