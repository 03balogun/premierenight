import { createMMKV } from 'react-native-mmkv'

export const storage = createMMKV()


interface AsyncStorage {
  getItem: (key: string) => string | null
  setItem: (key: string, value: string) => void
  removeItem: (key: string) => void
}

export const zustandStorage: AsyncStorage = {
  setItem: (name, value) => {
    return storage.set(name, value)
  },
  getItem: name => {
    const value = storage.getString(name)
    return value ?? null
  },
  removeItem: name => {
    return storage.remove(name)
  }
}
