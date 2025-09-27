// navigation/AuthGate.js
import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { View, ActivityIndicator } from 'react-native';
import { auth, db } from '../firebase';
import TabNavigator from './TabNavigator';        // your customer tabs
import CenterTabs from './CenterTabs';            // make a simple tabs for centers
import StackNavigator from './StackNavigator';    // onboarding/login stack

export default function AuthGate() {
  const [state, setState] = useState({ loading: true, user: null, role: null });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async u => {
      if (!u) return setState({ loading: false, user: null, role: null });
      const snap = await getDoc(doc(db, 'users', u.uid));
      setState({ loading: false, user: u, role: snap.exists() ? snap.data().role : 'customer' });
    });
    return unsub;
  }, []);

  if (state.loading) {
    return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}><ActivityIndicator/></View>;
  }

  if (!state.user) return <StackNavigator />;                   // not logged in ⇒ onboarding/login
  return state.role === 'center' ? <CenterTabs /> : <TabNavigator />; // role-based tabs
}
