
import React, { useState, useRef } from 'react';
import { Upload, X, Download, Shirt, Wand2, ShoppingBag, Camera } from 'lucide-react';
import { Button } from './Button';
import { changeCloth } from '../services/geminiService';

export const ClothChanger: React.FC = () => {
  const [personImageSrc, setPersonImageSrc] = useState<string | null>(null);
  const [clothImageSrc, setClothImageSrc] = useState<string | null>(null);
  const [generatedImageSrc, setGeneratedImageSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const personInputRef = useRef<HTMLInputElement>(null);
  const clothInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, setSrc: (src: string | null) => void) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSrc(reader.result as string);
        setGeneratedImageSrc(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearUpload = (setSrc: (src: string | null) => void, ref: React.RefObject<HTMLInputElement>) => {
    setSrc(null);
    setGeneratedImageSrc(null);
    setError(null);
    if (ref.current) ref.current.value = '';
  };

  const handleGenerate = async () => {
    if (!personImageSrc || !clothImageSrc) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await changeCloth(personImageSrc, clothImageSrc);
      setGeneratedImageSrc(result);
    } catch (err: any) {
      setError(err.message || 'Failed to change cloth');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImageSrc) {
      const link = document.createElement('a');
      link.href = generatedImageSrc;
      link.download = `try-on-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="bg-white">
      {/* Tool Hero Section */}
      <div className="pt-12 pb-24 md:pt-20 md:pb-32 bg-gradient-to-b from-white to-pink-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-pink-100 text-pink-600 rounded-full mb-6">
            <Shirt size={24} />
          </div>

          <h1 className="text-4xl md:text-[4.5rem] font-bold text-primary mb-6 leading-tight">
            AI Cloth Changer
          </h1>
          <p className="text-xl md:text-2xl text-[#555555] font-normal mb-8">
            Virtual Try-On in Seconds
          </p>
          <p className="max-w-[800px] mx-auto text-[#666666] font-light text-lg mb-16 leading-relaxed">
            See how an outfit looks on you without leaving your home. Upload your photo and a photo of the clothes, and our AI will seamlessly fit them together.
          </p>

          {/* Widget */}
          <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              
              {/* Input Area: Person */}
              <div className="flex flex-col gap-4">
                <h3 className="font-semibold text-gray-700 text-center flex items-center justify-center gap-2">
                  <Camera size={18} /> 1. Your Photo
                </h3>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 bg-gray-50 hover:bg-gray-100 transition-colors relative h-[300px] flex flex-col items-center justify-center">
                  {personImageSrc ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img 
                        src={personImageSrc} 
                        alt="Person preview" 
                        className="max-h-full max-w-full object-contain rounded-lg shadow-sm" 
                      />
                      <button 
                        onClick={() => clearUpload(setPersonImageSrc, personInputRef)}
                        className="absolute top-0 right-0 m-2 bg-white rounded-full p-2 shadow-md border border-gray-200 text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <div 
                      className="cursor-pointer flex flex-col items-center justify-center w-full h-full"
                      onClick={() => personInputRef.current?.click()}
                    >
                      <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center mb-3 text-pink-500">
                        <Upload size={24} />
                      </div>
                      <p className="text-sm font-medium text-gray-600">Upload Person</p>
                    </div>
                  )}
                  <input 
                    type="file" 
                    ref={personInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={(e) => handleFileUpload(e, setPersonImageSrc)}
                  />
                </div>
              </div>

              {/* Input Area: Cloth */}
              <div className="flex flex-col gap-4">
                <h3 className="font-semibold text-gray-700 text-center flex items-center justify-center gap-2">
                  <ShoppingBag size={18} /> 2. The Outfit
                </h3>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 bg-gray-50 hover:bg-gray-100 transition-colors relative h-[300px] flex flex-col items-center justify-center">
                  {clothImageSrc ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img 
                        src={clothImageSrc} 
                        alt="Cloth preview" 
                        className="max-h-full max-w-full object-contain rounded-lg shadow-sm" 
                      />
                      <button 
                        onClick={() => clearUpload(setClothImageSrc, clothInputRef)}
                        className="absolute top-0 right-0 m-2 bg-white rounded-full p-2 shadow-md border border-gray-200 text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <div 
                      className="cursor-pointer flex flex-col items-center justify-center w-full h-full"
                      onClick={() => clothInputRef.current?.click()}
                    >
                      <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center mb-3 text-pink-500">
                        <Upload size={24} />
                      </div>
                      <p className="text-sm font-medium text-gray-600">Upload Clothes</p>
                      <p className="text-xs text-gray-400 mt-1">Flat lay or model photo</p>
                    </div>
                  )}
                  <input 
                    type="file" 
                    ref={clothInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={(e) => handleFileUpload(e, setClothImageSrc)}
                  />
                </div>
              </div>

              {/* Output Area */}
              <div className="flex flex-col gap-4 lg:col-span-1">
                 <h3 className="font-semibold text-gray-700 text-center flex items-center justify-center gap-2">
                  <Wand2 size={18} /> 3. Result
                </h3>
                <div className="border-2 border-gray-100 rounded-xl p-4 bg-gray-50/50 relative h-[300px] flex flex-col items-center justify-center overflow-hidden">
                   {generatedImageSrc ? (
                     <div className="relative group w-full h-full flex items-center justify-center">
                       <img 
                         src={generatedImageSrc} 
                         alt="Try-on Result" 
                         className="max-h-full max-w-full object-contain rounded-lg shadow-lg" 
                       />
                       <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <Button variant="primary" onClick={handleDownload} icon={<Download size={20} />} className="bg-pink-600 hover:bg-pink-700 border-none">
                           Download
                         </Button>
                       </div>
                     </div>
                   ) : (
                     <div className="text-center text-gray-400">
                       {!isLoading && (
                         <>
                           <Shirt size={48} className="mx-auto mb-4 opacity-30" />
                           <p className="font-medium">Result will appear here</p>
                         </>
                       )}
                       {isLoading && (
                        <div className="flex flex-col items-center">
                          <div className="animate-spin h-10 w-10 border-4 border-gray-200 border-t-pink-500 rounded-full mb-4"></div>
                          <p className="text-gray-500 font-medium">Changing outfit...</p>
                        </div>
                       )}
                     </div>
                   )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center">
                {error && (
                  <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm text-center w-full max-w-md">
                    {error}
                  </div>
                )}
                <Button 
                  onClick={handleGenerate} 
                  disabled={isLoading || !personImageSrc || !clothImageSrc}
                  className="w-full max-w-md py-4 text-lg bg-pink-600 hover:bg-pink-700 shadow-pink-200"
                  icon={isLoading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <Wand2 size={20} />}
                >
                  {isLoading ? 'Processing Try-On...' : 'Generate Try-On'}
                </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Article Section */}
      <div className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-12 text-center">
            The Future of Shopping: AI Virtual Try-On
          </h2>
          
          <div className="prose prose-lg prose-gray mx-auto">
            <p className="text-xl text-gray-600 mb-12 leading-relaxed font-light">
              Shopping online often comes with the uncertainty of "Will this look good on me?" Our AI Cloth Changer solves this by allowing you to virtually try on clothes instantly. Using advanced generative AI, we map garments onto your body with realistic draping, lighting, and fit.
            </p>

            <div className="space-y-12">
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center text-pink-600 shrink-0">
                    <Wand2 size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">How It Works</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Our system requires two inputs: a target image (you) and a source garment image. The AI analyzes the pose and body shape in the target image and simultaneously understands the texture, cut, and fabric of the garment image. It then generates a new image where the garment is warped and shaded to fit your body naturally, replacing the original clothing while keeping your head, hands, and background intact.
                </p>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center text-pink-600 shrink-0">
                    <Camera size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Best Practices for Photos</h3>
                </div>
                <ul className="space-y-4 text-gray-600 mt-4">
                  <li className="flex gap-3">
                    <span className="text-pink-500 font-bold">•</span>
                    <span><strong>Your Photo:</strong> Use a full-body or half-body shot with good lighting. Avoid wearing overly baggy clothes that hide your body shape, as this helps the AI fit the new clothes better.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-pink-500 font-bold">•</span>
                    <span><strong>Cloth Photo:</strong> You can upload a photo of the item on a hanger (flat lay) or on a model. High-resolution images where the garment is clearly visible work best.</span>
                  </li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center text-pink-600 shrink-0">
                    <ShoppingBag size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Why Use Virtual Try-On?</h3>
                </div>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex gap-3">
                    <span className="text-pink-500 font-bold">•</span>
                    <span><strong>Save Time:</strong> No need to order multiple sizes or visit fitting rooms.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-pink-500 font-bold">•</span>
                    <span><strong>Style Exploration:</strong> Try bold colors or styles you wouldn't normally pick off the rack.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-pink-500 font-bold">•</span>
                    <span><strong>Shareable:</strong> Get feedback from friends by sharing your virtual look before buying.</span>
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
