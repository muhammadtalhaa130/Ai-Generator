import React, { useState, useRef } from 'react';
import { Upload, X, Download, Clock, Wand2, Hourglass, Calendar } from 'lucide-react';
import { Button } from './Button';
import { generateFutureImage } from '../services/geminiService';

export const FutureMeGenerator: React.FC = () => {
  const [uploadedImageSrc, setUploadedImageSrc] = useState<string | null>(null);
  const [generatedImageSrc, setGeneratedImageSrc] = useState<string | null>(null);
  const [selectedAge, setSelectedAge] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const ages = [
    { value: "30", label: "30 Years Old" },
    { value: "40", label: "40 Years Old" },
    { value: "50", label: "50 Years Old" },
    { value: "60", label: "60 Years Old" },
    { value: "70", label: "70 Years Old" },
    { value: "80", label: "80 Years Old" },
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
    setSelectedAge('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleGenerate = async () => {
    if (!uploadedImageSrc || !selectedAge) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await generateFutureImage(uploadedImageSrc, selectedAge);
      setGeneratedImageSrc(result);
    } catch (err: any) {
      setError(err.message || 'Failed to generate future image');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImageSrc) {
      const link = document.createElement('a');
      link.href = generatedImageSrc;
      link.download = `future-me-${selectedAge}-years-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="bg-white">
      {/* Tool Hero Section */}
      <div className="pt-12 pb-24 md:pt-20 md:pb-32 bg-gradient-to-b from-white to-indigo-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-100 text-indigo-600 rounded-full mb-6">
            <Clock size={24} />
          </div>

          <h1 className="text-4xl md:text-[4.5rem] font-bold text-primary mb-6 leading-tight">
            Future Me Generator
          </h1>
          <p className="text-xl md:text-2xl text-[#555555] font-normal mb-8">
            Peek Into Your Future
          </p>
          <p className="max-w-[800px] mx-auto text-[#666666] font-light text-lg mb-16 leading-relaxed">
            Curious about how you'll look in 20, 30, or even 50 years? Upload your photo, pick an age, and let our AI show you the future with a brand new background.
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
                  <label className="text-sm font-semibold text-gray-700">Select Future Age</label>
                  <select 
                    value={selectedAge}
                    onChange={(e) => setSelectedAge(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Choose an age...</option>
                    {ages.map((age) => (
                      <option key={age.value} value={age.value}>{age.label}</option>
                    ))}
                  </select>
                </div>

                <Button 
                  onClick={handleGenerate} 
                  disabled={isLoading || !uploadedImageSrc || !selectedAge}
                  className="w-full py-4 text-lg bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"
                  icon={isLoading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <Wand2 size={20} />}
                >
                  {isLoading ? 'Travel to the Future...' : 'Generate Future Self'}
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
                         alt="Future Version" 
                         className="max-h-[450px] max-w-full object-contain rounded-lg shadow-lg" 
                       />
                       <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <Button variant="primary" onClick={handleDownload} icon={<Download size={20} />} className="bg-indigo-600 hover:bg-indigo-700 border-none">
                           Download
                         </Button>
                       </div>
                     </div>
                   ) : (
                     <div className="text-center text-gray-400">
                       {!isLoading && (
                         <>
                           <Hourglass size={48} className="mx-auto mb-4 opacity-30" />
                           <p className="font-medium">Future self will appear here</p>
                           <p className="text-sm mt-2">Select an age to start aging</p>
                         </>
                       )}
                       {isLoading && (
                        <div className="flex flex-col items-center">
                          <div className="animate-spin h-10 w-10 border-4 border-gray-200 border-t-indigo-600 rounded-full mb-4"></div>
                          <p className="text-gray-500 font-medium">Aging in progress...</p>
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
            The Science of Digital Aging
          </h2>
          
          <div className="prose prose-lg prose-gray mx-auto">
            <p className="text-xl text-gray-600 mb-12 leading-relaxed font-light">
              Time waits for no one, but with our Future Me Generator, you can skip ahead. Using sophisticated generative AI, we simulate the natural aging process to show you a glimpse of your future self, complete with a reimagined background environment.
            </p>

            <div className="space-y-12">
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 shrink-0">
                    <Hourglass size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">How AI Aging Works</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Our model doesn't just overlay wrinkles; it understands facial anatomy. It predicts how skin loses elasticity, how gravity affects facial features over decades, and how hair pigment changes. By combining these structural changes with texture generation, it produces a photorealistic estimation of your appearance at any chosen age between 30 and 80.
                </p>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 shrink-0">
                    <Calendar size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Age Milestones</h3>
                </div>
                <ul className="space-y-4 text-gray-600 mt-4">
                  <li className="flex gap-3">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span><strong>30s & 40s:</strong> Subtle maturation, refining of facial features, and minor laugh lines.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span><strong>50s & 60s:</strong> Distinguished greying, deeper character lines, and a sense of wisdom.</span>
                  </li>
                   <li className="flex gap-3">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span><strong>70s & 80s:</strong> The full transformation with classic silver hair and significant texture changes.</span>
                  </li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 shrink-0">
                    <Wand2 size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Dynamic Backgrounds</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To make the transformation even more immersive, our tool automatically replaces the original background. Whether it places you in a cozy study, a sunny park, or a modern futuristic setting, the new background adds context and atmosphere to your future portrait, making it feel like a genuine photo taken years from now.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};