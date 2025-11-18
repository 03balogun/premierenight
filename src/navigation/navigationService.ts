import { createNavigationContainerRef } from '@react-navigation/native'
import { ROOT_STACK } from './rootNavigatorTypes.ts';


export const navigationRef = createNavigationContainerRef<ROOT_STACK>()

export function navigate(name: keyof ROOT_STACK, params?: any) {
  if (navigationRef.isReady()) {
    navigationRef.navigateDeprecated(name as any, params)
  }
}
