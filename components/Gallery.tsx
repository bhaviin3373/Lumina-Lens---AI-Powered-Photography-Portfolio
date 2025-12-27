
import React, { useState, useEffect, useRef } from 'react';
import { Photo, PhotoCategory } from '../types';

const PHOTOS: Photo[] = [
  { 
    id: 'p1', 
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1000', 
    title: 'The Silent Architect', 
    category: PhotoCategory.PORTRAITS,
    aiResult: {
      caption: "A deep study of wisdom etched in every line.",
      category: PhotoCategory.PORTRAITS,
      tags: ["Wisdom", "Portrait", "B&W", "Detail", "Humanity"],
      story: "A quiet afternoon in an artisan's workshop. The lighting was harsh, but it perfectly caught the texture of a life dedicated to craft.",
      technicalInsights: "f/2.8, 1/160s, ISO 800"
    }
  },
  { 
    id: 'l1', 
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1000', 
    title: 'Emerald Awakening', 
    category: PhotoCategory.LANDSCAPES,
    aiResult: {
      caption: "Morning breath over the sleeping giants.",
      category: PhotoCategory.LANDSCAPES,
      tags: ["Nature", "Morning", "Mist", "Fog", "Peace"],
      story: "Captured at 5 AM at the base of the Alps. The mist was so thick it felt like the world hadn't finished loading yet.",
      technicalInsights: "f/11, 1/4s, ISO 100"
    }
  },
  { 
    id: 's1', 
    url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1000', 
    title: 'Indigo Rain', 
    category: PhotoCategory.STREET,
    aiResult: {
      caption: "The city bleeding neon into the asphalt.",
      category: PhotoCategory.STREET,
      tags: ["City", "Rain", "Night", "Neon", "Reflection"],
      story: "Walking through Shinjuku after a summer storm. The reflection in the puddle was clearer than the buildings themselves.",
      technicalInsights: "f/1.8, 1/80s, ISO 1600"
    }
  },
  { 
    id: 'e1', 
    url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000', 
    title: 'Kinetic Energy', 
    category: PhotoCategory.EVENTS,
    aiResult: {
      caption: "A collective heartbeat caught in a single frame.",
      category: PhotoCategory.EVENTS,
      tags: ["Crowd", "Concert", "Energy", "Light", "Celebration"],
      story: "From the front row of a hidden warehouse rave. The light hit the dust at the exact moment the beat dropped.",
      technicalInsights: "f/2.0, 1/250s, ISO 3200"
    }
  },
  { 
    id: 'p2', 
    url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=1000', 
    title: 'Urban Bloom', 
    category: PhotoCategory.PORTRAITS 
  },
  { 
    id: 'l2', 
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000', 
    title: 'Forest Sanctuary', 
    category: PhotoCategory.LANDSCAPES 
  },
  { 
    id: 's2', 
    url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=1000', 
    title: 'London Fog', 
    category: PhotoCategory.STREET 
  },
  { 
    id: 'e2', 
    url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1000', 
    title: 'The Grand Waltz', 
    category: PhotoCategory.EVENTS 
  },
  { 
    id: 'p3', 
    url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1000', 
    title: 'Weathered Soul', 
    category: PhotoCategory.PORTRAITS 
  },
  { 
    id: 'l3', 
    url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1000', 
    title: 'Still Waters', 
    category: PhotoCategory.LANDSCAPES 
  },
  { 
    id: 's3', 
    url: 'https://images.unsplash.com/photo-1514565131-fce0801e5780?auto=format&fit=crop&q=80&w=1000', 
    title: 'Cyber Pulse', 
    category: PhotoCategory.STREET 
  },
  { 
    id: 'e3', 
    url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000', 
    title: 'Jazz Resonance', 
    category: PhotoCategory.EVENTS 
  },
  { 
    id: 'p4', 
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000', 
    title: 'The Artisan', 
    category: PhotoCategory.PORTRAITS 
  },
  { 
    id: 'l4', 
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000', 
    title: 'Highland Mist', 
    category: PhotoCategory.LANDSCAPES 
  },
  { 
    id: 's4', 
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000', 
    title: 'Glass Reflection', 
    category: PhotoCategory.STREET 
  },
  { 
    id: 'e4', 
    url: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&q=80&w=1000', 
    title: 'The Gallery Open', 
    category: PhotoCategory.EVENTS 
  },
];

interface LazyImageProps {
  src: string;
  alt: string;
  className: string;
}

const LazyImage: React.FC<LazyImageProps> = ({ src, alt, className }) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px' } 
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [retryCount]);

  const handleRetry = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasError(false);
    setIsLoaded(false);
    // Increment retry count to force a new URL with cache-buster
    setRetryCount(prev => prev + 1);
  };

  // Construct the URL with a cache-buster on retries
  const currentSrc = isIntersecting 
    ? (retryCount === 0 ? src : `${src}${src.includes('?') ? '&' : '?'}retry=${retryCount}`)
    : undefined;

  return (
    <div className="relative w-full h-full bg-zinc-950 overflow-hidden flex items-center justify-center">
      {/* Loading Placeholder */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-[#0d0d0d] flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center animate-pulse">
            <svg className="w-5 h-5 text-white/10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
        </div>
      )}

      {/* Error State Placeholder */}
      {hasError && (
        <div className="absolute inset-0 bg-zinc-950 flex flex-col items-center justify-center p-6 text-center animate-in fade-in zoom-in-95 duration-500 z-10">
          <div className="w-14 h-14 bg-red-500/5 rounded-full flex items-center justify-center mb-5 border border-red-500/10 shadow-[0_0_40px_rgba(239,68,68,0.05)]">
            <svg className="w-6 h-6 text-red-500/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h4 className="text-[9px] uppercase font-black tracking-[0.4em] text-zinc-500 mb-2">Visual Connection Lost</h4>
          <p className="text-[8px] text-zinc-600 mb-6 max-w-[140px] leading-relaxed font-bold tracking-tight">The cloud artifact could not be projected.</p>
          <button 
            onClick={handleRetry}
            className="group flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500/40 rounded-full text-[8px] uppercase font-black tracking-widest text-zinc-400 hover:text-white transition-all active:scale-95 shadow-lg"
          >
            <svg className="w-3 h-3 transition-transform duration-700 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reconnect
          </button>
        </div>
      )}

      <img
        ref={imgRef}
        key={`${src}-${retryCount}`}
        src={currentSrc}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-1000 ${isLoaded && !hasError ? 'opacity-100' : 'opacity-0'}`}
      />
      
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>(PhotoCategory.ALL);
  const [sharingId, setSharingId] = useState<string | null>(null);
  const [insightId, setInsightId] = useState<string | null>(null);
  const [selectedModalPhoto, setSelectedModalPhoto] = useState<Photo | null>(null);

  const filteredPhotos = activeCategory === PhotoCategory.ALL 
    ? PHOTOS 
    : PHOTOS.filter(p => p.category === activeCategory);

  const getCategoryCount = (category: PhotoCategory) => {
    if (category === PhotoCategory.ALL) return PHOTOS.length;
    return PHOTOS.filter(p => p.category === category).length;
  };

  const handleShare = (e: React.MouseEvent, photo: Photo) => {
    e.stopPropagation();
    const shareData = {
      title: `Lumina Lens | ${photo.title}`,
      text: `Check out this ${photo.category.toLowerCase()} photograph: ${photo.title}`,
      url: `${window.location.origin}${window.location.pathname}#photo-${photo.id}`,
    };

    if (navigator.share) {
      navigator.share(shareData).catch(err => console.error('Error sharing:', err));
    } else {
      navigator.clipboard.writeText(shareData.url).then(() => {
        setSharingId(photo.id);
        setTimeout(() => setSharingId(null), 2000);
      });
    }
  };

  const toggleInsight = (e: React.MouseEvent, photoId: string) => {
    e.stopPropagation();
    setInsightId(insightId === photoId ? null : photoId);
  };

  const openModal = (photo: Photo) => {
    setSelectedModalPhoto(photo);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedModalPhoto(null);
    document.body.style.overflow = 'auto';
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section id="portfolio" className="py-24 bg-[#0a0a0a] scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-blue-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Archive</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">The Curated Portfolio</h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed mb-12">
            A precise collection of moments capturing the intersection of light, environment, and human narrative.
          </p>
          
          {/* CATEGORY NAVIGATION MENU */}
          <div className="sticky top-24 z-50 py-4 mb-8">
            <div className="inline-flex flex-wrap justify-center p-1.5 bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl">
              {Object.values(PhotoCategory).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`group flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 relative ${
                    activeCategory === cat 
                      ? 'text-white' 
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {activeCategory === cat && (
                    <span className="absolute inset-0 bg-blue-600/20 border border-blue-500/30 rounded-xl animate-in fade-in zoom-in-95 duration-500"></span>
                  )}
                  <span className="relative">{cat}</span>
                  <span className={`relative text-[8px] opacity-40 group-hover:opacity-100 transition-opacity ${activeCategory === cat ? 'text-blue-400 opacity-100' : ''}`}>
                    ({getCategoryCount(cat)})
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPhotos.map((photo) => (
            <div 
              key={photo.id} 
              id={`photo-${photo.id}`}
              onClick={() => openModal(photo)}
              className="group relative aspect-[3/4] overflow-hidden bg-zinc-900 rounded-2xl cursor-pointer transition-all duration-700 ease-out hover:-translate-y-3 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] border border-white/5 hover:border-white/20 animate-in fade-in slide-in-from-bottom-8 duration-700"
            >
              <LazyImage 
                src={photo.url} 
                alt={photo.title}
                className={`w-full h-full object-cover transition-all duration-1000 ease-out ${insightId === photo.id ? 'scale-110 blur-xl brightness-50' : 'group-hover:scale-110'}`}
              />
              
              {/* Tooltip for AI Results */}
              {photo.aiResult && (
                <div className="absolute top-4 left-4 right-4 z-30 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 translate-y-[-10px] group-hover:translate-y-0">
                  <div className="bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse"></div>
                      <span className="text-[8px] font-black uppercase tracking-widest text-purple-400">AI Insight</span>
                    </div>
                    <p className="text-[10px] text-gray-200 line-clamp-2 italic font-serif leading-relaxed mb-3">
                      "{photo.aiResult.caption}"
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {photo.aiResult.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[7px] font-bold text-white/50 border border-white/5 bg-white/5 px-2 py-0.5 rounded-full uppercase tracking-tighter">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Main Info Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent transition-all duration-500 ease-out flex flex-col justify-end p-8 ${insightId === photo.id ? 'opacity-0 pointer-events-none' : 'opacity-0 group-hover:opacity-100 translate-y-6 group-hover:translate-y-0'}`}>
                <div className="flex justify-between items-end">
                  <div className="flex-1">
                    <span className="text-blue-500 text-[9px] font-black uppercase tracking-[0.3em] mb-2 block transition-transform duration-700 translate-y-4 group-hover:translate-y-0">{photo.category}</span>
                    <h3 className="text-2xl font-serif font-bold text-white leading-tight drop-shadow-2xl transition-transform duration-700 delay-75 translate-y-4 group-hover:translate-y-0">{photo.title}</h3>
                  </div>
                  
                  <div className="flex gap-3">
                    {photo.aiResult && (
                      <button 
                        onClick={(e) => toggleInsight(e, photo.id)}
                        className="p-3.5 bg-purple-600/90 hover:bg-purple-500 backdrop-blur-xl border border-purple-400/40 rounded-full transition-all duration-500 delay-150 transform group-hover:-translate-y-3 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.6)] hover:scale-110 active:scale-95 flex items-center justify-center shadow-2xl translate-y-8 opacity-0 group-hover:opacity-100"
                      >
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </button>
                    )}
                    
                    <button 
                      onClick={(e) => handleShare(e, photo)}
                      className="p-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/20 rounded-full transition-all duration-500 delay-200 transform group-hover:-translate-y-3 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:scale-110 active:scale-95 relative flex items-center justify-center translate-y-8 opacity-0 group-hover:opacity-100"
                    >
                      {sharingId === photo.id && (
                        <span className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 bg-blue-600 text-[10px] font-bold py-1.5 px-3.5 rounded-full text-white animate-bounce shadow-2xl whitespace-nowrap">
                          Link Copied
                        </span>
                      )}
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick AI Panel */}
              {photo.aiResult && (
                <div className={`absolute inset-0 z-40 transition-all duration-700 cubic-bezier(0.4, 0, 0.2, 1) flex flex-col p-10 justify-center backdrop-blur-3xl bg-black/70 ${insightId === photo.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full pointer-events-none'}`}>
                  <button 
                    onClick={(e) => toggleInsight(e, photo.id)}
                    className="absolute top-8 right-8 p-3 text-white/50 hover:text-white transition-all transform hover:rotate-90 bg-white/5 rounded-full"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <div className="space-y-6">
                    <div className="border-b border-white/10 pb-6">
                      <span className="text-purple-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2 block">AI Analysis</span>
                      <h4 className="text-3xl font-serif font-bold text-white leading-tight">{photo.title}</h4>
                    </div>
                    <div>
                      <span className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-bold block mb-2">Poetic Interpretation</span>
                      <p className="text-base text-gray-200 italic leading-relaxed font-serif">"{photo.aiResult.caption}"</p>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {photo.aiResult.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-purple-500/10 text-purple-400 text-[9px] font-black rounded-full border border-purple-500/20 uppercase tracking-widest">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <button 
                      onClick={() => openModal(photo)}
                      className="w-full py-4 mt-6 border border-white/20 rounded-xl text-[10px] font-black uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all"
                    >
                      Deep Dive Experience
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* PHOTO MODAL */}
      {selectedModalPhoto && (
        <div 
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 overflow-hidden animate-in fade-in duration-500"
          onClick={closeModal}
        >
          <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl"></div>
          <div 
            className="relative w-full max-w-7xl h-full max-h-[90vh] bg-zinc-950 rounded-[2.5rem] border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] flex flex-col lg:flex-row overflow-hidden animate-in zoom-in-95 duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeModal}
              className="absolute top-8 right-8 z-50 p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white transition-all hover:rotate-90"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="lg:w-3/5 h-1/2 lg:h-full bg-black flex items-center justify-center group overflow-hidden">
              <img 
                src={selectedModalPhoto.url} 
                alt={selectedModalPhoto.title}
                className="w-full h-full object-contain p-4 lg:p-12 transition-transform duration-1000 group-hover:scale-[1.02]"
              />
            </div>

            <div className="lg:w-2/5 h-1/2 lg:h-full overflow-y-auto no-scrollbar bg-gradient-to-br from-zinc-950 to-zinc-900 border-l border-white/5">
              <div className="p-8 md:p-12 space-y-12">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-blue-500 text-[10px] font-black uppercase tracking-[0.4em]">{selectedModalPhoto.category}</span>
                    <div className="h-[1px] flex-1 bg-white/10"></div>
                  </div>
                  <h3 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
                    {selectedModalPhoto.title}
                  </h3>
                </div>

                {selectedModalPhoto.aiResult && (
                  <div className="space-y-10">
                    <div className="relative pl-8 border-l-2 border-purple-500/50">
                      <div className="absolute -left-[5px] top-0 w-2 h-2 bg-purple-500 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.8)]"></div>
                      <span className="text-purple-400 text-[9px] font-black uppercase tracking-widest mb-2 block">The Capture Insight</span>
                      <p className="text-xl md:text-2xl font-serif italic text-gray-100 leading-relaxed">
                        "{selectedModalPhoto.aiResult.caption}"
                      </p>
                    </div>
                    <div className="space-y-4">
                      <span className="text-gray-500 text-[9px] font-black uppercase tracking-widest block">The Narrative Intent</span>
                      <p className="text-gray-400 leading-loose text-base font-light">
                        {selectedModalPhoto.aiResult.story}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <span className="text-gray-500 text-[9px] font-black uppercase tracking-widest block">Semantic Markers</span>
                      <div className="flex flex-wrap gap-2">
                        {selectedModalPhoto.aiResult.tags.map(tag => (
                          <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-gray-300 text-[10px] font-bold uppercase tracking-tight hover:bg-white hover:text-black transition-all cursor-default">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="pt-8 border-t border-white/5">
                      <div className="bg-blue-500/5 rounded-2xl p-6 border border-blue-500/20 flex items-center justify-between group/tech">
                        <div>
                          <span className="text-blue-400 text-[9px] font-black uppercase tracking-widest mb-1 block">Technical Reconstruction</span>
                          <p className="text-blue-300 font-mono text-sm tracking-tighter uppercase">{selectedModalPhoto.aiResult.technicalInsights}</p>
                        </div>
                        <div className="p-3 bg-blue-500/10 rounded-xl group-hover/tech:scale-110 transition-transform">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-12 flex items-center justify-between gap-6">
                  <button 
                    onClick={(e) => handleShare(e, selectedModalPhoto)}
                    className="flex-1 py-5 bg-white text-black rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all active:scale-95 flex items-center justify-center gap-3"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    Share Artifact
                  </button>
                  <a 
                    href="#contact" 
                    onClick={() => { closeModal(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="flex-1 py-5 border border-white/10 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white/5 transition-all text-center"
                  >
                    Inquire License
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default Gallery;
