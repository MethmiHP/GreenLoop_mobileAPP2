// // // // components/screens/HomeScreen.js
// // // import React, { useEffect, useState } from 'react';
// // // import { View, Text, StyleSheet, Button } from 'react-native';
// // // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // // import { doc, getDoc } from 'firebase/firestore';
// // // import { auth, db } from '../../firebase'; // adjust path if needed

// // // const HomeScreen = () => {
// // //   const [userInfo, setUserInfo] = useState(null);
// // //   const [profile, setProfile]   = useState(null);

// // //   // 👇 Paste this effect here
// // //   useEffect(() => {
// // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // //       if (u) {
// // //         console.log('✅ Signed in:', u.uid, u.email);
// // //         setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName });

// // //         const snap = await getDoc(doc(db, 'users', u.uid));
// // //         console.log('📄 Profile exists?', snap.exists(), snap.data());
// // //         setProfile(snap.exists() ? snap.data() : null);
// // //       } else {
// // //         console.log('🚪 Signed out');
// // //         setUserInfo(null);
// // //         setProfile(null);
// // //       }
// // //     });
// // //     return unsub;
// // //   }, []);

// // //   return (
// // //     <View style={styles.container}>
// // //       <Text style={styles.title}>Home</Text>

// // //       <Text style={styles.label}>Auth user:</Text>
// // //       <Text style={styles.value}>
// // //         {userInfo ? `${userInfo.email} (${userInfo.uid})` : 'not signed in'}
// // //       </Text>

// // //       <Text style={styles.label}>Profile document:</Text>
// // //       <Text style={styles.value}>
// // //         {profile ? JSON.stringify(profile, null, 2) : 'no profile loaded'}
// // //       </Text>

// // //       <Button title="Sign out" onPress={() => signOut(auth)} />
// // //     </View>
// // //   );
// // // };

// // // export default HomeScreen;

// // // const styles = StyleSheet.create({
// // //   container: { flex: 1, padding: 16, paddingTop: 48, backgroundColor: '#fff' },
// // //   title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
// // //   label: { marginTop: 12, fontWeight: '600' },
// // //   value: { marginTop: 6, color: '#111' },
// // // });

// // // components/screens/HomeScreen.js
// // import React, { useEffect, useState } from 'react';
// // import { View, Text, StyleSheet, Button } from 'react-native';
// // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // import { doc, getDoc } from 'firebase/firestore';
// // import { auth, db } from '../../firebase'; // adjust path if needed

// // const HomeScreen = () => {
// //   const [userInfo, setUserInfo] = useState(null);
// //   const [profile, setProfile]   = useState(null);

// //   useEffect(() => {
// //     const unsub = onAuthStateChanged(auth, async (u) => {
// //       if (!u) {
// //         console.log('🚪 Signed out');
// //         setUserInfo(null);
// //         setProfile(null);
// //         return;
// //       }

// //       console.log('✅ Signed in:', u.uid, u.email);
// //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName });

// //       try {
// //         // 1) Try normal user profile
// //         const userSnap = await getDoc(doc(db, 'users', u.uid));
// //         if (userSnap.exists()) {
// //           console.log('📄 User profile:', userSnap.data());
// //           setProfile({ role: userSnap.data()?.role ?? 'customer', ...userSnap.data() });
// //           return;
// //         }

// //         // 2) Try recycling center profile (Option 2 flow)
// //         const centerSnap = await getDoc(doc(db, 'recycleCenters', u.uid));
// //         if (centerSnap.exists()) {
// //           console.log('🏢 Center profile:', centerSnap.data());
// //           setProfile({ role: 'center', ...centerSnap.data() });
// //           return;
// //         }

// //         console.log('📄 Profile exists? false');
// //         setProfile(null);
// //       } catch (err) {
// //         console.warn('Failed to load profile', err);
// //         setProfile(null);
// //       }
// //     });

// //     return unsub;
// //   }, []);

// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.title}>Home</Text>

// //       <Text style={styles.label}>Auth user:</Text>
// //       <Text style={styles.value}>
// //         {userInfo ? `${userInfo.email} (${userInfo.uid})` : 'not signed in'}
// //       </Text>

// //       <Text style={styles.label}>Profile document:</Text>
// //       <Text style={styles.value}>
// //         {profile ? JSON.stringify(profile, null, 2) : 'no profile loaded'}
// //       </Text>

// //       <Button title="Sign out" onPress={() => signOut(auth)} />
// //     </View>
// //   );
// // };

// // export default HomeScreen;

// // const styles = StyleSheet.create({
// //   container: { flex: 1, padding: 16, paddingTop: 48, backgroundColor: '#fff' },
// //   title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
// //   label: { marginTop: 12, fontWeight: '600' },
// //   value: { marginTop: 6, color: '#111' },
// // });

// // components/screens/HomeScreen.js
// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, Button } from 'react-native';
// import { onAuthStateChanged, signOut } from 'firebase/auth';
// import { doc, getDoc } from 'firebase/firestore';
// import { auth, db } from '../../firebase';

// export default function HomeScreen() {
//   const [userInfo, setUserInfo] = useState(null);
//   const [profile, setProfile]   = useState(null);
//   const [role, setRole]         = useState(null); // 'customer' | 'center' | null

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, async (u) => {
//       if (!u) {
//         console.log('🚪 Signed out');
//         setUserInfo(null);
//         setProfile(null);
//         setRole(null);
//         return;
//       }

//       console.log('✅ Signed in:', u.uid, u.email);
//       setUserInfo({ uid: u.uid, email: u.email });

//       // 1) Try users/{uid}
//       const userSnap = await getDoc(doc(db, 'users', u.uid));
//       if (userSnap.exists()) {
//         console.log('📄 User profile:', userSnap.data());
//         setRole(userSnap.data().role ?? 'customer');
//         setProfile(userSnap.data());
//         return;
//       }

//       // 2) Try recycleCenters/{uid}
//       const centerSnap = await getDoc(doc(db, 'recycleCenters', u.uid));
//       if (centerSnap.exists()) {
//         console.log('🏢 Center profile:', centerSnap.data());
//         setRole('center');
//         setProfile(centerSnap.data());
//         return;
//       }

//       // 3) Nothing found
//       console.log('❓ No profile doc found for this UID');
//       setRole('unknown');
//       setProfile(null);
//     });

//     return unsub;
//   }, []);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Home</Text>

//       <Text style={styles.label}>Auth user:</Text>
//       <Text style={styles.value}>
//         {userInfo ? `${userInfo.email} (${userInfo.uid})` : 'not signed in'}
//       </Text>

//       <Text style={styles.label}>Detected role:</Text>
//       <Text style={styles.value}>{role ?? '—'}</Text>

//       <Text style={styles.label}>Profile document:</Text>
//       <Text style={styles.value}>
//         {profile ? JSON.stringify(profile, null, 2) : 'no profile loaded'}
//       </Text>

//       <Button title="Sign out" onPress={() => signOut(auth)} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, paddingTop: 48, backgroundColor: '#fff' },
//   title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
//   label: { marginTop: 12, fontWeight: '600' },
//   value: { marginTop: 6, color: '#111' },
// });


// // components/screens/HomeScreen.js
// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, Button } from 'react-native';
// import { onAuthStateChanged, signOut } from 'firebase/auth';
// import { doc, getDoc } from 'firebase/firestore';
// import { auth, db } from '../../firebase';

// export default function HomeScreen() {
//   const [userInfo, setUserInfo] = useState(null);
//   const [role, setRole]         = useState(null);    // 'customer' | 'center' | 'unknown' | null
//   const [profile, setProfile]   = useState(null);    // what we display

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, async (u) => {
//       if (!u) {
//         console.log('🚪 Signed out');
//         setUserInfo(null);
//         setRole(null);
//         setProfile(null);
//         return;
//       }

//       console.log('✅ Signed in:', u.uid, u.email);
//       setUserInfo({ uid: u.uid, email: u.email });

//       const userRef   = doc(db, 'users', u.uid);
//       const centerRef = doc(db, 'recycleCenters', u.uid);

//       // Try to read both in parallel (fastest)
//       const [userSnap, centerSnap] = await Promise.all([
//         getDoc(userRef),
//         getDoc(centerRef),
//       ]);

//       if (userSnap.exists()) {
//         const user = userSnap.data();
//         const r = user?.role ?? 'customer';
//         setRole(r);

//         if (r === 'center') {
//           // Prefer the center doc for display if it exists
//           if (centerSnap.exists()) {
//             console.log('🏢 Center profile:', centerSnap.data());
//             setProfile(centerSnap.data());
//           } else {
//             console.log('⚠️ No center doc; falling back to user doc', user);
//             setProfile(user);
//           }
//         } else {
//           console.log('👤 Customer profile:', user);
//           setProfile(user);
//         }
//         return;
//       }

//       // No user doc: maybe this is a console-created center
//       if (centerSnap.exists()) {
//         console.log('🏢 Center-only profile:', centerSnap.data());
//         setRole('center');
//         setProfile(centerSnap.data());
//         return;
//       }

//       console.log('❓ No profile doc found for this UID');
//       setRole('unknown');
//       setProfile(null);
//     });

//     return unsub;
//   }, []);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Home</Text>

//       <Text style={styles.label}>Auth user:</Text>
//       <Text style={styles.value}>
//         {userInfo ? `${userInfo.email} (${userInfo.uid})` : 'not signed in'}
//       </Text>

//       <Text style={styles.label}>Detected role:</Text>
//       <Text style={styles.value}>{role ?? '—'}</Text>

//       <Text style={styles.label}>Profile document:</Text>
//       <Text style={styles.value}>
//         {profile ? JSON.stringify(profile, null, 2) : 'no profile loaded'}
//       </Text>

//       <Button title="Sign out" onPress={() => signOut(auth)} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, paddingTop: 48, backgroundColor: '#fff' },
//   title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
//   label: { marginTop: 12, fontWeight: '600' },
//   value: { marginTop: 6, color: '#111' },
// });


// components/screens/HomeScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';

export default function HomeScreen({ navigation }) {
  const [userInfo, setUserInfo] = useState(null);
  const [role, setRole]         = useState(null);    // 'customer' | 'center' | 'unknown' | null
  const [profile, setProfile]   = useState(null);    // what we display

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) {
        console.log('🚪 Signed out');
        setUserInfo(null);
        setRole(null);
        setProfile(null);
        return;
      }

      console.log('✅ Signed in:', u.uid, u.email);
      setUserInfo({ uid: u.uid, email: u.email });

      const userRef   = doc(db, 'users', u.uid);
      const centerRef = doc(db, 'recycleCenters', u.uid);

      const [userSnap, centerSnap] = await Promise.all([
        getDoc(userRef),
        getDoc(centerRef),
      ]);

      if (userSnap.exists()) {
        const user = userSnap.data();
        const r = user?.role ?? 'customer';
        setRole(r);

        if (r === 'center') {
          if (centerSnap.exists()) {
            console.log('🏢 Center profile:', centerSnap.data());
            setProfile(centerSnap.data());
          } else {
            console.log('⚠️ No center doc; falling back to user doc', user);
            setProfile(user);
          }
        } else {
          console.log('👤 Customer profile:', user);
          setProfile(user);
        }
        return;
      }

      if (centerSnap.exists()) {
        console.log('🏢 Center-only profile:', centerSnap.data());
        setRole('center');
        setProfile(centerSnap.data());
        return;
      }

      console.log('❓ No profile doc found for this UID');
      setRole('unknown');
      setProfile(null);
    });

    return unsub;
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>

      <Text style={styles.label}>Auth user:</Text>
      <Text style={styles.value}>
        {userInfo ? `${userInfo.email} (${userInfo.uid})` : 'not signed in'}
      </Text>

      <Text style={styles.label}>Detected role:</Text>
      <Text style={styles.value}>{role ?? '—'}</Text>

      <Text style={styles.label}>Profile document:</Text>
      <Text style={styles.value}>
        {profile ? JSON.stringify(profile, null, 2) : 'no profile loaded'}
      </Text>

      {/* ➜ New button to open your Recycle Form */}
      <View style={{ marginTop: 20 }}>
        <Button
          title="Open Recycle Form"
          onPress={() => navigation.navigate('RecycleFormScreen')}
        />
      </View>

      <View style={{ marginTop: 12 }}>
        <Button title="Sign out" onPress={() => signOut(auth)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 48, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  label: { marginTop: 12, fontWeight: '600' },
  value: { marginTop: 6, color: '#111' },
});
