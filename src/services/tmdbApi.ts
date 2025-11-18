import axios from 'axios';
import { TMDB_API_KEY, TMDB_BASE_URL } from '../utils/constants';
import type {
  MovieListResponse,
  GenreListResponse,
  MovieDetail,
} from '../models/Movie';

const apiClient = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

export const tmdbApi = {
  getNowPlaying: async (page: number = 1): Promise<MovieListResponse> => {
    const response = await apiClient.get<MovieListResponse>(
      '/movie/now_playing',
      {
        params: { page },
      },
    );
    return response.data;
  },

  getPopular: async (page: number = 1): Promise<MovieListResponse> => {
    const response = await apiClient.get<MovieListResponse>('/movie/popular', {
      params: { page },
    });
    return response.data;
  },

  getTopRated: async (page: number = 1): Promise<MovieListResponse> => {
    const response = await apiClient.get<MovieListResponse>(
      '/movie/top_rated',
      {
        params: { page },
      },
    );
    return response.data;
  },

  getGenres: async (): Promise<GenreListResponse> => {
    const response = await apiClient.get<GenreListResponse>(
      '/genre/movie/list',
    );
    return response.data;
  },

  searchMovies: async (
    query: string,
    page: number = 1,
  ): Promise<MovieListResponse> => {
    const response = await apiClient.get<MovieListResponse>('/search/movie', {
      params: {
        query,
        page,
        include_adult: false,
      },
    });
    return response.data;
  },

  getMovieDetails: async (movieId: number): Promise<MovieDetail> => {
    const response = await apiClient.get<MovieDetail>(`/movie/${movieId}`, {
      params: { language: 'en-US' },
    });
    return response.data;
  },
};
