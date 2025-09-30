// navigation/CenterTabs.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import CenterHomeScreen from '../components/screens/CenterHomeScreen';
import ManageEventsScreen from '../components/screens/ManageEventsScreen';
import ProfileScreen from '../components/screens/ProfileScreen'; // reuse your profile

const Tab = createBottomTabNavigator();

export default function CenterTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#92c21a',
        tabBarStyle: { backgroundColor: '#0b1d12', borderTopColor: 'rgba(255,255,255,0.08)' },
        tabBarLabelStyle: { fontWeight: '700' },
      }}
    >
      <Tab.Screen
        name="CenterHome"
        component={CenterHomeScreen}
        options={{ tabBarLabel: 'Dashboard', tabBarIcon: () => <Text>🏭</Text> }}
      />
      <Tab.Screen
        name="ManageEvents"
        component={ManageEventsScreen}
        options={{ tabBarLabel: 'Events', tabBarIcon: () => <Text>📅</Text> }}
      />
      <Tab.Screen
        name="CenterProfile"
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile', tabBarIcon: () => <Text>👤</Text> }}
      />
    </Tab.Navigator>
  );
}
