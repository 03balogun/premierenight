import { create } from 'zustand';
import type { Movie } from '../models/Movie';
import { createJSONStorage, persist } from 'zustand/middleware';
import { zustandStorage } from '../utils/storage.ts';

const WATCHLIST_KEY = 'watchlist';

interface WatchlistStore {
  watchlist: Movie[];
  addToWatchlist: (movie: Movie) => void;
  removeFromWatchlist: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;
  clearWatchlist: () => void;
}

export const useWatchlistStore = create(
  persist<WatchlistStore>(
    (set, getState) => ({
      watchlist: [],
      addToWatchlist: movie =>
        set(state => {
          const exists = state.watchlist.some(m => m.id === movie.id);
          if (exists) return state;

          const newWatchlist = [...state.watchlist, movie];
          return { watchlist: newWatchlist };
        }),

      removeFromWatchlist: movieId =>
        set(state => {
          const newWatchlist = state.watchlist.filter(m => m.id !== movieId);
          return { watchlist: newWatchlist };
        }),

      isInWatchlist: movieId => {
        const state = getState();
        return state.watchlist.some(m => m.id === movieId);
      },

      clearWatchlist: () =>
        set(() => {
          return { watchlist: [] };
        }),
    }),
    {
      name: WATCHLIST_KEY,
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
