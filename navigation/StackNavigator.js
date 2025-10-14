

// navigation/StackNavigator.js
import React, { useMemo, useRef, useState } from 'react';
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ImageBackground, StyleSheet, View } from 'react-native';

// Launch / Onboarding / Auth
import LaunchScreen from '../components/screens/LaunchScreen';
import LaunchIntroScreen from '../components/screens/LaunchIntroScreen'; // keep if you still use it
import Onboarding1 from '../components/screens/Onboarding1';
import Onboarding2 from '../components/screens/Onboarding2';
import Onboarding3 from '../components/screens/Onboarding3';
import LoginScreen from '../components/screens/LoginScreen';
import SignupScreen from '../components/screens/SignupScreen';

// App (customers)
import HomeScreen from '../components/screens/HomeScreen';
import CenterTabs from './CenterTabs'; // recycle-center tabs
// Tabs removed

// Shared feature screens
import RecycleFormScreen from '../components/screens/RecycleFormScreen';
import SubmissionSummaryScreen from '../components/screens/SubmissionSummaryScreen';
import CentersListScreen from '../components/screens/CentersListScreen';
//import ChatbotScreen from '../components/screens/ChatbotScreen';
import RecycleCentersScreen from '../components/screens/RecycleCentersScreen';

import EventsListScreen from '../components/screens/Events/EventsListScreen';
import EventDetailScreen from '../components/screens/Events/EventDetailScreen';
import AddEventScreen from '../components/screens/Events/AddEventScreen';
import ManageEventsScreen from '../components/screens/ManageEventsScreen';
import NotificationsScreen2 from '../components/screens/NotificationsScreen2';

import ForgotPasswordScreen from '../components/screens/ForgotPasswordScreen';
import ProfileScreen from '../components/screens/ProfileScreen';

import UserAnalyticsScreen from '../components/screens/Analytics/UserAnalyticsScreen';

import ReuseChatScreen from '../components/screens/ReuseChatScreen';


const Stack = createStackNavigator();

/**
 * Single stack that ALWAYS starts at LaunchScreen.
 * From Onboarding3 we decide:
 *  - if auth.currentUser exists → role-based dashboard (CenterTabs/MainTabs)
 *  - else → LoginScreen
 */
export default function StackNavigator() {
  const navigationRef = useNavigationContainerRef();
  const [currentRouteName, setCurrentRouteName] = useState(undefined);

  const excludedRoutes = useMemo(
    () => new Set(['LaunchScreen', 'LaunchIntroScreen', 'Onboarding1', 'Onboarding2', 'Onboarding3']),
    []
  );
  const showBackground = currentRouteName ? !excludedRoutes.has(currentRouteName) : false;

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => {
        try {
          const name = navigationRef.getCurrentRoute()?.name;
          setCurrentRouteName(name);
        } catch {}
      }}
      onStateChange={() => {
        try {
          const name = navigationRef.getCurrentRoute()?.name;
          if (name && name !== currentRouteName) setCurrentRouteName(name);
        } catch {}
      }}
    >
      <View style={{ flex: 1 }}>
        {showBackground ? (
          <View style={[StyleSheet.absoluteFillObject, { backgroundColor: '#1E2500' }]} />
        ) : null}
      <Stack.Navigator
        initialRouteName="LaunchScreen"
        screenOptions={{ headerShown: false, gestureEnabled: false }}
      >
        {/* Launch + Onboarding */}
        <Stack.Screen name="LaunchScreen" component={LaunchScreen} />
        {/* If you don’t use LaunchIntroScreen anymore, you can remove this line */}
        <Stack.Screen name="LaunchIntroScreen" component={LaunchIntroScreen} />
        <Stack.Screen name="Onboarding1" component={Onboarding1} />
        <Stack.Screen name="Onboarding2" component={Onboarding2} />
        <Stack.Screen name="Onboarding3" component={Onboarding3} />

        {/* Auth */}
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="SignupScreen" component={SignupScreen} />
      

        {/* App main */}
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
        <Stack.Screen name="CenterHome" component={CenterTabs} />

        {/* Shared feature screens */}
        <Stack.Screen
          name="RecycleFormScreen"
          component={RecycleFormScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Notifications" component={NotificationsScreen2} />
        <Stack.Screen
          name="SubmissionSummaryScreen"
          component={SubmissionSummaryScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
        <Stack.Screen name="ForgotPasswordScreen" component={ForgotPasswordScreen} />
        
        <Stack.Screen name="CentersListScreen" component={CentersListScreen} />
        {/* <Stack.Screen
          name="ChatbotScreen"
          component={ChatbotScreen}
          options={{ headerShown: false }}
        /> */}
        <Stack.Screen
          name="RecycleCentersScreen"
          component={RecycleCentersScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="ManageEventsScreen" 
          component={ManageEventsScreen} 
        />
        <Stack.Screen
          name="EventsListScreen"
          component={EventsListScreen}
        />
        <Stack.Screen 
          name="EventDetailScreen" 
          component={EventDetailScreen} 
        />
        <Stack.Screen
           name="AddEventScreen" 
           component={AddEventScreen} 
        />
        <Stack.Screen
          name="UserAnalyticsScreen"
          component={UserAnalyticsScreen}
          options={{ headerShown: false }}
        />

<Stack.Screen name="ChatbotScreen" component={ReuseChatScreen} />

      </Stack.Navigator>
      </View>
    </NavigationContainer>
  );
}
