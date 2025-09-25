// firebase.js
import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
// ❌ Do not import getAnalytics in React Native

const firebaseConfig = {
  apiKey: 'AIzaSyCXZdmBPNced8nEci2Nd3pn88Yqy6bt1wU',
  authDomain: 'greenloop-ca521.firebaseapp.com',
  projectId: 'greenloop-ca521',
  storageBucket: 'greenloop-ca521.appspot.com',   // ✅ bucket name
  messagingSenderId: '678126966866',
  appId: '1:678126966866:web:d5392dc9d3b00ded2e278b',
  // measurementId is only for web analytics; safe to omit in RN
};

// Avoid “already exists” during fast refresh
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Persist auth on device (RN way)
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
export const storage = getStorage(app);
