

import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Hero } from './components/Hero';
import { ToolsSection } from './components/ToolsSection';
import { AboutPage, ContactPage, PrivacyPage, TermsPage } from './components/InfoPages';
import { ImageToPrompt } from './components/ImageToPrompt';
import { YoutubeThumbnail } from './components/YoutubeThumbnail';
import { BackgroundRemover } from './components/BackgroundRemover';
import { HairStyleGenerator } from './components/HairStyleGenerator';
import { ChildhoodGenerator } from './components/ChildhoodGenerator';
import { FutureMeGenerator } from './components/FutureMeGenerator';
import { GhibliArtGenerator } from './components/GhibliArtGenerator';
import { ClothChanger } from './components/ClothChanger';
import YoutubeDownloader from './components/YoutubeDownloader';
import { PageView } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>('HOME');

  const renderContent = () => {
    switch (currentPage) {
      case 'HOME':
        return (
          <>
            <Hero />
            {/* Pass onNavigate so tools in the list can be clicked to navigate */}
            <ToolsSection onNavigate={setCurrentPage} />
          </>
        );
      case 'TOOLS':
        return <ToolsSection onNavigate={setCurrentPage} />;
      case 'IMAGE_TO_PROMPT':
        return <ImageToPrompt />;
      case 'YOUTUBE_THUMBNAIL':
        return <YoutubeThumbnail />;
      case 'BACKGROUND_REMOVER':
        return <BackgroundRemover />;
      case 'HAIR_STYLE_GENERATOR':
        return <HairStyleGenerator />;
      case 'CHILDHOOD_GENERATOR':
        return <ChildhoodGenerator />;
      case 'FUTURE_ME_GENERATOR':
        return <FutureMeGenerator />;
      case 'GHIBLI_ART_GENERATOR':
        return <GhibliArtGenerator />;
      case 'CLOTH_CHANGER':
        return <ClothChanger />;
      case 'YOUTUBE_DOWNLOADER':
        return <YoutubeDownloader />;
      case 'ABOUT':
        return <AboutPage />;
      case 'CONTACT':
        return <ContactPage />;
      case 'PRIVACY':
        return <PrivacyPage />;
      case 'TERMS':
        return <TermsPage />;
      default:
        return <Hero />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderContent()}
    </Layout>
  );
};

export default App;