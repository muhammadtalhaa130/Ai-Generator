import React, { useState } from 'react';
import { Menu, X, Twitter, Github, Linkedin, Code, Instagram } from 'lucide-react';
import { PageView } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Strictly defined menu items as requested
  const navItems: { label: string; value: PageView }[] = [
    { label: 'Home', value: 'HOME' },
    { label: 'Tools', value: 'TOOLS' },
    { label: 'About Us', value: 'ABOUT' },
    { label: 'Contact Us', value: 'CONTACT' },
    { label: 'Privacy Policy', value: 'PRIVACY' },
    { label: 'Terms & Conditions', value: 'TERMS' },
  ];

  const handleNav = (page: PageView) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.02)] z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div 
              className="font-bold text-2xl text-primary cursor-pointer tracking-tight"
              onClick={() => handleNav('HOME')}
            >
              AI Generator
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden lg:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => handleNav(item.value)}
                  className={`text-sm font-medium transition-all duration-300 relative group ${
                    currentPage === item.value 
                      ? 'text-black' 
                      : 'text-gray-500 hover:text-black'
                  }`}
                >
                  {item.label}
                  <span className={`absolute -bottom-1 left-0 h-[2px] bg-black transition-all duration-300 ${currentPage === item.value ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-black transition-colors">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => handleNav(item.value)}
                  className="block w-full text-left px-4 py-3 text-base font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Luxury Footer */}
      <footer className="relative bg-[#050505] text-white pt-24 pb-12 overflow-hidden">
        {/* Subtle Atmospheric Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[400px] bg-white/[0.03] blur-[120px] rounded-full pointer-events-none -mt-40" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center text-center">
            
            {/* Brand Identity */}
            <div className="mb-10 group cursor-pointer" onClick={() => handleNav('HOME')}>
              <h3 className="font-light text-3xl tracking-[0.3em] text-white mb-3 group-hover:opacity-80 transition-opacity">
                AI GENERATOR
              </h3>
              <p className="text-white/30 text-xs tracking-[0.2em] uppercase font-light">
                Redefining Digital Creativity
              </p>
            </div>

            {/* Elegant Divider */}
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/10 to-transparent mb-10"></div>

            {/* Minimalist Navigation */}
            <nav className="flex flex-wrap justify-center gap-x-10 gap-y-6 mb-16">
              {[
                { label: 'Home', value: 'HOME' },
                { label: 'Tools', value: 'TOOLS' },
                { label: 'About', value: 'ABOUT' },
                { label: 'Contact', value: 'CONTACT' },
                { label: 'Privacy', value: 'PRIVACY' },
                { label: 'Terms', value: 'TERMS' },
              ].map((link) => (
                <button
                  key={link.value}
                  onClick={() => handleNav(link.value as PageView)}
                  className="text-[11px] font-medium tracking-[0.15em] text-white/50 hover:text-white transition-all duration-300 uppercase relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-2 left-1/2 w-0 h-px bg-white/50 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </button>
              ))}
            </nav>

            {/* Social Icons */}
            <div className="flex items-center space-x-10 mb-16">
              {[
                { Icon: Twitter, href: '#' },
                { Icon: Instagram, href: '#' },
                { Icon: Linkedin, href: '#' },
                { Icon: Github, href: '#' }
              ].map(({ Icon, href }, index) => (
                <a 
                  key={index} 
                  href={href} 
                  className="text-white/30 hover:text-white transition-all duration-500 transform hover:scale-110"
                >
                  <Icon size={20} strokeWidth={1} />
                </a>
              ))}
            </div>

            {/* Copyright & Legal */}
            <div className="w-full border-t border-white/5 pt-10 flex flex-col items-center">
               <p className="text-[10px] text-white/20 tracking-[0.2em] uppercase font-light">
                 © 2025 AI Generator. All Rights Reserved.
               </p>
            </div>

          </div>
        </div>
      </footer>

      {/* Inspect Element Tooltip */}
      <div className="fixed bottom-6 right-6 z-40 group">
        <button className="bg-white/90 backdrop-blur p-3 rounded-full shadow-2xl border border-gray-100 text-gray-400 hover:text-black transition-all hover:scale-110">
          <Code size={18} />
        </button>
        <div className="absolute right-14 top-2 bg-black/80 text-white text-[10px] px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none backdrop-blur-sm">
          View Source
        </div>
      </div>
    </div>
  );
};