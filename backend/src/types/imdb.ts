export interface ImdbMovie {
  id: string;
  primaryTitle: string;
  originalTitle: string;
  description?: string;
  primaryImage?: string;
  trailer?: string;
  contentRating?: string;
  startYear?: number;
  releaseDate?: string;
  runtimeMinutes?: number;
  averageRating?: number;
  numVotes?: number;
  metascore?: number;
  isAdult?: boolean;
  genres?: string[];
}
