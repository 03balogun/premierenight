import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import WatchlistScreen from '../screens/WatchlistScreen';
import MovieDetailScreen from '../screens/MovieDetailScreen';
import { ROOT_STACK } from './RootNavigatorTypes.ts';

const Tab = createBottomTabNavigator<ROOT_STACK>();
const Stack = createNativeStackNavigator<ROOT_STACK>();

const iconStyle = { fontSize: 24 };

const TabIcon: React.FC<{ color: string; children: string }> = ({
  children,
}) => {
  return <Text style={iconStyle}>{children}</Text>;
};

const HomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1a1a1a',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="HOME"
        component={HomeScreen}
        options={{ title: 'Premiere Night' }}
      />
      <Stack.Screen
        name="MOVIE_DETAIL"
        component={MovieDetailScreen}
        options={{ title: 'Movie Details' }}
      />
    </Stack.Navigator>
  );
};

const WatchlistStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1a1a1a',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        contentStyle: { backgroundColor: '#121212' }
      }}
    >
      <Stack.Screen
        name="WATCHLIST"
        component={WatchlistScreen}
        options={{ title: 'My Watchlist' }}
      />
      <Stack.Screen
        name="MOVIE_DETAIL"
        component={MovieDetailScreen}
        options={{ title: 'Movie Details' }}
      />
    </Stack.Navigator>
  );
};

const HomeIcon = () => <TabIcon color="">🏠</TabIcon>;
const WatchlistIcon = () => <TabIcon color="">⭐</TabIcon>;

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1a1a1a',
          borderTopColor: '#2a2a2a',
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: '#e50914',
        tabBarInactiveTintColor: '#888',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="HomeStack"
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: HomeIcon,
        }}
      />
      <Tab.Screen
        name="WatchlistStack"
        component={WatchlistStack}
        options={{
          tabBarLabel: 'Watchlist',
          tabBarIcon: WatchlistIcon,
        }}
      />
    </Tab.Navigator>
  );
};

const RootNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="ROOT_NAVIGATOR"
        component={TabNavigator}
      />

    {/* Other stack nav */}
    </Stack.Navigator>
  );
};

export default RootNavigator;
