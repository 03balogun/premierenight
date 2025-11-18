import { Linking } from 'react-native';
import type { LinkingOptions } from '@react-navigation/native';
import { ROOT_STACK } from './rootNavigatorTypes.ts';

let hasHandledInitialUrl = false;

const config = {
  screens: {
    HOME: {
      screens: {
        HOME: '',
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

export const linkingConfiguration: LinkingOptions<ROOT_STACK> = {
  enabled: true,
  prefixes: ['premierenight://'],
  config,
  async getInitialURL() {

    const url = await Linking.getInitialURL();

    if (hasHandledInitialUrl) {
      return null;
    }

    setTimeout(() => {
      hasHandledInitialUrl = true;
    }, 1000);

    return url;
  },
  subscribe(listener) {
    const subscription = Linking.addEventListener('url', ({ url }) => {
      console.log('Received foreground URL:', url);
      listener(url);
    });
    return () => subscription?.remove();
  },
};
