// // // import React, { useState, useEffect } from 'react';
// // // import { createStackNavigator } from '@react-navigation/stack';
// // // import { NavigationContainer } from '@react-navigation/native';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';

// // // // Import screens
// // // import LaunchScreen from '../components/screens/LaunchScreen';
// // // import LaunchIntroScreen from '../components/screens/LaunchIntroScreen';
// // // import Onboarding1 from '../components/screens/Onboarding1';
// // // import Onboarding2 from '../components/screens/Onboarding2';
// // // import Onboarding3 from '../components/screens/Onboarding3';
// // // import LoginScreen from '../components/screens/LoginScreen';
// // // import SignupScreen from '../components/screens/SignupScreen';
// // // import HomeScreen from '../components/screens/HomeScreen';
// // // import TabNavigator from './TabNavigator';
// // // import RecycleFormScreen from '../components/screens/RecycleFormScreen';
// // // import SubmissionSummaryScreen from '../components/screens/SubmissionSummaryScreen';
// // // import CentersListScreen from '../components/screens/CentersListScreen';
// // // import ChatbotScreen from '../components/screens/ChatbotScreen';
// // // import RecycleCentersScreen from '../components/screens/RecycleCentersScreen';

// // // const Stack = createStackNavigator();

// // // const StackNavigator = () => {
// // //   // For development - always show onboarding
// // //   const [initialRoute, setInitialRoute] = useState('LaunchScreen');
  
// // //   // Uncomment the following useEffect if you want production behavior
// // //   // where onboarding only shows on first install
// // //   /*
// // //   useEffect(() => {
// // //     const checkOnboardingStatus = async () => {
// // //       try {
// // //         const hasCompletedOnboarding = await AsyncStorage.getItem('hasCompletedOnboarding');
// // //         if (hasCompletedOnboarding === 'true') {
// // //           setInitialRoute('MainTabs');
// // //         } else {
// // //           setInitialRoute('LaunchScreen');
// // //         }
// // //       } catch (error) {
// // //         console.log('Error checking onboarding status:', error);
// // //         setInitialRoute('LaunchScreen'); // Default to onboarding on error
// // //       }
// // //     };
    
// // //     checkOnboardingStatus();
// // //   }, []);
// // //   */

// // //   return (
// // //     <NavigationContainer>
// // //       <Stack.Navigator 
// // //         initialRouteName={initialRoute} // Changed from "MainTabs" to show onboarding
// // //         screenOptions={{
// // //           headerShown: false,
// // //           gestureEnabled: false,
// // //         }}
// // //       >
// // //         <Stack.Screen name="LaunchScreen" component={LaunchScreen} />
// // //         <Stack.Screen name="LaunchIntroScreen" component={LaunchIntroScreen} />
// // //         <Stack.Screen name="Onboarding1" component={Onboarding1} />
// // //         <Stack.Screen name="Onboarding2" component={Onboarding2} />
// // //         <Stack.Screen name="Onboarding3" component={Onboarding3} />
// // //         <Stack.Screen name="LoginScreen" component={LoginScreen} />
// // //         <Stack.Screen name="SignupScreen" component={SignupScreen} />
// // //         <Stack.Screen name="HomeScreen" component={HomeScreen} />
// // //         <Stack.Screen name="MainTabs" component={TabNavigator} />
// // //         <Stack.Screen name="RecycleFormScreen" component={RecycleFormScreen} options={{ headerShown: false }} // or your desired options
// // // />
// // // <Stack.Screen name="SubmissionSummaryScreen" component={SubmissionSummaryScreen} options={{ headerShown: false }} />
// // // <Stack.Screen name="CentersListScreen" component={CentersListScreen} />
// // // <Stack.Screen name="ChatbotScreen" component={ChatbotScreen} options={{ headerShown: false }} />
// // // <Stack.Screen name="RecycleCentersScreen" component={require('../components/screens/RecycleCentersScreen').default} options={{ headerShown: false }}
// // // />
// // //       </Stack.Navigator>
// // //     </NavigationContainer>
// // //   );
// // // };

// // // export default StackNavigator;

// // // navigation/StackNavigator.js
// // import React, { useEffect, useState } from 'react';
// // import { ActivityIndicator, View } from 'react-native';
// // import { NavigationContainer } from '@react-navigation/native';
// // import { createStackNavigator } from '@react-navigation/stack';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { onAuthStateChanged } from 'firebase/auth';
// // import { doc, getDoc } from 'firebase/firestore';

// // // Firebase
// // import { auth, db } from '../firebase';

// // // Launch / onboarding / auth
// // import LaunchScreen from '../components/screens/LaunchScreen';
// // import LaunchIntroScreen from '../components/screens/LaunchIntroScreen';
// // import Onboarding1 from '../components/screens/Onboarding1';
// // import Onboarding2 from '../components/screens/Onboarding2';
// // import Onboarding3 from '../components/screens/Onboarding3';
// // import LoginScreen from '../components/screens/LoginScreen';
// // import SignupScreen from '../components/screens/SignupScreen';

// // // App (shared)
// // import HomeScreen from '../components/screens/HomeScreen';
// // import TabNavigator from './TabNavigator';               // customer tabs (MainTabs)
// // import CenterTabs from './CenterTabs';                   // recycle-center tabs
// // import RecycleFormScreen from '../components/screens/RecycleFormScreen';
// // import SubmissionSummaryScreen from '../components/screens/SubmissionSummaryScreen';
// // import CentersListScreen from '../components/screens/CentersListScreen';
// // import ChatbotScreen from '../components/screens/ChatbotScreen';
// // import RecycleCentersScreen from '../components/screens/RecycleCentersScreen';

// // const Stack = createStackNavigator();
// // const ONBOARD_FLAG = 'hasCompletedOnboarding';

// // function Loading() {
// //   return (
// //     <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
// //       <ActivityIndicator size="large" />
// //     </View>
// //   );
// // }

// // /* -----------------------------
// //    Auth / Onboarding stack
// // ------------------------------*/
// // function AuthFlow({ initialRouteName = 'LaunchScreen' }) {
// //   return (
// //     <Stack.Navigator
// //       initialRouteName={initialRouteName}
// //       screenOptions={{ headerShown: false, gestureEnabled: false }}
// //     >
// //       <Stack.Screen name="LaunchScreen" component={LaunchScreen} />
// //       <Stack.Screen name="LaunchIntroScreen" component={LaunchIntroScreen} />
// //       <Stack.Screen name="Onboarding1" component={Onboarding1} />
// //       <Stack.Screen name="Onboarding2" component={Onboarding2} />
// //       <Stack.Screen name="Onboarding3" component={Onboarding3} />
// //       <Stack.Screen name="LoginScreen" component={LoginScreen} />
// //       <Stack.Screen name="SignupScreen" component={SignupScreen} />
// //     </Stack.Navigator>
// //   );
// // }

// // /* -----------------------------
// //    Customer app stack
// // ------------------------------*/
// // function CustomerApp() {
// //   return (
// //     <Stack.Navigator screenOptions={{ headerShown: false }}>
// //       {/* keep "MainTabs" name to match your existing nav calls */}
// //       <Stack.Screen name="MainTabs" component={TabNavigator} />

// //       {/* shared screens */}
// //       <Stack.Screen name="HomeScreen" component={HomeScreen} />
// //       <Stack.Screen
// //         name="RecycleFormScreen"
// //         component={RecycleFormScreen}
// //         options={{ headerShown: false }}
// //       />
// //       <Stack.Screen
// //         name="SubmissionSummaryScreen"
// //         component={SubmissionSummaryScreen}
// //         options={{ headerShown: false }}
// //       />
// //       <Stack.Screen name="CentersListScreen" component={CentersListScreen} />
// //       <Stack.Screen
// //         name="ChatbotScreen"
// //         component={ChatbotScreen}
// //         options={{ headerShown: false }}
// //       />
// //       <Stack.Screen
// //         name="RecycleCentersScreen"
// //         component={RecycleCentersScreen}
// //         options={{ headerShown: false }}
// //       />
// //     </Stack.Navigator>
// //   );
// // }

// // /* -----------------------------
// //    Recycle-center app stack
// // ------------------------------*/
// // function CenterApp() {
// //   return (
// //     <Stack.Navigator screenOptions={{ headerShown: false }}>
// //       <Stack.Screen name="CenterTabs" component={CenterTabs} />

// //       {/* shared flows still available */}
// //       <Stack.Screen name="HomeScreen" component={HomeScreen} />
// //       <Stack.Screen
// //         name="RecycleFormScreen"
// //         component={RecycleFormScreen}
// //         options={{ headerShown: false }}
// //       />
// //       <Stack.Screen
// //         name="SubmissionSummaryScreen"
// //         component={SubmissionSummaryScreen}
// //         options={{ headerShown: false }}
// //       />
// //       <Stack.Screen name="CentersListScreen" component={CentersListScreen} />
// //       <Stack.Screen
// //         name="ChatbotScreen"
// //         component={ChatbotScreen}
// //         options={{ headerShown: false }}
// //       />
// //       <Stack.Screen
// //         name="RecycleCentersScreen"
// //         component={RecycleCentersScreen}
// //         options={{ headerShown: false }}
// //       />
// //     </Stack.Navigator>
// //   );
// // }

// // /* -----------------------------
// //    Root (role-based) navigator
// // ------------------------------*/
// // export default function StackNavigator() {
// //   // Whether we’ve already completed onboarding in a previous session
// //   const [onboardDone, setOnboardDone] = useState(false);
// //   const [bootLoading, setBootLoading] = useState(true);

// //   // Current auth + role
// //   const [session, setSession] = useState({ loading: true, user: null, role: null });

// //   // Read persisted onboarding flag on boot
// //   useEffect(() => {
// //     let mounted = true;
// //     (async () => {
// //       try {
// //         const seen = await AsyncStorage.getItem(ONBOARD_FLAG);
// //         if (mounted) setOnboardDone(seen === 'true');
// //       } finally {
// //         if (mounted) setBootLoading(false);
// //       }
// //     })();
// //     return () => { mounted = false; };
// //   }, []);

// //   // Listen to Firebase auth & resolve role
// //   useEffect(() => {
// //     const unsub = onAuthStateChanged(auth, async (u) => {
// //       if (!u) {
// //         // user signed out → show AuthFlow; if onboarding was ever done, start at Login
// //         setSession({ loading: false, user: null, role: null });
// //         return;
// //       }

// //       // First successful sign-in → mark onboarding as completed so next sign-out goes to Login
// //       try {
// //         if (!onboardDone) {
// //           await AsyncStorage.setItem(ONBOARD_FLAG, 'true');
// //           setOnboardDone(true);
// //         }
// //       } catch {}

// //       // resolve role: prefer recycleCenters doc; otherwise users.role or 'customer'
// //       let role = 'customer';
// //       try {
// //         const centerSnap = await getDoc(doc(db, 'recycleCenters', u.uid));
// //         if (centerSnap.exists()) {
// //           role = 'center';
// //         } else {
// //           const userSnap = await getDoc(doc(db, 'users', u.uid));
// //           if (userSnap.exists()) role = userSnap.data()?.role || 'customer';
// //         }
// //       } catch {}

// //       setSession({ loading: false, user: u, role });
// //     });
// //     return unsub;
// //   }, [onboardDone]);

// //   if (bootLoading || session.loading) return <Loading />;

// //   return (
// //     <NavigationContainer>
// //       {session.user
// //         ? (session.role === 'center' ? <CenterApp /> : <CustomerApp />)
// //         : <AuthFlow initialRouteName={onboardDone ? 'LoginScreen' : 'LaunchScreen'} />
// //       }
// //     </NavigationContainer>
// //   );
// // }

// // navigation/StackNavigator.js
// import React, { useEffect, useState } from 'react';
// import { ActivityIndicator, View } from 'react-native';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { onAuthStateChanged } from 'firebase/auth';
// import { doc, getDoc } from 'firebase/firestore';

// // Firebase
// import { auth, db } from '../firebase';

// // Launch / onboarding / auth
// import LaunchScreen from '../components/screens/LaunchScreen';
// import LaunchIntroScreen from '../components/screens/LaunchIntroScreen';
// import Onboarding1 from '../components/screens/Onboarding1';
// import Onboarding2 from '../components/screens/Onboarding2';
// import Onboarding3 from '../components/screens/Onboarding3';
// import LoginScreen from '../components/screens/LoginScreen';
// import SignupScreen from '../components/screens/SignupScreen';

// // App (shared)
// import HomeScreen from '../components/screens/HomeScreen';
// import TabNavigator from './TabNavigator';               // customer tabs (MainTabs)
// import CenterTabs from './CenterTabs';                   // recycle-center tabs
// import RecycleFormScreen from '../components/screens/RecycleFormScreen';
// import SubmissionSummaryScreen from '../components/screens/SubmissionSummaryScreen';
// import CentersListScreen from '../components/screens/CentersListScreen';
// import ChatbotScreen from '../components/screens/ChatbotScreen';
// import RecycleCentersScreen from '../components/screens/RecycleCentersScreen';

// const Stack = createStackNavigator();

// function Loading() {
//   return (
//     <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
//       <ActivityIndicator size="large" />
//     </View>
//   );
// }

// /* -------- Auth / Onboarding flow -------- */
// function AuthFlow() {
//   return (
//     <Stack.Navigator
//       initialRouteName="LaunchScreen"
//       screenOptions={{ headerShown: false, gestureEnabled: false }}
//     >
//       <Stack.Screen name="LaunchScreen" component={LaunchScreen} />
//       <Stack.Screen name="LaunchIntroScreen" component={LaunchIntroScreen} />
//       <Stack.Screen name="Onboarding1" component={Onboarding1} />
//       <Stack.Screen name="Onboarding2" component={Onboarding2} />
//       <Stack.Screen name="Onboarding3" component={Onboarding3} />
//       <Stack.Screen name="LoginScreen" component={LoginScreen} />
//       <Stack.Screen name="SignupScreen" component={SignupScreen} />
//     </Stack.Navigator>
//   );
// }

// /* -------- Customer app -------- */
// function CustomerApp() {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="MainTabs" component={TabNavigator} />
//       <Stack.Screen name="HomeScreen" component={HomeScreen} />
//       <Stack.Screen name="RecycleFormScreen" component={RecycleFormScreen} />
//       <Stack.Screen name="SubmissionSummaryScreen" component={SubmissionSummaryScreen} />
//       <Stack.Screen name="CentersListScreen" component={CentersListScreen} />
//       <Stack.Screen name="ChatbotScreen" component={ChatbotScreen} />
//       <Stack.Screen name="RecycleCentersScreen" component={RecycleCentersScreen} />
//     </Stack.Navigator>
//   );
// }

// /* -------- Recycle-center app -------- */
// function CenterApp() {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="CenterTabs" component={CenterTabs} />
//       <Stack.Screen name="HomeScreen" component={HomeScreen} />
//       <Stack.Screen name="RecycleFormScreen" component={RecycleFormScreen} />
//       <Stack.Screen name="SubmissionSummaryScreen" component={SubmissionSummaryScreen} />
//       <Stack.Screen name="CentersListScreen" component={CentersListScreen} />
//       <Stack.Screen name="ChatbotScreen" component={ChatbotScreen} />
//       <Stack.Screen name="RecycleCentersScreen" component={RecycleCentersScreen} />
//     </Stack.Navigator>
//   );
// }

// /* -------- Root with role-based switch -------- */
// export default function StackNavigator() {
//   const [session, setSession] = useState({ loading: true, user: null, role: null });

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, async (u) => {
//       if (!u) {
//         setSession({ loading: false, user: null, role: null });
//         return;
//       }
//       let role = 'customer';
//       try {
//         const centerSnap = await getDoc(doc(db, 'recycleCenters', u.uid));
//         if (centerSnap.exists()) {
//           role = 'center';
//         } else {
//           const userSnap = await getDoc(doc(db, 'users', u.uid));
//           if (userSnap.exists()) role = userSnap.data()?.role || 'customer';
//         }
//       } catch {}
//       setSession({ loading: false, user: u, role });
//     });
//     return unsub;
//   }, []);

//   if (session.loading) return <Loading />;

//   return (
//     <NavigationContainer>
//       {session.user
//         ? (session.role === 'center' ? <CenterApp /> : <CustomerApp />)
//         : <AuthFlow />
//       }
//     </NavigationContainer>
//   );
// }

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
