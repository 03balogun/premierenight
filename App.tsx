import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';

import { asyncStoragePersistor, queryClient } from './src/utils/queryClient.ts';
import { NavContainer } from './src/navigation/NavContainer.tsx';

function App() {
  return (
    <PersistQueryClientProvider
      persistOptions={{ persister: asyncStoragePersistor }}
      client={queryClient}
    >
      <SafeAreaProvider>
          <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
          <NavContainer />
      </SafeAreaProvider>
    </PersistQueryClientProvider>
  );
}

export default App;
