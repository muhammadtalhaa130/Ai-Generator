import React, { useState, useRef } from 'react';
import { Upload, X, Copy, Check, Sparkles, Image as ImageIcon } from 'lucide-react';
import { Button } from './Button';
import { generatePromptFromImage } from '../services/geminiService';

export const ImageToPrompt: React.FC = () => {
  const [uploadedImageSrc, setUploadedImageSrc] = useState<string | null>(null);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImageSrc(reader.result as string);
        setGeneratedPrompt(''); // Reset prompt on new upload
      };
      reader.readAsDataURL(file);
    }
  };

  const clearUpload = () => {
    setUploadedImageSrc(null);
    setGeneratedPrompt('');
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleGenerate = async () => {
    if (!uploadedImageSrc) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await generatePromptFromImage(uploadedImageSrc);
      setGeneratedPrompt(result);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze image');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (generatedPrompt) {
      navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white">
      {/* Tool Hero Section */}
      <div className="pt-12 pb-24 md:pt-20 md:pb-32 bg-gradient-to-b from-white to-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-[4.5rem] font-bold text-primary mb-6 leading-tight">
            Image to Prompt
          </h1>
          <p className="text-xl md:text-2xl text-[#555555] font-normal mb-8">
            Turn Visuals into Words with AI
          </p>
          <p className="max-w-[800px] mx-auto text-[#666666] font-light text-lg mb-16 leading-relaxed">
            Upload any image and let our advanced AI analyze it to generate a detailed text prompt. Perfect for recreating styles, understanding composition, or getting inspiration for your next creation.
          </p>

          {/* Widget */}
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden p-8">
            <div className="flex flex-col gap-8">
              {/* Upload Area */}
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 bg-gray-50 hover:bg-gray-100 transition-colors relative min-h-[300px] flex flex-col items-center justify-center">
                {uploadedImageSrc ? (
                  <div className="relative w-full h-full flex items-center justify-center">
                    <img 
                      src={uploadedImageSrc} 
                      alt="Upload preview" 
                      className="max-h-[400px] max-w-full object-contain rounded-lg shadow-sm" 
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
                    <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 text-accent">
                      <Upload size={36} />
                    </div>
                    <p className="text-xl font-medium text-gray-700 mb-2">Upload Reference Image</p>
                    <p className="text-gray-400">Click to browse or drag and drop</p>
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

              {/* Action Button */}
              <div className="flex justify-center">
                <Button 
                  onClick={handleGenerate} 
                  disabled={isLoading || !uploadedImageSrc}
                  className="min-w-[200px] py-4 text-lg"
                  icon={isLoading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <Sparkles size={20} />}
                >
                  {isLoading ? 'Analyzing Image...' : 'Generate Prompt'}
                </Button>
              </div>

              {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-lg text-center">
                  {error}
                </div>
              )}

              {/* Result Area */}
              {generatedPrompt && (
                <div className="animate-fade-in mt-4 text-left">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-700">Generated Prompt:</h3>
                    <button 
                      onClick={handleCopy}
                      className="flex items-center gap-2 text-sm text-accent hover:text-blue-700 transition-colors font-medium"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                      {copied ? 'Copied!' : 'Copy Text'}
                    </button>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {generatedPrompt}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Article Section */}
      <div className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-12 text-center">
            Unlocking Creativity: The Power of Image-to-Prompt
          </h2>
          
          <div className="prose prose-lg prose-gray mx-auto">
            <p className="text-xl text-gray-600 mb-12 leading-relaxed font-light">
              In the rapidly evolving world of generative AI, the ability to reverse-engineer an image into a descriptive text prompt is a game-changer for creators, designers, and artists. Our Image to Prompt tool utilizes advanced multimodal AI to analyze visual inputs and translate them into language.
            </p>

            <div className="space-y-12">
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-accent shrink-0">
                    <ImageIcon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">How It Works</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  The process begins when you upload an image to our secure platform. Our AI model, powered by Google's latest vision capabilities, scans the image to identify key elements such as the primary subject, artistic style (e.g., oil painting, cyberpunk, photorealistic), lighting conditions, color palettes, and compositional structure. It then synthesizes this information into a coherent, detailed text description that can be used to generate similar images.
                </p>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-accent shrink-0">
                    <Sparkles size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Why Use Image to Prompt?</h3>
                </div>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span><strong>Style Consistency:</strong> If you have a reference image with a specific vibe you love, this tool helps you find the right words to replicate that style in new variations.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span><strong>Learning to Prompt:</strong> By seeing how the AI describes an image, you can learn the vocabulary and structure needed to write better prompts yourself.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span><strong>Creative Variation:</strong> Generate a prompt from an image, then tweak a few words (like changing "day" to "night") to create fresh, unique versions of your original concept.</span>
                  </li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-accent shrink-0">
                    <Check size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Tips for Best Results</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  For the most accurate prompts, ensure your uploaded image is clear and well-lit. The AI works best with images that have distinct subjects or strong stylistic elements. Once you have your generated prompt, feel free to edit it! Adding your own creative twist to the AI's base description is often where the magic happens.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};