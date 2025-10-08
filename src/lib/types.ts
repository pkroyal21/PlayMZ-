export interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  synopsis: string;
  cast: string[];
  year: number;
  rating: number;
  genres: string[];
  streamUrl: string;
}

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  watchlist?: string[];
  viewingHistory?: string[];
}
