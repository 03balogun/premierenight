import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';

import { asyncStoragePersistor, queryClient } from './src/utils/queryClient.ts';

function App() {
  return (
    <PersistQueryClientProvider
      persistOptions={{ persister: asyncStoragePersistor }}
      client={queryClient}
    >
      <SafeAreaProvider>
        <NavigationContainer>
          <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
          <RootNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </PersistQueryClientProvider>
  );
}

export default App;
