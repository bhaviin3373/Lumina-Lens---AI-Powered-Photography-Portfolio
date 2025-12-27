
import React, { useState } from 'react';
import { generateBio, analyzeImage } from '../services/gemini';
import { AIAnalysisResult } from '../types';

interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
  analysisResult: AIAnalysisResult | null;
  isAnalyzing: boolean;
  error?: string;
}

const AIStudio: React.FC = () => {
  // Bio Gen State
  const [keywords, setKeywords] = useState('');
  const [style, setStyle] = useState('Minimalist');
  const [generatedBio, setGeneratedBio] = useState('');
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);

  // Multiple Image Analysis State
  const [uploadedImages, setUploadedImages] = useState<ImageItem[]>([]);
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleBioGenerate = async () => {
    if (!keywords) return;
    setIsGeneratingBio(true);
    const bio = await generateBio(keywords, style);
    setGeneratedBio(bio);
    setIsGeneratingBio(false);
  };

  const addFiles = (files: FileList) => {
    const newItems: ImageItem[] = [];
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      
      const id = Math.random().toString(36).substr(2, 9);
      const previewUrl = URL.createObjectURL(file);
      
      newItems.push({
        id,
        file,
        previewUrl,
        analysisResult: null,
        isAnalyzing: false,
      });
    });

    setUploadedImages((prev) => [...prev, ...newItems]);
    if (!selectedImageId && newItems.length > 0) {
      setSelectedImageId(newItems[0].id);
    }
  };

  const runAnalysis = async (id: string) => {
    const item = uploadedImages.find((img) => img.id === id);
    if (!item || item.isAnalyzing) return;

    setUploadedImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, isAnalyzing: true, error: undefined } : img))
    );

    try {
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve) => {
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(item.file);
      });

      const base64 = await base64Promise;
      const result = await analyzeImage(base64, item.file.type);

      if (result) {
        setUploadedImages((prev) =>
          prev.map((img) =>
            img.id === id ? { ...img, analysisResult: result, isAnalyzing: false, error: undefined } : img
          )
        );
      } else {
        throw new Error("Empty response from analysis engine");
      }
    } catch (err) {
      setUploadedImages((prev) =>
        prev.map((img) =>
          img.id === id ? { ...img, isAnalyzing: false, error: 'Analysis failed. The image might be unsupported, too large, or there was a connection issue.' } : img
        )
      );
    }
  };

  const removeImage = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setUploadedImages((prev) => {
      const filtered = prev.filter((img) => img.id !== id);
      if (selectedImageId === id) {
        setSelectedImageId(filtered.length > 0 ? filtered[0].id : null);
      }
      return filtered;
    });
    // Clean up object URL
    const item = uploadedImages.find(img => img.id === id);
    if (item) URL.revokeObjectURL(item.previewUrl);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) addFiles(e.target.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) addFiles(e.dataTransfer.files);
  };

  const selectedImage = uploadedImages.find((img) => img.id === selectedImageId);

  return (
    <section id="ai-studio" className="py-24 bg-zinc-950 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">AI Studio</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Professional intelligence for the modern visual artist. Streamline your presence and deepen your creative insights.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 items-start">
          {/* Bio Generator Card */}
          <div className="xl:col-span-1 bg-zinc-900/50 p-6 rounded-3xl border border-white/5 backdrop-blur-sm h-full flex flex-col">
            <h3 className="text-xl font-serif font-bold mb-6 flex items-center">
              <span className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-[10px] mr-3">1</span>
              Bio Generator
            </h3>
            <div className="space-y-6 flex-1">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-bold">Keywords</label>
                <input 
                  type="text" 
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  placeholder="Street, moody, Tokyo..." 
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-xs focus:border-blue-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-bold">Style</label>
                <select 
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-xs focus:border-blue-500 outline-none transition-all cursor-pointer"
                >
                  <option>Minimalist</option>
                  <option>Dramatic & Bold</option>
                  <option>Professional Agency</option>
                  <option>Whimsical & Dreamy</option>
                </select>
              </div>
              <button 
                onClick={handleBioGenerate}
                disabled={isGeneratingBio}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 text-white text-[10px] uppercase tracking-widest font-black py-4 rounded-xl transition-all shadow-lg active:scale-95"
              >
                {isGeneratingBio ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto"></div>
                ) : 'Generate Bio'}
              </button>

              {generatedBio && (
                <div className="mt-4 p-5 bg-black/40 border-l-2 border-blue-500 rounded-r-xl animate-in fade-in duration-500">
                  <p className="text-gray-400 text-xs leading-relaxed italic">{generatedBio}</p>
                </div>
              )}
            </div>
          </div>

          {/* Vision Analyst Card */}
          <div className="xl:col-span-3 bg-zinc-900/50 rounded-3xl border border-white/5 backdrop-blur-sm overflow-hidden min-h-[600px] flex flex-col">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <h3 className="text-xl font-serif font-bold flex items-center">
                <span className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-[10px] mr-3">2</span>
                Vision Analyst Studio
              </h3>
              <div className="flex gap-2">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/5">
                  Gemini Vision 3
                </span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
              {/* Sidebar: Thumbnails */}
              <div className="w-full md:w-32 lg:w-40 border-r border-white/5 bg-black/20 flex flex-col">
                {/* Upload Button */}
                <div 
                  className="relative p-4 border-b border-white/5 group cursor-pointer"
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <input 
                    type="file" 
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className={`aspect-square border-2 border-dashed rounded-xl flex flex-col items-center justify-center transition-all ${isDragging ? 'border-purple-500 bg-purple-500/10' : 'border-white/10 group-hover:border-white/30'}`}>
                    <svg className={`w-6 h-6 mb-1 ${isDragging ? 'text-purple-500' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="text-[8px] uppercase font-black text-gray-600 tracking-tighter">Add Frame</span>
                  </div>
                </div>

                {/* Vertical Scroll Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar max-h-[400px] md:max-h-none">
                  {uploadedImages.map((img) => (
                    <div 
                      key={img.id}
                      onClick={() => setSelectedImageId(img.id)}
                      className={`relative aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition-all duration-300 ${
                        selectedImageId === img.id ? 'border-purple-500 scale-105 shadow-xl shadow-purple-500/20 z-10' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img.previewUrl} className="w-full h-full object-cover" alt="Thumb" />
                      
                      {/* Analysis Status Indicators */}
                      {img.isAnalyzing && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                      
                      {img.analysisResult && !img.error && (
                        <div className="absolute top-1 right-1 bg-green-500 rounded-full p-0.5 shadow-sm border border-white/20">
                          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}

                      {img.error && (
                        <div className="absolute inset-0 bg-red-950/40 backdrop-blur-[1px] flex items-center justify-center">
                          <div className="bg-red-500 text-white text-[7px] font-black px-1.5 py-0.5 rounded uppercase tracking-tighter animate-pulse">
                            FAILED
                          </div>
                          <div className="absolute top-1 right-1 bg-red-500 rounded-full p-0.5 shadow-sm border border-white/20">
                            <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                        </div>
                      )}

                      <button 
                        onClick={(e) => removeImage(img.id, e)}
                        className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 opacity-0 hover:scale-110 transition-all z-20"
                        style={{ opacity: selectedImageId === img.id ? 1 : undefined }}
                      >
                        <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                  {uploadedImages.length === 0 && (
                    <p className="text-[10px] text-gray-600 text-center py-10 uppercase tracking-widest font-bold">No frames</p>
                  )}
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 p-8 overflow-y-auto no-scrollbar bg-black/10">
                {selectedImage ? (
                  <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                    {/* Hero Display */}
                    <div className="relative rounded-3xl overflow-hidden bg-black/40 border border-white/5 shadow-2xl group max-h-[450px] flex items-center justify-center">
                      <img src={selectedImage.previewUrl} className="max-h-full max-w-full object-contain" alt="Main View" />
                      
                      {!selectedImage.analysisResult && !selectedImage.isAnalyzing && !selectedImage.error && (
                        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                          <button 
                            onClick={() => runAnalysis(selectedImage.id)}
                            className="bg-purple-600 hover:bg-purple-500 text-white px-10 py-4 rounded-full font-black text-[10px] uppercase tracking-widest transition-all transform hover:scale-105 shadow-2xl shadow-purple-500/40"
                          >
                            Analyze with Vision API
                          </button>
                        </div>
                      )}

                      {selectedImage.isAnalyzing && (
                        <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center text-purple-400">
                          <div className="w-10 h-10 border-4 border-current border-t-transparent rounded-full animate-spin mb-4"></div>
                          <span className="text-[10px] font-black tracking-[0.3em] uppercase">Scanning Visual Metadata...</span>
                        </div>
                      )}

                      {selectedImage.error && (
                        <div className="absolute inset-0 bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center text-center p-12 animate-in zoom-in-95 duration-300">
                          <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6 border border-red-500/30 shadow-[0_0_50px_rgba(239,68,68,0.2)]">
                            <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                          </div>
                          <h4 className="text-xl font-serif font-bold text-white mb-3 tracking-wide">Analysis Encountered an Error</h4>
                          <p className="text-sm text-gray-400 max-w-sm mb-10 leading-relaxed italic">
                            "{selectedImage.error}"
                          </p>
                          <div className="flex gap-4">
                            <button 
                              onClick={() => runAnalysis(selectedImage.id)}
                              className="bg-white text-black hover:bg-purple-600 hover:text-white px-10 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all transform active:scale-95 shadow-2xl"
                            >
                              Retry Analysis
                            </button>
                            <button 
                              onClick={(e) => removeImage(selectedImage.id, e)}
                              className="px-10 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest text-gray-500 hover:text-red-500 border border-white/5 hover:border-red-500/30 transition-all"
                            >
                              Dismiss Image
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Results Grid */}
                    {selectedImage.analysisResult && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          {/* Col 1 */}
                          <div className="space-y-6">
                            <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors">
                              <label className="text-[10px] uppercase text-purple-400 block mb-3 font-black tracking-widest">Aesthetic Category</label>
                              <span className="inline-block px-4 py-2 bg-purple-500/20 text-purple-300 text-xs font-bold rounded-lg border border-purple-500/30">
                                {selectedImage.analysisResult.category}
                              </span>
                            </div>

                            <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors">
                              <label className="text-[10px] uppercase text-purple-400 block mb-3 font-black tracking-widest">Poetic Capture</label>
                              <p className="text-sm italic text-gray-200 leading-relaxed font-serif">
                                "{selectedImage.analysisResult.caption}"
                              </p>
                            </div>
                          </div>

                          {/* Col 2 */}
                          <div className="space-y-6">
                            <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors">
                              <label className="text-[10px] uppercase text-purple-400 block mb-3 font-black tracking-widest">Technical Reconstruction</label>
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-500/10 rounded-lg">
                                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                  </svg>
                                </div>
                                <p className="text-xs font-mono text-blue-400 uppercase tracking-tight">
                                  {selectedImage.analysisResult.technicalInsights}
                                </p>
                              </div>
                            </div>

                            <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors">
                              <label className="text-[10px] uppercase text-purple-400 block mb-3 font-black tracking-widest">Vision Markers</label>
                              <div className="flex flex-wrap gap-2">
                                {selectedImage.analysisResult.tags.map(tag => (
                                  <span key={tag} className="px-3 py-1 bg-white/5 text-gray-400 text-[10px] font-bold rounded-full border border-white/5 uppercase tracking-tight hover:text-white transition-colors">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Full Width Story */}
                        <div className="bg-white/[0.02] p-8 rounded-2xl border border-white/5 border-l-4 border-l-purple-500">
                          <label className="text-[10px] uppercase text-purple-400 block mb-4 font-black tracking-widest">Contextual Narrative</label>
                          <p className="text-sm text-gray-400 leading-loose max-w-none">
                            {selectedImage.analysisResult.story}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center animate-pulse">
                      <svg className="w-10 h-10 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-serif font-bold text-gray-300">No Image Selected</h4>
                      <p className="text-xs text-gray-500 max-w-xs mx-auto mt-2">Upload and select a photograph from the sidebar to begin the AI-driven analysis process.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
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

export default AIStudio;
