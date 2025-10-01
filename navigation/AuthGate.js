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
      
      // role lookup → prefer recycleCenters doc, else users.role, default 'customer'
      let role = 'customer';
      try {
        const centerSnap = await getDoc(doc(db, 'recycleCenters', u.uid));
        if (centerSnap.exists()) {
          role = 'center';
        } else {
          const userSnap = await getDoc(doc(db, 'users', u.uid));
          if (userSnap.exists()) role = userSnap.data()?.role || 'customer';
        }
      } catch (e) {
        // if role lookup fails, keep default 'customer'
      }
      
      setState({ loading: false, user: u, role: role });
    });
    return unsub;
  }, []);

  if (state.loading) {
    return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}><ActivityIndicator/></View>;
  }

  if (!state.user) return <StackNavigator />;                   // not logged in ⇒ onboarding/login
  return state.role === 'center' ? <CenterTabs /> : <TabNavigator />; // role-based tabs
}


