import { Linking } from 'react-native';
import type { LinkingOptions } from '@react-navigation/native';
import { ROOT_STACK } from './rootNavigatorTypes.ts';

/**
 * Deep linking path configuration.
 * Maps URL patterns to screen navigation structure.
 */
const config = {
  screens: {
    HOME: {
      screens: {
        HOME: '', // Empty string = root path
        MOVIE_DETAIL: {
          path: 'movie/:id',
          parse: {
            id: (id: string) => parseInt(id, 10),
          },
        },
      },
    },
    WATCHLIST: {
      screens: {
        WATCHLIST: 'watchlist',
        MOVIE_DETAIL: {
          path: 'watchlist/movie/:id',
          parse: {
            id: (id: string) => parseInt(id, 10),
          },
        },
      },
    },
  },
};

/**
 * React Navigation linking configuration for deep linking.
 * Handles both cold start (app closed) and foreground (app open) deep links.
 *
 * URL formats supported:
 * - premierenight://movie/123 - Navigate to movie detail from HOME tab
 * - premierenight://watchlist/movie/123 - Navigate to movie detail from WATCHLIST tab
 */
export const linkingConfiguration: LinkingOptions<ROOT_STACK> = {
  enabled: true,
  prefixes: ['premierenight://'],
  config,

  async getInitialURL() {
    /**
     * Get the URL that was used to open the app (cold start).
     * Returns null if already handled to prevent duplicate navigation on hot reloads.
     */
    return await Linking.getInitialURL();

  },

  subscribe(listener) {
    /**
     * Subscribe to deep link events when the app is in the foreground.
     * Listener is called whenever the app receives a deep link while running.
     */
    const subscription = Linking.addEventListener('url', ({ url }) => {
      console.log('Received foreground URL:', url);
      listener(url);
    });

    return () => subscription?.remove();
  },
};
