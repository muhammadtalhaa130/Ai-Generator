import React, { useState, useRef } from 'react';
import { Image as ImageIcon, Wand2, Download, Upload, X } from 'lucide-react';
import { Button } from './Button';
import { generateImage, editImage } from '../services/geminiService';

export const Hero: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImageSrc, setGeneratedImageSrc] = useState<string | null>(null);
  const [uploadedImageSrc, setUploadedImageSrc] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'create' | 'edit'>('create');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setGeneratedImageSrc(null); // Clear previous result

    try {
      let resultUrl;
      if (mode === 'edit' && uploadedImageSrc) {
        resultUrl = await editImage(uploadedImageSrc, prompt);
      } else {
        resultUrl = await generateImage(prompt);
      }
      setGeneratedImageSrc(resultUrl);
    } catch (err: any) {
      setError(err.message || 'An error occurred during generation');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImageSrc(reader.result as string);
        setMode('edit');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    if (generatedImageSrc) {
      const link = document.createElement('a');
      link.href = generatedImageSrc;
      link.download = `generated-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const clearUpload = () => {
    setUploadedImageSrc(null);
    setMode('create');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="relative pt-12 pb-24 md:pt-20 md:pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Header Text */}
        <h1 className="text-4xl md:text-[4.5rem] font-bold text-primary mb-6 leading-tight">
          AI Image Generator
        </h1>
        <p className="text-xl md:text-2xl text-[#555555] font-normal mb-8">
          Transform Your Ideas into Stunning Visuals with AI
        </p>
        <p className="max-w-[800px] mx-auto text-[#666666] font-light text-lg mb-16 leading-relaxed">
          A powerful, intuitive platform built on advanced neural networks that generates high-quality images from text prompts. Ideal for designers, marketers, and creators seeking fast, royalty-free visuals for any project.
        </p>

        {/* Generator Widget */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden">
          
          {/* Mode Tabs */}
          <div className="flex border-b border-gray-100">
            <button 
              onClick={() => setMode('create')}
              className={`flex-1 py-4 text-sm font-semibold transition-colors ${mode === 'create' ? 'bg-blue-50 text-accent border-b-2 border-accent' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Create New
            </button>
            <button 
              onClick={() => setMode('edit')}
              className={`flex-1 py-4 text-sm font-semibold transition-colors ${mode === 'edit' ? 'bg-blue-50 text-accent border-b-2 border-accent' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Edit Image
            </button>
          </div>

          <div className="p-8">
            {/* Input Area */}
            <div className="flex flex-col gap-6 mb-8">
              {mode === 'edit' && (
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 bg-gray-50 hover:bg-gray-100 transition-colors relative">
                   {uploadedImageSrc ? (
                     <div className="relative inline-block">
                        <img src={uploadedImageSrc} alt="Upload preview" className="h-48 object-contain rounded-md shadow-sm mx-auto" />
                        <button 
                          onClick={clearUpload}
                          className="absolute -top-3 -right-3 bg-white rounded-full p-1 shadow-md border border-gray-200 text-gray-500 hover:text-red-500"
                        >
                          <X size={16} />
                        </button>
                     </div>
                   ) : (
                     <div 
                      className="cursor-pointer flex flex-col items-center py-4"
                      onClick={() => fileInputRef.current?.click()}
                     >
                       <Upload className="text-gray-400 mb-3" size={32} />
                       <p className="text-gray-500 font-medium">Click to upload an image to edit</p>
                       <p className="text-gray-400 text-xs mt-1">PNG, JPG up to 5MB</p>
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
              )}

              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={mode === 'create' ? "Describe the image you want to generate..." : "Describe how you want to edit the image (e.g. 'Add a retro filter')"}
                  className="flex-grow px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-gray-700 placeholder-gray-400"
                />
                <Button 
                  onClick={handleGenerate} 
                  disabled={isLoading || !prompt || (mode === 'edit' && !uploadedImageSrc)}
                  icon={isLoading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <Wand2 size={20} />}
                  className="min-w-[160px]"
                >
                  {isLoading ? 'Generating...' : 'Generate'}
                </Button>
              </div>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Output Area */}
            {generatedImageSrc && (
              <div className="animate-fade-in">
                <div className="relative group rounded-xl overflow-hidden shadow-lg inline-block max-w-full">
                  <img 
                    src={generatedImageSrc} 
                    alt="AI Generated" 
                    className="max-h-[500px] w-auto mx-auto object-contain"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <Button variant="primary" onClick={handleDownload} icon={<Download size={20} />}>
                      Download
                    </Button>
                  </div>
                </div>
                <p className="mt-4 text-sm text-gray-500">
                  Generated with our Advanced AI Models
                </p>
              </div>
            )}
            
            {!generatedImageSrc && !isLoading && !error && (
              <div className="py-12 flex flex-col items-center justify-center text-gray-300">
                 <ImageIcon size={48} className="mb-4 opacity-50" />
                 <p>Your creation will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};