import React, { useState, useRef } from 'react';
import { Upload, X, Download, Baby, Wand2, Clock, Calendar } from 'lucide-react';
import { Button } from './Button';
import { generateChildhoodImage } from '../services/geminiService';

export const ChildhoodGenerator: React.FC = () => {
  const [uploadedImageSrc, setUploadedImageSrc] = useState<string | null>(null);
  const [generatedImageSrc, setGeneratedImageSrc] = useState<string | null>(null);
  const [selectedAge, setSelectedAge] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const ages = [
    { value: "1", label: "1 Year Old" },
    { value: "2", label: "2 Years Old" },
    { value: "3", label: "3 Years Old" },
    { value: "4", label: "4 Years Old" },
    { value: "5", label: "5 Years Old" },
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
      const result = await generateChildhoodImage(uploadedImageSrc, selectedAge);
      setGeneratedImageSrc(result);
    } catch (err: any) {
      setError(err.message || 'Failed to generate image');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImageSrc) {
      const link = document.createElement('a');
      link.href = generatedImageSrc;
      link.download = `childhood-version-${selectedAge}-years-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="bg-white">
      {/* Tool Hero Section */}
      <div className="pt-12 pb-24 md:pt-20 md:pb-32 bg-gradient-to-b from-white to-amber-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-amber-100 text-amber-600 rounded-full mb-6">
            <Baby size={24} />
          </div>

          <h1 className="text-4xl md:text-[4.5rem] font-bold text-primary mb-6 leading-tight">
            AI Childhood Generator
          </h1>
          <p className="text-xl md:text-2xl text-[#555555] font-normal mb-8">
            Travel Back in Time Instantly
          </p>
          <p className="max-w-[800px] mx-auto text-[#666666] font-light text-lg mb-16 leading-relaxed">
            Wonder what you looked like as a toddler? Upload your photo, select an age, and let our AI recreate your childhood memories with stunning realism.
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
                      <p className="text-sm text-gray-400">Clear face photo required</p>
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
                  <label className="text-sm font-semibold text-gray-700">Select Target Age</label>
                  <select 
                    value={selectedAge}
                    onChange={(e) => setSelectedAge(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none appearance-none cursor-pointer"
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
                  className="w-full py-4 text-lg bg-amber-500 hover:bg-amber-600 shadow-amber-200"
                  icon={isLoading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <Wand2 size={20} />}
                >
                  {isLoading ? 'Generating Time Travel...' : 'Generate Image'}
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
                         alt="Child Version" 
                         className="max-h-[450px] max-w-full object-contain rounded-lg shadow-lg" 
                       />
                       <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <Button variant="primary" onClick={handleDownload} icon={<Download size={20} />} className="bg-amber-500 hover:bg-amber-600 border-none">
                           Download
                         </Button>
                       </div>
                     </div>
                   ) : (
                     <div className="text-center text-gray-400">
                       {!isLoading && (
                         <>
                           <Clock size={48} className="mx-auto mb-4 opacity-30" />
                           <p className="font-medium">Childhood version will appear here</p>
                           <p className="text-sm mt-2">Upload a photo to see the magic</p>
                         </>
                       )}
                       {isLoading && (
                        <div className="flex flex-col items-center">
                          <div className="animate-spin h-10 w-10 border-4 border-gray-200 border-t-amber-500 rounded-full mb-4"></div>
                          <p className="text-gray-500 font-medium">Processing time travel...</p>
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
            Rediscover Childhood with AI
          </h2>
          
          <div className="prose prose-lg prose-gray mx-auto">
            <p className="text-xl text-gray-600 mb-12 leading-relaxed font-light">
              Our Childhood Generator uses cutting-edge age regression technology to visualize what a person looked like during their early years. Whether you want to see a "baby version" of yourself, a friend, or even a celebrity, this tool bridges the gap between the present and the past.
            </p>

            <div className="space-y-12">
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 shrink-0">
                    <Baby size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Age Regression Technology</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Unlike simple filters that just smooth skin or enlarge eyes, our AI model analyzes the underlying facial structure. It understands how craniofacial features develop over time and reverses this process. By maintaining key identifiers like eye shape, skin tone, and hair color, it generates a result that is both adorable and recognizably <em>you</em>.
                </p>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 shrink-0">
                    <Calendar size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">The 1-5 Year Window</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  We focus on the 1 to 5-year age range because these are the most transformative years in facial development.
                </p>
                <ul className="space-y-4 text-gray-600 mt-4">
                  <li className="flex gap-3">
                    <span className="text-amber-500 font-bold">•</span>
                    <span><strong>1-2 Years:</strong> Characterized by softer features, fuller cheeks ("baby fat"), and larger-appearing eyes.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-500 font-bold">•</span>
                    <span><strong>3-5 Years:</strong> The transition to "toddlerhood" where features become slightly more defined, but still retain that youthful innocence.</span>
                  </li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 shrink-0">
                    <Wand2 size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 m-0">Fun Ways to Use It</h3>
                </div>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex gap-3">
                    <span className="text-amber-500 font-bold">•</span>
                    <span><strong>Profile Pictures:</strong> Update your social media with a cute, AI-generated throwback photo.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-500 font-bold">•</span>
                    <span><strong>Family Games:</strong> Generate childhood photos of family members and guess who is who!</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-500 font-bold">•</span>
                    <span><strong>Gifts:</strong> Create a personalized "Then & Now" collage for birthdays or anniversaries.</span>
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