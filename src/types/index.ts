export interface Page {
  id: number;
  type: 'cover' | 'photo';
  title?: string;
  caption?: string;
  image?: string;
  video?: string;
}

export interface AudioState {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
}

export interface FlipbookState {
  currentPage: number;
  isFlipping: boolean;
  direction: 'next' | 'prev';
}