export type Language = 'English' | 'Hindi' | 'Marathi' | 'Tamil' | 'Telugu' | 'Punjabi' | 'Bengali' | 'Kannada' | 'Malayalam' | 'Gujarati';
export type Mood = 'Happy' | 'Sad' | 'Romantic' | 'Energetic' | 'Chill' | 'Workout' | 'Focus' | 'Party' | 'Melancholic' | 'Peaceful';

export interface Track {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  album: string;
  albumId: string;
  duration: number;
  coverUrl: string;
  audioUrl?: string;
  language?: Language;
  mood?: Mood;
  isBollywood?: boolean;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  coverUrl: string;
  year: number;
  tracks: Track[];
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  followers: number;
  verified: boolean;
  genres: string[];
  bio: string;
}

export type PlaylistCategory = 'mood' | 'language' | 'bollywood' | 'general';

export interface Playlist {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  tracks: Track[];
  creator: string;
  followers: number;
  category?: PlaylistCategory;
  mood?: Mood;
  language?: Language;
}
