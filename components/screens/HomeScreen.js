// // // // // // // components/screens/HomeScreen.js
// // // // // // import React, { useEffect, useState } from 'react';
// // // // // // import { View, Text, StyleSheet, Button } from 'react-native';
// // // // // // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // // // // // import { doc, getDoc } from 'firebase/firestore';
// // // // // // import { auth, db } from '../../firebase'; // adjust path if needed

// // // // // // const HomeScreen = () => {
// // // // // //   const [userInfo, setUserInfo] = useState(null);
// // // // // //   const [profile, setProfile]   = useState(null);

// // // // // //   // 👇 Paste this effect here
// // // // // //   useEffect(() => {
// // // // // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // // // // //       if (u) {
// // // // // //         console.log('✅ Signed in:', u.uid, u.email);
// // // // // //         setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName });

// // // // // //         const snap = await getDoc(doc(db, 'users', u.uid));
// // // // // //         console.log('📄 Profile exists?', snap.exists(), snap.data());
// // // // // //         setProfile(snap.exists() ? snap.data() : null);
// // // // // //       } else {
// // // // // //         console.log('🚪 Signed out');
// // // // // //         setUserInfo(null);
// // // // // //         setProfile(null);
// // // // // //       }
// // // // // //     });
// // // // // //     return unsub;
// // // // // //   }, []);

// // // // // //   return (
// // // // // //     <View style={styles.container}>
// // // // // //       <Text style={styles.title}>Home</Text>

// // // // // //       <Text style={styles.label}>Auth user:</Text>
// // // // // //       <Text style={styles.value}>
// // // // // //         {userInfo ? `${userInfo.email} (${userInfo.uid})` : 'not signed in'}
// // // // // //       </Text>

// // // // // //       <Text style={styles.label}>Profile document:</Text>
// // // // // //       <Text style={styles.value}>
// // // // // //         {profile ? JSON.stringify(profile, null, 2) : 'no profile loaded'}
// // // // // //       </Text>

// // // // // //       <Button title="Sign out" onPress={() => signOut(auth)} />
// // // // // //     </View>
// // // // // //   );
// // // // // // };

// // // // // // export default HomeScreen;

// // // // // // const styles = StyleSheet.create({
// // // // // //   container: { flex: 1, padding: 16, paddingTop: 48, backgroundColor: '#fff' },
// // // // // //   title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
// // // // // //   label: { marginTop: 12, fontWeight: '600' },
// // // // // //   value: { marginTop: 6, color: '#111' },
// // // // // // });

// // // // // // components/screens/HomeScreen.js
// // // // // import React, { useEffect, useState } from 'react';
// // // // // import { View, Text, StyleSheet, Button } from 'react-native';
// // // // // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // // // // import { doc, getDoc } from 'firebase/firestore';
// // // // // import { auth, db } from '../../firebase'; // adjust path if needed

// // // // // const HomeScreen = () => {
// // // // //   const [userInfo, setUserInfo] = useState(null);
// // // // //   const [profile, setProfile]   = useState(null);

// // // // //   useEffect(() => {
// // // // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // // // //       if (!u) {
// // // // //         console.log('🚪 Signed out');
// // // // //         setUserInfo(null);
// // // // //         setProfile(null);
// // // // //         return;
// // // // //       }

// // // // //       console.log('✅ Signed in:', u.uid, u.email);
// // // // //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName });

// // // // //       try {
// // // // //         // 1) Try normal user profile
// // // // //         const userSnap = await getDoc(doc(db, 'users', u.uid));
// // // // //         if (userSnap.exists()) {
// // // // //           console.log('📄 User profile:', userSnap.data());
// // // // //           setProfile({ role: userSnap.data()?.role ?? 'customer', ...userSnap.data() });
// // // // //           return;
// // // // //         }

// // // // //         // 2) Try recycling center profile (Option 2 flow)
// // // // //         const centerSnap = await getDoc(doc(db, 'recycleCenters', u.uid));
// // // // //         if (centerSnap.exists()) {
// // // // //           console.log('🏢 Center profile:', centerSnap.data());
// // // // //           setProfile({ role: 'center', ...centerSnap.data() });
// // // // //           return;
// // // // //         }

// // // // //         console.log('📄 Profile exists? false');
// // // // //         setProfile(null);
// // // // //       } catch (err) {
// // // // //         console.warn('Failed to load profile', err);
// // // // //         setProfile(null);
// // // // //       }
// // // // //     });

// // // // //     return unsub;
// // // // //   }, []);

// // // // //   return (
// // // // //     <View style={styles.container}>
// // // // //       <Text style={styles.title}>Home</Text>

// // // // //       <Text style={styles.label}>Auth user:</Text>
// // // // //       <Text style={styles.value}>
// // // // //         {userInfo ? `${userInfo.email} (${userInfo.uid})` : 'not signed in'}
// // // // //       </Text>

// // // // //       <Text style={styles.label}>Profile document:</Text>
// // // // //       <Text style={styles.value}>
// // // // //         {profile ? JSON.stringify(profile, null, 2) : 'no profile loaded'}
// // // // //       </Text>

// // // // //       <Button title="Sign out" onPress={() => signOut(auth)} />
// // // // //     </View>
// // // // //   );
// // // // // };

// // // // // export default HomeScreen;

// // // // // const styles = StyleSheet.create({
// // // // //   container: { flex: 1, padding: 16, paddingTop: 48, backgroundColor: '#fff' },
// // // // //   title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
// // // // //   label: { marginTop: 12, fontWeight: '600' },
// // // // //   value: { marginTop: 6, color: '#111' },
// // // // // });

// // // // // components/screens/HomeScreen.js
// // // // import React, { useEffect, useState } from 'react';
// // // // import { View, Text, StyleSheet, Button } from 'react-native';
// // // // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // // // import { doc, getDoc } from 'firebase/firestore';
// // // // import { auth, db } from '../../firebase';

// // // // export default function HomeScreen() {
// // // //   const [userInfo, setUserInfo] = useState(null);
// // // //   const [profile, setProfile]   = useState(null);
// // // //   const [role, setRole]         = useState(null); // 'customer' | 'center' | null

// // // //   useEffect(() => {
// // // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // // //       if (!u) {
// // // //         console.log('🚪 Signed out');
// // // //         setUserInfo(null);
// // // //         setProfile(null);
// // // //         setRole(null);
// // // //         return;
// // // //       }

// // // //       console.log('✅ Signed in:', u.uid, u.email);
// // // //       setUserInfo({ uid: u.uid, email: u.email });

// // // //       // 1) Try users/{uid}
// // // //       const userSnap = await getDoc(doc(db, 'users', u.uid));
// // // //       if (userSnap.exists()) {
// // // //         console.log('📄 User profile:', userSnap.data());
// // // //         setRole(userSnap.data().role ?? 'customer');
// // // //         setProfile(userSnap.data());
// // // //         return;
// // // //       }

// // // //       // 2) Try recycleCenters/{uid}
// // // //       const centerSnap = await getDoc(doc(db, 'recycleCenters', u.uid));
// // // //       if (centerSnap.exists()) {
// // // //         console.log('🏢 Center profile:', centerSnap.data());
// // // //         setRole('center');
// // // //         setProfile(centerSnap.data());
// // // //         return;
// // // //       }

// // // //       // 3) Nothing found
// // // //       console.log('❓ No profile doc found for this UID');
// // // //       setRole('unknown');
// // // //       setProfile(null);
// // // //     });

// // // //     return unsub;
// // // //   }, []);

// // // //   return (
// // // //     <View style={styles.container}>
// // // //       <Text style={styles.title}>Home</Text>

// // // //       <Text style={styles.label}>Auth user:</Text>
// // // //       <Text style={styles.value}>
// // // //         {userInfo ? `${userInfo.email} (${userInfo.uid})` : 'not signed in'}
// // // //       </Text>

// // // //       <Text style={styles.label}>Detected role:</Text>
// // // //       <Text style={styles.value}>{role ?? '—'}</Text>

// // // //       <Text style={styles.label}>Profile document:</Text>
// // // //       <Text style={styles.value}>
// // // //         {profile ? JSON.stringify(profile, null, 2) : 'no profile loaded'}
// // // //       </Text>

// // // //       <Button title="Sign out" onPress={() => signOut(auth)} />
// // // //     </View>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   container: { flex: 1, padding: 16, paddingTop: 48, backgroundColor: '#fff' },
// // // //   title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
// // // //   label: { marginTop: 12, fontWeight: '600' },
// // // //   value: { marginTop: 6, color: '#111' },
// // // // });


// // // // // components/screens/HomeScreen.js
// // // // import React, { useEffect, useState } from 'react';
// // // // import { View, Text, StyleSheet, Button } from 'react-native';
// // // // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // // // import { doc, getDoc } from 'firebase/firestore';
// // // // import { auth, db } from '../../firebase';

// // // // export default function HomeScreen() {
// // // //   const [userInfo, setUserInfo] = useState(null);
// // // //   const [role, setRole]         = useState(null);    // 'customer' | 'center' | 'unknown' | null
// // // //   const [profile, setProfile]   = useState(null);    // what we display

// // // //   useEffect(() => {
// // // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // // //       if (!u) {
// // // //         console.log('🚪 Signed out');
// // // //         setUserInfo(null);
// // // //         setRole(null);
// // // //         setProfile(null);
// // // //         return;
// // // //       }

// // // //       console.log('✅ Signed in:', u.uid, u.email);
// // // //       setUserInfo({ uid: u.uid, email: u.email });

// // // //       const userRef   = doc(db, 'users', u.uid);
// // // //       const centerRef = doc(db, 'recycleCenters', u.uid);

// // // //       // Try to read both in parallel (fastest)
// // // //       const [userSnap, centerSnap] = await Promise.all([
// // // //         getDoc(userRef),
// // // //         getDoc(centerRef),
// // // //       ]);

// // // //       if (userSnap.exists()) {
// // // //         const user = userSnap.data();
// // // //         const r = user?.role ?? 'customer';
// // // //         setRole(r);

// // // //         if (r === 'center') {
// // // //           // Prefer the center doc for display if it exists
// // // //           if (centerSnap.exists()) {
// // // //             console.log('🏢 Center profile:', centerSnap.data());
// // // //             setProfile(centerSnap.data());
// // // //           } else {
// // // //             console.log('⚠️ No center doc; falling back to user doc', user);
// // // //             setProfile(user);
// // // //           }
// // // //         } else {
// // // //           console.log('👤 Customer profile:', user);
// // // //           setProfile(user);
// // // //         }
// // // //         return;
// // // //       }

// // // //       // No user doc: maybe this is a console-created center
// // // //       if (centerSnap.exists()) {
// // // //         console.log('🏢 Center-only profile:', centerSnap.data());
// // // //         setRole('center');
// // // //         setProfile(centerSnap.data());
// // // //         return;
// // // //       }

// // // //       console.log('❓ No profile doc found for this UID');
// // // //       setRole('unknown');
// // // //       setProfile(null);
// // // //     });

// // // //     return unsub;
// // // //   }, []);

// // // //   return (
// // // //     <View style={styles.container}>
// // // //       <Text style={styles.title}>Home</Text>

// // // //       <Text style={styles.label}>Auth user:</Text>
// // // //       <Text style={styles.value}>
// // // //         {userInfo ? `${userInfo.email} (${userInfo.uid})` : 'not signed in'}
// // // //       </Text>

// // // //       <Text style={styles.label}>Detected role:</Text>
// // // //       <Text style={styles.value}>{role ?? '—'}</Text>

// // // //       <Text style={styles.label}>Profile document:</Text>
// // // //       <Text style={styles.value}>
// // // //         {profile ? JSON.stringify(profile, null, 2) : 'no profile loaded'}
// // // //       </Text>

// // // //       <Button title="Sign out" onPress={() => signOut(auth)} />
// // // //     </View>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   container: { flex: 1, padding: 16, paddingTop: 48, backgroundColor: '#fff' },
// // // //   title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
// // // //   label: { marginTop: 12, fontWeight: '600' },
// // // //   value: { marginTop: 6, color: '#111' },
// // // // });


// // // // components/screens/HomeScreen.js
// // // import React, { useEffect, useState } from 'react';
// // // import { View, Text, StyleSheet, Button } from 'react-native';
// // // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // // import { doc, getDoc } from 'firebase/firestore';
// // // import { auth, db } from '../../firebase';

// // // export default function HomeScreen({ navigation }) {
// // //   const [userInfo, setUserInfo] = useState(null);
// // //   const [role, setRole]         = useState(null);    // 'customer' | 'center' | 'unknown' | null
// // //   const [profile, setProfile]   = useState(null);    // what we display

// // //   useEffect(() => {
// // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // //       if (!u) {
// // //         console.log('🚪 Signed out');
// // //         setUserInfo(null);
// // //         setRole(null);
// // //         setProfile(null);
// // //         return;
// // //       }

// // //       console.log('✅ Signed in:', u.uid, u.email);
// // //       setUserInfo({ uid: u.uid, email: u.email });

// // //       const userRef   = doc(db, 'users', u.uid);
// // //       const centerRef = doc(db, 'recycleCenters', u.uid);

// // //       const [userSnap, centerSnap] = await Promise.all([
// // //         getDoc(userRef),
// // //         getDoc(centerRef),
// // //       ]);

// // //       if (userSnap.exists()) {
// // //         const user = userSnap.data();
// // //         const r = user?.role ?? 'customer';
// // //         setRole(r);

// // //         if (r === 'center') {
// // //           if (centerSnap.exists()) {
// // //             console.log('🏢 Center profile:', centerSnap.data());
// // //             setProfile(centerSnap.data());
// // //           } else {
// // //             console.log('⚠️ No center doc; falling back to user doc', user);
// // //             setProfile(user);
// // //           }
// // //         } else {
// // //           console.log('👤 Customer profile:', user);
// // //           setProfile(user);
// // //         }
// // //         return;
// // //       }

// // //       if (centerSnap.exists()) {
// // //         console.log('🏢 Center-only profile:', centerSnap.data());
// // //         setRole('center');
// // //         setProfile(centerSnap.data());
// // //         return;
// // //       }

// // //       console.log('❓ No profile doc found for this UID');
// // //       setRole('unknown');
// // //       setProfile(null);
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

// // //       <Text style={styles.label}>Detected role:</Text>
// // //       <Text style={styles.value}>{role ?? '—'}</Text>

// // //       <Text style={styles.label}>Profile document:</Text>
// // //       <Text style={styles.value}>
// // //         {profile ? JSON.stringify(profile, null, 2) : 'no profile loaded'}
// // //       </Text>

// // //       {/* ➜ New button to open your Recycle Form */}
// // //       <View style={{ marginTop: 20 }}>
// // //         <Button
// // //           title="Open Recycle Form"
// // //           onPress={() => navigation.navigate('RecycleFormScreen')}
// // //         />
// // //       </View>

// // //       <View style={{ marginTop: 12 }}>
// // //         <Button title="Sign out" onPress={() => signOut(auth)} />
// // //       </View>
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container: { flex: 1, padding: 16, paddingTop: 48, backgroundColor: '#fff' },
// // //   title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
// // //   label: { marginTop: 12, fontWeight: '600' },
// // //   value: { marginTop: 6, color: '#111' },
// // // });


// // // components/screens/HomeScreen.js
// // import React, { useEffect, useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   TouchableOpacity,
// //   Dimensions,
// //   StatusBar,
// //   ScrollView,
// //   Platform,
// //   Alert,
// // } from 'react-native';
// // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // import { doc, getDoc } from 'firebase/firestore';
// // import { auth, db } from '../../firebase';

// // const { width } = Dimensions.get('window');

// // const BG = '#0b1d12';
// // const CARD = '#102a19';
// // const SOFT = 'rgba(255,255,255,0.08)';
// // const ACCENT = '#92c21a';
// // const TEXT_SUB = '#a7bfae';

// // export default function HomeScreen({ navigation }) {
// //   const [userInfo, setUserInfo] = useState(null);
// //   const [role, setRole] = useState(null);      // 'customer' | 'center' | 'unknown' | null
// //   const [profile, setProfile] = useState(null); // profile doc
// //   const [menuOpen, setMenuOpen] = useState(false);

// //   useEffect(() => {
// //     const unsub = onAuthStateChanged(auth, async (u) => {
// //       if (!u) {
// //         setUserInfo(null);
// //         setRole(null);
// //         setProfile(null);
// //         return;
// //       }

// //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || '' });

// //       const userRef   = doc(db, 'users', u.uid);
// //       const centerRef = doc(db, 'recycleCenters', u.uid);

// //       const [userSnap, centerSnap] = await Promise.all([getDoc(userRef), getDoc(centerRef)]);

// //       if (userSnap.exists()) {
// //         const user = userSnap.data();
// //         const r = user?.role ?? 'customer';
// //         setRole(r);
// //         if (r === 'center') {
// //           setProfile(centerSnap.exists() ? centerSnap.data() : user);
// //         } else {
// //           setProfile(user);
// //         }
// //         return;
// //       }

// //       if (centerSnap.exists()) {
// //         setRole('center');
// //         setProfile(centerSnap.data());
// //         return;
// //       }

// //       setRole('unknown');
// //       setProfile(null);
// //     });

// //     return unsub;
// //   }, []);

// //   // Derived display fields
// //   const displayName =
// //     profile?.firstName?.trim()
// //       ? `${profile.firstName} ${profile?.lastName || ''}`.trim()
// //       : userInfo?.displayName || 'there';

// //   const userLevel = profile?.userLevel || 'Beginner Recycler';
// //   const points = Number(profile?.points ?? 0);

// //   // Navigation helpers
// //   const openRecycleForm = () => navigation.navigate('RecycleFormScreen');
// //   const goCenters = () => navigation.navigate('RecycleCentersScreen');// you already have this
// //   const goChatbot = () => navigation.navigate('ChatbotScreen');       // your chatbot screen
// //   const goProfile = () => navigation.navigate('ProfileScreen');       // if you add one later
// //   const goEvents  = () => navigation.navigate('EventsScreen');        // optional

// //   const notReady = (label) => Alert.alert('Coming soon', `${label} isn’t wired yet.`);

// //   const MenuItem = ({ label, icon, onPress }) => (
// //     <TouchableOpacity style={styles.menuItem} onPress={onPress}>
// //       <Text style={styles.menuIcon}>{icon}</Text>
// //       <Text style={styles.menuText}>{label}</Text>
// //     </TouchableOpacity>
// //   );

// //   return (
// //     <View style={styles.root}>
// //       <StatusBar barStyle="light-content" backgroundColor={BG} />

// //       {/* Header */}
// //       <View style={styles.header}>
// //         <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)}>
// //           <Text style={styles.iconTxt}>≡</Text>
// //         </TouchableOpacity>

// //         <Text style={styles.brand}>GreenLoop</Text>

// //         <TouchableOpacity
// //           style={styles.circleBtn}
// //           onPress={() => notReady('Notifications')}
// //         >
// //           <Text style={styles.iconTxt}>🔔</Text>
// //         </TouchableOpacity>
// //       </View>

// //       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
// //         {/* Welcome Card */}
// //         <View style={[styles.card, { marginTop: 6 }]}>
// //           <Text style={styles.welcomeLine}>
// //             Welcome <Text style={{ color: '#eaf7de', fontWeight: '900' }}>{displayName}</Text>
// //           </Text>
// //           <Text style={styles.tagline}>
// //             Recycle your <Text style={{ color: '#eaf7de', fontWeight: '800' }}>Eco Waste</Text> & Earn Coins
// //           </Text>

// //           <View style={styles.ctaBanner}>
// //             <Text style={styles.ctaText}>Turn Waste In To Wonder — Recycle Today!</Text>
// //             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
// //               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
// //             </TouchableOpacity>
// //           </View>
// //         </View>

// //         {/* Stats Card */}
// //         <View style={[styles.card, { marginTop: 12 }]}>
// //           <View style={styles.statsHeader}>
// //             <View style={styles.sproutBadge}><Text style={{ fontSize: 18 }}>🌱</Text></View>
// //             <View style={{ marginLeft: 8 }}>
// //               <Text style={styles.statsTitle}>Eco level</Text>
// //               <Text style={styles.statsLevel}>{userLevel}</Text>
// //             </View>
// //             <View style={{ flex: 1 }} />
// //             <View style={{ alignItems: 'flex-end' }}>
// //               <Text style={styles.statsTitle}>Total Points</Text>
// //               <Text style={styles.pointsVal}>{points}</Text>
// //             </View>
// //           </View>

// //           {/* tiny week bar (decorative) */}
// //           <View style={styles.weekRow}>
// //             {['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'].map((d, i) => (
// //               <View key={d} style={styles.weekCol}>
// //                 <View style={[styles.dot, { opacity: 0.5 + ((i % 3) * 0.15) }]} />
// //                 <Text style={styles.weekTxt}>{d}</Text>
// //               </View>
// //             ))}
// //             <TouchableOpacity onPress={() => notReady('History')}>
// //               <Text style={styles.viewAll}>View All</Text>
// //             </TouchableOpacity>
// //           </View>
// //         </View>

// //         {/* Events */}
// //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// //           <Text style={styles.sectionTitle}>Events</Text>
// //           <TouchableOpacity onPress={() => notReady('Events')}>
// //             <Text style={styles.sectionLink}>View all</Text>
// //           </TouchableOpacity>
// //         </View>

// //         <ScrollView
// //           horizontal
// //           showsHorizontalScrollIndicator={false}
// //           contentContainerStyle={{ paddingHorizontal: 16 }}
// //         >
// //           <EventCard title="Recycle Day" onPress={goEvents} />
// //           <View style={{ width: 12 }} />
// //           <EventCard title="Zero-waste" onPress={goEvents} />
// //         </ScrollView>

// //         {/* Raw debug box (optional; mirrors your original info) */}
// //         <View style={[styles.card, { marginTop: 14 }]}>
// //           <Text style={styles.debugTitle}>DEBUG · Session</Text>
// //           <Text style={styles.debugLine}>
// //             Auth user:{' '}
// //             <Text style={{ color: '#eaf7de' }}>
// //               {userInfo ? `${userInfo.email} (${userInfo.uid.slice(0,6)}…)` : 'not signed in'}
// //             </Text>
// //           </Text>
// //           <Text style={styles.debugLine}>
// //             Detected role: <Text style={{ color: '#eaf7de' }}>{role ?? '—'}</Text>
// //           </Text>
// //         </View>
// //       </ScrollView>

// //       {/* Side Menu (simple overlay) */}
// //       {menuOpen && (
// //         <View style={styles.menuOverlay}>
// //           <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
// //           <View style={styles.menu}>
// //             <View style={styles.menuHeader}>
// //               <Text style={styles.brandSmall}>GreenLoop</Text>
// //             </View>

// //             <MenuItem label="Home"           icon="🏠" onPress={() => setMenuOpen(false)} />
// //             <MenuItem label="Profile"        icon="👤" onPress={goProfile} />
// //             <MenuItem label="Recycle Form"   icon="🧾" onPress={openRecycleForm} />
// //             <MenuItem label="Recycle Centers" icon="🏢" onPress={goCenters} />
// //             <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={goChatbot} />
// //             <MenuItem label="Events"         icon="📅" onPress={goEvents} />
// //             <View style={{ height: 12 }} />
// //             <MenuItem label="Log Out"        icon="↩️" onPress={() => signOut(auth)} />
// //           </View>
// //         </View>
// //       )}
// //     </View>
// //   );
// // }

// // function EventCard({ title, onPress }) {
// //   return (
// //     <TouchableOpacity style={styles.eventCard} onPress={onPress}>
// //       <View style={styles.eventImage}>
// //         <Text style={{ fontSize: 18 }}>🌿</Text>
// //       </View>
// //       <Text style={styles.eventTitle}>{title}</Text>
// //     </TouchableOpacity>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   root: { flex: 1, backgroundColor: BG },

// //   header: {
// //     paddingTop: 12, paddingBottom: 10, paddingHorizontal: 16,
// //     flexDirection: 'row', alignItems: 'center',
// //     backgroundColor: '#23491633',
// //   },
// //   brand: {
// //     flex: 1, textAlign: 'center', color: '#eaf7de',
// //     fontSize: 20, fontWeight: '800',
// //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// //   },
// //   circleBtn: {
// //     width: 38, height: 38, borderRadius: 19,
// //     backgroundColor: SOFT, alignItems: 'center', justifyContent: 'center',
// //   },
// //   iconTxt: { color: '#eaf7de', fontSize: 18, fontWeight: '900' },

// //   card: {
// //     marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
// //     borderWidth: 1, borderColor: SOFT, shadowColor: '#000', shadowOpacity: 0.22, shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
// //   },

// //   welcomeLine: { color: '#cfe6b2', fontWeight: '700' },
// //   tagline: { color: '#cfe6b2', marginTop: 2 },

// //   ctaBanner: {
// //     marginTop: 10, borderRadius: 14, padding: 12,
// //     backgroundColor: '#0f2010', borderWidth: 1, borderColor: SOFT,
// //   },
// //   ctaText: { color: '#cfe6b2', marginBottom: 10 },
// //   ctaBtn: {
// //     alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 10,
// //     backgroundColor: ACCENT, borderRadius: 12,
// //   },
// //   ctaBtnTxt: { color: '#0b1d12', fontWeight: '900', letterSpacing: 0.4 },

// //   statsHeader: { flexDirection: 'row', alignItems: 'center' },
// //   sproutBadge: {
// //     width: 36, height: 36, borderRadius: 18, backgroundColor: SOFT,
// //     alignItems: 'center', justifyContent: 'center',
// //   },
// //   statsTitle: { color: TEXT_SUB, fontSize: 12, fontWeight: '700' },
// //   statsLevel: { color: '#eaf7de', fontWeight: '900' },
// //   pointsVal: { color: '#eaf7de', fontWeight: '900', fontSize: 16 },

// //   weekRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
// //   weekCol: { alignItems: 'center', marginRight: 10 },
// //   dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: ACCENT },
// //   weekTxt: { color: TEXT_SUB, fontSize: 10, marginTop: 4 },
// //   viewAll: { color: '#eaf7de', marginLeft: 8, fontWeight: '800' },

// //   sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
// //   sectionTitle: { color: '#eaf7de', fontWeight: '900' },
// //   sectionLink: { color: TEXT_SUB, fontWeight: '700' },

// //   eventCard: {
// //     width: width * 0.52, backgroundColor: CARD, borderRadius: 16,
// //     padding: 12, borderWidth: 1, borderColor: SOFT, marginTop: 8,
// //   },
// //   eventImage: {
// //     height: 96, borderRadius: 12, backgroundColor: '#0f2010',
// //     alignItems: 'center', justifyContent: 'center', marginBottom: 8,
// //   },
// //   eventTitle: { color: '#eaf7de', fontWeight: '800' },

// //   // Menu
// //   menuOverlay: {
// //     ...StyleSheet.absoluteFillObject,
// //     backgroundColor: 'rgba(0,0,0,0.35)',
// //     flexDirection: 'row',
// //   },
// //   menu: {
// //     width: Math.min(300, width * 0.78),
// //     backgroundColor: '#0e1f14',
// //     paddingTop: 18, paddingBottom: 24,
// //     borderTopRightRadius: 12, borderBottomRightRadius: 12,
// //     borderRightWidth: 1, borderColor: SOFT,
// //   },
// //   menuHeader: { paddingHorizontal: 18, paddingBottom: 8 },
// //   brandSmall: {
// //     color: '#eaf7de', fontSize: 18, fontWeight: '900',
// //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// //   },
// //   menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 18 },
// //   menuIcon: { width: 26, fontSize: 16, color: '#eaf7de' },
// //   menuText: { color: '#eaf7de', fontWeight: '700' },

// //   // Debug card text
// //   debugTitle: { color: TEXT_SUB, marginBottom: 6, fontWeight: '800' },
// //   debugLine: { color: '#cfe6b2', marginTop: 4 },
// // });

// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Dimensions,
//   ScrollView,
//   Platform,
//   Alert,
// } from 'react-native';
// import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// import { onAuthStateChanged, signOut } from 'firebase/auth';
// import { doc, getDoc } from 'firebase/firestore';
// import { auth, db } from '../../firebase';

// const { width } = Dimensions.get('window');

// const BG = '#0b1d12';
// const CARD = '#102a19';
// const SOFT = 'rgba(255,255,255,0.08)';
// const ACCENT = '#92c21a';
// const TEXT_SUB = '#a7bfae';
// const HIT = { top: 12, bottom: 12, left: 12, right: 12 }; // larger touch targets

// export default function HomeScreen({ navigation }) {
//   const insets = useSafeAreaInsets();

//   const [userInfo, setUserInfo] = useState(null);
//   const [role, setRole] = useState(null);      // 'customer' | 'center' | 'unknown' | null
//   const [profile, setProfile] = useState(null); // profile doc
//   const [menuOpen, setMenuOpen] = useState(false);

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, async (u) => {
//       if (!u) {
//         setUserInfo(null);
//         setRole(null);
//         setProfile(null);
//         return;
//       }

//       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || '' });

//       const userRef   = doc(db, 'users', u.uid);
//       const centerRef = doc(db, 'recycleCenters', u.uid);

//       const [userSnap, centerSnap] = await Promise.all([getDoc(userRef), getDoc(centerRef)]);

//       if (userSnap.exists()) {
//         const user = userSnap.data();
//         const r = user?.role ?? 'customer';
//         setRole(r);
//         if (r === 'center') {
//           setProfile(centerSnap.exists() ? centerSnap.data() : user);
//         } else {
//           setProfile(user);
//         }
//         return;
//       }

//       if (centerSnap.exists()) {
//         setRole('center');
//         setProfile(centerSnap.data());
//         return;
//       }

//       setRole('unknown');
//       setProfile(null);
//     });

//     return unsub;
//   }, []);

//   // Derived display fields
//   const displayName =
//     profile?.firstName?.trim()
//       ? `${profile.firstName} ${profile?.lastName || ''}`.trim()
//       : userInfo?.displayName || 'there';

//   const userLevel = profile?.userLevel || 'Beginner Recycler';
//   const points = Number(profile?.points ?? 0);

//   // Navigation helpers
//   const openRecycleForm = () => navigation.navigate('RecycleFormScreen');
//   const goCenters = () => navigation.navigate('RecycleCentersScreen');
//   const goChatbot = () => navigation.navigate('ChatbotScreen');
//   const goProfile = () => navigation.navigate('ProfileScreen');
//   const goEvents  = () => navigation.navigate('EventsScreen');
//   const notReady  = (label) => Alert.alert('Coming soon', `${label} isn’t wired yet.`);

//   const MenuItem = ({ label, icon, onPress }) => (
//     <TouchableOpacity style={styles.menuItem} onPress={onPress} hitSlop={HIT}>
//       <Text style={styles.menuIcon}>{icon}</Text>
//       <Text style={styles.menuText}>{label}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={['top', 'left', 'right']}>
//       {/* Header lives inside the safe area; no more overlap with the notch */}
//       <View style={[styles.header, { paddingTop: 8 }]}>
//         <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
//           <Text style={styles.iconTxt}>≡</Text>
//         </TouchableOpacity>

//         <Text style={styles.brand}>GreenLoop</Text>

//         <TouchableOpacity style={styles.circleBtn} onPress={() => notReady('Notifications')} hitSlop={HIT}>
//           <Text style={styles.iconTxt}>🔔</Text>
//         </TouchableOpacity>
//       </View>

//       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
//         {/* Welcome Card */}
//         <View style={[styles.card, { marginTop: 6 }]}>
//           <Text style={styles.welcomeLine}>
//             Welcome <Text style={{ color: '#eaf7de', fontWeight: '900' }}>{displayName}</Text>
//           </Text>
//           <Text style={styles.tagline}>
//             Recycle your <Text style={{ color: '#eaf7de', fontWeight: '800' }}>Eco Waste</Text> & Earn Coins
//           </Text>

//           <View style={styles.ctaBanner}>
//             <Text style={styles.ctaText}>Turn Waste In To Wonder — Recycle Today!</Text>
//             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
//               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Stats Card */}
//         <View style={[styles.card, { marginTop: 12 }]}>
//           <View style={styles.statsHeader}>
//             <View style={styles.sproutBadge}><Text style={{ fontSize: 18 }}>🌱</Text></View>
//             <View style={{ marginLeft: 8 }}>
//               <Text style={styles.statsTitle}>Eco level</Text>
//               <Text style={styles.statsLevel}>{userLevel}</Text>
//             </View>
//             <View style={{ flex: 1 }} />
//             <View style={{ alignItems: 'flex-end' }}>
//               <Text style={styles.statsTitle}>Total Points</Text>
//               <Text style={styles.pointsVal}>{points}</Text>
//             </View>
//           </View>

//           <View style={styles.weekRow}>
//             {['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'].map((d, i) => (
//               <View key={d} style={styles.weekCol}>
//                 <View style={[styles.dot, { opacity: 0.5 + ((i % 3) * 0.15) }]} />
//                 <Text style={styles.weekTxt}>{d}</Text>
//               </View>
//             ))}
//             <TouchableOpacity onPress={() => notReady('History')} hitSlop={HIT}>
//               <Text style={styles.viewAll}>View All</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Events */}
//         <View style={[styles.sectionRow, { marginTop: 12 }]}>
//           <Text style={styles.sectionTitle}>Events</Text>
//           <TouchableOpacity onPress={() => notReady('Events')} hitSlop={HIT}>
//             <Text style={styles.sectionLink}>View all</Text>
//           </TouchableOpacity>
//         </View>

//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={{ paddingHorizontal: 16 }}
//         >
//           <EventCard title="Recycle Day" onPress={goEvents} />
//           <View style={{ width: 12 }} />
//           <EventCard title="Zero-waste" onPress={goEvents} />
//         </ScrollView>

//         {/* Debug (keep your original info) */}
//         <View style={[styles.card, { marginTop: 14 }]}>
//           <Text style={styles.debugTitle}>DEBUG · Session</Text>
//           <Text style={styles.debugLine}>
//             Auth user:{' '}
//             <Text style={{ color: '#eaf7de' }}>
//               {userInfo ? `${userInfo.email} (${userInfo.uid.slice(0,6)}…)` : 'not signed in'}
//             </Text>
//           </Text>
//           <Text style={styles.debugLine}>
//             Detected role: <Text style={{ color: '#eaf7de' }}>{role ?? '—'}</Text>
//           </Text>
//         </View>
//       </ScrollView>

//       {/* Side Menu (offset by safe-area top) */}
//       {menuOpen && (
//         <View style={styles.menuOverlay}>
//           <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
//           <View style={[styles.menu, { paddingTop: insets.top + 12 }]}>
//             <View style={styles.menuHeader}>
//               <Text style={styles.brandSmall}>GreenLoop</Text>
//             </View>

//             <MenuItem label="Home"            icon="🏠" onPress={() => setMenuOpen(false)} />
//             <MenuItem label="Profile"         icon="👤" onPress={goProfile} />
//             <MenuItem label="Recycle Form"    icon="🧾" onPress={openRecycleForm} />
//             <MenuItem label="Recycle Centers" icon="🏢" onPress={goCenters} />
//             <MenuItem label="AI Reuse Ideas"  icon="🤖" onPress={goChatbot} />
//             <MenuItem label="Events"          icon="📅" onPress={goEvents} />
//             <View style={{ height: 12 }} />
//             <MenuItem label="Log Out"         icon="↩️" onPress={() => signOut(auth)} />
//           </View>
//         </View>
//       )}
//     </SafeAreaView>
//   );
// }

// function EventCard({ title, onPress }) {
//   return (
//     <TouchableOpacity style={styles.eventCard} onPress={onPress} hitSlop={HIT}>
//       <View style={styles.eventImage}>
//         <Text style={{ fontSize: 18 }}>🌿</Text>
//       </View>
//       <Text style={styles.eventTitle}>{title}</Text>
//     </TouchableOpacity>
//   );
// }

// const styles = StyleSheet.create({
//   safeRoot: { flex: 1, backgroundColor: BG },

//   header: {
//     paddingBottom: 10,
//     paddingHorizontal: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#23491633',
//   },
//   brand: {
//     flex: 1, textAlign: 'center', color: '#eaf7de',
//     fontSize: 20, fontWeight: '800',
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },
//   circleBtn: {
//     width: 42, height: 42, borderRadius: 21,
//     backgroundColor: SOFT, alignItems: 'center', justifyContent: 'center',
//   },
//   iconTxt: { color: '#eaf7de', fontSize: 18, fontWeight: '900' },

//   card: {
//     marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
//     borderWidth: 1, borderColor: SOFT, shadowColor: '#000', shadowOpacity: 0.22,
//     shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
//   },

//   welcomeLine: { color: '#cfe6b2', fontWeight: '700' },
//   tagline: { color: '#cfe6b2', marginTop: 2 },

//   ctaBanner: {
//     marginTop: 10, borderRadius: 14, padding: 12,
//     backgroundColor: '#0f2010', borderWidth: 1, borderColor: SOFT,
//   },
//   ctaText: { color: '#cfe6b2', marginBottom: 10 },
//   ctaBtn: {
//     alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 10,
//     backgroundColor: ACCENT, borderRadius: 12,
//   },
//   ctaBtnTxt: { color: '#0b1d12', fontWeight: '900', letterSpacing: 0.4 },

//   statsHeader: { flexDirection: 'row', alignItems: 'center' },
//   sproutBadge: {
//     width: 36, height: 36, borderRadius: 18, backgroundColor: SOFT,
//     alignItems: 'center', justifyContent: 'center',
//   },
//   statsTitle: { color: TEXT_SUB, fontSize: 12, fontWeight: '700' },
//   statsLevel: { color: '#eaf7de', fontWeight: '900' },
//   pointsVal: { color: '#eaf7de', fontWeight: '900', fontSize: 16 },

//   weekRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
//   weekCol: { alignItems: 'center', marginRight: 10 },
//   dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: ACCENT },
//   weekTxt: { color: TEXT_SUB, fontSize: 10, marginTop: 4 },
//   viewAll: { color: '#eaf7de', marginLeft: 8, fontWeight: '800' },

//   sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
//   sectionTitle: { color: '#eaf7de', fontWeight: '900' },
//   sectionLink: { color: TEXT_SUB, fontWeight: '700' },

//   eventCard: {
//     width: width * 0.52, backgroundColor: CARD, borderRadius: 16,
//     padding: 12, borderWidth: 1, borderColor: SOFT, marginTop: 8,
//   },
//   eventImage: {
//     height: 96, borderRadius: 12, backgroundColor: '#0f2010',
//     alignItems: 'center', justifyContent: 'center', marginBottom: 8,
//   },
//   eventTitle: { color: '#eaf7de', fontWeight: '800' },

//   // Menu
//   menuOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.35)',
//     flexDirection: 'row',
//   },
//   menu: {
//     width: Math.min(300, width * 0.78),
//     backgroundColor: '#0e1f14',
//     paddingBottom: 24,
//     borderTopRightRadius: 12, borderBottomRightRadius: 12,
//     borderRightWidth: 1, borderColor: SOFT,
//   },
//   menuHeader: { paddingHorizontal: 18, paddingBottom: 8 },
//   brandSmall: {
//     color: '#eaf7de', fontSize: 18, fontWeight: '900',
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },
//   menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 18 },
//   menuIcon: { width: 26, fontSize: 16, color: '#eaf7de' },
//   menuText: { color: '#eaf7de', fontWeight: '700' },

//   // Debug card text
//   debugTitle: { color: TEXT_SUB, marginBottom: 6, fontWeight: '800' },
//   debugLine: { color: '#cfe6b2', marginTop: 4 },
// });

// components/screens/HomeScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';

const { width } = Dimensions.get('window');

const BG = '#0b1d12';
const CARD = '#102a19';
const SOFT = 'rgba(255,255,255,0.08)';
const ACCENT = '#92c21a';
const TEXT_SUB = '#a7bfae';
const HIT = { top: 12, bottom: 12, left: 12, right: 12 }; // larger touch targets

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const [userInfo, setUserInfo] = useState(null);
  const [role, setRole] = useState(null);      // 'customer' | 'center' | 'unknown' | null
  const [profile, setProfile] = useState(null); // profile doc
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) {
        setUserInfo(null);
        setRole(null);
        setProfile(null);
        return;
      }

      setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || '' });

      const userRef   = doc(db, 'users', u.uid);
      const centerRef = doc(db, 'recycleCenters', u.uid);

      const [userSnap, centerSnap] = await Promise.all([getDoc(userRef), getDoc(centerRef)]);

      if (userSnap.exists()) {
        const user = userSnap.data();
        const r = user?.role ?? 'customer';
        setRole(r);
        if (r === 'center') {
          setProfile(centerSnap.exists() ? centerSnap.data() : user);
        } else {
          setProfile(user);
        }
        return;
      }

      if (centerSnap.exists()) {
        setRole('center');
        setProfile(centerSnap.data());
        return;
      }

      setRole('unknown');
      setProfile(null);
    });

    return unsub;
  }, []);

  // ===== LOG OUT HANDLER =====
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMenuOpen(false);
      // Reset the nav stack so the user can’t go "Back" into the app
      // navigation.reset({
      //   index: 0,
      //   routes: [{ name: 'LoginScreen' }],
      // });
      navigation.reset({ index: 0, routes: [{ name: 'LaunchScreen' }] });
    } catch (e) {
      Alert.alert('Error', e?.message || 'Failed to log out. Please try again.');
    }
  };

  // Derived display fields
  const displayName =
    profile?.firstName?.trim()
      ? `${profile.firstName} ${profile?.lastName || ''}`.trim()
      : userInfo?.displayName || 'there';

  const userLevel = profile?.userLevel || 'Beginner Recycler';
  const points = Number(profile?.points ?? 0);

  // Navigation helpers
  const openRecycleForm = () => navigation.navigate('RecycleFormScreen');
  const goCenters = () => navigation.navigate('RecycleCentersScreen');
  const goChatbot = () => navigation.navigate('ChatbotScreen');
  const goProfile = () => navigation.navigate('ProfileScreen');
  const goEvents  = () => navigation.navigate('EventsScreen');
  const notReady  = (label) => Alert.alert('Coming soon', `${label} isn’t wired yet.`);

  const MenuItem = ({ label, icon, onPress }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} hitSlop={HIT}>
      <Text style={styles.menuIcon}>{icon}</Text>
      <Text style={styles.menuText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={['top', 'left', 'right']}>
      {/* Header lives inside the safe area; no more overlap with the notch */}
      <View style={[styles.header, { paddingTop: 8 }]}>
        <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
          <Text style={styles.iconTxt}>≡</Text>
        </TouchableOpacity>

        <Text style={styles.brand}>GreenLoop</Text>

        <TouchableOpacity style={styles.circleBtn} onPress={() => notReady('Notifications')} hitSlop={HIT}>
          <Text style={styles.iconTxt}>🔔</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
        {/* Welcome Card */}
        <View style={[styles.card, { marginTop: 6 }]}>
          <Text style={styles.welcomeLine}>
            Welcome <Text style={{ color: '#eaf7de', fontWeight: '900' }}>{displayName}</Text>
          </Text>
          <Text style={styles.tagline}>
            Recycle your <Text style={{ color: '#eaf7de', fontWeight: '800' }}>Eco Waste</Text> & Earn Coins
          </Text>

          <View style={styles.ctaBanner}>
            <Text style={styles.ctaText}>Turn Waste In To Wonder — Recycle Today!</Text>
            <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
              <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Card */}
        <View style={[styles.card, { marginTop: 12 }]}>
          <View style={styles.statsHeader}>
            <View style={styles.sproutBadge}><Text style={{ fontSize: 18 }}>🌱</Text></View>
            <View style={{ marginLeft: 8 }}>
              <Text style={styles.statsTitle}>Eco level</Text>
              <Text style={styles.statsLevel}>{userLevel}</Text>
            </View>
            <View style={{ flex: 1 }} />
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.statsTitle}>Total Points</Text>
              <Text style={styles.pointsVal}>{points}</Text>
            </View>
          </View>

          <View style={styles.weekRow}>
            {['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'].map((d, i) => (
              <View key={d} style={styles.weekCol}>
                <View style={[styles.dot, { opacity: 0.5 + ((i % 3) * 0.15) }]} />
                <Text style={styles.weekTxt}>{d}</Text>
              </View>
            ))}
            <TouchableOpacity onPress={() => notReady('History')} hitSlop={HIT}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Events */}
        <View style={[styles.sectionRow, { marginTop: 12 }]}>
          <Text style={styles.sectionTitle}>Events</Text>
          <TouchableOpacity onPress={() => notReady('Events')} hitSlop={HIT}>
            <Text style={styles.sectionLink}>View all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          <EventCard title="Recycle Day" onPress={goEvents} />
          <View style={{ width: 12 }} />
          <EventCard title="Zero-waste" onPress={goEvents} />
        </ScrollView>

        {/* Debug (keep your original info) */}
        <View style={[styles.card, { marginTop: 14 }]}>
          <Text style={styles.debugTitle}>DEBUG · Session</Text>
          <Text style={styles.debugLine}>
            Auth user:{' '}
            <Text style={{ color: '#eaf7de' }}>
              {userInfo ? `${userInfo.email} (${userInfo.uid.slice(0,6)}…)` : 'not signed in'}
            </Text>
          </Text>
          <Text style={styles.debugLine}>
            Detected role: <Text style={{ color: '#eaf7de' }}>{role ?? '—'}</Text>
          </Text>
        </View>
      </ScrollView>

      {/* Side Menu (offset by safe-area top) */}
      {menuOpen && (
        <View style={styles.menuOverlay}>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
          <View style={[styles.menu, { paddingTop: insets.top + 12 }]}>
            <View style={styles.menuHeader}>
              <Text style={styles.brandSmall}>GreenLoop</Text>
            </View>

            <MenuItem label="Home"            icon="🏠" onPress={() => setMenuOpen(false)} />
            <MenuItem label="Profile"         icon="👤" onPress={goProfile} />
            <MenuItem label="Recycle Form"    icon="🧾" onPress={openRecycleForm} />
            <MenuItem label="Recycle Centers" icon="🏢" onPress={goCenters} />
            <MenuItem label="AI Reuse Ideas"  icon="🤖" onPress={goChatbot} />
            <MenuItem label="Events"          icon="📅" onPress={goEvents} />
            <View style={{ height: 12 }} />
            {/* UPDATED: Log Out goes through handleLogout */}
            <MenuItem label="Log Out"         icon="↩️" onPress={handleLogout} />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

function EventCard({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.eventCard} onPress={onPress} hitSlop={HIT}>
      <View style={styles.eventImage}>
        <Text style={{ fontSize: 18 }}>🌿</Text>
      </View>
      <Text style={styles.eventTitle}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: BG },

  header: {
    paddingBottom: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#23491633',
  },
  brand: {
    flex: 1, textAlign: 'center', color: '#eaf7de',
    fontSize: 20, fontWeight: '800',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  circleBtn: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: SOFT, alignItems: 'center', justifyContent: 'center',
  },
  iconTxt: { color: '#eaf7de', fontSize: 18, fontWeight: '900' },

  card: {
    marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
    borderWidth: 1, borderColor: SOFT, shadowColor: '#000', shadowOpacity: 0.22,
    shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
  },

  welcomeLine: { color: '#cfe6b2', fontWeight: '700' },
  tagline: { color: '#cfe6b2', marginTop: 2 },

  ctaBanner: {
    marginTop: 10, borderRadius: 14, padding: 12,
    backgroundColor: '#0f2010', borderWidth: 1, borderColor: SOFT,
  },
  ctaText: { color: '#cfe6b2', marginBottom: 10 },
  ctaBtn: {
    alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 10,
    backgroundColor: ACCENT, borderRadius: 12,
  },
  ctaBtnTxt: { color: '#0b1d12', fontWeight: '900', letterSpacing: 0.4 },

  statsHeader: { flexDirection: 'row', alignItems: 'center' },
  sproutBadge: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: SOFT,
    alignItems: 'center', justifyContent: 'center',
  },
  statsTitle: { color: TEXT_SUB, fontSize: 12, fontWeight: '700' },
  statsLevel: { color: '#eaf7de', fontWeight: '900' },
  pointsVal: { color: '#eaf7de', fontWeight: '900', fontSize: 16 },

  weekRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  weekCol: { alignItems: 'center', marginRight: 10 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: ACCENT },
  weekTxt: { color: TEXT_SUB, fontSize: 10, marginTop: 4 },
  viewAll: { color: '#eaf7de', marginLeft: 8, fontWeight: '800' },

  sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: '#eaf7de', fontWeight: '900' },
  sectionLink: { color: TEXT_SUB, fontWeight: '700' },

  eventCard: {
    width: width * 0.52, backgroundColor: CARD, borderRadius: 16,
    padding: 12, borderWidth: 1, borderColor: SOFT, marginTop: 8,
  },
  eventImage: {
    height: 96, borderRadius: 12, backgroundColor: '#0f2010',
    alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  eventTitle: { color: '#eaf7de', fontWeight: '800' },

  // Menu
  menuOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
    flexDirection: 'row',
  },
  menu: {
    width: Math.min(300, width * 0.78),
    backgroundColor: '#0e1f14',
    paddingBottom: 24,
    borderTopRightRadius: 12, borderBottomRightRadius: 12,
    borderRightWidth: 1, borderColor: SOFT,
  },
  menuHeader: { paddingHorizontal: 18, paddingBottom: 8 },
  brandSmall: {
    color: '#eaf7de', fontSize: 18, fontWeight: '900',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 18 },
  menuIcon: { width: 26, fontSize: 16, color: '#eaf7de' },
  menuText: { color: '#eaf7de', fontWeight: '700' },

  // Debug card text
  debugTitle: { color: TEXT_SUB, marginBottom: 6, fontWeight: '800' },
  debugLine: { color: '#cfe6b2', marginTop: 4 },
});
