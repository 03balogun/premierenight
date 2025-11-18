import { navigationRef } from '../navigation/navigationService.ts';
import { ROOT_STACK } from '../navigation/rootNavigatorTypes.ts';
import { Alert } from 'react-native';

type Route = {
  screen: keyof ROOT_STACK;
  params?: any;
};

export class DeepLinkHandler {
  navigationRef: typeof navigationRef;

  pendingURL: string | null;

  constructor(navRef: typeof navigationRef) {
    this.navigationRef = navRef;
    this.pendingURL = null;
  }

  async handleDeepLink(url?: string | null) {
    if (!url) return;

    const route = this.parseURL(url);

    if (!route) {
      return this.handleInvalidLink(url);
    }

    this.navigateToRoute(route as Route);
  }

  parseURL(url: string) {
    const urlParts = url.replace(/.*?:\/\//g, '').split('/');

    const [screen, param] = urlParts;

    if (screen.length === 0) return null;

    switch (screen) {
      case 'movie':
        return {
          screen: 'MOVIE_DETAIL',
          params: { id: Number(param) },
        };
      case 'watchlist':
        return {
          screen: 'WATCHLIST',
          params: {},
        };
      default:
        return null;
    }
  }

  navigateToRoute(route: Route) {
    if (!this.navigationRef.current) return;
    const navigation = this.navigationRef.current;

    navigation.navigate(route.screen, route.params);
  }

  handleInvalidLink(url: string) {
    // Log for analytics
    console.log('Invalid deep link attempted:', url);

    // Navigate to a safe default
    this.navigationRef.current?.navigate('HOME');

    Alert.alert(
      'Link not found',
      'The link you followed is invalid. You have been redirected to the home screen.',
    );
  }
}

export default DeepLinkHandler;
