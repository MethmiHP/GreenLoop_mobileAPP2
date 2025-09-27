// firebase.js
import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
// Do NOT import analytics in React Native
import { getFunctions } from 'firebase/functions';

const firebaseConfig = {
  apiKey: 'AIzaSyCXZdmBPNced8nEci2Nd3pn88Yqy6bt1wU',
  authDomain: 'greenloop-ca521.firebaseapp.com',
  projectId: 'greenloop-ca521',
  storageBucket: 'greenloop-ca521.appspot.com',
  messagingSenderId: '678126966866',
  appId: '1:678126966866:web:d5392dc9d3b00ded2e278b',
};

// Create (or reuse) the app FIRST
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Then export your singletons
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const db        = getFirestore(app);
export const storage   = getStorage(app);
export const functions = getFunctions(app, 'asia-south1'); // same region as Firestore
