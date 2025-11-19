import React, { useEffect, useRef } from 'react';
import { Routes } from './rootNavigatorTypes.ts';
import { NavigationContainer } from '@react-navigation/native';
import { navigationRef } from './navigationService.ts';
import RootNavigator from './RootNavigator.tsx';
import { linkingConfiguration } from './linkingConfiguration.ts';
import { DeepLinkHandler } from '../utils/DeepLinkHandler.ts';

/**
 * Main navigation container that wraps the app's navigation structure.
 * Handles deep linking, navigation state tracking, and route management.
 */
export const NavContainer = () => {
  // Track the current route name for analytics and debugging
  const routeNameRef = useRef<Routes>(null);

  // Custom deep link handler for additional validation and analytics
  const deepLinkHandler = useRef<DeepLinkHandler>(null);

  useEffect(() => {
    // Initialize the deep link handler once navigation ref is available
    deepLinkHandler.current = new DeepLinkHandler(navigationRef);
  }, []);

  return (
    <NavigationContainer
      ref={navigationRef}
      linking={linkingConfiguration}
      onReady={async () => {
        // Store the initial route when navigation is ready
        routeNameRef.current = navigationRef.current?.getCurrentRoute()
          ?.name as Routes;

        // Handle any initial deep link (e.g., app opened via URL)
        // The DeepLinkHandler provides additional validation and error handling
        // beyond React Navigation's built-in linking
        if (deepLinkHandler.current) {
          await deepLinkHandler.current.handleDeepLink(
            await linkingConfiguration.getInitialURL?.(),
          );
        }
      }}
    >
      <RootNavigator />
    </NavigationContainer>
  );
};
