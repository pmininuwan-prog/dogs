
export interface GeneratedPost {
  caption: string;
  images: string[];
  tone: string;
}

export type GenerationStatus = 'idle' | 'generating-text' | 'generating-image' | 'completed' | 'error';

export enum PostTone {
  PROFESSIONAL = 'Professional',
  FUNNY = 'Funny',
  INSPIRATIONAL = 'Inspirational',
  CASUAL = 'Casual',
  PROMOTIONAL = 'Promotional'
}
