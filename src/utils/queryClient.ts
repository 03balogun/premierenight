import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
import { QueryClient } from '@tanstack/react-query'

import {
  AsyncStorage,
  MaybePromise,
} from '@tanstack/react-query-persist-client';
import { createMMKV } from 'react-native-mmkv'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2, // Retry failed requests twice
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
})

const storage =  createMMKV()

const zustandStorage: AsyncStorage = {
  setItem: (name, value) => {
    return storage.set(name, value)
  },
  getItem: name => {
    const value = storage.getString(name)
    return value ?? null
  },
  removeItem: name => {
    return storage.remove(name) as unknown as MaybePromise<void>
  },
  entries: () => {
    const keys = storage.getAllKeys()
    return keys.map(key => [key, storage.getString(key) ?? '']) as [
      string,
      string
    ][]
  }
}

export const asyncStoragePersistor = createAsyncStoragePersister({
  storage: zustandStorage
})
