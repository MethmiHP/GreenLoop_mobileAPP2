// // components/screens/CenterHomeScreen.js
// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { onAuthStateChanged, signOut } from 'firebase/auth';
// import { doc, getDoc } from 'firebase/firestore';
// import { auth, db } from '../../firebase';

// const BG = '#0b1d12';
// const CARD = '#102a19';
// const SOFT = 'rgba(255,255,255,0.08)';
// const ACCENT = '#92c21a';

// export default function CenterHomeScreen({ navigation }) {
//   const [center, setCenter] = useState(null);

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, async (u) => {
//       if (!u) return setCenter(null);
//       const snap = await getDoc(doc(db, 'recycleCenters', u.uid));
//       setCenter(snap.exists() ? { id: u.uid, ...snap.data() } : null);
//     });
//     return unsub;
//   }, []);

//   const handleLogout = async () => {
//     await signOut(auth);
//     // Auth gate will send you to LoginScreen
//   };

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: BG }}>
//       <View style={styles.header}>
//         <Text style={styles.brand}>GreenLoop — Center</Text>
//         <TouchableOpacity onPress={handleLogout} style={styles.circle}><Text style={styles.icon}>↩️</Text></TouchableOpacity>
//       </View>

//       <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
//         <View style={styles.card}>
//           <Text style={styles.title}>Welcome{center?.name ? `, ${center.name}` : ''}</Text>
//           <Text style={styles.sub}>Manage events, view submissions, and keep your center info up to date.</Text>

//           <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('ManageEvents')}>
//             <Text style={styles.btnTxt}>Manage Events</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={[styles.btn, { marginTop: 10 }]} onPress={() => navigation.navigate('CenterProfile')}>
//             <Text style={styles.btnTxt}>Edit Profile</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   header: {
//     paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', alignItems: 'center',
//     backgroundColor: '#23491633',
//   },
//   brand: {
//     flex: 1, textAlign: 'center', color: '#eaf7de', fontSize: 18, fontWeight: '800',
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },
//   circle: {
//     width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: SOFT,
//   },
//   icon: { color: '#eaf7de', fontWeight: '900' },

//   card: {
//     margin: 16, padding: 16, borderRadius: 18, backgroundColor: CARD,
//     borderWidth: 1, borderColor: SOFT,
//   },
//   title: { color: '#eaf7de', fontWeight: '900', fontSize: 18 },
//   sub: { color: '#cfe6b2', marginTop: 6 },

//   btn: {
//     marginTop: 16, backgroundColor: ACCENT, borderRadius: 12, height: 48,
//     alignItems: 'center', justifyContent: 'center',
//   },
//   btnTxt: { color: '#0b1d12', fontWeight: '900' },
// });

// components/screens/CenterHomeScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Alert,               // <-- added
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';

const BG = '#0b1d12';
const CARD = '#102a19';
const SOFT = 'rgba(255,255,255,0.08)';
const ACCENT = '#92c21a';

export default function CenterHomeScreen({ navigation }) {
  const [center, setCenter] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) return setCenter(null);
      const snap = await getDoc(doc(db, 'recycleCenters', u.uid));
      setCenter(snap.exists() ? { id: u.uid, ...snap.data() } : null);
    });
    return unsub;
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // Explicitly reset to Login so there’s no way back into the app stack
      navigation.reset({
        index: 0,
        routes: [{ name: 'LoginScreen' }],
      });
    } catch (e) {
      Alert.alert('Error', e?.message || 'Failed to log out. Please try again.');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: BG }}>
      <View style={styles.header}>
        <Text style={styles.brand}>GreenLoop — Center</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.circle}>
          <Text style={styles.icon}>↩️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.card}>
          <Text style={styles.title}>Welcome{center?.name ? `, ${center.name}` : ''}</Text>
          <Text style={styles.sub}>
            Manage events, view submissions, and keep your center info up to date.
          </Text>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate('ManageEvents')}
          >
            <Text style={styles.btnTxt}>Manage Events</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, { marginTop: 10 }]}
            onPress={() => navigation.navigate('CenterProfile')}
          >
            <Text style={styles.btnTxt}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#23491633',
  },
  brand: {
    flex: 1,
    textAlign: 'center',
    color: '#eaf7de',
    fontSize: 18,
    fontWeight: '800',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  circle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: SOFT,
  },
  icon: { color: '#eaf7de', fontWeight: '900' },

  card: {
    margin: 16,
    padding: 16,
    borderRadius: 18,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: SOFT,
  },
  title: { color: '#eaf7de', fontWeight: '900', fontSize: 18 },
  sub: { color: '#cfe6b2', marginTop: 6 },

  btn: {
    marginTop: 16,
    backgroundColor: ACCENT,
    borderRadius: 12,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnTxt: { color: '#0b1d12', fontWeight: '900' },
});
