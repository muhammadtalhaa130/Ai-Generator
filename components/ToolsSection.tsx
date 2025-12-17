

import React from 'react';
import { Edit3, Sliders, Image, Type, Video, Download, ArrowRight, Eraser, Scissors, Baby, Clock, Leaf, Shirt } from 'lucide-react';
import { PageView } from '../types';

interface ToolsSectionProps {
  onNavigate?: (page: PageView) => void;
}

export const ToolsSection: React.FC<ToolsSectionProps> = ({ onNavigate }) => {
  const handleNav = (page: PageView) => {
    if (onNavigate) {
      onNavigate(page);
    }
  };

  const tools = [
    {
      id: 'image-generator',
      icon: <Image size={32} />,
      title: 'AI Image Generator',
      description: 'Generate high-quality, royalty-free images from text prompts using advanced diffusion models.',
      page: 'HOME' as PageView,
    },
    {
      id: 'image-to-prompt',
      icon: <Type size={32} />,
      title: 'Image to Prompt',
      description: 'Upload an image to reverse-engineer its prompt. Perfect for learning styles or finding inspiration.',
      page: 'IMAGE_TO_PROMPT' as PageView,
    },
    {
      id: 'youtube-thumbnail',
      icon: <Video size={32} />,
      title: 'YouTube Thumbnail Generator',
      description: 'Create catchy, high-CTR thumbnails for your YouTube videos instantly from a simple description.',
      page: 'YOUTUBE_THUMBNAIL' as PageView,
    },
    {
      id: 'background-remover',
      icon: <Eraser size={32} />,
      title: 'Background Remover',
      description: 'Instantly remove backgrounds from your photos. Isolate subjects with AI precision.',
      page: 'BACKGROUND_REMOVER' as PageView,
    },
    {
      id: 'cloth-changer',
      icon: <Shirt size={32} />,
      title: 'Cloth Changer',
      description: 'Virtual Try-On! Upload a photo of yourself and a photo of any outfit to instantly try it on.',
      page: 'CLOTH_CHANGER' as PageView,
    },
    {
      id: 'hair-style-generator',
      icon: <Scissors size={32} />,
      title: 'Hair Style Generator',
      description: 'Experiment with different hairstyles instantly. Upload your photo and visualize a new look.',
      page: 'HAIR_STYLE_GENERATOR' as PageView,
    },
    {
      id: 'childhood-generator',
      icon: <Baby size={32} />,
      title: 'Childhood Generator',
      description: 'Travel back in time! Upload a photo and see what you or your friends looked like as a child.',
      page: 'CHILDHOOD_GENERATOR' as PageView,
    },
    {
      id: 'future-me-generator',
      icon: <Clock size={32} />,
      title: 'Future Me Generator',
      description: 'See your future self! Upload a photo and age it from 30 to 80 years old with a new background.',
      page: 'FUTURE_ME_GENERATOR' as PageView,
    },
    {
      id: 'ghibli-art-generator',
      icon: <Leaf size={32} />,
      title: 'Ghibli Art Generator',
      description: 'Turn your photos into magical Studio Ghibli anime style art. Lush backgrounds and whimsical vibes.',
      page: 'GHIBLI_ART_GENERATOR' as PageView,
    },
    {
      id: 'youtube-downloader',
      icon: <Download size={32} />,
      title: 'YouTube Video Downloader',
      description: 'Download YouTube videos in various qualities and formats. Fast and easy to use.',
      page: 'YOUTUBE_DOWNLOADER' as PageView,
    },
  ];

  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#222222] mb-6">
            Our AI Tools Suite
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our collection of powerful AI tools designed to streamline your creative workflow.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool) => (
            <div 
              key={tool.id}
              onClick={() => handleNav(tool.page)}
              className="bg-white rounded-xl p-8 shadow-[0_5px_15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-all cursor-pointer group border border-transparent hover:border-gray-100"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform duration-300">
                {tool.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#333333] group-hover:text-accent transition-colors">
                {tool.title}
              </h3>
              <p className="text-[#555555] font-light leading-relaxed mb-6">
                {tool.description}
              </p>
              <div className="flex items-center text-accent font-medium text-sm">
                <span>Try Tool</span>
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-24 bg-neutral rounded-2xl p-12 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Powered by Advanced AI</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our tools leverage the latest breakthroughs in generative AI to deliver professional-grade results in seconds. Secure, fast, and free to try.
          </p>
        </div>
      </div>
    </div>
  );
};