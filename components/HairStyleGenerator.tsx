import React, { useState, useRef } from 'react';
import { Upload, X, Download, Scissors, Wand2, Sparkles, Smile } from 'lucide-react';
import { Button } from './Button';
import { generateHairStyle } from '../services/geminiService';

export const HairStyleGenerator: React.FC = () => {
  const [uploadedImageSrc, setUploadedImageSrc] = useState<string | null>(null);
  const [generatedImageSrc, setGeneratedImageSrc] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hairStyles = [
    { label: "Short & Sharp", options: ["Buzz Cut", "Crew Cut", "Pixie Cut", "Undercut", "Faux Hawk", "Fade"] },
    { label: "Medium Length", options: ["Bob", "Long Bob (Lob)", "Shag", "Mullet", "Layered Medium"] },
    { label: "Long & Flowing", options: ["Long Layers", "Straight Long", "Wavy Long", "Curly Long", "Mermaid Waves"] },
    { label: "Styled & Updos", options: ["High Ponytail", "Messy Bun", "Chignon", "Top Knot", "French Twist"] },
    { label: "Textured & Braided", options: ["Afro", "Cornrows", "Box Braids", "Dreadlocks", "Twists"] },
    { label: "Bangs & Fringe", options: ["Curtain Bangs", "Blunt Bangs", "Side Swept Bangs", "Wispy Bangs"] },
    { label: "Colors", options: ["Platinum Blonde", "Jet Black", "Auburn Red", "Pastel Pink", "Silver/Grey", "Ombre"] }
  ];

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
    setSelectedStyle('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleGenerate = async () => {
    if (!uploadedImageSrc || !selectedStyle) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await generateHairStyle(uploadedImageSrc, selectedStyle);
      setGeneratedImageSrc(result);
    } catch (err: any) {
      setError(err.message || 'Failed to generate hairstyle');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImageSrc) {
      const link = document.createElement('a');
      link.href = generatedImageSrc;
      link.download = `hairstyle-${selectedStyle.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="bg-white">
      {/* Tool Hero Section */}
      <div className="pt-12 pb-24 md:pt-20 md:pb-32 bg-gradient-to-b from-white to-purple-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-purple-100 text-purple-600 rounded-full mb-6">
            <Scissors size={24} />
          </div>

          <h1 className="text-4xl md:text-[4.5rem] font-bold text-primary mb-6 leading-tight">
            AI Hair Style Generator
          </h1>
          <p className="text-xl md:text-2xl text-[#555555] font-normal mb-8">
            Try a New Look Before You Commit
          </p>
          <p className="max-w-[800px] mx-auto text-[#666666] font-light text-lg mb-16 leading-relaxed">
            Experiment with hundreds of hairstyles, cuts, and colors in seconds. Just upload your photo and let our AI act as your personal virtual stylist.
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
                      <p className="text-sm text-gray-400">Front-facing photos work best</p>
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

                {/* Dropdown Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Choose a Hairstyle</label>
                  <select 
                    value={selectedStyle}
                    onChange={(e) => setSelectedStyle(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select a style...</option>
                    {hairStyles.map((group) => (
                      <optgroup key={group.label} label={group.label}>
                        {group.options.map((style) => (
                          <option key={style} value={style}>{style}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <Button 
                  onClick={handleGenerate} 
                  disabled={isLoading || !uploadedImageSrc || !selectedStyle}
                  className="w-full py-4 text-lg bg-purple-600 hover:bg-purple-700 shadow-purple-200"
                  icon={isLoading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <Wand2 size={20} />}
                >
                  {isLoading ? 'Styling Hair...' : 'Generate New Look'}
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
                         alt="New Hairstyle" 
                         className="max-h-[450px] max-w-full object-contain rounded-lg shadow-lg" 
                       />
                       <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <Button variant="primary" onClick={handleDownload} icon={<Download size={20} />} className="bg-purple-600 hover:bg-purple-700 border-none">
                           Download
                         </Button>
                       </div>
                     </div>
                   ) : (
                     <div className="text-center text-gray-400">
                       {!isLoading && (
                         <>
                           <Smile size={48} className="mx-auto mb-4 opacity-30" />
                           <p className="font-medium">Your new look will appear here</p>
                           <p className="text-sm mt-2">Select a style and click generate</p>
                         </>
                       )}
                       {isLoading && (
                        <div className="flex flex-col items-center">
                          <div className="animate-spin h-10 w-10 border-4 border-gray-200 border-t-purple-600 rounded-full mb-4"></div>
                          <p className="text-gray-500 font-medium">Applying hairstyle...</p>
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
            Find Your Perfect Hairstyle with AI
          </h2>
          
          <div className="prose prose-lg prose-gray mx-auto">
            <p className="text-xl text-gray-600 mb-12 leading-relaxed font-light">
              Changing your hairstyle is one of the most impactful ways to alter your appearance, but it's also a commitment. Our AI Hair Style Generator eliminates the risk of a bad haircut by letting you visualize different styles, lengths, and colors on your own photo instantly.
            </p>

            <div className="space-y-12">
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 shrink-0">
                    <Sparkles size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Technology Behind the Style</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Powered by advanced generative adversarial networks (GANs) and diffusion models, our tool understands the geometry of your face. It identifies your current hairline and head shape to realistically map a new hairstyle onto your photo. Unlike simple sticker overlays, our AI adjusts the lighting, shadows, and hair texture to match the original image, creating a photorealistic result.
                </p>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 shrink-0">
                    <Scissors size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">How to Choose the Right Style</h3>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Not sure which style to pick? Consider your face shape:
                </p>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex gap-3">
                    <span className="text-purple-600 font-bold">•</span>
                    <span><strong>Oval Faces:</strong> Lucky you! Almost any style works, from a sleek bob to long waves.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-purple-600 font-bold">•</span>
                    <span><strong>Round Faces:</strong> Try styles that add height or length, like a pixie cut with volume or long layers.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-purple-600 font-bold">•</span>
                    <span><strong>Square Faces:</strong> Soften your jawline with curls, waves, or wispy bangs.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-purple-600 font-bold">•</span>
                    <span><strong>Heart Faces:</strong> Side-swept bangs and chin-length bobs help balance a wider forehead.</span>
                  </li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 shrink-0">
                    <Smile size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Tips for Best Results</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To get the most realistic preview, use a high-quality, well-lit photo where you are facing the camera directly. Pull your current hair back if possible to give the AI a clear view of your face shape. Avoid photos with heavy filters or accessories (like hats or large sunglasses) that obscure your head.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};