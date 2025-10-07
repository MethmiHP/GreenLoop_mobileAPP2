
// // // // import React, { useEffect, useState } from "react";
// // // // import {
// // // //   View,
// // // //   Text,
// // // //   StyleSheet,
// // // //   TouchableOpacity,
// // // //   Dimensions,
// // // //   ScrollView,
// // // //   Platform,
// // // //   Alert,
// // // //   StatusBar,
// // // // } from "react-native";
// // // // import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// // // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // // import {
// // // //   doc,
// // // //   getDoc,
// // // //   collection,
// // // //   query,
// // // //   orderBy,
// // // //   limit,
// // // //   onSnapshot,
// // // // } from "firebase/firestore";
// // // // import { auth, db } from "../../firebase";

// // // // const { width } = Dimensions.get("window");

// // // // const BG = "#0b1d12";
// // // // const CARD = "#102a19";
// // // // const SOFT = "rgba(255,255,255,0.08)";
// // // // const ACCENT = "#92c21a";
// // // // const TEXT_SUB = "#a7bfae";
// // // // const HIT = { top: 12, bottom: 12, left: 12, right: 12 };

// // // // const BADGE_ICONS = {
// // // //   "Beginner Recycler": "♻️",
// // // //   "Eco Learner": "🌱",
// // // //   "Eco Star": "⭐",
// // // //   "Earth Champion": "🏆",
// // // // };

// // // // export default function HomeScreen({ navigation, route }) {
// // // //   const insets = useSafeAreaInsets();

// // // //   const [userInfo, setUserInfo] = useState(null);
// // // //   const [role, setRole] = useState(null);
// // // //   const [profile, setProfile] = useState(null);
// // // //   const [menuOpen, setMenuOpen] = useState(false);
// // // //   const [flash, setFlash] = useState(null);
// // // //   const [eventsPreview, setEventsPreview] = useState([]);
// // // //   const [optimisticPoints, setOptimisticPoints] = useState(0);

// // // //   useEffect(() => {
// // // //     let t;
// // // //     let t2;
// // // //     if (route?.params?.flash) {
// // // //       setFlash(route.params.flash);
// // // //       t = setTimeout(() => setFlash(null), 10000);
// // // //     }
// // // //     if (route?.params?.addPoints) {
// // // //       setOptimisticPoints(Number(route.params.addPoints) || 0);
// // // //       // clear param so it doesn't accumulate on next visits
// // // //       navigation.setParams({ addPoints: undefined });
// // // //       t2 = setTimeout(() => setOptimisticPoints(0), 120000); // 2 minutes window
// // // //     }
// // // //     return () => {
// // // //       if (t) clearTimeout(t);
// // // //       if (t2) clearTimeout(t2);
// // // //     };
// // // //   }, [route?.params?.flash, route?.params?.addPoints]);

// // // //   useEffect(() => {
// // // //     let unsubscribeUser;

// // // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // // //       if (!u) {
// // // //         setUserInfo(null);
// // // //         setRole(null);
// // // //         setProfile(null);
// // // //         return;
// // // //       }

// // // //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

// // // //       const userRef = doc(db, "users", u.uid);
// // // //       const centerRef = doc(db, "recycleCenters", u.uid);

// // // //       unsubscribeUser = onSnapshot(userRef, async (userSnap) => {
// // // //         if (userSnap.exists()) {
// // // //           const user = userSnap.data();
// // // //           const r = user?.role ?? "customer";
// // // //           setRole(r);

// // // //           if (r === "center") {
// // // //             const centerSnap = await getDoc(centerRef);
// // // //             setProfile(centerSnap.exists() ? centerSnap.data() : user);
// // // //           } else {
// // // //             setProfile(user);
// // // //           }
// // // //         }
// // // //       });
// // // //     });

// // // //     return () => {
// // // //       unsub();
// // // //       unsubscribeUser && unsubscribeUser();
// // // //     };
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));
// // // //     const unsub = onSnapshot(q, (snap) => {
// // // //       const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// // // //       setEventsPreview(items);
// // // //     });
// // // //     return () => unsub();
// // // //   }, []);

// // // //   const handleLogout = async () => {
// // // //     try {
// // // //       await signOut(auth);
// // // //       setMenuOpen(false);
// // // //       navigation.reset({ index: 0, routes: [{ name: "LaunchScreen" }] });
// // // //     } catch (e) {
// // // //       Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
// // // //     }
// // // //   };

// // // //   const displayName =
// // // //     profile?.firstName?.trim()
// // // //       ? `${profile.firstName} ${profile?.lastName || ""}`.trim()
// // // //       : userInfo?.displayName || "there";

// // // //   function getUserLevelByPoints(p) {
// // // //     if (p >= 100) return "Earth Champion";
// // // //     if (p >= 50)  return "Eco Star";
// // // //     if (p >= 20)  return "Eco Learner";
// // // //     return "Beginner Recycler";
// // // //   }

// // // //   const basePoints = Number(profile?.points ?? 0);
// // // //   const points = (basePoints + optimisticPoints);
// // // //   const userLevel = getUserLevelByPoints(points);

// // // //   const levelThresholds = {
// // // //     "Beginner Recycler": 20,
// // // //     "Eco Learner": 50,
// // // //     "Eco Star": 100,
// // // //     "Earth Champion": 100,
// // // //   };
// // // //   const nextLevelPoints = levelThresholds[userLevel] || 0;
// // // //   const progress = Math.min(points / nextLevelPoints, 1);

// // // //   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
// // // //   const goCenters = () => navigation.navigate("RecycleCentersScreen");
// // // //   const goChatbot = () => navigation.navigate("ChatbotScreen");
// // // //   const goProfile = () => navigation.navigate("ProfileScreen");
// // // //   const goEventsList = () => navigation.navigate("EventsListScreen");
// // // //   const notReady = (label) => Alert.alert("Coming soon", `${label} isn’t wired yet.`);

// // // //   const MenuItem = ({ label, icon, onPress }) => (
// // // //     <TouchableOpacity style={styles.menuItem} onPress={onPress} hitSlop={HIT}>
// // // //       <Text style={styles.menuIcon}>{icon}</Text>
// // // //       <Text style={styles.menuText}>{label}</Text>
// // // //     </TouchableOpacity>
// // // //   );

// // // //   function EventCard({ title, onPress }) {
// // // //     return (
// // // //       <TouchableOpacity style={styles.eventCard} onPress={onPress} hitSlop={HIT}>
// // // //         <View style={styles.eventImage}>
// // // //           <Text style={{ fontSize: 18 }}>🌿</Text>
// // // //         </View>
// // // //         <Text style={styles.eventTitle}>{title}</Text>
// // // //       </TouchableOpacity>
// // // //     );
// // // //   }

// // // //   return (
// // // //     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["top", "left", "right"]}>
// // // //       <StatusBar barStyle="light-content" backgroundColor="#10270a" />

// // // //       <View style={[styles.header, { paddingTop: 8 }]}>
// // // //         <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
// // // //           <Text style={styles.iconTxt}>≡</Text>
// // // //         </TouchableOpacity>

// // // //         <Text style={styles.brand}>GreenLoop</Text>

// // // //         <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.navigate("Notifications")} hitSlop={HIT}>
// // // //           <Text style={styles.iconTxt}>🔔</Text>
// // // //         </TouchableOpacity>
// // // //       </View>

// // // //       {flash && (
// // // //         <View style={styles.flashWrap}>
// // // //           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
// // // //           <View style={{ flex: 1 }}>
// // // //             <Text style={styles.flashTitle}>{flash.title}</Text>
// // // //             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
// // // //           </View>
// // // //           <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}>
// // // //             <Text style={styles.flashClose}>✕</Text>
// // // //           </TouchableOpacity>
// // // //         </View>
// // // //       )}

// // // //       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
// // // //         {/* Welcome */}
// // // //         <View style={[styles.card, { marginTop: 6 }]}>
// // // //           <Text style={styles.welcomeLine}>
// // // //             Welcome <Text style={{ color: "#eaf7de", fontWeight: "900" }}>{displayName}</Text>
// // // //           </Text>
// // // //           <Text style={styles.tagline}>
// // // //             Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn Coins
// // // //           </Text>

// // // //           <View style={styles.ctaBanner}>
// // // //             <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
// // // //             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
// // // //               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
// // // //             </TouchableOpacity>
// // // //           </View>
// // // //         </View>

// // // //         {/* Points Card */}
// // // //         <View style={[styles.pointsCard]}>
// // // //           <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
// // // //           <Text style={styles.pointsValue}>{points.toFixed(1)} pts</Text>
// // // //           <Text style={styles.badge}>
// // // //             {BADGE_ICONS[userLevel] || "♻️"} {userLevel}
// // // //           </Text>
// // // //           {userLevel !== "Earth Champion" && (
// // // //             <>
// // // //               <View style={styles.progressContainer}>
// // // //                 <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
// // // //               </View>
// // // //               <Text style={styles.progressText}>
// // // //                 {points}/{nextLevelPoints} points to next badge
// // // //               </Text>
// // // //             </>
// // // //           )}
// // // //         </View>

// // // //         {/* Stats */}
// // // //         <View style={[styles.card, { marginTop: 12 }]}>
// // // //           <View style={styles.statsHeader}>
// // // //             <View style={styles.sproutBadge}><Text style={{ fontSize: 18 }}>🌱</Text></View>
// // // //             <View style={{ marginLeft: 8 }}>
// // // //               <Text style={styles.statsTitle}>Eco level</Text>
// // // //               <Text style={styles.statsLevel}>{userLevel}</Text>
// // // //             </View>
// // // //             <View style={{ flex: 1 }} />
// // // //             <View style={{ alignItems: "flex-end" }}>
// // // //               <Text style={styles.statsTitle}>Total Points</Text>
// // // //               <Text style={styles.pointsVal}>{points}</Text>
// // // //             </View>
// // // //           </View>
// // // //         </View>

// // // //         {/* Events Section */}
// // // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // // //           <Text style={styles.sectionTitle}>Events</Text>
// // // //           <TouchableOpacity onPress={goEventsList} hitSlop={HIT}>
// // // //             <Text style={styles.sectionLink}>View all</Text>
// // // //           </TouchableOpacity>
// // // //         </View>

// // // //         <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
// // // //           {eventsPreview.length === 0 ? (
// // // //             <>
// // // //               <EventCard title="Recycle Day" onPress={goEventsList} />
// // // //               <View style={{ width: 12 }} />
// // // //               <EventCard title="Zero-waste" onPress={goEventsList} />
// // // //             </>
// // // //           ) : (
// // // //             eventsPreview.map((ev) => (
// // // //               <View key={ev.id} style={{ marginRight: 12 }}>
// // // //                 <EventCard title={ev.title} onPress={() => navigation.navigate("EventDetailScreen", { event: ev })} />
// // // //               </View>
// // // //             ))
// // // //           )}
// // // //         </ScrollView>
// // // //       </ScrollView>

// // // //       {/* Side Menu */}
// // // //       {menuOpen && (
// // // //         <View style={styles.menuOverlay}>
// // // //           <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
// // // //           <View style={[styles.menu, { paddingTop: insets.top + 12 }]}>
// // // //             <View style={styles.menuHeader}>
// // // //               <Text style={styles.brandSmall}>GreenLoop</Text>
// // // //             </View>

// // // //             <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
// // // //             <MenuItem label="Profile" icon="👤" onPress={goProfile} />
// // // //             <MenuItem label="Recycle Form" icon="🧾" onPress={openRecycleForm} />
// // // //             <MenuItem label="Recycle Centers" icon="🏢" onPress={goCenters} />
// // // //             <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={goChatbot} />
// // // //             <MenuItem label="Events" icon="📅" onPress={goEventsList} />

// // // //             {role === "center" && (
// // // //               <MenuItem
// // // //                 label="Manage Events"
// // // //                 icon="🛠️"
// // // //                 onPress={() => {
// // // //                   setMenuOpen(false);
// // // //                   navigation.navigate("ManageEventsScreen");
// // // //                 }}
// // // //               />
// // // //             )}

// // // //             <View style={{ height: 12 }} />
// // // //             <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} />
// // // //           </View>
// // // //         </View>
// // // //       )}
// // // //     </SafeAreaView>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   safeRoot: { flex: 1, backgroundColor: BG },
// // // //   header: { paddingBottom: 10, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", backgroundColor: "#23491633" },
// // // //   brand: { flex: 1, textAlign: "center", color: "#eaf7de", fontSize: 20, fontWeight: "800", fontFamily: Platform.select({ ios: "Georgia", android: "serif" }) },
// // // //   circleBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: SOFT, alignItems: "center", justifyContent: "center" },
// // // //   iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },
// // // //   card: { marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD, borderWidth: 1, borderColor: SOFT, shadowColor: "#000", shadowOpacity: 0.22, shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8 },
// // // //   welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
// // // //   tagline: { color: "#cfe6b2", marginTop: 2 },
// // // //   ctaBanner: { marginTop: 10, borderRadius: 14, padding: 12, backgroundColor: "#0f2010", borderWidth: 1, borderColor: SOFT },
// // // //   ctaText: { color: "#cfe6b2", marginBottom: 10 },
// // // //   ctaBtn: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 10, backgroundColor: ACCENT, borderRadius: 12 },
// // // //   ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },
// // // //   pointsCard: { backgroundColor: "#172f10", padding: 16, borderRadius: 12, margin: 16 },
// // // //   pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
// // // //   pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
// // // //   badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },
// // // //   progressContainer: { height: 8, backgroundColor: "#374151", borderRadius: 4, overflow: "hidden", marginVertical: 8 },
// // // //   progressBar: { height: 8, backgroundColor: "#87a60d" },
// // // //   progressText: { color: "#cbd5e1", fontSize: 12 },
// // // //   statsHeader: { flexDirection: "row", alignItems: "center" },
// // // //   sproutBadge: { width: 36, height: 36, borderRadius: 18, backgroundColor: SOFT, alignItems: "center", justifyContent: "center" },
// // // //   statsTitle: { color: TEXT_SUB, fontSize: 12, fontWeight: "700" },
// // // //   statsLevel: { color: "#eaf7de", fontWeight: "900" },
// // // //   pointsVal: { color: "#eaf7de", fontWeight: "900", fontSize: 16 },
// // // //   sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
// // // //   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
// // // //   sectionLink: { color: TEXT_SUB, fontWeight: "700" },
// // // //   eventCard: { width: width * 0.52, backgroundColor: CARD, borderRadius: 16, padding: 12, borderWidth: 1, borderColor: SOFT, marginTop: 8 },
// // // //   eventImage: { height: 96, borderRadius: 12, backgroundColor: "#0f2010", alignItems: "center", justifyContent: "center", marginBottom: 8 },
// // // //   eventTitle: { color: "#eaf7de", fontWeight: "800" },
// // // //   menuOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.35)", flexDirection: "row" },
// // // //   menu: { width: Math.min(300, width * 0.78), backgroundColor: "#0e1f14", paddingBottom: 24, borderTopRightRadius: 12, borderBottomRightRadius: 12, borderRightWidth: 1, borderColor: SOFT },
// // // //   menuHeader: { paddingHorizontal: 18, paddingBottom: 8 },
// // // //   brandSmall: { color: "#eaf7de", fontSize: 18, fontWeight: "900", fontFamily: Platform.select({ ios: "Georgia", android: "serif" }) },
// // // //   menuItem: { flexDirection: "row", alignItems: "center", paddingVertical: 12, paddingHorizontal: 18 },
// // // //   menuIcon: { width: 26, fontSize: 16, color: "#eaf7de" },
// // // //   menuText: { color: "#eaf7de", fontWeight: "700" },
// // // //   flashWrap: { marginHorizontal: 16, marginTop: 8, marginBottom: 8, padding: 12, borderRadius: 14, backgroundColor: "#113018", borderWidth: 1, borderColor: "rgba(255,255,255,0.08)", flexDirection: "row", alignItems: "center" },
// // // //   flashBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#0f2010", alignItems: "center", justifyContent: "center", marginRight: 10 },
// // // //   flashTitle: { color: "#eaf7de", fontWeight: "900" },
// // // //   flashMsg: { color: "#cfe6b2", marginTop: 2 },
// // // //   flashClose: { color: "#cfe6b2", fontWeight: "900", fontSize: 16, paddingHorizontal: 6 },
// // // // });

// // // // components/screens/HomeScreen.js
// // // import React, { useEffect, useState } from "react";
// // // import {
// // //   View,
// // //   Text,
// // //   StyleSheet,
// // //   TouchableOpacity,
// // //   Dimensions,
// // //   ScrollView,
// // //   Platform,
// // //   Alert,
// // //   StatusBar,
// // // } from "react-native";
// // // import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // import {
// // //   doc,
// // //   getDoc,
// // //   collection,
// // //   query,
// // //   orderBy,
// // //   limit,
// // //   onSnapshot,
// // //   updateDoc,
// // //   increment,
// // // } from "firebase/firestore";
// // // import { auth, db } from "../../firebase";

// // // const { width } = Dimensions.get("window");

// // // const BG = "#0b1d12";
// // // const CARD = "#102a19";
// // // const SOFT = "rgba(255,255,255,0.08)";
// // // const ACCENT = "#92c21a";
// // // const TEXT_SUB = "#a7bfae";
// // // const HIT = { top: 12, bottom: 12, left: 12, right: 12 };

// // // const BADGE_ICONS = {
// // //   "Beginner Recycler": "♻️",
// // //   "Eco Learner": "🌱",
// // //   "Eco Star": "⭐",
// // //   "Earth Champion": "🏆",
// // // };

// // // export default function HomeScreen({ navigation, route }) {
// // //   const insets = useSafeAreaInsets();

// // //   const [userInfo, setUserInfo] = useState(null);
// // //   const [role, setRole] = useState(null);
// // //   const [profile, setProfile] = useState(null);
// // //   const [menuOpen, setMenuOpen] = useState(false);
// // //   const [flash, setFlash] = useState(null);
// // //   const [eventsPreview, setEventsPreview] = useState([]);
// // //   const [optimisticPoints, setOptimisticPoints] = useState(0);
// // //   const [appliedNavPoints, setAppliedNavPoints] = useState(false); // avoid double persist

// // //   // Handle flash + optimistic points from navigation params (if any)
// // //   useEffect(() => {
// // //     let t;
// // //     let t2;

// // //     // flash (works with Summary's "flash"-only reset OR any other screen)
// // //     if (route?.params?.flash) {
// // //       setFlash(route.params.flash);
// // //       t = setTimeout(() => setFlash(null), 10000);
// // //     }

// // //     // Back-compat: if someone passes addPoints, show optimistically and persist
// // //     if (route?.params?.addPoints) {
// // //       const add = Number(route.params.addPoints) || 0;
// // //       if (add > 0) {
// // //         setOptimisticPoints(add);
// // //         // Persist to Firestore once we know the user id
// // //         if (userInfo?.uid && !appliedNavPoints) {
// // //           setAppliedNavPoints(true);
// // //           (async () => {
// // //             try {
// // //               await updateDoc(doc(db, "users", userInfo.uid), { points: increment(add) });
// // //             } catch (e) {
// // //               console.log("Failed to persist points:", e?.message);
// // //             } finally {
// // //               // clear the nav param so it can't run twice
// // //               navigation.setParams({ addPoints: undefined });
// // //             }
// // //           })();
// // //         }
// // //         // Clear optimistic bump after 2 minutes
// // //         t2 = setTimeout(() => setOptimisticPoints(0), 120000);
// // //       }
// // //     }

// // //     return () => {
// // //       if (t) clearTimeout(t);
// // //       if (t2) clearTimeout(t2);
// // //     };
// // //   }, [route?.params?.flash, route?.params?.addPoints, userInfo?.uid, appliedNavPoints, navigation]);

// // //   // Auth + live user profile
// // //   useEffect(() => {
// // //     let unsubscribeUser;

// // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // //       if (!u) {
// // //         setUserInfo(null);
// // //         setRole(null);
// // //         setProfile(null);
// // //         setAppliedNavPoints(false);
// // //         return;
// // //       }

// // //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

// // //       const userRef = doc(db, "users", u.uid);
// // //       const centerRef = doc(db, "recycleCenters", u.uid);

// // //       unsubscribeUser = onSnapshot(userRef, async (userSnap) => {
// // //         if (userSnap.exists()) {
// // //           const user = userSnap.data();
// // //           const r = user?.role ?? "customer";
// // //           setRole(r);

// // //           if (r === "center") {
// // //             const centerSnap = await getDoc(centerRef);
// // //             setProfile(centerSnap.exists() ? centerSnap.data() : user);
// // //           } else {
// // //             setProfile(user);
// // //           }
// // //         } else {
// // //           // Fallback if user doc doesn’t exist but recycle center does
// // //           const centerSnap = await getDoc(centerRef);
// // //           if (centerSnap.exists()) {
// // //             setRole("center");
// // //             setProfile(centerSnap.data());
// // //           } else {
// // //             setRole("customer");
// // //             setProfile(null);
// // //           }
// // //         }
// // //       });
// // //     });

// // //     return () => {
// // //       unsub();
// // //       unsubscribeUser && unsubscribeUser();
// // //     };
// // //   }, []);

// // //   // Recent events preview
// // //   useEffect(() => {
// // //     const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));
// // //     const unsub = onSnapshot(q, (snap) => {
// // //       const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// // //       setEventsPreview(items);
// // //     });
// // //     return () => unsub();
// // //   }, []);

// // //   const handleLogout = async () => {
// // //     try {
// // //       await signOut(auth);
// // //       setMenuOpen(false);
// // //       // Go through your landing logic again
// // //       navigation.reset({ index: 0, routes: [{ name: "LaunchScreen" }] });
// // //     } catch (e) {
// // //       Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
// // //     }
// // //   };

// // //   const displayName =
// // //     profile?.firstName?.trim()
// // //       ? `${profile.firstName} ${profile?.lastName || ""}`.trim()
// // //       : userInfo?.displayName || "there";

// // //   function getUserLevelByPoints(p) {
// // //     if (p >= 100) return "Earth Champion";
// // //     if (p >= 50) return "Eco Star";
// // //     if (p >= 20) return "Eco Learner";
// // //     return "Beginner Recycler";
// // //   }

// // //   const basePoints = Number(profile?.points ?? 0);
// // //   const points = basePoints + optimisticPoints; // live server value + temporary bump
// // //   const userLevel = getUserLevelByPoints(points);

// // //   const levelThresholds = {
// // //     "Beginner Recycler": 20,
// // //     "Eco Learner": 50,
// // //     "Eco Star": 100,
// // //     "Earth Champion": 100,
// // //   };
// // //   const nextLevelPoints = levelThresholds[userLevel] || 0;
// // //   const progress = Math.min(nextLevelPoints ? points / nextLevelPoints : 1, 1);

// // //   // Navigation helpers
// // //   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
// // //   const goCenters = () => navigation.navigate("RecycleCentersScreen");
// // //   const goChatbot = () => navigation.navigate("ChatbotScreen");
// // //   const goProfile = () => navigation.navigate("ProfileScreen");
// // //   const goEventsList = () => navigation.navigate("EventsListScreen");
// // //   const notReady = (label) => Alert.alert("Coming soon", `${label} isn’t wired yet.`);

// // //   const MenuItem = ({ label, icon, onPress }) => (
// // //     <TouchableOpacity style={styles.menuItem} onPress={onPress} hitSlop={HIT}>
// // //       <Text style={styles.menuIcon}>{icon}</Text>
// // //       <Text style={styles.menuText}>{label}</Text>
// // //     </TouchableOpacity>
// // //   );

// // //   function EventCard({ title, onPress }) {
// // //     return (
// // //       <TouchableOpacity style={styles.eventCard} onPress={onPress} hitSlop={HIT}>
// // //         <View style={styles.eventImage}>
// // //           <Text style={{ fontSize: 18 }}>🌿</Text>
// // //         </View>
// // //         <Text style={styles.eventTitle}>{title}</Text>
// // //       </TouchableOpacity>
// // //     );
// // //   }

// // //   return (
// // //     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["top", "left", "right"]}>
// // //       <StatusBar barStyle="light-content" backgroundColor="#10270a" />

// // //       <View style={[styles.header, { paddingTop: 8 }]}>
// // //         <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
// // //           <Text style={styles.iconTxt}>≡</Text>
// // //         </TouchableOpacity>

// // //         <Text style={styles.brand}>GreenLoop</Text>

// // //         <TouchableOpacity
// // //           style={styles.circleBtn}
// // //           onPress={() => navigation.navigate("Notifications")}
// // //           hitSlop={HIT}
// // //         >
// // //           <Text style={styles.iconTxt}>🔔</Text>
// // //         </TouchableOpacity>
// // //       </View>

// // //       {flash && (
// // //         <View style={styles.flashWrap}>
// // //           <View style={styles.flashBadge}>
// // //             <Text style={{ fontSize: 14 }}>✅</Text>
// // //           </View>
// // //           <View style={{ flex: 1 }}>
// // //             <Text style={styles.flashTitle}>{flash.title}</Text>
// // //             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
// // //           </View>
// // //           <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}>
// // //             <Text style={styles.flashClose}>✕</Text>
// // //           </TouchableOpacity>
// // //         </View>
// // //       )}

// // //       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
// // //         {/* Welcome */}
// // //         <View style={[styles.card, { marginTop: 6 }]}>
// // //           <Text style={styles.welcomeLine}>
// // //             Welcome <Text style={{ color: "#eaf7de", fontWeight: "900" }}>{displayName}</Text>
// // //           </Text>
// // //           <Text style={styles.tagline}>
// // //             Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn
// // //             Coins
// // //           </Text>

// // //           <View style={styles.ctaBanner}>
// // //             <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
// // //             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
// // //               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
// // //             </TouchableOpacity>
// // //           </View>
// // //         </View>

// // //         {/* Points Card */}
// // //         <View style={[styles.pointsCard]}>
// // //           <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
// // //           <Text style={styles.pointsValue}>{points.toFixed(1)} pts</Text>
// // //           <Text style={styles.badge}>{BADGE_ICONS[userLevel] || "♻️"} {userLevel}</Text>
// // //           {userLevel !== "Earth Champion" && nextLevelPoints > 0 && (
// // //             <>
// // //               <View style={styles.progressContainer}>
// // //                 <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
// // //               </View>
// // //               <Text style={styles.progressText}>
// // //                 {points}/{nextLevelPoints} points to next badge
// // //               </Text>
// // //             </>
// // //           )}
// // //         </View>

// // //         {/* Stats */}
// // //         <View style={[styles.card, { marginTop: 12 }]}>
// // //           <View style={styles.statsHeader}>
// // //             <View style={styles.sproutBadge}>
// // //               <Text style={{ fontSize: 18 }}>🌱</Text>
// // //             </View>
// // //             <View style={{ marginLeft: 8 }}>
// // //               <Text style={styles.statsTitle}>Eco level</Text>
// // //               <Text style={styles.statsLevel}>{userLevel}</Text>
// // //             </View>
// // //             <View style={{ flex: 1 }} />
// // //             <View style={{ alignItems: "flex-end" }}>
// // //               <Text style={styles.statsTitle}>Total Points</Text>
// // //               <Text style={styles.pointsVal}>{points}</Text>
// // //             </View>
// // //           </View>
// // //         </View>

// // //         {/* Events */}
// // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // //           <Text style={styles.sectionTitle}>Events</Text>
// // //           <TouchableOpacity onPress={goEventsList} hitSlop={HIT}>
// // //             <Text style={styles.sectionLink}>View all</Text>
// // //           </TouchableOpacity>
// // //         </View>

// // //         <ScrollView
// // //           horizontal
// // //           showsHorizontalScrollIndicator={false}
// // //           contentContainerStyle={{ paddingHorizontal: 16 }}
// // //         >
// // //           {eventsPreview.length === 0 ? (
// // //             <>
// // //               <EventCard title="Recycle Day" onPress={goEventsList} />
// // //               <View style={{ width: 12 }} />
// // //               <EventCard title="Zero-waste" onPress={goEventsList} />
// // //             </>
// // //           ) : (
// // //             eventsPreview.map((ev) => (
// // //               <View key={ev.id} style={{ marginRight: 12 }}>
// // //                 <EventCard
// // //                   title={ev.title}
// // //                   onPress={() => navigation.navigate("EventDetailScreen", { event: ev })}
// // //                 />
// // //               </View>
// // //             ))
// // //           )}
// // //         </ScrollView>
// // //       </ScrollView>

// // //       {/* Side Menu */}
// // //       {menuOpen && (
// // //         <View style={styles.menuOverlay}>
// // //           <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
// // //           <View style={[styles.menu, { paddingTop: insets.top + 12 }]}>
// // //             <View style={styles.menuHeader}>
// // //               <Text style={styles.brandSmall}>GreenLoop</Text>
// // //             </View>

// // //             <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
// // //             <MenuItem label="Profile" icon="👤" onPress={goProfile} />
// // //             <MenuItem label="Recycle Form" icon="🧾" onPress={openRecycleForm} />
// // //             <MenuItem label="Recycle Centers" icon="🏢" onPress={goCenters} />
// // //             <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={goChatbot} />
// // //             <MenuItem label="Events" icon="📅" onPress={goEventsList} />

// // //             {role === "center" && (
// // //               <MenuItem
// // //                 label="Manage Events"
// // //                 icon="🛠️"
// // //                 onPress={() => {
// // //                   setMenuOpen(false);
// // //                   navigation.navigate("ManageEventsScreen");
// // //                 }}
// // //               />
// // //             )}

// // //             <View style={{ height: 12 }} />
// // //             <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} />
// // //           </View>
// // //         </View>
// // //       )}
// // //     </SafeAreaView>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   safeRoot: { flex: 1, backgroundColor: BG },

// // //   header: {
// // //     paddingBottom: 10,
// // //     paddingHorizontal: 16,
// // //     flexDirection: "row",
// // //     alignItems: "center",
// // //     backgroundColor: "#23491633",
// // //   },
// // //   brand: {
// // //     flex: 1,
// // //     textAlign: "center",
// // //     color: "#eaf7de",
// // //     fontSize: 20,
// // //     fontWeight: "800",
// // //     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
// // //   },
// // //   circleBtn: {
// // //     width: 42,
// // //     height: 42,
// // //     borderRadius: 21,
// // //     backgroundColor: SOFT,
// // //     alignItems: "center",
// // //     justifyContent: "center",
// // //   },
// // //   iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

// // //   card: {
// // //     marginHorizontal: 16,
// // //     padding: 14,
// // //     borderRadius: 18,
// // //     backgroundColor: CARD,
// // //     borderWidth: 1,
// // //     borderColor: SOFT,
// // //     shadowColor: "#000",
// // //     shadowOpacity: 0.22,
// // //     shadowRadius: 10,
// // //     shadowOffset: { width: 0, height: 8 },
// // //     elevation: 8,
// // //   },

// // //   welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
// // //   tagline: { color: "#cfe6b2", marginTop: 2 },

// // //   ctaBanner: {
// // //     marginTop: 10,
// // //     borderRadius: 14,
// // //     padding: 12,
// // //     backgroundColor: "#0f2010",
// // //     borderWidth: 1,
// // //     borderColor: SOFT,
// // //   },
// // //   ctaText: { color: "#cfe6b2", marginBottom: 10 },
// // //   ctaBtn: {
// // //     alignSelf: "flex-start",
// // //     paddingHorizontal: 14,
// // //     paddingVertical: 10,
// // //     backgroundColor: ACCENT,
// // //     borderRadius: 12,
// // //   },
// // //   ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

// // //   pointsCard: { backgroundColor: "#172f10", padding: 16, borderRadius: 12, margin: 16 },
// // //   pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
// // //   pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
// // //   badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },

// // //   progressContainer: {
// // //     height: 8,
// // //     backgroundColor: "#374151",
// // //     borderRadius: 4,
// // //     overflow: "hidden",
// // //     marginVertical: 8,
// // //   },
// // //   progressBar: { height: 8, backgroundColor: "#87a60d" },
// // //   progressText: { color: "#cbd5e1", fontSize: 12 },

// // //   statsHeader: { flexDirection: "row", alignItems: "center" },
// // //   sproutBadge: {
// // //     width: 36,
// // //     height: 36,
// // //     borderRadius: 18,
// // //     backgroundColor: SOFT,
// // //     alignItems: "center",
// // //     justifyContent: "center",
// // //   },
// // //   statsTitle: { color: TEXT_SUB, fontSize: 12, fontWeight: "700" },
// // //   statsLevel: { color: "#eaf7de", fontWeight: "900" },
// // //   pointsVal: { color: "#eaf7de", fontWeight: "900", fontSize: 16 },

// // //   sectionRow: {
// // //     marginTop: 6,
// // //     paddingHorizontal: 16,
// // //     flexDirection: "row",
// // //     alignItems: "center",
// // //     justifyContent: "space-between",
// // //   },
// // //   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
// // //   sectionLink: { color: TEXT_SUB, fontWeight: "700" },

// // //   eventCard: {
// // //     width: width * 0.52,
// // //     backgroundColor: CARD,
// // //     borderRadius: 16,
// // //     padding: 12,
// // //     borderWidth: 1,
// // //     borderColor: SOFT,
// // //     marginTop: 8,
// // //   },
// // //   eventImage: {
// // //     height: 96,
// // //     borderRadius: 12,
// // //     backgroundColor: "#0f2010",
// // //     alignItems: "center",
// // //     justifyContent: "center",
// // //     marginBottom: 8,
// // //   },
// // //   eventTitle: { color: "#eaf7de", fontWeight: "800" },

// // //   // Menu
// // //   menuOverlay: {
// // //     ...StyleSheet.absoluteFillObject,
// // //     backgroundColor: "rgba(0,0,0,0.35)",
// // //     flexDirection: "row",
// // //   },
// // //   menu: {
// // //     width: Math.min(300, width * 0.78),
// // //     backgroundColor: "#0e1f14",
// // //     paddingBottom: 24,
// // //     borderTopRightRadius: 12,
// // //     borderBottomRightRadius: 12,
// // //     borderRightWidth: 1,
// // //     borderColor: SOFT,
// // //   },
// // //   menuHeader: { paddingHorizontal: 18, paddingBottom: 8 },
// // //   brandSmall: {
// // //     color: "#eaf7de",
// // //     fontSize: 18,
// // //     fontWeight: "900",
// // //     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
// // //   },
// // //   menuItem: {
// // //     flexDirection: "row",
// // //     alignItems: "center",
// // //     paddingVertical: 12,
// // //     paddingHorizontal: 18,
// // //   },
// // //   menuIcon: { width: 26, fontSize: 16, color: "#eaf7de" },
// // //   menuText: { color: "#eaf7de", fontWeight: "700" },

// // //   // Flash
// // //   flashWrap: {
// // //     marginHorizontal: 16,
// // //     marginTop: 8,
// // //     marginBottom: 8,
// // //     padding: 12,
// // //     borderRadius: 14,
// // //     backgroundColor: "#113018",
// // //     borderWidth: 1,
// // //     borderColor: "rgba(255,255,255,0.08)",
// // //     flexDirection: "row",
// // //     alignItems: "center",
// // //   },
// // //   flashBadge: {
// // //     width: 32,
// // //     height: 32,
// // //     borderRadius: 16,
// // //     backgroundColor: "#0f2010",
// // //     alignItems: "center",
// // //     justifyContent: "center",
// // //     marginRight: 10,
// // //   },
// // //   flashTitle: { color: "#eaf7de", fontWeight: "900" },
// // //   flashMsg: { color: "#cfe6b2", marginTop: 2 },
// // //   flashClose: { color: "#cfe6b2", fontWeight: "900", fontSize: 16, paddingHorizontal: 6 },
// // // });

// // // components/screens/HomeScreen.js
// // import React, { useEffect, useState, useRef } from "react";
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   TouchableOpacity,
// //   Dimensions,
// //   ScrollView,
// //   Platform,
// //   Alert,
// //   StatusBar,
// // } from "react-native";
// // import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// // import { onAuthStateChanged, signOut } from "firebase/auth";
// // import {
// //   doc,
// //   getDoc,
// //   collection,
// //   query,
// //   orderBy,
// //   limit,
// //   onSnapshot,
// //   updateDoc,
// //   increment,
// // } from "firebase/firestore";
// // import { auth, db } from "../../firebase";

// // const { width } = Dimensions.get("window");

// // const BG = "#0b1d12";
// // const CARD = "#102a19";
// // const SOFT = "rgba(255,255,255,0.08)";
// // const ACCENT = "#92c21a";
// // const TEXT_SUB = "#a7bfae";
// // const HIT = { top: 12, bottom: 12, left: 12, right: 12 };

// // const BADGE_ICONS = {
// //   "Beginner Recycler": "♻️",
// //   "Eco Learner": "🌱",
// //   "Eco Star": "⭐",
// //   "Earth Champion": "🏆",
// // };

// // export default function HomeScreen({ navigation, route }) {
// //   const insets = useSafeAreaInsets();

// //   const [userInfo, setUserInfo] = useState(null);
// //   const [role, setRole] = useState(null);
// //   const [profile, setProfile] = useState(null);
// //   const [menuOpen, setMenuOpen] = useState(false);
// //   const [flash, setFlash] = useState(null);
// //   const [eventsPreview, setEventsPreview] = useState([]);
// //   const [optimisticPoints, setOptimisticPoints] = useState(0);

// //   // Refs to prevent duplicate increments & track awaiting server update
// //   const appliedNavPointsRef = useRef(false);
// //   const awaitingPersistRef = useRef(false);
// //   const unsubscribeUserRef = useRef(null);

// //   // Handle flash + optimistic points from navigation params (if any)
// //   useEffect(() => {
// //     let tFlash;
// //     let tOptClear;

// //     // flash (works with Summary's "flash"-only reset OR any other screen)
// //     if (route?.params?.flash) {
// //       setFlash(route.params.flash);
// //       tFlash = setTimeout(() => setFlash(null), 10000);
// //     }

// //     // Back-compat: if someone passes addPoints, show optimistically and persist once
// //     const addParam = route?.params?.addPoints;
// //     const uid = userInfo?.uid;

// //     if (addParam != null) {
// //       const add = Number(addParam) || 0;
// //       if (add > 0) {
// //         // Always show the optimistic bump immediately
// //         setOptimisticPoints(add);

// //         // Persist exactly once when we have a uid
// //         if (uid && !appliedNavPointsRef.current) {
// //           appliedNavPointsRef.current = true;
// //           awaitingPersistRef.current = true;

// //           (async () => {
// //             try {
// //               await updateDoc(doc(db, "users", uid), { points: increment(add) });
// //             } catch (e) {
// //               console.log("Failed to persist points:", e?.message);
// //               // If we failed, drop optimistic bump to avoid stale extra display
// //               setOptimisticPoints(0);
// //               awaitingPersistRef.current = false;
// //               appliedNavPointsRef.current = false;
// //             } finally {
// //               // Clear the nav param so it can't run twice
// //               navigation.setParams({ addPoints: undefined });
// //             }
// //           })();
// //         }

// //         // Safety net: if snapshot never arrives, clear optimistic bump after 2 minutes
// //         tOptClear = setTimeout(() => setOptimisticPoints(0), 120000);
// //       } else {
// //         // Non-positive add: just clear the param defensively
// //         navigation.setParams({ addPoints: undefined });
// //       }
// //     }

// //     return () => {
// //       if (tFlash) clearTimeout(tFlash);
// //       if (tOptClear) clearTimeout(tOptClear);
// //     };
// //   }, [route?.params?.flash, route?.params?.addPoints, userInfo?.uid, navigation]);

// //   // Auth + live user profile
// //   useEffect(() => {
// //     let unsubscribeAuth;

// //     const unsubAuth = onAuthStateChanged(auth, async (u) => {
// //       // Clean up any prior user snapshot sub when switching users
// //       if (unsubscribeUserRef.current) {
// //         unsubscribeUserRef.current();
// //         unsubscribeUserRef.current = null;
// //       }

// //       if (!u) {
// //         setUserInfo(null);
// //         setRole(null);
// //         setProfile(null);
// //         // Reset guards on logout
// //         appliedNavPointsRef.current = false;
// //         awaitingPersistRef.current = false;
// //         setOptimisticPoints(0);
// //         return;
// //       }

// //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

// //       const userRef = doc(db, "users", u.uid);
// //       const centerRef = doc(db, "recycleCenters", u.uid);

// //       // Subscribe to user doc; use this snapshot to reset optimistic bump when server updates
// //       const unsubUser = onSnapshot(userRef, async (userSnap) => {
// //         if (userSnap.exists()) {
// //           const user = userSnap.data();
// //           const r = user?.role ?? "customer";
// //           setRole(r);

// //           if (r === "center") {
// //             const centerSnap = await getDoc(centerRef);
// //             setProfile(centerSnap.exists() ? centerSnap.data() : user);
// //           } else {
// //             setProfile(user);
// //           }

// //           // If we were awaiting a persisted increment, the snapshot indicates server truth is in
// //           if (awaitingPersistRef.current) {
// //             // Clear optimistic bump so UI = server value (prevents the +0.1/+1 drift)
// //             setOptimisticPoints(0);
// //             awaitingPersistRef.current = false;
// //           }
// //         } else {
// //           // Fallback if user doc doesn’t exist but recycle center does
// //           const centerSnap = await getDoc(centerRef);
// //           if (centerSnap.exists()) {
// //             setRole("center");
// //             setProfile(centerSnap.data());
// //           } else {
// //             setRole("customer");
// //             setProfile(null);
// //           }

// //           if (awaitingPersistRef.current) {
// //             setOptimisticPoints(0);
// //             awaitingPersistRef.current = false;
// //           }
// //         }
// //       });

// //       unsubscribeUserRef.current = unsubUser;
// //     });

// //     unsubscribeAuth = unsubAuth;

// //     return () => {
// //       if (unsubscribeAuth) unsubscribeAuth();
// //       if (unsubscribeUserRef.current) {
// //         unsubscribeUserRef.current();
// //         unsubscribeUserRef.current = null;
// //       }
// //     };
// //   }, []);

// //   // Recent events preview
// //   useEffect(() => {
// //     const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));
// //     const unsub = onSnapshot(q, (snap) => {
// //       const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// //       setEventsPreview(items);
// //     });
// //     return () => unsub();
// //   }, []);

// //   const handleLogout = async () => {
// //     try {
// //       await signOut(auth);
// //       setMenuOpen(false);
// //       // Go through your landing logic again
// //       navigation.reset({ index: 0, routes: [{ name: "LaunchScreen" }] });
// //     } catch (e) {
// //       Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
// //     }
// //   };

// //   const displayName =
// //     profile?.firstName?.trim()
// //       ? `${profile.firstName} ${profile?.lastName || ""}`.trim()
// //       : userInfo?.displayName || "there";

// //   function getUserLevelByPoints(p) {
// //     if (p >= 100) return "Earth Champion";
// //     if (p >= 50) return "Eco Star";
// //     if (p >= 20) return "Eco Learner";
// //     return "Beginner Recycler";
// //   }

// //   const basePoints = Number(profile?.points ?? 0);
// //   // live server value + temporary bump while awaiting server confirmation
// //   const points = basePoints + optimisticPoints;
// //   const userLevel = getUserLevelByPoints(points);

// //   const levelThresholds = {
// //     "Beginner Recycler": 20,
// //     "Eco Learner": 50,
// //     "Eco Star": 100,
// //     "Earth Champion": 100,
// //   };
// //   const nextLevelPoints = levelThresholds[userLevel] || 0;
// //   const progress = Math.min(nextLevelPoints ? points / nextLevelPoints : 1, 1);

// //   // Navigation helpers
// //   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
// //   const goCenters = () => navigation.navigate("RecycleCentersScreen");
// //   const goChatbot = () => navigation.navigate("ChatbotScreen");
// //   const goProfile = () => navigation.navigate("ProfileScreen");
// //   const goEventsList = () => navigation.navigate("EventsListScreen");
// //   const notReady = (label) => Alert.alert("Coming soon", `${label} isn’t wired yet.`);

// //   const MenuItem = ({ label, icon, onPress }) => (
// //     <TouchableOpacity style={styles.menuItem} onPress={onPress} hitSlop={HIT}>
// //       <Text style={styles.menuIcon}>{icon}</Text>
// //       <Text style={styles.menuText}>{label}</Text>
// //     </TouchableOpacity>
// //   );

// //   function EventCard({ title, onPress }) {
// //     return (
// //       <TouchableOpacity style={styles.eventCard} onPress={onPress} hitSlop={HIT}>
// //         <View style={styles.eventImage}>
// //           <Text style={{ fontSize: 18 }}>🌿</Text>
// //         </View>
// //         <Text style={styles.eventTitle}>{title}</Text>
// //       </TouchableOpacity>
// //     );
// //   }

// //   return (
// //     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["top", "left", "right"]}>
// //       <StatusBar barStyle="light-content" backgroundColor="#10270a" />

// //       <View style={[styles.header, { paddingTop: 8 }]}>
// //         <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
// //           <Text style={styles.iconTxt}>≡</Text>
// //         </TouchableOpacity>

// //         <Text style={styles.brand}>GreenLoop</Text>

// //         <TouchableOpacity
// //           style={styles.circleBtn}
// //           onPress={() => navigation.navigate("Notifications")}
// //           hitSlop={HIT}
// //         >
// //           <Text style={styles.iconTxt}>🔔</Text>
// //         </TouchableOpacity>
// //       </View>

// //       {flash && (
// //         <View style={styles.flashWrap}>
// //           <View style={styles.flashBadge}>
// //             <Text style={{ fontSize: 14 }}>✅</Text>
// //           </View>
// //           <View style={{ flex: 1 }}>
// //             <Text style={styles.flashTitle}>{flash.title}</Text>
// //             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
// //           </View>
// //           <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}>
// //             <Text style={styles.flashClose}>✕</Text>
// //           </TouchableOpacity>
// //         </View>
// //       )}

// //       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
// //         {/* Welcome */}
// //         <View style={[styles.card, { marginTop: 6 }]}>
// //           <Text style={styles.welcomeLine}>
// //             Welcome <Text style={{ color: "#eaf7de", fontWeight: "900" }}>{displayName}</Text>
// //           </Text>
// //           <Text style={styles.tagline}>
// //             Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn
// //             Coins
// //           </Text>

// //           <View style={styles.ctaBanner}>
// //             <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
// //             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
// //               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
// //             </TouchableOpacity>
// //           </View>
// //         </View>

// //         {/* Points Card */}
// //         <View style={[styles.pointsCard]}>
// //           <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
// //           <Text style={styles.pointsValue}>{points.toFixed(1)} pts</Text>
// //           <Text style={styles.badge}>{BADGE_ICONS[userLevel] || "♻️"} {userLevel}</Text>
// //           {userLevel !== "Earth Champion" && nextLevelPoints > 0 && (
// //             <>
// //               <View style={styles.progressContainer}>
// //                 <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
// //               </View>
// //               <Text style={styles.progressText}>
// //                 {points}/{nextLevelPoints} points to next badge
// //               </Text>
// //             </>
// //           )}
// //         </View>

// //         {/* Stats */}
// //         <View style={[styles.card, { marginTop: 12 }]}>
// //           <View style={styles.statsHeader}>
// //             <View style={styles.sproutBadge}>
// //               <Text style={{ fontSize: 18 }}>🌱</Text>
// //             </View>
// //             <View style={{ marginLeft: 8 }}>
// //               <Text style={styles.statsTitle}>Eco level</Text>
// //               <Text style={styles.statsLevel}>{userLevel}</Text>
// //             </View>
// //             <View style={{ flex: 1 }} />
// //             <View style={{ alignItems: "flex-end" }}>
// //               <Text style={styles.statsTitle}>Total Points</Text>
// //               <Text style={styles.pointsVal}>{points}</Text>
// //             </View>
// //           </View>
// //         </View>

// //         {/* Events */}
// //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// //           <Text style={styles.sectionTitle}>Events</Text>
// //           <TouchableOpacity onPress={goEventsList} hitSlop={HIT}>
// //             <Text style={styles.sectionLink}>View all</Text>
// //           </TouchableOpacity>
// //         </View>

// //         <ScrollView
// //           horizontal
// //           showsHorizontalScrollIndicator={false}
// //           contentContainerStyle={{ paddingHorizontal: 16 }}
// //         >
// //           {eventsPreview.length === 0 ? (
// //             <>
// //               <EventCard title="Recycle Day" onPress={goEventsList} />
// //               <View style={{ width: 12 }} />
// //               <EventCard title="Zero-waste" onPress={goEventsList} />
// //             </>
// //           ) : (
// //             eventsPreview.map((ev) => (
// //               <View key={ev.id} style={{ marginRight: 12 }}>
// //                 <EventCard
// //                   title={ev.title}
// //                   onPress={() => navigation.navigate("EventDetailScreen", { event: ev })}
// //                 />
// //               </View>
// //             ))
// //           )}
// //         </ScrollView>
// //       </ScrollView>

// //       {/* Side Menu */}
// //       {menuOpen && (
// //         <View style={styles.menuOverlay}>
// //           <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
// //           <View style={[styles.menu, { paddingTop: insets.top + 12 }]}>
// //             <View style={styles.menuHeader}>
// //               <Text style={styles.brandSmall}>GreenLoop</Text>
// //             </View>

// //             <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
// //             <MenuItem label="Profile" icon="👤" onPress={goProfile} />
// //             <MenuItem label="Recycle Form" icon="🧾" onPress={openRecycleForm} />
// //             <MenuItem label="Recycle Centers" icon="🏢" onPress={goCenters} />
// //             <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={goChatbot} />
// //             <MenuItem label="Events" icon="📅" onPress={goEventsList} />

// //             {role === "center" && (
// //               <MenuItem
// //                 label="Manage Events"
// //                 icon="🛠️"
// //                 onPress={() => {
// //                   setMenuOpen(false);
// //                   navigation.navigate("ManageEventsScreen");
// //                 }}
// //               />
// //             )}

// //             <View style={{ height: 12 }} />
// //             <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} />
// //           </View>
// //         </View>
// //       )}
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   safeRoot: { flex: 1, backgroundColor: BG },

// //   header: {
// //     paddingBottom: 10,
// //     paddingHorizontal: 16,
// //     flexDirection: "row",
// //     alignItems: "center",
// //     backgroundColor: "#23491633",
// //   },
// //   brand: {
// //     flex: 1,
// //     textAlign: "center",
// //     color: "#eaf7de",
// //     fontSize: 20,
// //     fontWeight: "800",
// //     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
// //   },
// //   circleBtn: {
// //     width: 42,
// //     height: 42,
// //     borderRadius: 21,
// //     backgroundColor: SOFT,
// //     alignItems: "center",
// //     justifyContent: "center",
// //   },
// //   iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

// //   card: {
// //     marginHorizontal: 16,
// //     padding: 14,
// //     borderRadius: 18,
// //     backgroundColor: CARD,
// //     borderWidth: 1,
// //     borderColor: SOFT,
// //     shadowColor: "#000",
// //     shadowOpacity: 0.22,
// //     shadowRadius: 10,
// //     shadowOffset: { width: 0, height: 8 },
// //     elevation: 8,
// //   },

// //   welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
// //   tagline: { color: "#cfe6b2", marginTop: 2 },

// //   ctaBanner: {
// //     marginTop: 10,
// //     borderRadius: 14,
// //     padding: 12,
// //     backgroundColor: "#0f2010",
// //     borderWidth: 1,
// //     borderColor: SOFT,
// //   },
// //   ctaText: { color: "#cfe6b2", marginBottom: 10 },
// //   ctaBtn: {
// //     alignSelf: "flex-start",
// //     paddingHorizontal: 14,
// //     paddingVertical: 10,
// //     backgroundColor: ACCENT,
// //     borderRadius: 12,
// //   },
// //   ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

// //   pointsCard: { backgroundColor: "#172f10", padding: 16, borderRadius: 12, margin: 16 },
// //   pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
// //   pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
// //   badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },

// //   progressContainer: {
// //     height: 8,
// //     backgroundColor: "#374151",
// //     borderRadius: 4,
// //     overflow: "hidden",
// //     marginVertical: 8,
// //   },
// //   progressBar: { height: 8, backgroundColor: "#87a60d" },
// //   progressText: { color: "#cbd5e1", fontSize: 12 },

// //   statsHeader: { flexDirection: "row", alignItems: "center" },
// //   sproutBadge: {
// //     width: 36,
// //     height: 36,
// //     borderRadius: 18,
// //     backgroundColor: SOFT,
// //     alignItems: "center",
// //     justifyContent: "center",
// //   },
// //   statsTitle: { color: TEXT_SUB, fontSize: 12, fontWeight: "700" },
// //   statsLevel: { color: "#eaf7de", fontWeight: "900" },
// //   pointsVal: { color: "#eaf7de", fontWeight: "900", fontSize: 16 },

// //   sectionRow: {
// //     marginTop: 6,
// //     paddingHorizontal: 16,
// //     flexDirection: "row",
// //     alignItems: "center",
// //     justifyContent: "space-between",
// //   },
// //   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
// //   sectionLink: { color: TEXT_SUB, fontWeight: "700" },

// //   eventCard: {
// //     width: width * 0.52,
// //     backgroundColor: CARD,
// //     borderRadius: 16,
// //     padding: 12,
// //     borderWidth: 1,
// //     borderColor: SOFT,
// //     marginTop: 8,
// //   },
// //   eventImage: {
// //     height: 96,
// //     borderRadius: 12,
// //     backgroundColor: "#0f2010",
// //     alignItems: "center",
// //     justifyContent: "center",
// //     marginBottom: 8,
// //   },
// //   eventTitle: { color: "#eaf7de", fontWeight: "800" },

// //   // Menu
// //   menuOverlay: {
// //     ...StyleSheet.absoluteFillObject,
// //     backgroundColor: "rgba(0,0,0,0.35)",
// //     flexDirection: "row",
// //   },
// //   menu: {
// //     width: Math.min(300, width * 0.78),
// //     backgroundColor: "#0e1f14",
// //     paddingBottom: 24,
// //     borderTopRightRadius: 12,
// //     borderBottomRightRadius: 12,
// //     borderRightWidth: 1,
// //     borderColor: SOFT,
// //   },
// //   menuHeader: { paddingHorizontal: 18, paddingBottom: 8 },
// //   brandSmall: {
// //     color: "#eaf7de",
// //     fontSize: 18,
// //     fontWeight: "900",
// //     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
// //   },
// //   menuItem: {
// //     flexDirection: "row",
// //     alignItems: "center",
// //     paddingVertical: 12,
// //     paddingHorizontal: 18,
// //   },
// //   menuIcon: { width: 26, fontSize: 16, color: "#eaf7de" },
// //   menuText: { color: "#eaf7de", fontWeight: "700" },

// //   // Flash
// //   flashWrap: {
// //     marginHorizontal: 16,
// //     marginTop: 8,
// //     marginBottom: 8,
// //     padding: 12,
// //     borderRadius: 14,
// //     backgroundColor: "#113018",
// //     borderWidth: 1,
// //     borderColor: "rgba(255,255,255,0.08)",
// //     flexDirection: "row",
// //     alignItems: "center",
// //   },
// //   flashBadge: {
// //     width: 32,
// //     height: 32,
// //     borderRadius: 16,
// //     backgroundColor: "#0f2010",
// //     alignItems: "center",
// //     justifyContent: "center",
// //     marginRight: 10,
// //   },
// //   flashTitle: { color: "#eaf7de", fontWeight: "900" },
// //   flashMsg: { color: "#cfe6b2", marginTop: 2 },
// //   flashClose: { color: "#cfe6b2", fontWeight: "900", fontSize: 16, paddingHorizontal: 6 },
// // });

// // components/screens/HomeScreen.js
// import React, { useEffect, useState, useRef } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Dimensions,
//   ScrollView,
//   Platform,
//   Alert,
//   StatusBar,
// } from "react-native";
// import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import {
//   doc,
//   getDoc,
//   collection,
//   query,
//   orderBy,
//   limit,
//   onSnapshot,
// } from "firebase/firestore";
// import { auth, db } from "../../firebase";

// const { width } = Dimensions.get("window");

// const BG = "#0b1d12";
// const CARD = "#102a19";
// const SOFT = "rgba(255,255,255,0.08)";
// const ACCENT = "#92c21a";
// const TEXT_SUB = "#a7bfae";
// const HIT = { top: 12, bottom: 12, left: 12, right: 12 };

// const BADGE_ICONS = {
//   "Beginner Recycler": "♻️",
//   "Eco Learner": "🌱",
//   "Eco Star": "⭐",
//   "Earth Champion": "🏆",
// };

// export default function HomeScreen({ navigation, route }) {
//   const insets = useSafeAreaInsets();

//   const [userInfo, setUserInfo] = useState(null);
//   const [role, setRole] = useState(null);
//   const [profile, setProfile] = useState(null);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [flash, setFlash] = useState(null);
//   const [eventsPreview, setEventsPreview] = useState([]);
//   const [optimisticPoints, setOptimisticPoints] = useState(0);

//   // UI-only handling of flash + optimistic points from navigation params.
//   // IMPORTANT: No Firestore writes here — submit screen is the single source of truth.
//   useEffect(() => {
//     let tFlash;
//     let tOptClear;

//     if (route?.params?.flash) {
//       setFlash(route.params.flash);
//       tFlash = setTimeout(() => setFlash(null), 10000);
//     }

//     const addParam = route?.params?.addPoints;
//     if (addParam != null) {
//       const add = Number(addParam) || 0;
//       if (add > 0) {
//         // Show a temporary optimistic bump while waiting for the snapshot
//         setOptimisticPoints(add);
//         // Clear param immediately so effect won't re-run on re-render
//         navigation.setParams({ addPoints: undefined });

//         // Safety net: clear bump in case snapshot is slow / doesn’t arrive
//         tOptClear = setTimeout(() => setOptimisticPoints(0), 120000);
//       } else {
//         navigation.setParams({ addPoints: undefined });
//       }
//     }

//     return () => {
//       if (tFlash) clearTimeout(tFlash);
//       if (tOptClear) clearTimeout(tOptClear);
//     };
//   }, [route?.params?.flash, route?.params?.addPoints, navigation]);

//   // Auth + live user profile
//   useEffect(() => {
//     let unsubscribeUser;

//     const unsub = onAuthStateChanged(auth, async (u) => {
//       if (!u) {
//         setUserInfo(null);
//         setRole(null);
//         setProfile(null);
//         setOptimisticPoints(0);
//         return;
//       }

//       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

//       const userRef = doc(db, "users", u.uid);
//       const centerRef = doc(db, "recycleCenters", u.uid);

//       unsubscribeUser = onSnapshot(userRef, async (userSnap) => {
//         if (userSnap.exists()) {
//           const user = userSnap.data();
//           const r = user?.role ?? "customer";
//           setRole(r);

//           if (r === "center") {
//             const centerSnap = await getDoc(centerRef);
//             setProfile(centerSnap.exists() ? centerSnap.data() : user);
//           } else {
//             setProfile(user);
//           }

//           // Snapshot is the source of truth — drop any temporary optimistic bump
//           setOptimisticPoints(0);
//         } else {
//           const centerSnap = await getDoc(centerRef);
//           if (centerSnap.exists()) {
//             setRole("center");
//             setProfile(centerSnap.data());
//           } else {
//             setRole("customer");
//             setProfile(null);
//           }
//           setOptimisticPoints(0);
//         }
//       });
//     });

//     return () => {
//       unsub();
//       unsubscribeUser && unsubscribeUser();
//     };
//   }, []);

//   // Recent events preview
//   useEffect(() => {
//     const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));
//     const unsub = onSnapshot(q, (snap) => {
//       const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
//       setEventsPreview(items);
//     });
//     return () => unsub();
//   }, []);

//   const handleLogout = async () => {
//     try {
//       await signOut(auth);
//       setMenuOpen(false);
//       navigation.reset({ index: 0, routes: [{ name: "LaunchScreen" }] });
//     } catch (e) {
//       Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
//     }
//   };

//   const displayName =
//     profile?.firstName?.trim()
//       ? `${profile.firstName} ${profile?.lastName || ""}`.trim()
//       : userInfo?.displayName || "there";

//   function getUserLevelByPoints(p) {
//     if (p >= 100) return "Earth Champion";
//     if (p >= 50) return "Eco Star";
//     if (p >= 20) return "Eco Learner";
//     return "Beginner Recycler";
//   }

//   const basePoints = Number(profile?.points ?? 0);
//   const points = basePoints + optimisticPoints; // UI-only bump; no writes here
//   const userLevel = getUserLevelByPoints(points);

//   const levelThresholds = {
//     "Beginner Recycler": 20,
//     "Eco Learner": 50,
//     "Eco Star": 100,
//     "Earth Champion": 100,
//   };
//   const nextLevelPoints = levelThresholds[userLevel] || 0;
//   const progress = Math.min(nextLevelPoints ? points / nextLevelPoints : 1, 1);

//   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
//   const goCenters = () => navigation.navigate("RecycleCentersScreen");
//   const goChatbot = () => navigation.navigate("ChatbotScreen");
//   const goProfile = () => navigation.navigate("ProfileScreen");
//   const goEventsList = () => navigation.navigate("EventsListScreen");
//   const notReady = (label) => Alert.alert("Coming soon", `${label} isn’t wired yet.`);

//   const MenuItem = ({ label, icon, onPress }) => (
//     <TouchableOpacity style={styles.menuItem} onPress={onPress} hitSlop={HIT}>
//       <Text style={styles.menuIcon}>{icon}</Text>
//       <Text style={styles.menuText}>{label}</Text>
//     </TouchableOpacity>
//   );

//   function EventCard({ title, onPress }) {
//     return (
//       <TouchableOpacity style={styles.eventCard} onPress={onPress} hitSlop={HIT}>
//         <View style={styles.eventImage}>
//           <Text style={{ fontSize: 18 }}>🌿</Text>
//         </View>
//         <Text style={styles.eventTitle}>{title}</Text>
//       </TouchableOpacity>
//     );
//   }

//   return (
//     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["top", "left", "right"]}>
//       <StatusBar barStyle="light-content" backgroundColor="#10270a" />

//       <View style={[styles.header, { paddingTop: 8 }]}>
//         <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
//           <Text style={styles.iconTxt}>≡</Text>
//         </TouchableOpacity>

//         <Text style={styles.brand}>GreenLoop</Text>

//         <TouchableOpacity
//           style={styles.circleBtn}
//           onPress={() => navigation.navigate("Notifications")}
//           hitSlop={HIT}
//         >
//           <Text style={styles.iconTxt}>🔔</Text>
//         </TouchableOpacity>
//       </View>

//       {flash && (
//         <View style={styles.flashWrap}>
//           <View style={styles.flashBadge}>
//             <Text style={{ fontSize: 14 }}>✅</Text>
//           </View>
//           <View style={{ flex: 1 }}>
//             <Text style={styles.flashTitle}>{flash.title}</Text>
//             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
//           </View>
//           <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}>
//             <Text style={styles.flashClose}>✕</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
//         {/* Welcome */}
//         <View style={[styles.card, { marginTop: 6 }]}>
//           <Text style={styles.welcomeLine}>
//             Welcome <Text style={{ color: "#eaf7de", fontWeight: "900" }}>{displayName}</Text>
//           </Text>
//           <Text style={styles.tagline}>
//             Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn
//             Coins
//           </Text>

//           <View style={styles.ctaBanner}>
//             <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
//             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
//               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Points Card */}
//         <View style={[styles.pointsCard]}>
//           <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
//           <Text style={styles.pointsValue}>{points.toFixed(1)} pts</Text>
//           <Text style={styles.badge}>{BADGE_ICONS[userLevel] || "♻️"} {userLevel}</Text>
//           {userLevel !== "Earth Champion" && nextLevelPoints > 0 && (
//             <>
//               <View style={styles.progressContainer}>
//                 <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
//               </View>
//               <Text style={styles.progressText}>
//                 {points}/{nextLevelPoints} points to next badge
//               </Text>
//             </>
//           )}
//         </View>

//         {/* Stats */}
//         <View style={[styles.card, { marginTop: 12 }]}>
//           <View style={styles.statsHeader}>
//             <View style={styles.sproutBadge}>
//               <Text style={{ fontSize: 18 }}>🌱</Text>
//             </View>
//             <View style={{ marginLeft: 8 }}>
//               <Text style={styles.statsTitle}>Eco level</Text>
//               <Text style={styles.statsLevel}>{userLevel}</Text>
//             </View>
//             <View style={{ flex: 1 }} />
//             <View style={{ alignItems: "flex-end" }}>
//               <Text style={styles.statsTitle}>Total Points</Text>
//               <Text style={styles.pointsVal}>{points}</Text>
//             </View>
//           </View>
//         </View>

//         {/* Events */}
//         <View style={[styles.sectionRow, { marginTop: 12 }]}>
//           <Text style={styles.sectionTitle}>Events</Text>
//           <TouchableOpacity onPress={goEventsList} hitSlop={HIT}>
//             <Text style={styles.sectionLink}>View all</Text>
//           </TouchableOpacity>
//         </View>

//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={{ paddingHorizontal: 16 }}
//         >
//           {eventsPreview.length === 0 ? (
//             <>
//               <EventCard title="Recycle Day" onPress={goEventsList} />
//               <View style={{ width: 12 }} />
//               <EventCard title="Zero-waste" onPress={goEventsList} />
//             </>
//           ) : (
//             eventsPreview.map((ev) => (
//               <View key={ev.id} style={{ marginRight: 12 }}>
//                 <EventCard
//                   title={ev.title}
//                   onPress={() => navigation.navigate("EventDetailScreen", { event: ev })}
//                 />
//               </View>
//             ))
//           )}
//         </ScrollView>
//       </ScrollView>

//       {/* Side Menu */}
//       {menuOpen && (
//         <View style={styles.menuOverlay}>
//           <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
//           <View style={[styles.menu, { paddingTop: insets.top + 12 }]}>
//             <View style={styles.menuHeader}>
//               <Text style={styles.brandSmall}>GreenLoop</Text>
//             </View>

//             <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
//             <MenuItem label="Profile" icon="👤" onPress={goProfile} />
//             <MenuItem label="Recycle Form" icon="🧾" onPress={openRecycleForm} />
//             <MenuItem label="Recycle Centers" icon="🏢" onPress={goCenters} />
//             <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={goChatbot} />
//             <MenuItem label="Events" icon="📅" onPress={goEventsList} />

//             {role === "center" && (
//               <MenuItem
//                 label="Manage Events"
//                 icon="🛠️"
//                 onPress={() => {
//                   setMenuOpen(false);
//                   navigation.navigate("ManageEventsScreen");
//                 }}
//               />
//             )}

//             <View style={{ height: 12 }} />
//             <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} />
//           </View>
//         </View>
//       )}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeRoot: { flex: 1, backgroundColor: BG },

//   header: {
//     paddingBottom: 10,
//     paddingHorizontal: 16,
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#23491633",
//   },
//   brand: {
//     flex: 1,
//     textAlign: "center",
//     color: "#eaf7de",
//     fontSize: 20,
//     fontWeight: "800",
//     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
//   },
//   circleBtn: {
//     width: 42,
//     height: 42,
//     borderRadius: 21,
//     backgroundColor: SOFT,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

//   card: {
//     marginHorizontal: 16,
//     padding: 14,
//     borderRadius: 18,
//     backgroundColor: CARD,
//     borderWidth: 1,
//     borderColor: SOFT,
//     shadowColor: "#000",
//     shadowOpacity: 0.22,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 8 },
//     elevation: 8,
//   },

//   welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
//   tagline: { color: "#cfe6b2", marginTop: 2 },

//   ctaBanner: {
//     marginTop: 10,
//     borderRadius: 14,
//     padding: 12,
//     backgroundColor: "#0f2010",
//     borderWidth: 1,
//     borderColor: SOFT,
//   },
//   ctaText: { color: "#cfe6b2", marginBottom: 10 },
//   ctaBtn: {
//     alignSelf: "flex-start",
//     paddingHorizontal: 14,
//     paddingVertical: 10,
//     backgroundColor: ACCENT,
//     borderRadius: 12,
//   },
//   ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

//   pointsCard: { backgroundColor: "#172f10", padding: 16, borderRadius: 12, margin: 16 },
//   pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
//   pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
//   badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },

//   progressContainer: {
//     height: 8,
//     backgroundColor: "#374151",
//     borderRadius: 4,
//     overflow: "hidden",
//     marginVertical: 8,
//   },
//   progressBar: { height: 8, backgroundColor: "#87a60d" },
//   progressText: { color: "#cbd5e1", fontSize: 12 },

//   statsHeader: { flexDirection: "row", alignItems: "center" },
//   sproutBadge: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     backgroundColor: SOFT,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   statsTitle: { color: TEXT_SUB, fontSize: 12, fontWeight: "700" },
//   statsLevel: { color: "#eaf7de", fontWeight: "900" },
//   pointsVal: { color: "#eaf7de", fontWeight: "900", fontSize: 16 },

//   sectionRow: {
//     marginTop: 6,
//     paddingHorizontal: 16,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },
//   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
//   sectionLink: { color: TEXT_SUB, fontWeight: "700" },

//   eventCard: {
//     width: width * 0.52,
//     backgroundColor: CARD,
//     borderRadius: 16,
//     padding: 12,
//     borderWidth: 1,
//     borderColor: SOFT,
//     marginTop: 8,
//   },
//   eventImage: {
//     height: 96,
//     borderRadius: 12,
//     backgroundColor: "#0f2010",
//     alignItems: "center",
//     justifyContent: "center",
//     marginBottom: 8,
//   },
//   eventTitle: { color: "#eaf7de", fontWeight: "800" },

//   // Menu
//   menuOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: "rgba(0,0,0,0.35)",
//     flexDirection: "row",
//   },
//   menu: {
//     width: Math.min(300, width * 0.78),
//     backgroundColor: "#0e1f14",
//     paddingBottom: 24,
//     borderTopRightRadius: 12,
//     borderBottomRightRadius: 12,
//     borderRightWidth: 1,
//     borderColor: SOFT,
//   },
//   menuHeader: { paddingHorizontal: 18, paddingBottom: 8 },
//   brandSmall: {
//     color: "#eaf7de",
//     fontSize: 18,
//     fontWeight: "900",
//     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
//   },
//   menuItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 12,
//     paddingHorizontal: 18,
//   },
//   menuIcon: { width: 26, fontSize: 16, color: "#eaf7de" },
//   menuText: { color: "#eaf7de", fontWeight: "700" },

//   // Flash
//   flashWrap: {
//     marginHorizontal: 16,
//     marginTop: 8,
//     marginBottom: 8,
//     padding: 12,
//     borderRadius: 14,
//     backgroundColor: "#113018",
//     borderWidth: 1,
//     borderColor: "rgba(255,255,255,0.08)",
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   flashBadge: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     backgroundColor: "#0f2010",
//     alignItems: "center",
//     justifyContent: "center",
//     marginRight: 10,
//   },
//   flashTitle: { color: "#eaf7de", fontWeight: "900" },
//   flashMsg: { color: "#cfe6b2", marginTop: 2 },
//   flashClose: { color: "#cfe6b2", fontWeight: "900", fontSize: 16, paddingHorizontal: 6 },
// });

// components/screens/HomeScreen.js
import React, { useEffect, useState } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView,
  Platform, Alert, StatusBar
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, collection, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { auth, db } from "../../firebase";

const { width } = Dimensions.get("window");
const BG = "#0b1d12";
const CARD = "#102a19";
const SOFT = "rgba(255,255,255,0.08)";
const ACCENT = "#92c21a";
const TEXT_SUB = "#a7bfae";
const HIT = { top: 12, bottom: 12, left: 12, right: 12 };

const BADGE_ICONS = {
  "Beginner Recycler": "♻️",
  "Eco Learner": "🌱",
  "Eco Star": "⭐",
  "Earth Champion": "🏆",
};

export default function HomeScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();

  const [userInfo, setUserInfo] = useState(null);
  const [role, setRole] = useState(null);
  const [profile, setProfile] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [flash, setFlash] = useState(null);
  const [eventsPreview, setEventsPreview] = useState([]);

  // Flash only (no optimistic points, no Firestore writes)
  useEffect(() => {
    let tFlash;
    if (route?.params?.flash) {
      setFlash(route.params.flash);
      tFlash = setTimeout(() => setFlash(null), 8000);
      // Clear param so it won't re-trigger on re-render
      navigation.setParams({ flash: undefined, addPoints: undefined });
    }
    return () => { if (tFlash) clearTimeout(tFlash); };
  }, [route?.params?.flash, navigation]);

  // Auth + live user profile (server truth only)
  useEffect(() => {
    let unsubscribeUser;

    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) {
        setUserInfo(null);
        setRole(null);
        setProfile(null);
        return;
      }

      setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

      const userRef = doc(db, "users", u.uid);
      const centerRef = doc(db, "recycleCenters", u.uid);

      unsubscribeUser = onSnapshot(userRef, async (userSnap) => {
        if (userSnap.exists()) {
          const user = userSnap.data();
          const r = user?.role ?? "customer";
          setRole(r);

          if (r === "center") {
            const centerSnap = await getDoc(centerRef);
            setProfile(centerSnap.exists() ? centerSnap.data() : user);
          } else {
            setProfile(user);
          }
        } else {
          const centerSnap = await getDoc(centerRef);
          if (centerSnap.exists()) {
            setRole("center");
            setProfile(centerSnap.data());
          } else {
            setRole("customer");
            setProfile(null);
          }
        }
      });
    });

    return () => {
      unsub();
      unsubscribeUser && unsubscribeUser();
    };
  }, []);

  // Recent events preview
  useEffect(() => {
    const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));
    const unsub = onSnapshot(q, (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setEventsPreview(items);
    });
    return () => unsub();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMenuOpen(false);
      navigation.reset({ index: 0, routes: [{ name: "LaunchScreen" }] });
    } catch (e) {
      Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
    }
  };

  const displayName =
    profile?.firstName?.trim()
      ? `${profile.firstName} ${profile?.lastName || ""}`.trim()
      : userInfo?.displayName || "there";

  function getUserLevelByPoints(p) {
    if (p >= 100) return "Earth Champion";
    if (p >= 50) return "Eco Star";
    if (p >= 20) return "Eco Learner";
    return "Beginner Recycler";
  }

  const basePoints = Number(profile?.points ?? 0);
  const userLevel = getUserLevelByPoints(basePoints);

  const levelThresholds = {
    "Beginner Recycler": 20,
    "Eco Learner": 50,
    "Eco Star": 100,
    "Earth Champion": 100,
  };
  const nextLevelPoints = levelThresholds[userLevel] || 0;
  const progress = Math.min(nextLevelPoints ? basePoints / nextLevelPoints : 1, 1);

  const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
  const goCenters = () => navigation.navigate("RecycleCentersScreen");
  const goChatbot = () => navigation.navigate("ChatbotScreen");
  const goProfile = () => navigation.navigate("ProfileScreen");
  const goEventsList = () => navigation.navigate("EventsListScreen");

  const MenuItem = ({ label, icon, onPress }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} hitSlop={HIT}>
      <Text style={styles.menuIcon}>{icon}</Text>
      <Text style={styles.menuText}>{label}</Text>
    </TouchableOpacity>
  );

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

  return (
    <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["top", "left", "right"]}>
      <StatusBar barStyle="light-content" backgroundColor="#10270a" />

      <View style={[styles.header, { paddingTop: 8 }]}>
        <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
          <Text style={styles.iconTxt}>≡</Text>
        </TouchableOpacity>

        <Text style={styles.brand}>GreenLoop</Text>

        <TouchableOpacity
          style={styles.circleBtn}
          onPress={() => navigation.navigate("Notifications")}
          hitSlop={HIT}
        >
          <Text style={styles.iconTxt}>🔔</Text>
        </TouchableOpacity>
      </View>

      {flash && (
        <View style={styles.flashWrap}>
          <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.flashTitle}>{flash.title || "Success"}</Text>
            {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
          </View>
          <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}>
            <Text style={styles.flashClose}>✕</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
        {/* Welcome */}
        <View style={[styles.card, { marginTop: 6 }]}>
          <Text style={styles.welcomeLine}>
            Welcome <Text style={{ color: "#eaf7de", fontWeight: "900" }}>{displayName}</Text>
          </Text>
          <Text style={styles.tagline}>
            Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn Coins
          </Text>

          <View style={styles.ctaBanner}>
            <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
            <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
              <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Points Card (server truth only) */}
        <View style={[styles.pointsCard]}>
          <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
          <Text style={styles.pointsValue}>{basePoints.toFixed(1)} pts</Text>
          <Text style={styles.badge}>{BADGE_ICONS[userLevel] || "♻️"} {userLevel}</Text>
          {userLevel !== "Earth Champion" && nextLevelPoints > 0 && (
            <>
              <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
              </View>
              <Text style={styles.progressText}>
                {basePoints}/{nextLevelPoints} points to next badge
              </Text>
            </>
          )}
        </View>

        {/* Stats */}
        <View style={[styles.card, { marginTop: 12 }]}>
          <View style={styles.statsHeader}>
            <View style={styles.sproutBadge}><Text style={{ fontSize: 18 }}>🌱</Text></View>
            <View style={{ marginLeft: 8 }}>
              <Text style={styles.statsTitle}>Eco level</Text>
              <Text style={styles.statsLevel}>{userLevel}</Text>
            </View>
            <View style={{ flex: 1 }} />
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.statsTitle}>Total Points</Text>
              <Text style={styles.pointsVal}>{basePoints}</Text>
            </View>
          </View>
        </View>

        {/* Events */}
        <View style={[styles.sectionRow, { marginTop: 12 }]}>
          <Text style={styles.sectionTitle}>Events</Text>
          <TouchableOpacity onPress={() => navigation.navigate("EventsListScreen")} hitSlop={HIT}>
            <Text style={styles.sectionLink}>View all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {eventsPreview.length === 0 ? (
            <>
              <EventCard title="Recycle Day" onPress={() => navigation.navigate("EventsListScreen")} />
              <View style={{ width: 12 }} />
              <EventCard title="Zero-waste" onPress={() => navigation.navigate("EventsListScreen")} />
            </>
          ) : (
            eventsPreview.map((ev) => (
              <View key={ev.id} style={{ marginRight: 12 }}>
                <EventCard title={ev.title} onPress={() => navigation.navigate("EventDetailScreen", { event: ev })} />
              </View>
            ))
          )}
        </ScrollView>
      </ScrollView>

      {/* Side Menu */}
      {menuOpen && (
        <View style={styles.menuOverlay}>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
          <View style={[styles.menu, { paddingTop: insets.top + 12 }]}>
            <View style={styles.menuHeader}><Text style={styles.brandSmall}>GreenLoop</Text></View>

            <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
            <MenuItem label="Profile" icon="👤" onPress={() => navigation.navigate("ProfileScreen")} />
            <MenuItem label="Recycle Form" icon="🧾" onPress={openRecycleForm} />
            <MenuItem label="Recycle Centers" icon="🏢" onPress={() => navigation.navigate("RecycleCentersScreen")} />
            <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={() => navigation.navigate("ChatbotScreen")} />
            <MenuItem label="Events" icon="📅" onPress={() => navigation.navigate("EventsListScreen")} />

            {role === "center" && (
              <MenuItem
                label="Manage Events"
                icon="🛠️"
                onPress={() => {
                  setMenuOpen(false);
                  navigation.navigate("ManageEventsScreen");
                }}
              />
            )}

            <View style={{ height: 12 }} />
            <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: BG },

  header: {
    paddingBottom: 10,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#23491633",
  },
  brand: {
    flex: 1,
    textAlign: "center",
    color: "#eaf7de",
    fontSize: 20,
    fontWeight: "800",
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
  },
  circleBtn: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: SOFT, alignItems: "center", justifyContent: "center",
  },
  iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

  card: {
    marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
    borderWidth: 1, borderColor: SOFT, shadowColor: "#000", shadowOpacity: 0.22,
    shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
  },

  welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
  tagline: { color: "#cfe6b2", marginTop: 2 },

  ctaBanner: { marginTop: 10, borderRadius: 14, padding: 12, backgroundColor: "#0f2010", borderWidth: 1, borderColor: SOFT },
  ctaText: { color: "#cfe6b2", marginBottom: 10 },
  ctaBtn: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 10, backgroundColor: ACCENT, borderRadius: 12 },
  ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

  pointsCard: { backgroundColor: "#172f10", padding: 16, borderRadius: 12, margin: 16 },
  pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
  pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
  badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },

  progressContainer: { height: 8, backgroundColor: "#374151", borderRadius: 4, overflow: "hidden", marginVertical: 8 },
  progressBar: { height: 8, backgroundColor: "#87a60d" },
  progressText: { color: "#cbd5e1", fontSize: 12 },

  statsHeader: { flexDirection: "row", alignItems: "center" },
  sproutBadge: { width: 36, height: 36, borderRadius: 18, backgroundColor: SOFT, alignItems: "center", justifyContent: "center" },
  statsTitle: { color: TEXT_SUB, fontSize: 12, fontWeight: "700" },
  statsLevel: { color: "#eaf7de", fontWeight: "900" },
  pointsVal: { color: "#eaf7de", fontWeight: "900", fontSize: 16 },

  sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { color: "#eaf7de", fontWeight: "900" },
  sectionLink: { color: TEXT_SUB, fontWeight: "700" },

  eventCard: { width: width * 0.52, backgroundColor: CARD, borderRadius: 16, padding: 12, borderWidth: 1, borderColor: SOFT, marginTop: 8 },
  eventImage: { height: 96, borderRadius: 12, backgroundColor: "#0f2010", alignItems: "center", justifyContent: "center", marginBottom: 8 },
  eventTitle: { color: "#eaf7de", fontWeight: "800" },

  menuOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.35)", flexDirection: "row" },
  menu: { width: Math.min(300, width * 0.78), backgroundColor: "#0e1f14", paddingBottom: 24, borderTopRightRadius: 12, borderBottomRightRadius: 12, borderRightWidth: 1, borderColor: SOFT },
  menuHeader: { paddingHorizontal: 18, paddingBottom: 8 },
  brandSmall: { color: "#eaf7de", fontSize: 18, fontWeight: "900", fontFamily: Platform.select({ ios: "Georgia", android: "serif" }) },
  menuItem: { flexDirection: "row", alignItems: "center", paddingVertical: 12, paddingHorizontal: 18 },
  menuIcon: { width: 26, fontSize: 16, color: "#eaf7de" },
  menuText: { color: "#eaf7de", fontWeight: "700" },

  flashWrap: { marginHorizontal: 16, marginTop: 8, marginBottom: 8, padding: 12, borderRadius: 14, backgroundColor: "#113018", borderWidth: 1, borderColor: "rgba(255,255,255,0.08)", flexDirection: "row", alignItems: "center" },
  flashBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#0f2010", alignItems: "center", justifyContent: "center", marginRight: 10 },
  flashTitle: { color: "#eaf7de", fontWeight: "900" },
  flashMsg: { color: "#cfe6b2", marginTop: 2 },
  flashClose: { color: "#cfe6b2", fontWeight: "900", fontSize: 16, paddingHorizontal: 6 },
});
