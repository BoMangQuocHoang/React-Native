import React, { useState } from 'react';
import { StatusBar, Text } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './screens/HomeScreen';
import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import ProfileScreen from './screens/ProfileScreen';
import { COLORS } from './styles/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs({ savedIds, onToggleSave }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.sunset,
        tabBarInactiveTintColor: COLORS.inkMuted,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
        },
        tabBarIcon: ({ focused }) => {
          const iconMap = {
            'Trang chủ': focused ? '🏠' : '🏡',
            'Danh sách': focused ? '🗺️' : '🧭',
            'Cá nhân': focused ? '👤' : '👥',
          };
          return <Text style={{ fontSize: 18 }}>{iconMap[route.name]}</Text>;
        },
      })}
    >
      <Tab.Screen name="Trang chủ">
        {(props) => <HomeScreen {...props} savedIds={savedIds} />}
      </Tab.Screen>

      <Tab.Screen name="Danh sách">
        {(props) => (
          <ListScreen
            {...props}
            savedIds={savedIds}
            onToggleSave={onToggleSave}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Cá nhân"
        options={{
          tabBarBadge: savedIds.length > 0 ? savedIds.length : undefined,
        }}
      >
        {(props) => <ProfileScreen {...props} savedIds={savedIds} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [savedIds, setSavedIds] = useState(['v1', 'v2']);

  const handleToggleSave = (placeId) => {
    setSavedIds((prev) =>
      prev.includes(placeId)
        ? prev.filter((id) => id !== placeId)
        : [...prev, placeId]
    );
  };

  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs">
          {(props) => (
            <MainTabs
              {...props}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Detail">
          {(props) => (
            <DetailScreen
              {...props}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
