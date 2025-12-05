import React, { useState, useRef } from 'react';
import { Upload, X, Download, Eraser, Check, Layers } from 'lucide-react';
import { Button } from './Button';
import { removeBackground } from '../services/geminiService';

export const BackgroundRemover: React.FC = () => {
  const [uploadedImageSrc, setUploadedImageSrc] = useState<string | null>(null);
  const [processedImageSrc, setProcessedImageSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImageSrc(reader.result as string);
        setProcessedImageSrc(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearUpload = () => {
    setUploadedImageSrc(null);
    setProcessedImageSrc(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleProcess = async () => {
    if (!uploadedImageSrc) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await removeBackground(uploadedImageSrc);
      setProcessedImageSrc(result);
    } catch (err: any) {
      setError(err.message || 'Failed to remove background');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (processedImageSrc) {
      const link = document.createElement('a');
      link.href = processedImageSrc;
      link.download = `removed-bg-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="bg-white">
      {/* Tool Hero Section */}
      <div className="pt-12 pb-24 md:pt-20 md:pb-32 bg-gradient-to-b from-white to-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-gray-100 text-gray-600 rounded-full mb-6">
            <Eraser size={24} />
          </div>

          <h1 className="text-4xl md:text-[4.5rem] font-bold text-primary mb-6 leading-tight">
            AI Background Remover
          </h1>
          <p className="text-xl md:text-2xl text-[#555555] font-normal mb-8">
            Isolate Your Subject in Seconds
          </p>
          <p className="max-w-[800px] mx-auto text-[#666666] font-light text-lg mb-16 leading-relaxed">
            Automatically remove backgrounds from images with high precision. Perfect for e-commerce, profile pictures, and design projects.
          </p>

          {/* Widget */}
          <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Left Side: Upload */}
              <div className="flex flex-col gap-4">
                <h3 className="font-semibold text-gray-700 text-left">Original Image</h3>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 bg-gray-50 hover:bg-gray-100 transition-colors relative min-h-[400px] flex flex-col items-center justify-center">
                  {uploadedImageSrc ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img 
                        src={uploadedImageSrc} 
                        alt="Upload preview" 
                        className="max-h-[350px] max-w-full object-contain rounded-lg shadow-sm" 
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
                      <p className="text-lg font-medium text-gray-700 mb-2">Upload Image</p>
                      <p className="text-sm text-gray-400">Click to browse or drag and drop</p>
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
              </div>

              {/* Right Side: Result */}
              <div className="flex flex-col gap-4">
                <h3 className="font-semibold text-gray-700 text-left">Processed Result</h3>
                <div className="border-2 border-gray-100 rounded-xl p-6 bg-[url('https://www.transparenttextures.com/patterns/checkerboard-light-gray.png')] relative min-h-[400px] flex flex-col items-center justify-center overflow-hidden">
                   {processedImageSrc ? (
                     <img 
                       src={processedImageSrc} 
                       alt="Processed" 
                       className="max-h-[350px] max-w-full object-contain rounded-lg shadow-lg z-10" 
                     />
                   ) : (
                     <div className="text-center text-gray-400">
                       {!isLoading && (
                         <>
                           <Layers size={48} className="mx-auto mb-4 opacity-30" />
                           <p>Processed image will appear here</p>
                         </>
                       )}
                       {isLoading && (
                        <div className="flex flex-col items-center">
                          <div className="animate-spin h-10 w-10 border-4 border-gray-200 border-t-accent rounded-full mb-4"></div>
                          <p className="text-gray-500 font-medium">Removing background...</p>
                        </div>
                       )}
                     </div>
                   )}
                </div>
              </div>

            </div>

            {/* Controls */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4">
              {error && (
                  <div className="p-4 bg-red-50 text-red-600 rounded-lg text-center w-full max-w-md">
                    {error}
                  </div>
              )}
              
              <div className="flex gap-4">
                <Button 
                  onClick={handleProcess} 
                  disabled={isLoading || !uploadedImageSrc}
                  className="min-w-[200px] py-3 text-lg"
                  icon={<Eraser size={20} />}
                >
                  {isLoading ? 'Processing...' : 'Remove Background'}
                </Button>

                {processedImageSrc && (
                  <Button 
                    variant="secondary"
                    onClick={handleDownload}
                    className="min-w-[160px] py-3 text-lg"
                    icon={<Download size={20} />}
                  >
                    Download
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Article Section */}
      <div className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-12 text-center">
            Professional Grade Background Removal
          </h2>
          
          <div className="prose prose-lg prose-gray mx-auto">
            <p className="text-xl text-gray-600 mb-12 leading-relaxed font-light">
              Gone are the days of tedious manual masking and lasso tools. Our AI Background Remover leverages advanced computer vision to identify subjects and isolate them from their surroundings with pixel-perfect accuracy.
            </p>

            <div className="space-y-12">
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-accent shrink-0">
                    <Check size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Precision Edge Detection</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Handling hair, fur, and semi-transparent objects has always been the hardest part of background removal. Our AI models are trained on millions of images to handle these complex edge cases, ensuring that fine details are preserved while the unwanted background is cleanly swept away.
                </p>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-accent shrink-0">
                    <Layers size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Ideal Use Cases</h3>
                </div>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span><strong>E-Commerce:</strong> Create clean, compliant product photos for marketplaces like Amazon and Shopify by placing products on a pure white background.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span><strong>Marketing Materials:</strong> Isolate team members or products to place them into brochures, banners, and social media posts.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span><strong>Personal Design:</strong> Create stickers, memes, or collages by extracting subjects from your personal photo library.</span>
                  </li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-accent shrink-0">
                    <Download size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">How to Best Use This Tool</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  For the absolute best results, choose images where the subject is clearly in focus and has at least some contrast with the background. While the AI is powerful, extremely cluttered scenes where the subject is obscured may require additional attempts. Once processed, you can download the image and use any photo editor to add your new background.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};