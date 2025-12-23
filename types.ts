
export type Genre = 'Fantasy' | 'Sci-Fi' | 'Mystery' | 'Romance' | 'Horror' | 'Adventure';

export type StoryLength = 'Short' | 'Medium' | 'Long';

export interface StoryConfig {
  genre: Genre;
  characterName: string;
  theme: string;
  length: StoryLength;
}

export interface StoryResult {
  title: string;
  content: string;
}

export interface AppState {
  loading: boolean;
  result: StoryResult | null;
  error: string | null;
}
