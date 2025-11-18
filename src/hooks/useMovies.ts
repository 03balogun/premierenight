import { useQuery } from '@tanstack/react-query';
import { tmdbApi } from '../services/tmdbApi';

export const useNowPlayingMovies = (page: number = 1) => {
  return useQuery({
    queryKey: ['movies', 'nowPlaying', page],
    queryFn: () => tmdbApi.getNowPlaying(page),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const usePopularMovies = (page: number = 1) => {
  return useQuery({
    queryKey: ['movies', 'popular', page],
    queryFn: () => tmdbApi.getPopular(page),
    staleTime: 1000 * 60 * 5,
  });
};

export const useTopRatedMovies = (page: number = 1) => {
  return useQuery({
    queryKey: ['movies', 'topRated', page],
    queryFn: () => tmdbApi.getTopRated(page),
    staleTime: 1000 * 60 * 5,
  });
};

export const useGenres = () => {
  return useQuery({
    queryKey: ['genres'],
    queryFn: () => tmdbApi.getGenres(),
    staleTime: 1000 * 60 * 60, // 1 hour - genres rarely change
  });
};

export const useSearchMovies = (query: string, page: number = 1) => {
  return useQuery({
    queryKey: ['movies', 'search', query, page],
    queryFn: () => tmdbApi.searchMovies(query, page),
    enabled: query.length > 0, // Only run if there's a search query
    staleTime: 1000 * 60 * 5,
  });
};

export const useMovieDetails = (movieId?: number) => {
  return useQuery({
    queryKey: ['movies', 'details', movieId],
    queryFn: () => {
      if (!movieId) {
        throw new Error('Movie ID is required');
      }
      return tmdbApi.getMovieDetails(movieId);
    },
    enabled: !!movieId && movieId > 0, // Only fetch if movieId is provided
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};
