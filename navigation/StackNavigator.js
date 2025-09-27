import React, { useState, useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import screens
import LaunchScreen from '../components/screens/LaunchScreen';
import LaunchIntroScreen from '../components/screens/LaunchIntroScreen';
import Onboarding1 from '../components/screens/Onboarding1';
import Onboarding2 from '../components/screens/Onboarding2';
import Onboarding3 from '../components/screens/Onboarding3';
import LoginScreen from '../components/screens/LoginScreen';
import SignupScreen from '../components/screens/SignupScreen';
import HomeScreen from '../components/screens/HomeScreen';
import TabNavigator from './TabNavigator';
import RecycleFormScreen from '../components/screens/RecycleFormScreen';
import SubmissionSummaryScreen from '../components/screens/SubmissionSummaryScreen';
import CentersListScreen from '../components/screens/CentersListScreen';
import ChatbotScreen from '../components/screens/ChatbotScreen';
import RecycleCentersScreen from '../components/screens/RecycleCentersScreen';

const Stack = createStackNavigator();

const StackNavigator = () => {
  // For development - always show onboarding
  const [initialRoute, setInitialRoute] = useState('LaunchScreen');
  
  // Uncomment the following useEffect if you want production behavior
  // where onboarding only shows on first install
  /*
  useEffect(() => {
    const checkOnboardingStatus = async () => {
      try {
        const hasCompletedOnboarding = await AsyncStorage.getItem('hasCompletedOnboarding');
        if (hasCompletedOnboarding === 'true') {
          setInitialRoute('MainTabs');
        } else {
          setInitialRoute('LaunchScreen');
        }
      } catch (error) {
        console.log('Error checking onboarding status:', error);
        setInitialRoute('LaunchScreen'); // Default to onboarding on error
      }
    };
    
    checkOnboardingStatus();
  }, []);
  */

  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName={initialRoute} // Changed from "MainTabs" to show onboarding
        screenOptions={{
          headerShown: false,
          gestureEnabled: false,
        }}
      >
        <Stack.Screen name="LaunchScreen" component={LaunchScreen} />
        <Stack.Screen name="LaunchIntroScreen" component={LaunchIntroScreen} />
        <Stack.Screen name="Onboarding1" component={Onboarding1} />
        <Stack.Screen name="Onboarding2" component={Onboarding2} />
        <Stack.Screen name="Onboarding3" component={Onboarding3} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="SignupScreen" component={SignupScreen} />
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
        <Stack.Screen name="MainTabs" component={TabNavigator} />
        <Stack.Screen
  name="RecycleFormScreen"
  component={RecycleFormScreen}
  options={{ headerShown: false }} // or your desired options
/>
<Stack.Screen name="SubmissionSummaryScreen" component={SubmissionSummaryScreen} options={{ headerShown: false }} />
<Stack.Screen name="CentersListScreen" component={CentersListScreen} />
<Stack.Screen name="ChatbotScreen" component={ChatbotScreen} options={{ headerShown: false }} />
<Stack.Screen
  name="RecycleCentersScreen"
  component={require('../components/screens/RecycleCentersScreen').default}
  options={{ headerShown: false }}
/>
      </Stack.Navigator>
    </NavigationContainer>


  );
};

export default StackNavigator;