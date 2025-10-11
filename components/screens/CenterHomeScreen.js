// // // // // components/screens/CenterHomeScreen.js
// // // // import React, { useEffect, useState } from "react";
// // // // import {
// // // //   View,
// // // //   Text,
// // // //   StyleSheet,
// // // //   TouchableOpacity,
// // // //   ScrollView,
// // // //   Platform,
// // // //   Alert,
// // // //   ImageBackground,
// // // // } from "react-native";
// // // // import { SafeAreaView } from "react-native-safe-area-context";
// // // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // // import { doc, getDoc } from "firebase/firestore";
// // // // import { auth, db } from "../../firebase";

// // // // const BG = "#1E2500";
// // // // const CARD = "#102a19";
// // // // const SOFT = "rgba(255,255,255,0.08)";
// // // // const ACCENT = "#809C13";

// // // // export default function CenterHomeScreen({ navigation }) {
// // // //   const [center, setCenter] = useState(null);

// // // //   useEffect(() => {
// // // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // // //       if (!u) return setCenter(null);
// // // //       const snap = await getDoc(doc(db, "recycleCenters", u.uid));
// // // //       setCenter(snap.exists() ? { id: u.uid, ...snap.data() } : null);
// // // //     });
// // // //     return unsub;
// // // //   }, []);

// // // //   const handleLogout = async () => {
// // // //     try {
// // // //       await signOut(auth);
// // // //       navigation.reset({
// // // //         index: 0,
// // // //         routes: [{ name: "LoginScreen" }],
// // // //       });
// // // //     } catch (e) {
// // // //       Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
// // // //     }
// // // //   };

// // // //   return (
// // // //     <ImageBackground
// // // //       source={require("../../assets/background_final.png")}
// // // //       style={styles.background}
// // // //       resizeMode="cover"
// // // //     >
// // // //       <SafeAreaView style={{ flex: 1 }}>
// // // //         <View style={[styles.header, { paddingTop: 8 }]}>
// // // //           <Text style={styles.brand}>GreenLoop — Center</Text>
// // // //           <TouchableOpacity onPress={handleLogout} style={styles.circle}>
// // // //             <Text style={styles.icon}>↩️</Text>
// // // //           </TouchableOpacity>
// // // //         </View>

// // // //         <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
// // // //           <View style={styles.card}>
// // // //             <Text style={styles.title}>
// // // //               Welcome{center?.name ? `, ${center.name}` : ""}
// // // //             </Text>
// // // //             <Text style={styles.sub}>
// // // //               Manage events, view submissions, and keep your center info up to
// // // //               date.
// // // //             </Text>

// // // //             <TouchableOpacity
// // // //               style={styles.btn}
// // // //               onPress={() => navigation.navigate("ManageEvents")}
// // // //             >
// // // //               <Text style={styles.btnTxt}>Manage Events</Text>
// // // //             </TouchableOpacity>

// // // //             <TouchableOpacity
// // // //               style={[styles.btn, { marginTop: 10 }]}
// // // //               onPress={() => navigation.navigate("CenterProfile")}
// // // //             >
// // // //               <Text style={styles.btnTxt}>Edit Profile</Text>
// // // //             </TouchableOpacity>
// // // //           </View>
// // // //         </ScrollView>
// // // //       </SafeAreaView>
// // // //     </ImageBackground>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   background: {
// // // //     flex: 1,
// // // //     width: "100%",
// // // //     height: "100%",
// // // //   },
// // // //   header: {
// // // //     paddingHorizontal: 16,
// // // //     paddingBottom: 10,
// // // //     flexDirection: "row",
// // // //     alignItems: "center",
// // // //     backgroundColor: "transparent",
// // // //   },
// // // //   brand: {
// // // //     flex: 1,
// // // //     textAlign: "center",
// // // //     color: "#eaf7de",
// // // //     fontSize: 18,
// // // //     fontWeight: "800",
// // // //     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
// // // //   },
// // // //   circle: {
// // // //     width: 42,
// // // //     height: 42,
// // // //     borderRadius: 21,
// // // //     alignItems: "center",
// // // //     justifyContent: "center",
// // // //     backgroundColor: SOFT,
// // // //   },
// // // //   icon: { color: "#eaf7de", fontWeight: "900" },

// // // //   card: {
// // // //     margin: 16,
// // // //     padding: 16,
// // // //     borderRadius: 18,
// // // //     backgroundColor: CARD,
// // // //     borderWidth: 1,
// // // //     borderColor: SOFT,
// // // //   },
// // // //   title: { color: "#eaf7de", fontWeight: "900", fontSize: 18 },
// // // //   sub: { color: "#cfe6b2", marginTop: 6 },

// // // //   btn: {
// // // //     marginTop: 16,
// // // //     backgroundColor: ACCENT,
// // // //     borderRadius: 12,
// // // //     height: 48,
// // // //     alignItems: "center",
// // // //     justifyContent: "center",
// // // //   },
// // // //   btnTxt: { color: "#0b1d12", fontWeight: "900" },
// // // // });


// // // // components/screens/CenterHomeScreen.js
// // // // components/screens/CenterHomeScreen.js
// // // // import React, { useEffect, useState } from "react";
// // // // import {
// // // //   View,
// // // //   Text,
// // // //   StyleSheet,
// // // //   TouchableOpacity,
// // // //   ScrollView,
// // // //   Platform,
// // // //   StatusBar,
// // // //   Alert,
// // // //   ImageBackground,
// // // // } from "react-native";
// // // // import { SafeAreaView } from "react-native-safe-area-context";
// // // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // // import { doc, getDoc } from "firebase/firestore";
// // // // import { auth, db } from "../../firebase";

// // // // const BG = "#1E2500";
// // // // const CARD = "#1E2500"; // Box color change
// // // // const SOFT = "rgba(255,255,255,0.08)";
// // // // const ACCENT = "#809C13";

// // // // export default function CenterHomeScreen({ navigation }) {
// // // //   const [center, setCenter] = useState(null);

// // // //   useEffect(() => {
// // // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // // //       if (!u) return setCenter(null);
// // // //       const snap = await getDoc(doc(db, "recycleCenters", u.uid));
// // // //       setCenter(snap.exists() ? { id: u.uid, ...snap.data() } : null);
// // // //     });
// // // //     return unsub;
// // // //   }, []);

// // // //   const handleLogout = async () => {
// // // //     try {
// // // //       await signOut(auth);
// // // //       navigation.reset({
// // // //         index: 0,
// // // //         routes: [{ name: "LoginScreen" }],
// // // //       });
// // // //     } catch (e) {
// // // //       Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
// // // //     }
// // // //   };

// // // //   return (
// // // //     <ImageBackground
// // // //       source={require("../../assets/background_final.png")}
// // // //       style={styles.background}
// // // //       resizeMode="cover"
// // // //     >
// // // //       <SafeAreaView style={{ flex: 1, paddingTop: 0 }}>
// // // //         {/* Top header bar */}
// // // //         <View style={styles.topHeader}>
// // // //           <Text style={styles.headerTitle}>GreenLoop — Center</Text>
// // // //           <TouchableOpacity onPress={handleLogout} style={styles.circle}>
// // // //             <Text style={styles.icon}>↩️</Text>
// // // //           </TouchableOpacity>
// // // //         </View>

// // // //         <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
// // // //           <View style={styles.card}>
// // // //             <Text style={styles.title}>
// // // //               Welcome{center?.name ? `, ${center.name}` : ""}
// // // //             </Text>
// // // //             <Text style={styles.sub}>
// // // //               Manage events, view submissions, and keep your center info up to date.
// // // //             </Text>

// // // //             <TouchableOpacity
// // // //               style={styles.btn}
// // // //               onPress={() => navigation.navigate("ManageEvents")}
// // // //             >
// // // //               <Text style={styles.btnTxt}>Manage Events</Text>
// // // //             </TouchableOpacity>

// // // //             <TouchableOpacity
// // // //               style={[styles.btn, { marginTop: 10 }]}
// // // //               onPress={() => navigation.navigate("CenterProfile")}
// // // //             >
// // // //               <Text style={styles.btnTxt}>Edit Profile</Text>
// // // //             </TouchableOpacity>
// // // //           </View>
// // // //         </ScrollView>
// // // //       </SafeAreaView>
// // // //     </ImageBackground>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   background: {
// // // //     flex: 1,
// // // //     width: "100%",
// // // //     height: "100%",
// // // //   },

// // // //   topHeader: {
// // // //     backgroundColor: ACCENT,
// // // //     flexDirection: "row",
// // // //     alignItems: "center",
// // // //     justifyContent: "space-between",
// // // //     paddingHorizontal: 16,
// // // //     paddingVertical: 12,
// // // //     paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
// // // //   },
// // // //   headerTitle: {
// // // //     fontSize: 18,
// // // //     fontWeight: "bold",
// // // //     color: "#eaf7de",
// // // //     flex: 1,
// // // //     textAlign: "center",
// // // //   },
// // // //   circle: {
// // // //     width: 36,
// // // //     height: 36,
// // // //     borderRadius: 18,
// // // //     alignItems: "center",
// // // //     justifyContent: "center",
// // // //     backgroundColor: SOFT,
// // // //   },
// // // //   icon: { color: "#eaf7de", fontWeight: "900" },

// // // //   card: {
// // // //     margin: 16,
// // // //     padding: 16,
// // // //     borderRadius: 18,
// // // //     backgroundColor: CARD,
// // // //     borderWidth: 1,
// // // //     borderColor: SOFT,
// // // //   },
// // // //   title: { color: "#eaf7de", fontWeight: "900", fontSize: 18 },
// // // //   sub: { color: "#cfe6b2", marginTop: 6 },

// // // //   btn: {
// // // //     marginTop: 16,
// // // //     backgroundColor: ACCENT,
// // // //     borderRadius: 12,
// // // //     height: 48,
// // // //     alignItems: "center",
// // // //     justifyContent: "center",
// // // //     paddingHorizontal: 20,
// // // //   },
// // // //   btnTxt: { color: "#0b1d12", fontWeight: "900" },
// // // // });



// // // // components/screens/CenterHomeScreen.js
// // // import React, { useEffect, useState } from "react";
// // // import {
// // //   View,
// // //   Text,
// // //   StyleSheet,
// // //   TouchableOpacity,
// // //   ScrollView,
// // //   Platform,
// // //   StatusBar,
// // //   Alert,
// // //   ImageBackground,
// // // } from "react-native";
// // // import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // import { doc, getDoc } from "firebase/firestore";
// // // import { auth, db } from "../../firebase";

// // // const BG = "#1E2500";
// // // const CARD = "#1E2500"; // Box color change
// // // const SOFT = "rgba(255,255,255,0.08)";
// // // const ACCENT = "#809C13";

// // // export default function CenterHomeScreen({ navigation }) {
// // //   const insets = useSafeAreaInsets();
// // //   const [center, setCenter] = useState(null);

// // //   useEffect(() => {
// // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // //       if (!u) return setCenter(null);
// // //       const snap = await getDoc(doc(db, "recycleCenters", u.uid));
// // //       setCenter(snap.exists() ? { id: u.uid, ...snap.data() } : null);
// // //     });
// // //     return unsub;
// // //   }, []);

// // //   const handleLogout = async () => {
// // //     try {
// // //       await signOut(auth);
// // //       navigation.reset({
// // //         index: 0,
// // //         routes: [{ name: "LoginScreen" }],
// // //       });
// // //     } catch (e) {
// // //       Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
// // //     }
// // //   };

// // //   return (
// // //     <ImageBackground
// // //       source={require("../../assets/background_final.png")}
// // //       style={styles.background}
// // //       resizeMode="cover"
// // //     >
// // //       <SafeAreaView style={{ flex: 1, backgroundColor: "transparent" }}>
// // //         {/* Top header bar */}
// // //         <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
// // //           <TouchableOpacity onPress={handleLogout} style={styles.headerBtn}>
// // //             <Text style={styles.headerBtnTxt}>↩️</Text>
// // //           </TouchableOpacity>
// // //           <Text style={styles.headerTitle}>GreenLoop — Center</Text>
// // //           <View style={{ width: 42 }} />
// // //         </View>

// // //         <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
// // //           <View style={styles.card}>
// // //             <Text style={styles.title}>
// // //               Welcome{center?.name ? `, ${center.name}` : ""}
// // //             </Text>
// // //             <Text style={styles.sub}>
// // //               Manage events, view submissions, and keep your center info up to date.
// // //             </Text>

// // //             <TouchableOpacity
// // //               style={styles.btn}
// // //               onPress={() => navigation.navigate("ManageEvents")}
// // //             >
// // //               <Text style={styles.btnTxt}>Manage Events</Text>
// // //             </TouchableOpacity>

// // //             <TouchableOpacity
// // //               style={[styles.btn, { marginTop: 10 }]}
// // //               onPress={() => navigation.navigate("CenterProfile")}
// // //             >
// // //               <Text style={styles.btnTxt}>Edit Profile</Text>
// // //             </TouchableOpacity>
// // //           </View>
// // //         </ScrollView>
// // //       </SafeAreaView>
// // //     </ImageBackground>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   background: {
// // //     flex: 1,
// // //     width: "100%",
// // //     height: "100%",
// // //   },

// // //   header: {
// // //     paddingBottom: 10,
// // //     paddingHorizontal: 16,
// // //     paddingVertical: 12,
// // //     alignItems: "center",
// // //     backgroundColor: ACCENT,
// // //     flexDirection: "row",
// // //     justifyContent: "space-between",
// // //   },
// // //   headerBtn: {
// // //     width: 42,
// // //     height: 42,
// // //     borderRadius: 21,
// // //     alignItems: "center",
// // //     justifyContent: "center",
// // //     backgroundColor: "rgba(255,255,255,0.12)",
// // //   },
// // //   headerBtnTxt: {
// // //     color: "#fff",
// // //     fontSize: 18,
// // //     fontWeight: "900",
// // //   },
// // //   headerTitle: {
// // //     fontSize: 18,
// // //     fontWeight: "800",
// // //     color: "#ffffff",
// // //     flex: 1,
// // //     textAlign: "center",
// // //   },

// // //   card: {
// // //     margin: 16,
// // //     padding: 16,
// // //     borderRadius: 18,
// // //     backgroundColor: CARD,
// // //     borderWidth: 1,
// // //     borderColor: SOFT,
// // //   },
// // //   title: { color: "#eaf7de", fontWeight: "900", fontSize: 18 },
// // //   sub: { color: "#cfe6b2", marginTop: 6 },

// // //   btn: {
// // //     marginTop: 16,
// // //     backgroundColor: ACCENT,
// // //     borderRadius: 12,
// // //     height: 48,
// // //     alignItems: "center",
// // //     justifyContent: "center",
// // //     paddingHorizontal: 20,
// // //   },
// // //   btnTxt: { color: "#0b1d12", fontWeight: "900" },
// // // });

// // // components/screens/CenterHomeScreen.js
// // import React, { useEffect, useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   TouchableOpacity,
// //   ScrollView,
// //   Alert,
// //   ImageBackground,
// //   StatusBar,
// //   Platform,
// // } from 'react-native';
// // import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // import { doc, getDoc } from 'firebase/firestore';
// // import { auth, db } from '../../firebase';

// // const ACCENT = '#809C13';
// // const CARD   = '#1E2500';
// // const SOFT   = 'rgba(255,255,255,0.08)';
// // const TEXT_L = '#eaf7de';
// // const TEXT_S = '#cfe6b2';

// // export default function CenterHomeScreen({ navigation }) {
// //   const insets = useSafeAreaInsets();
// //   const [center, setCenter] = useState(null);
// //   const [menuOpen, setMenuOpen] = useState(false);

// //   useEffect(() => {
// //     const unsub = onAuthStateChanged(auth, async (u) => {
// //       if (!u) return setCenter(null);
// //       const snap = await getDoc(doc(db, 'recycleCenters', u.uid));
// //       setCenter(snap.exists() ? { id: u.uid, ...snap.data() } : null);
// //     });
// //     return unsub;
// //   }, []);

// //   const handleLogout = async () => {
// //     try {
// //       await signOut(auth);
// //       navigation.reset({ index: 0, routes: [{ name: 'LoginScreen' }] });
// //     } catch (e) {
// //       Alert.alert('Error', e?.message || 'Failed to log out. Please try again.');
// //     }
// //   };

// //   const goProfile = () => navigation.navigate('CenterProfile');
// //   const goEvents  = () => navigation.navigate('ManageEvents');

// //   return (
// //     <ImageBackground
// //       source={require('../../assets/background_final.png')}
// //       style={styles.background}
// //       resizeMode="cover"
// //     >
// //       {/* Make the status area the same green on iOS */}
// //       <StatusBar barStyle="light-content" translucent={false} backgroundColor={ACCENT} />
// //       <View style={{ height: insets.top, backgroundColor: ACCENT }} />

// //       <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
// //         {/* Header row (no extra top padding) */}
// //         <View style={styles.headerRow}>
// //           <TouchableOpacity
// //             accessibilityLabel="Menu"
// //             onPress={() => setMenuOpen((v) => !v)}
// //             style={styles.headerBtn}
// //           >
// //             <Text style={styles.headerBtnTxt}>≡</Text>
// //           </TouchableOpacity>

// //           <Text style={styles.headerTitle}>GreenLoop</Text>

// //           {/* Right side empty spacer (no icon, no white bg) */}
// //           <View style={{ width: 42 }} />
// //         </View>

// //         {/* Slide-down menu */}
// //         {menuOpen && (
// //           <View style={styles.menuSheet}>
// //             <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); goProfile(); }}>
// //               <Text style={styles.menuItemTxt}>Profile Settings</Text>
// //             </TouchableOpacity>
// //             <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuOpen(false); goEvents(); }}>
// //               <Text style={styles.menuItemTxt}>Event Management</Text>
// //             </TouchableOpacity>
// //             <View style={styles.menuDivider} />
// //             <TouchableOpacity style={[styles.menuItem, { justifyContent: 'center' }]}
// //               onPress={() => { setMenuOpen(false); handleLogout(); }}>
// //               <Text style={[styles.menuItemTxt, { color: '#2b120f', fontWeight: '900' }]}>Log out</Text>
// //             </TouchableOpacity>
// //           </View>
// //         )}

// //         <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
// //           {/* Welcome banner */}
// //           <View style={styles.welcomeCard}>
// //             <Text style={styles.welcomeTitle}>
// //               Welcome {center?.name ? `${center.name}` : 'Eco Recycle center'} ！
// //             </Text>
// //             <Text style={styles.welcomeSub}>Collect, Record, and Make Every Item Count</Text>
// //           </View>

// //           {/* Big action cards */}
// //           <View style={styles.tile}>
// //             <View style={styles.tileIcon}><Text style={{ color: TEXT_L, fontSize: 22 }}>👤</Text></View>
// //             <TouchableOpacity style={styles.tileBtn} onPress={goProfile}>
// //               <Text style={styles.tileBtnTxt}>Profile Settings</Text>
// //             </TouchableOpacity>
// //           </View>

// //           <View style={styles.tile}>
// //             <View style={styles.tileIcon}><Text style={{ color: TEXT_L, fontSize: 22 }}>⚙️</Text></View>
// //             <TouchableOpacity style={styles.tileBtn} onPress={goEvents}>
// //               <Text style={styles.tileBtnTxt}>Event Management</Text>
// //             </TouchableOpacity>
// //           </View>
// //         </ScrollView>
// //       </SafeAreaView>
// //     </ImageBackground>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   background: { flex: 1, width: '100%', height: '100%' },
// //   safeRoot:   { flex: 1, backgroundColor: 'transparent' },

// //   headerRow: {
// //     height: 56,
// //     paddingHorizontal: 16,
// //     backgroundColor: ACCENT,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     justifyContent: 'space-between',
// //   },
// //   headerBtn: {
// //     width: 42, height: 42, borderRadius: 21,
// //     alignItems: 'center', justifyContent: 'center',
// //     backgroundColor: 'rgba(255,255,255,0.12)',
// //   },
// //   headerBtnTxt: { color: '#fff', fontSize: 18, fontWeight: '900' },
// //   headerTitle: {
// //     color: '#ffffff', fontSize: 18, fontWeight: '800',
// //     textAlign: 'center', flex: 1,
// //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// //   },

// //   menuSheet: {
// //     marginHorizontal: 12,
// //     marginTop: 8,
// //     borderRadius: 14,
// //     backgroundColor: CARD,
// //     borderWidth: 1,
// //     borderColor: SOFT,
// //     overflow: 'hidden',
// //   },
// //   menuItem: {
// //     height: 48, paddingHorizontal: 14,
// //     justifyContent: 'center',
// //   },
// //   menuItemTxt: { color: TEXT_L, fontWeight: '800' },
// //   menuDivider: { height: 1, backgroundColor: SOFT },

// //   welcomeCard: {
// //     margin: 16,
// //     padding: 14,
// //     borderRadius: 14,
// //     backgroundColor: CARD,
// //     borderWidth: 1,
// //     borderColor: SOFT,
// //   },
// //   welcomeTitle: { color: TEXT_L, fontWeight: '900', fontSize: 16 },
// //   welcomeSub:   { color: TEXT_S, marginTop: 6 },

// //   tile: {
// //     marginHorizontal: 16,
// //     marginTop: 16,
// //     padding: 16,
// //     borderRadius: 18,
// //     backgroundColor: CARD,
// //     borderWidth: 1,
// //     borderColor: SOFT,
// //   },
// //   tileIcon: {
// //     alignSelf: 'center',
// //     width: 86, height: 64,
// //     borderRadius: 12,
// //     backgroundColor: '#1E2500',
// //     alignItems: 'center', justifyContent: 'center',
// //     borderWidth: 1, borderColor: SOFT, marginBottom: 10,
// //   },
// //   tileBtn: {
// //     height: 48, borderRadius: 12,
// //     backgroundColor: ACCENT, alignItems: 'center', justifyContent: 'center',
// //   },
// //   tileBtnTxt: { color: '#0b1d12', fontWeight: '900' },
// // });


// // components/screens/CenterHomeScreen.js
// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   ImageBackground,
//   StatusBar,
//   Platform,
// } from 'react-native';
// import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// import { onAuthStateChanged, signOut } from 'firebase/auth';
// import { doc, getDoc } from 'firebase/firestore';
// import { auth, db } from '../../firebase';

// const ACCENT = '#809C13';
// const CARD   = '#1E2500';
// const SOFT   = 'rgba(255,255,255,0.08)';
// const TEXT_L = '#eaf7de';
// const TEXT_S = '#cfe6b2';

// export default function CenterHomeScreen({ navigation }) {
//   const insets = useSafeAreaInsets();
//   const [center, setCenter] = useState(null);
//   const [menuOpen, setMenuOpen] = useState(false);

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, async (u) => {
//       if (!u) return setCenter(null);
//       const snap = await getDoc(doc(db, 'recycleCenters', u.uid));
//       setCenter(snap.exists() ? { id: u.uid, ...snap.data() } : null);
//     });
//     return unsub;
//   }, []);

//   const handleLogout = async () => {
//     try {
//       await signOut(auth);
//       navigation.reset({ index: 0, routes: [{ name: 'LoginScreen' }] });
//     } catch (e) {
//       Alert.alert('Error', e?.message || 'Failed to log out. Please try again.');
//     }
//   };

//   const goProfile = () => {
//     setMenuOpen(false);
//     navigation.navigate('CenterProfile');
//   };
//   const goEvents = () => {
//     setMenuOpen(false);
//     navigation.navigate('ManageEvents');
//   };

//   return (
//     <ImageBackground
//       source={require('../../assets/background_final.png')}
//       style={styles.background}
//       resizeMode="cover"
//     >
//       {/* status area matches header color */}
//       <StatusBar barStyle="light-content" translucent={false} backgroundColor={ACCENT} />
//       <View style={{ height: insets.top, backgroundColor: ACCENT }} />

//       <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
//         {/* HEADER */}
//         <View style={styles.headerRow}>
//           <TouchableOpacity
//             accessibilityLabel="Menu"
//             onPress={() => setMenuOpen(v => !v)}
//             style={styles.headerBtn}
//           >
//             <Text style={styles.headerBtnTxt}>≡</Text>
//           </TouchableOpacity>

//           <Text style={styles.headerTitle}>GreenLoop</Text>

//           {/* right spacer to balance layout */}
//           <View style={{ width: 42 }} />
//         </View>

//         {/* FLOATING SIDE MENU (with backdrop) */}
//         {menuOpen && (
//           <>
//             <TouchableOpacity
//               activeOpacity={1}
//               onPress={() => setMenuOpen(false)}
//               style={styles.backdrop}
//             />
//             <View style={styles.menuSheet}>
//               <TouchableOpacity style={styles.menuItem} onPress={goProfile}>
//                 <Text style={styles.menuItemTxt}>Profile Settings</Text>
//               </TouchableOpacity>
//               <TouchableOpacity style={styles.menuItem} onPress={goEvents}>
//                 <Text style={styles.menuItemTxt}>Event Management</Text>
//               </TouchableOpacity>
//               <View style={styles.menuDivider} />
//               <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
//                 <Text style={[styles.menuItemTxt, { color: '#ffdfd7' }]}>Log out</Text>
//               </TouchableOpacity>
//             </View>
//           </>
//         )}

//         <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
//           {/* WELCOME BANNER */}
//           <View style={styles.welcomeCard}>
//             <Text style={styles.welcomeTitle}>
//               Welcome {center?.name ? center.name : 'Eco Recycle center'} ！
//             </Text>
//             <Text style={styles.welcomeSub}>Collect, Record, and Make Every Item Count</Text>
//           </View>

//           {/* SQUARE ACTION CARDS (prototype style) */}
//           <View style={styles.grid}>
//             <TouchableOpacity style={styles.squareCard} onPress={goProfile} activeOpacity={0.9}>
//               <View style={styles.squareIcon}><Text style={styles.iconEmoji}>👤</Text></View>
//               <Text style={styles.squareLabel}>Profile Settings</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.squareCard} onPress={goEvents} activeOpacity={0.9}>
//               <View style={styles.squareIcon}><Text style={styles.iconEmoji}>⚙️</Text></View>
//               <Text style={styles.squareLabel}>Event Management</Text>
//             </TouchableOpacity>
//           </View>
//         </ScrollView>
//       </SafeAreaView>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   background: { flex: 1, width: '100%', height: '100%' },
//   safeRoot:   { flex: 1, backgroundColor: 'transparent' },

//   headerRow: {
//     height: 56,
//     paddingHorizontal: 16,
//     backgroundColor: ACCENT,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   headerBtn: {
//     width: 42, height: 42, borderRadius: 21,
//     alignItems: 'center', justifyContent: 'center',
//     backgroundColor: 'rgba(255,255,255,0.12)',
//   },
//   headerBtnTxt: { color: '#fff', fontSize: 18, fontWeight: '900' },
//   headerTitle: {
//     color: '#ffffff', fontSize: 18, fontWeight: '800',
//     textAlign: 'center', flex: 1,
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },

//   // Backdrop + menu
//   backdrop: {
//     ...StyleSheet.absoluteFillObject,
//     top: 56, // sit below header
//     backgroundColor: 'rgba(0,0,0,0.35)',
//     zIndex: 9,
//   },
//   menuSheet: {
//     position: 'absolute',
//     top: 56,
//     left: 12,
//     right: 12,
//     borderRadius: 16,
//     backgroundColor: CARD,
//     borderWidth: 1.5,
//     borderColor: ACCENT,
//     zIndex: 10,
//     shadowColor: '#000',
//     shadowOpacity: 0.45,
//     shadowRadius: 14,
//     shadowOffset: { width: 0, height: 10 },
//     elevation: 14,
//     overflow: 'hidden',
//   },
//   menuItem: {
//     height: 52, paddingHorizontal: 16,
//     justifyContent: 'center',
//   },
//   menuItemTxt: { color: TEXT_L, fontWeight: '900' },
//   menuDivider: { height: 1, backgroundColor: SOFT },

//   // welcome
//   welcomeCard: {
//     margin: 16,
//     padding: 14,
//     borderRadius: 14,
//     backgroundColor: CARD,
//     borderWidth: 1,
//     borderColor: SOFT,
//   },
//   welcomeTitle: { color: TEXT_L, fontWeight: '900', fontSize: 16 },
//   welcomeSub:   { color: TEXT_S, marginTop: 6 },

//   // grid + square cards (like prototype)
//   grid: {
//     paddingHorizontal: 16,
//     gap: 16,
//   },
//   squareCard: {
//     height: 160,
//     borderRadius: 20,
//     backgroundColor: CARD,
//     borderWidth: 1.5,
//     borderColor: SOFT,
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: '#000',
//     shadowOpacity: 0.35,
//     shadowRadius: 16,
//     shadowOffset: { width: 0, height: 10 },
//     elevation: 12,
//   },
//   squareIcon: {
//     width: 68, height: 68, borderRadius: 16,
//     backgroundColor: '#192a12',
//     alignItems: 'center', justifyContent: 'center',
//     borderWidth: 1, borderColor: SOFT,
//     marginBottom: 10,
//   },
//   iconEmoji: { fontSize: 30, color: TEXT_L },
//   squareLabel: {
//     color: TEXT_L,
//     fontWeight: '900',
//     fontSize: 16,
//     textAlign: 'center',
//     paddingHorizontal: 10,
//   },
// });

// components/screens/CenterHomeScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ImageBackground,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width: SCREEN_W } = Dimensions.get('window');

const ACCENT = '#809C13';
const CARD   = '#1E2500';
const SOFT   = 'rgba(255,255,255,0.08)';
const TEXT_L = '#eaf7de';
const TEXT_S = '#cfe6b2';

// Base “square” size we used before:
const BASE_SIZE = Math.min(SCREEN_W - 48, 250);
// New request: keep height, make width slightly narrower (85% of height)
const CARD_H = BASE_SIZE;
const CARD_W = Math.round(BASE_SIZE * 1.25);

export default function CenterHomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [center, setCenter] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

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
      navigation.reset({ index: 0, routes: [{ name: 'LoginScreen' }] });
    } catch (e) {
      Alert.alert('Error', e?.message || 'Failed to log out. Please try again.');
    }
  };

  const goProfile = () => {
    setMenuOpen(false);
    navigation.navigate('CenterProfile');
  };
  const goEvents = () => {
    setMenuOpen(false);
    navigation.navigate('ManageEvents');
  };

  return (
    <ImageBackground
      source={require('../../assets/background_final.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={ACCENT} />
      <View style={{ height: insets.top, backgroundColor: ACCENT }} />

      <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
        {/* HEADER */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            accessibilityLabel="Menu"
            onPress={() => setMenuOpen(v => !v)}
            style={styles.headerBtn}
          >
            <Text style={styles.headerBtnTxt}>≡</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>GreenLoop</Text>
          <View style={{ width: 42 }} />
        </View>

        {/* PROFESSIONAL DROPDOWN MENU */}
        {menuOpen && (
          <>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => setMenuOpen(false)}
              style={styles.backdrop}
            />
            <View style={styles.menuSheet}>
              <TouchableOpacity style={styles.menuItem} onPress={goProfile}>
                <MaterialCommunityIcons name="account-circle-outline" size={22} color={TEXT_L} />
                <Text style={styles.menuItemTxt}>Profile Settings</Text>
                <MaterialCommunityIcons name="chevron-right" size={22} color={TEXT_L} />
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem} onPress={goEvents}>
                <MaterialCommunityIcons name="calendar-cog-outline" size={22} color={TEXT_L} />
                <Text style={styles.menuItemTxt}>Event Management</Text>
                <MaterialCommunityIcons name="chevron-right" size={22} color={TEXT_L} />
              </TouchableOpacity>

              <View style={styles.menuDivider} />

              <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
                <MaterialCommunityIcons name="logout-variant" size={22} color="#ffdfd7" />
                <Text style={[styles.menuItemTxt, { color: '#ffdfd7' }]}>Log out</Text>
                <MaterialCommunityIcons name="chevron-right" size={22} color="#ffdfd7" />
              </TouchableOpacity>
            </View>
          </>
        )}

        <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
          {/* WELCOME BANNER */}
          <View style={styles.welcomeCard}>
            <Text style={styles.welcomeTitle}>
              Welcome {center?.name ? center.name : 'Eco Recycle center'} ！
            </Text>
            <Text style={styles.welcomeSub}>Collect, Record, and Make Every Item Count</Text>
          </View>

          {/* ACTION CARDS (height unchanged; width slightly narrower) */}
          <View style={styles.grid}>
            <TouchableOpacity style={styles.actionCard} onPress={goProfile} activeOpacity={0.92}>
              <View style={styles.actionIcon}>
                <MaterialCommunityIcons name="account-circle-outline" size={44} color={TEXT_L} />
              </View>
              <Text style={styles.actionLabel}>Profile Settings</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} onPress={goEvents} activeOpacity={0.92}>
              <View style={styles.actionIcon}>
                <MaterialCommunityIcons name="tune-variant" size={44} color={TEXT_L} />
              </View>
              <Text style={styles.actionLabel}>Event Management</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  safeRoot:   { flex: 1, backgroundColor: 'transparent' },

  headerRow: {
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: ACCENT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerBtn: {
    width: 42, height: 42, borderRadius: 21,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  headerBtnTxt: { color: '#fff', fontSize: 18, fontWeight: '900' },
  headerTitle: {
    color: '#ffffff', fontSize: 18, fontWeight: '800',
    textAlign: 'center', flex: 1,
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },

  // Backdrop + improved menu
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    top: 56,
    backgroundColor: 'rgba(0,0,0,0.35)',
    zIndex: 9,
  },
  menuSheet: {
    position: 'absolute',
    top: 56,
    left: 12,
    right: 12,
    borderRadius: 16,
    backgroundColor: CARD,
    borderWidth: 1.5,
    borderColor: ACCENT,
    zIndex: 10,
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 14,
    overflow: 'hidden',
  },
  menuItem: {
    height: 52,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'space-between',
  },
  menuItemTxt: { color: TEXT_L, fontWeight: '900', flex: 1, textAlign: 'left' },
  menuDivider: { height: 1, backgroundColor: SOFT },

  // Welcome
  welcomeCard: {
    margin: 16,
    padding: 14,
    borderRadius: 14,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: SOFT,
  },
  welcomeTitle: { color: TEXT_L, fontWeight: '900', fontSize: 16 },
  welcomeSub:   { color: TEXT_S, marginTop: 6 },

  // Grid + action cards (height fixed, width slightly narrower)
  grid: {
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 16,
  },
  actionCard: {
    width: CARD_W,
    height: CARD_H,            // height unchanged from the old square
    borderRadius: 20,
    backgroundColor: CARD,
    borderWidth: 1.5,
    borderColor: SOFT,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
  },
  actionIcon: {
    width: 84, height: 84, borderRadius: 18,
    backgroundColor: '#192a12',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: SOFT,
    marginBottom: 14,
  },
  actionLabel: {
    color: TEXT_L,
    fontWeight: '900',
    fontSize: 18,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
});
