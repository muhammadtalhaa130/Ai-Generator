
import React, { useState, useRef } from 'react';
import { Upload, X, Download, Leaf, Wand2, Palette, Cloud } from 'lucide-react';
import { Button } from './Button';
import { generateGhibliArt } from '../services/geminiService';

export const GhibliArtGenerator: React.FC = () => {
  const [uploadedImageSrc, setUploadedImageSrc] = useState<string | null>(null);
  const [generatedImageSrc, setGeneratedImageSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImageSrc(reader.result as string);
        setGeneratedImageSrc(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearUpload = () => {
    setUploadedImageSrc(null);
    setGeneratedImageSrc(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleGenerate = async () => {
    if (!uploadedImageSrc) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await generateGhibliArt(uploadedImageSrc);
      setGeneratedImageSrc(result);
    } catch (err: any) {
      setError(err.message || 'Failed to generate Ghibli art');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImageSrc) {
      const link = document.createElement('a');
      link.href = generatedImageSrc;
      link.download = `ghibli-style-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="bg-white">
      {/* Tool Hero Section */}
      <div className="pt-12 pb-24 md:pt-20 md:pb-32 bg-gradient-to-b from-white to-emerald-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-emerald-100 text-emerald-600 rounded-full mb-6">
            <Leaf size={24} />
          </div>

          <h1 className="text-4xl md:text-[4.5rem] font-bold text-primary mb-6 leading-tight">
            Ghibli Art Generator
          </h1>
          <p className="text-xl md:text-2xl text-[#555555] font-normal mb-8">
            Transform Your World into Anime Magic
          </p>
          <p className="max-w-[800px] mx-auto text-[#666666] font-light text-lg mb-16 leading-relaxed">
            Turn ordinary photos into breathtaking scenes reminiscent of Studio Ghibli masterpieces. Experience lush landscapes, vibrant colors, and whimsical charm.
          </p>

          {/* Widget */}
          <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Left Side: Upload & Controls */}
              <div className="flex flex-col gap-6">
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 bg-gray-50 hover:bg-gray-100 transition-colors relative min-h-[300px] flex flex-col items-center justify-center">
                  {uploadedImageSrc ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img 
                        src={uploadedImageSrc} 
                        alt="Upload preview" 
                        className="max-h-[300px] max-w-full object-contain rounded-lg shadow-sm" 
                      />
                      <button 
                        onClick={clearUpload}
                        className="absolute top-0 right-0 m-2 bg-white rounded-full p-2 shadow-md border border-gray-200 text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  ) : (
                    <div 
                      className="cursor-pointer flex flex-col items-center justify-center w-full h-full py-12"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 text-accent">
                        <Upload size={30} />
                      </div>
                      <p className="text-lg font-medium text-gray-700 mb-2">Upload Your Photo</p>
                      <p className="text-sm text-gray-400">Landscapes & Portraits work great</p>
                    </div>
                  )}
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleFileUpload}
                  />
                </div>

                <Button 
                  onClick={handleGenerate} 
                  disabled={isLoading || !uploadedImageSrc}
                  className="w-full py-4 text-lg bg-emerald-500 hover:bg-emerald-600 shadow-emerald-200"
                  icon={isLoading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <Wand2 size={20} />}
                >
                  {isLoading ? 'Painting the Magic...' : 'Generate Ghibli Art'}
                </Button>
                
                {error && (
                  <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm text-center">
                    {error}
                  </div>
                )}
              </div>

              {/* Right Side: Result */}
              <div className="flex flex-col gap-4">
                <div className="border-2 border-gray-100 rounded-xl p-6 bg-gray-50/50 relative min-h-[400px] flex flex-col items-center justify-center overflow-hidden h-full">
                   {generatedImageSrc ? (
                     <div className="relative group w-full h-full flex items-center justify-center">
                       <img 
                         src={generatedImageSrc} 
                         alt="Ghibli Version" 
                         className="max-h-[450px] max-w-full object-contain rounded-lg shadow-lg" 
                       />
                       <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <Button variant="primary" onClick={handleDownload} icon={<Download size={20} />} className="bg-emerald-500 hover:bg-emerald-600 border-none">
                           Download
                         </Button>
                       </div>
                     </div>
                   ) : (
                     <div className="text-center text-gray-400">
                       {!isLoading && (
                         <>
                           <Palette size={48} className="mx-auto mb-4 opacity-30" />
                           <p className="font-medium">Magical art will appear here</p>
                           <p className="text-sm mt-2">Upload to start the transformation</p>
                         </>
                       )}
                       {isLoading && (
                        <div className="flex flex-col items-center">
                          <div className="animate-spin h-10 w-10 border-4 border-gray-200 border-t-emerald-500 rounded-full mb-4"></div>
                          <p className="text-gray-500 font-medium">Entering the spirit realm...</p>
                        </div>
                       )}
                     </div>
                   )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Article Section */}
      <div className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-12 text-center">
            The Enchantment of Ghibli Style
          </h2>
          
          <div className="prose prose-lg prose-gray mx-auto">
            <p className="text-xl text-gray-600 mb-12 leading-relaxed font-light">
              Studio Ghibli films are renowned worldwide for their distinct visual identity. It's a style that evokes nostalgia, warmth, and a deep connection to nature. Our Ghibli Art Generator uses advanced style transfer AI to imbue your personal photos with this legendary aesthetic.
            </p>

            <div className="space-y-12">
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 shrink-0">
                    <Cloud size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Signature Elements</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  The AI focuses on key characteristics that define the genre:
                </p>
                <ul className="space-y-4 text-gray-600 mt-4">
                  <li className="flex gap-3">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span><strong>Lush Backgrounds:</strong> Transforming ordinary scenery into rich, hand-painted landscapes filled with fluffy clouds and vibrant greenery.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span><strong>Expressive Characters:</strong> Simplifying facial details while enhancing emotional expression, typical of anime character design.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span><strong>Color Palette:</strong> Shifting colors towards warm, earthy tones and vibrant blues to create that "golden hour" magical feel.</span>
                  </li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 shrink-0">
                    <Leaf size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Best Photos to Use</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  While the tool works on anything, certain images yield truly spectacular results:
                </p>
                <ul className="space-y-4 text-gray-600 mt-4">
                  <li className="flex gap-3">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span><strong>Nature Shots:</strong> Forests, fields, and skies translate perfectly into the Ghibli background style.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span><strong>Street Scenes:</strong> Urban environments become charming, bustling towns reminiscent of <em>Kiki's Delivery Service</em>.</span>
                  </li>
                   <li className="flex gap-3">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span><strong>Food:</strong> Anime food is famous for looking delicious, and this tool can make your lunch look like a feast from <em>Spirited Away</em>.</span>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
