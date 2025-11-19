import { navigationRef } from '../navigation/navigationService.ts';
import { ROOT_STACK } from '../navigation/rootNavigatorTypes.ts';
import { Alert } from 'react-native';

type Route = {
  screen: keyof ROOT_STACK;
  params?: any;
};

/**
 * Custom deep link handler that provides additional validation and error handling
 * beyond React Navigation's built-in linking capabilities.
 *
 * - URL validation and parsing
 * - Graceful handling of invalid links
 * - User-friendly error messages
 * - Analytics logging for invalid attempts
 */
export class DeepLinkHandler {
  navigationRef: typeof navigationRef;
  pendingURL: string | null;

  constructor(navRef: typeof navigationRef) {
    this.navigationRef = navRef;
    this.pendingURL = null;
  }

  /**
   * Main entry point for handling deep links.
   * Validates the URL, parses it into a route, and navigates accordingly.
   *
   * @param url - The deep link URL to handle (e.g., "premierenight://movie/123")
   */
  async handleDeepLink(url?: string | null) {
    if (!url) return;

    const route = this.parseURL(url);

    if (!route) {
      return this.handleInvalidLink(url);
    }

    this.navigateToRoute(route as Route);
  }

  /**
   * Parse a deep link URL into a navigation route.
   * Extracts the screen name and parameters from the URL.
   *
   * Supported patterns:
   * - premierenight://movie/123 → Navigate to MOVIE_DETAIL with id=123
   * - premierenight://watchlist → Navigate to WATCHLIST screen
   *
   * @param url - The full deep link URL
   * @returns Route object with screen name and params, or null if invalid
   */
  parseURL(url: string) {
    // Remove protocol (premierenight://) and split by slashes
    const urlParts = url.replace(/.*?:\/\//g, '').split('/');
    const [screen, param] = urlParts;

    // Invalid if no screen specified
    if (screen.length === 0) return null;

    // Map URL patterns to navigation routes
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

  /**
   * Navigate to a parsed route using the navigation ref.
   * Only executes if navigation is ready.
   *
   * @param route - The route to navigate to
   */
  navigateToRoute(route: Route) {
    if (!this.navigationRef.current) return;
    const navigation = this.navigationRef.current;

    navigation.navigate(route.screen, route.params);
  }

  /**
   * Handle invalid or malformed deep links gracefully.
   * Logs the attempt for analytics, navigates to a safe screen,
   * and shows a user-friendly error message.
   *
   * @param url - The invalid URL that was attempted
   */
  handleInvalidLink(url: string) {
    // Log for analytics and debugging
    console.log('Invalid deep link attempted:', url);

    // Navigate to a safe default screen
    this.navigationRef.current?.navigate('HOME');

    // Inform the user about the invalid link
    Alert.alert(
      'Link not found',
      'The link you followed is invalid. You have been redirected to the home screen.',
    );
  }
}

export default DeepLinkHandler;
