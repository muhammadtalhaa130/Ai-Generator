

export type PageView = 'HOME' | 'TOOLS' | 'ABOUT' | 'CONTACT' | 'PRIVACY' | 'TERMS' | 'IMAGE_TO_PROMPT' | 'YOUTUBE_THUMBNAIL' | 'BACKGROUND_REMOVER' | 'HAIR_STYLE_GENERATOR' | 'CHILDHOOD_GENERATOR' | 'FUTURE_ME_GENERATOR' | 'GHIBLI_ART_GENERATOR' | 'CLOTH_CHANGER' | 'YOUTUBE_DOWNLOADER';

export interface ImageGenerationState {
  originalImage: string | null; // Base64 string
  generatedImage: string | null; // Base64 string
  prompt: string;
  isLoading: boolean;
  error: string | null;
}

export interface NavItem {
  label: string;
  view: PageView;
}