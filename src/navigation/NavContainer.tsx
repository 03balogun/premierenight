import React, { useEffect, useRef } from 'react';
import { Routes } from './rootNavigatorTypes.ts';
import {
  NavigationContainer,
} from '@react-navigation/native';
import { navigationRef } from './navigationService.ts';
import RootNavigator from './RootNavigator.tsx';
import { linkingConfiguration } from './linkingConfiguration.ts';
import { DeepLinkHandler } from '../utils/DeepLinkHandler.ts';


export const NavContainer = () => {
  const routeNameRef = useRef<Routes>(null);
  const deepLinkHandler = useRef<DeepLinkHandler>(null);

  useEffect(() => {
    deepLinkHandler.current = new DeepLinkHandler(navigationRef);
  }, []);

  return (
    <NavigationContainer
      ref={navigationRef}
      linking={linkingConfiguration}

      onReady={async () => {
        routeNameRef.current = navigationRef.current?.getCurrentRoute()
          ?.name as Routes;

        if (deepLinkHandler.current) {
          await deepLinkHandler.current.handleDeepLink(await linkingConfiguration.getInitialURL?.());
        }

      }}
    >
      <RootNavigator />
    </NavigationContainer>
  );
};
