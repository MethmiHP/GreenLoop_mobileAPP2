// // // // // // components/screens/HomeScreen.js
// // // // // import React, { useEffect, useState, useCallback } from "react";
// // // // // import {
// // // // //   View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView,
// // // // //   Platform, Alert, StatusBar, ImageBackground
// // // // // } from "react-native";
// // // // // import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// // // // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // // // import {
// // // // //   doc, getDoc, collection, query, orderBy, limit, onSnapshot,
// // // // //   where, getCountFromServer
// // // // // } from "firebase/firestore";
// // // // // import { auth, db } from "../../firebase";

// // // // // const { width } = Dimensions.get("window");
// // // // // const BG = "#1E2500";
// // // // // const CARD = "#1E2500";
// // // // // const SOFT = "rgba(255,255,255,0.08)";
// // // // // const ACCENT = "#809C13";
// // // // // const TEXT_SUB = "#a7bfae";
// // // // // const HIT = { top: 12, bottom: 12, left: 12, right: 12 };

// // // // // const BADGE_ICONS = {
// // // // //   "Beginner Recycler": "♻️",
// // // // //   "Eco Learner": "🌱",
// // // // //   "Eco Star": "⭐",
// // // // //   "Earth Champion": "🏆",
// // // // // };

// // // // // export default function HomeScreen({ navigation, route }) {
// // // // //   const insets = useSafeAreaInsets();

// // // // //   const [userInfo, setUserInfo] = useState(null);
// // // // //   const [role, setRole] = useState(null);
// // // // //   const [profile, setProfile] = useState(null);
// // // // //   const [menuOpen, setMenuOpen] = useState(false);
// // // // //   const [flash, setFlash] = useState(null);
// // // // //   const [eventsPreview, setEventsPreview] = useState([]);
// // // // //   const [totalRecycles, setTotalRecycles] = useState(0); // NEW

// // // // //   // Flash only (no optimistic points, no Firestore writes)
// // // // //   useEffect(() => {
// // // // //     let tFlash;
// // // // //     if (route?.params?.flash) {
// // // // //       setFlash(route.params.flash);
// // // // //       tFlash = setTimeout(() => setFlash(null), 8000);
// // // // //       // Clear param so it won't re-trigger on re-render
// // // // //       navigation.setParams({ flash: undefined, addPoints: undefined });
// // // // //     }
// // // // //     return () => { if (tFlash) clearTimeout(tFlash); };
// // // // //   }, [route?.params?.flash, navigation]);

// // // // //   // Helper: count this user's recycle forms (lifetime)
// // // // //   const refreshRecycleCount = useCallback(async (uid) => {
// // // // //     try {
// // // // //       if (!uid) return;
// // // // //       // prefer 'uid' field; if your oldest docs only have 'userId', add a fallback query
// // // // //       const q1 = query(collection(db, "recycleForms"), where("uid", "==", uid));
// // // // //       const snap1 = await getCountFromServer(q1);
// // // // //       let count = snap1.data().count || 0;

// // // // //       // Fallback for legacy docs that may only have userId (optional)
// // // // //       if (count === 0) {
// // // // //         const q2 = query(collection(db, "recycleForms"), where("userId", "==", uid));
// // // // //         const snap2 = await getCountFromServer(q2);
// // // // //         count = Math.max(count, snap2.data().count || 0);
// // // // //       }

// // // // //       setTotalRecycles(count);
// // // // //     } catch (e) {
// // // // //       console.log("[Home] recycle count error:", e?.code, e?.message);
// // // // //       // keep UI stable; you can show a toast/alert if you prefer
// // // // //     }
// // // // //   }, []);

// // // // //   // Auth + live user profile (server truth only)
// // // // //   useEffect(() => {
// // // // //     let unsubscribeUser;

// // // // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // // // //       if (!u) {
// // // // //         setUserInfo(null);
// // // // //         setRole(null);
// // // // //         setProfile(null);
// // // // //         setTotalRecycles(0); // reset
// // // // //         return;
// // // // //       }

// // // // //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

// // // // //       const userRef = doc(db, "users", u.uid);
// // // // //       const centerRef = doc(db, "recycleCenters", u.uid);

// // // // //       unsubscribeUser = onSnapshot(userRef, async (userSnap) => {
// // // // //         if (userSnap.exists()) {
// // // // //           const user = userSnap.data();
// // // // //           const r = user?.role ?? "customer";
// // // // //           setRole(r);

// // // // //           if (r === "center") {
// // // // //             const centerSnap = await getDoc(centerRef);
// // // // //             setProfile(centerSnap.exists() ? centerSnap.data() : user);
// // // // //           } else {
// // // // //             setProfile(user);
// // // // //           }
// // // // //         } else {
// // // // //           const centerSnap = await getDoc(centerRef);
// // // // //           if (centerSnap.exists()) {
// // // // //             setRole("center");
// // // // //             setProfile(centerSnap.data());
// // // // //           } else {
// // // // //             setRole("customer");
// // // // //             setProfile(null);
// // // // //           }
// // // // //         }
// // // // //       });
// // // // //     });

// // // // //     return () => {
// // // // //       unsub();
// // // // //       unsubscribeUser && unsubscribeUser();
// // // // //     };
// // // // //   }, []);

// // // // //   // Recalculate count whenever uid is known or points change (after a submission)
// // // // //   useEffect(() => {
// // // // //     if (userInfo?.uid) {
// // // // //       refreshRecycleCount(userInfo.uid);
// // // // //     }
// // // // //   }, [userInfo?.uid, profile?.points, refreshRecycleCount]);

// // // // //   // Recent events preview
// // // // //   useEffect(() => {
// // // // //     const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));
// // // // //     const unsub = onSnapshot(q, (snap) => {
// // // // //       const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// // // // //       setEventsPreview(items);
// // // // //     });
// // // // //     return () => unsub();
// // // // //   }, []);

// // // // //   const handleLogout = async () => {
// // // // //     try {
// // // // //       await signOut(auth);
// // // // //       setMenuOpen(false);
// // // // //       navigation.reset({ index: 0, routes: [{ name: "LaunchScreen" }] });
// // // // //     } catch (e) {
// // // // //       Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
// // // // //     }
// // // // //   };

// // // // //   const displayName =
// // // // //     profile?.firstName?.trim()
// // // // //       ? `${profile.firstName} ${profile?.lastName || ""}`.trim()
// // // // //       : userInfo?.displayName || "there";

// // // // //   function getUserLevelByPoints(p) {
// // // // //     if (p >= 100) return "Earth Champion";
// // // // //     if (p >= 50) return "Eco Star";
// // // // //     if (p >= 20) return "Eco Learner";
// // // // //     return "Beginner Recycler";
// // // // //   }

// // // // //   const basePoints = Number(profile?.points ?? 0);
// // // // //   const userLevel = getUserLevelByPoints(basePoints);

// // // // //   const levelThresholds = {
// // // // //     "Beginner Recycler": 20,
// // // // //     "Eco Learner": 50,
// // // // //     "Eco Star": 100,
// // // // //     "Earth Champion": 100,
// // // // //   };
// // // // //   const nextLevelPoints = levelThresholds[userLevel] || 0;
// // // // //   const progress = Math.min(nextLevelPoints ? basePoints / nextLevelPoints : 1, 1);

// // // // //   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
// // // // //   const goCenters = () => navigation.navigate("RecycleCentersScreen");
// // // // //   const goChatbot = () => navigation.navigate("ChatbotScreen");
// // // // //   const goProfile = () => navigation.navigate("ProfileScreen");

// // // // //   const MenuItem = ({ label, icon, onPress }) => (
// // // // //     <TouchableOpacity style={styles.menuItem} onPress={onPress} hitSlop={HIT}>
// // // // //       <Text style={styles.menuIcon}>{icon}</Text>
// // // // //       <Text style={styles.menuText}>{label}</Text>
// // // // //     </TouchableOpacity>
// // // // //   );

// // // // //   function EventCard({ title, onPress }) {
// // // // //     return (
// // // // //       <TouchableOpacity style={styles.eventCard} onPress={onPress} hitSlop={HIT}>
// // // // //         <View style={styles.eventImage}>
// // // // //           <Text style={{ fontSize: 18 }}>🌿</Text>
// // // // //         </View>
// // // // //         <Text style={styles.eventTitle}>{title}</Text>
// // // // //       </TouchableOpacity>
// // // // //     );
// // // // //   }

// // // // //   return (
// // // // //     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["left", "right"]}>
// // // // //       <StatusBar barStyle="light-content" backgroundColor="#809C13" />

// // // // //       {/* Home background image */}
// // // // //       <ImageBackground
// // // // //         source={require("../../assets/background_final.png")}
// // // // //         style={StyleSheet.absoluteFillObject}
// // // // //         resizeMode="cover"
// // // // //       />

// // // // //       <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
// // // // //         <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
// // // // //           <Text style={styles.iconTxt}>≡</Text>
// // // // //         </TouchableOpacity>

// // // // //         <Text style={styles.brand}>GreenLoop</Text>

// // // // //         <TouchableOpacity
// // // // //           style={styles.circleBtn}
// // // // //           onPress={() => navigation.navigate("Notifications")}
// // // // //           hitSlop={HIT}
// // // // //         >
// // // // //           <Text style={styles.iconTxt}>🔔</Text>
// // // // //         </TouchableOpacity>
// // // // //       </View>

// // // // //       {flash && (
// // // // //         <View style={styles.flashWrap}>
// // // // //           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
// // // // //           <View style={{ flex: 1 }}>
// // // // //             <Text style={styles.flashTitle}>{flash.title || "Success"}</Text>
// // // // //             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
// // // // //           </View>
// // // // //           <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}>
// // // // //             <Text style={styles.flashClose}>✕</Text>
// // // // //           </TouchableOpacity>
// // // // //         </View>
// // // // //       )}

// // // // //       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
// // // // //         {/* Welcome */}
// // // // //         <View style={[styles.card, { marginTop: 6 }]}>
// // // // //           <Text style={styles.welcomeLine}>
// // // // //             Welcome <Text style={{ color: "#eaf7de", fontWeight: "900" }}>{displayName}</Text>
// // // // //           </Text>
// // // // //           <Text style={styles.tagline}>
// // // // //             Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn Coins
// // // // //           </Text>

// // // // //           <View style={styles.ctaBanner}>
// // // // //             <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
// // // // //             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
// // // // //               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
// // // // //             </TouchableOpacity>
// // // // //           </View>
// // // // //         </View>

// // // // //         {/* Points Card (server truth only) */}
// // // // //         <View style={[styles.pointsCard]}>
// // // // //           <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
// // // // //           <Text style={styles.pointsValue}>{basePoints.toFixed(1)} pts</Text>
// // // // //           <Text style={styles.badge}>{BADGE_ICONS[userLevel] || "♻️"} {userLevel}</Text>
// // // // //           {userLevel !== "Earth Champion" && nextLevelPoints > 0 && (
// // // // //             <>
// // // // //               <View style={styles.progressContainer}>
// // // // //                 <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
// // // // //               </View>
// // // // //               <Text style={styles.progressText}>
// // // // //                 {basePoints}/{nextLevelPoints} points to next badge
// // // // //               </Text>
// // // // //             </>
// // // // //           )}
// // // // //         </View>

// // // // //         {/* Stats
// // // // //         <View style={[styles.card, { marginTop: 12 }]}>
// // // // //           <View style={styles.statsHeader}>
// // // // //             <View style={styles.sproutBadge}><Text style={{ fontSize: 18 }}>🌱</Text></View>
// // // // //             <View style={{ marginLeft: 8 }}>
// // // // //               <Text style={styles.statsTitle}>Eco level</Text>
// // // // //               <Text style={styles.statsLevel}>{userLevel}</Text>
// // // // //             </View>
// // // // //             <View style={{ flex: 1 }} />
// // // // //             <View style={{ alignItems: "flex-end" }}>
// // // // //               <Text style={styles.statsTitle}>Total Points</Text>
// // // // //               <Text style={styles.pointsVal}>{basePoints}</Text>
// // // // //             </View>
// // // // //           </View>
// // // // //         </View> */}

// // // // //         {/* Analytics preview + View All */}
// // // // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // // // //           <Text style={styles.sectionTitle}>Analytics</Text>
// // // // //           <TouchableOpacity onPress={() => navigation.navigate("UserAnalyticsScreen")} hitSlop={HIT}>
// // // // //             <Text style={styles.sectionLink}>View all</Text>
// // // // //           </TouchableOpacity>
// // // // //         </View>

// // // // //         <View style={[styles.card, { marginTop: 8 }]}>
// // // // //           <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
// // // // //             <View style={{ alignItems: "center", flex: 1 }}>
// // // // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>{totalRecycles}</Text>
// // // // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Total Recycles</Text>
// // // // //             </View>
// // // // //             <View style={{ alignItems: "center", flex: 1 }}>
// // // // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// // // // //                 {Number(profile?.points ?? 0).toFixed(1)}
// // // // //               </Text>
// // // // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Earned Points</Text>
// // // // //             </View>
// // // // //             <View style={{ alignItems: "center", flex: 1 }}>
// // // // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// // // // //                 {BADGE_ICONS[
// // // // //                   (profile?.points != null)
// // // // //                     ? (profile.points >= 100 ? 'Earth Champion'
// // // // //                       : profile.points >= 50 ? 'Eco Star'
// // // // //                       : profile.points >= 20 ? 'Eco Learner'
// // // // //                       : 'Beginner Recycler')
// // // // //                     : 'Beginner Recycler'
// // // // //                 ]}
// // // // //               </Text>
// // // // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Current Badge</Text>
// // // // //             </View>
// // // // //           </View>
// // // // //         </View>

// // // // //         {/* Events */}
// // // // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // // // //           <Text style={styles.sectionTitle}>Events</Text>
// // // // //           <TouchableOpacity onPress={() => navigation.navigate("EventsListScreen")} hitSlop={HIT}>
// // // // //             <Text style={styles.sectionLink}>View all</Text>
// // // // //           </TouchableOpacity>
// // // // //         </View>

// // // // //         <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
// // // // //           {eventsPreview.length === 0 ? (
// // // // //             <>
// // // // //               <EventCard title="Recycle Day" onPress={() => navigation.navigate("EventsListScreen")} />
// // // // //               <View style={{ width: 12 }} />
// // // // //               <EventCard title="Zero-waste" onPress={() => navigation.navigate("EventsListScreen")} />
// // // // //             </>
// // // // //           ) : (
// // // // //             eventsPreview.map((ev) => (
// // // // //               <View key={ev.id} style={{ marginRight: 12 }}>
// // // // //                 <EventCard title={ev.title} onPress={() => navigation.navigate("EventDetailScreen", { event: ev })} />
// // // // //               </View>
// // // // //             ))
// // // // //           )}
// // // // //         </ScrollView>
// // // // //       </ScrollView>

// // // // //       {/* Side Menu */}
// // // // //       {menuOpen && (
// // // // //         <View style={styles.menuOverlay}>
// // // // //           <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
// // // // //           <View style={[styles.menu, { paddingTop: insets.top + 12 }]}>
// // // // //             <View style={styles.menuHeader}><Text style={styles.brandSmall}>GreenLoop</Text></View>

// // // // //             <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
// // // // //             <MenuItem label="Profile" icon="👤" onPress={() => navigation.navigate("ProfileScreen")} />
// // // // //             <MenuItem label="Recycle Form" icon="🧾" onPress={openRecycleForm} />
// // // // //             <MenuItem label="Recycle Centers" icon="🏢" onPress={() => navigation.navigate("RecycleCentersScreen")} />
// // // // //             <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={() => navigation.navigate("ChatbotScreen")} />
// // // // //             <MenuItem label="Events" icon="📅" onPress={() => navigation.navigate("EventsListScreen")} />

// // // // //             {role === "center" && (
// // // // //               <MenuItem
// // // // //                 label="Manage Events"
// // // // //                 icon="🛠️"
// // // // //                 onPress={() => {
// // // // //                   setMenuOpen(false);
// // // // //                   navigation.navigate("ManageEventsScreen");
// // // // //                 }}
// // // // //               />
// // // // //             )}

// // // // //             <View style={{ height: 12 }} />
// // // // //             <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} />
// // // // //           </View>
// // // // //         </View>
// // // // //       )}
// // // // //     </SafeAreaView>
// // // // //   );
// // // // // }

// // // // // const styles = StyleSheet.create({
// // // // //   safeRoot: { flex: 1, backgroundColor: BG },

// // // // //   header: {
// // // // //     paddingBottom: 10,
// // // // //     paddingHorizontal: 16,
// // // // //     flexDirection: "row",
// // // // //     alignItems: "center",
// // // // //     backgroundColor: "#809C13",
// // // // //   },
// // // // //   brand: {
// // // // //     flex: 1,
// // // // //     textAlign: "center",
// // // // //     color: "#eaf7de",
// // // // //     fontSize: 20,
// // // // //     fontWeight: "800",
// // // // //     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
// // // // //   },
// // // // //   circleBtn: {
// // // // //     width: 42, height: 42, borderRadius: 21,
// // // // //     backgroundColor: SOFT, alignItems: "center", justifyContent: "center",
// // // // //   },
// // // // //   iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

// // // // //   card: {
// // // // //     marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
// // // // //     borderWidth: 1, borderColor: SOFT, shadowColor: "#000", shadowOpacity: 0.22,
// // // // //     shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
// // // // //   },

// // // // //   welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
// // // // //   tagline: { color: "#cfe6b2", marginTop: 2 },

// // // // //   ctaBanner: { marginTop: 10, borderRadius: 14, padding: 12, backgroundColor: "#1E2500", borderWidth: 1, borderColor: SOFT },
// // // // //   ctaText: { color: "#cfe6b2", marginBottom: 10 },
// // // // //   ctaBtn: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 10, backgroundColor: ACCENT, borderRadius: 12 },
// // // // //   ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

// // // // //   pointsCard: { backgroundColor: "#1E2500", padding: 16, borderRadius: 12, margin: 16 },
// // // // //   pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
// // // // //   pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
// // // // //   badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },

// // // // //   progressContainer: { height: 8, backgroundColor: "#374151", borderRadius: 4, overflow: "hidden", marginVertical: 8 },
// // // // //   progressBar: { height: 8, backgroundColor: "#87a60d" },
// // // // //   progressText: { color: "#cbd5e1", fontSize: 12 },

// // // // //   statsHeader: { flexDirection: "row", alignItems: "center" },
// // // // //   sproutBadge: { width: 36, height: 36, borderRadius: 18, backgroundColor: SOFT, alignItems: "center", justifyContent: "center" },
// // // // //   statsTitle: { color: TEXT_SUB, fontSize: 12, fontWeight: "700" },
// // // // //   statsLevel: { color: "#eaf7de", fontWeight: "900" },
// // // // //   pointsVal: { color: "#eaf7de", fontWeight: "900", fontSize: 16 },

// // // // //   sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
// // // // //   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
// // // // //   sectionLink: { color: TEXT_SUB, fontWeight: "700" },

// // // // //   eventCard: { width: width * 0.52, backgroundColor: CARD, borderRadius: 16, padding: 12, borderWidth: 1, borderColor: SOFT, marginTop: 8 },
// // // // //   eventImage: { height: 96, borderRadius: 12, backgroundColor: "#1E2500", alignItems: "center", justifyContent: "center", marginBottom: 8 },
// // // // //   eventTitle: { color: "#eaf7de", fontWeight: "800" },

// // // // //   menuOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.35)", flexDirection: "row" },
// // // // //   menu: { width: Math.min(300, width * 0.78), backgroundColor: "#1E2500", paddingBottom: 24, borderTopRightRadius: 12, borderBottomRightRadius: 12, borderRightWidth: 1, borderColor: SOFT },
// // // // //   menuHeader: { paddingHorizontal: 18, paddingBottom: 8 },
// // // // //   brandSmall: { color: "#eaf7de", fontSize: 18, fontWeight: "900", fontFamily: Platform.select({ ios: "Georgia", android: "serif" }) },
// // // // //   menuItem: { flexDirection: "row", alignItems: "center", paddingVertical: 12, paddingHorizontal: 18 },
// // // // //   menuIcon: { width: 26, fontSize: 16, color: "#eaf7de" },
// // // // //   menuText: { color: "#eaf7de", fontWeight: "700" },

// // // // //   flashWrap: { marginHorizontal: 16, marginTop: 8, marginBottom: 8, padding: 12, borderRadius: 14, backgroundColor: "#113018", borderWidth: 1, borderColor: "rgba(255,255,255,0.08)", flexDirection: "row", alignItems: "center" },
// // // // //   flashBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#1E2500", alignItems: "center", justifyContent: "center", marginRight: 10 },
// // // // //   flashTitle: { color: "#eaf7de", fontWeight: "900" },
// // // // //   flashMsg: { color: "#cfe6b2", marginTop: 2 },
// // // // //   flashClose: { color: "#cfe6b2", fontWeight: "900", fontSize: 16, paddingHorizontal: 6 },
// // // // // });


// // // // // components/screens/HomeScreen.js
// // // // // import React, { useEffect, useState, useCallback } from "react";
// // // // // import {
// // // // //   View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView,
// // // // //   Platform, Alert, StatusBar, ImageBackground
// // // // // } from "react-native";
// // // // // import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// // // // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // // // import {
// // // // //   doc, getDoc, collection, query, orderBy, limit, onSnapshot,
// // // // //   where, getCountFromServer
// // // // // } from "firebase/firestore";
// // // // // import { auth, db } from "../../firebase";

// // // // // const { width } = Dimensions.get("window");
// // // // // const BG = "#1E2500";
// // // // // const CARD = "#1E2500";
// // // // // const SOFT = "rgba(255,255,255,0.08)";
// // // // // const ACCENT = "#809C13";
// // // // // const TEXT_SUB = "#a7bfae";
// // // // // const HIT = { top: 12, bottom: 12, left: 12, right: 12 };

// // // // // const BADGE_ICONS = {
// // // // //   "Beginner Recycler": "♻️",
// // // // //   "Eco Learner": "🌱",
// // // // //   "Eco Star": "⭐",
// // // // //   "Earth Champion": "🏆",
// // // // // };

// // // // // export default function HomeScreen({ navigation, route }) {
// // // // //   const insets = useSafeAreaInsets();

// // // // //   const [userInfo, setUserInfo] = useState(null);
// // // // //   const [role, setRole] = useState(null);
// // // // //   const [profile, setProfile] = useState(null);
// // // // //   const [menuOpen, setMenuOpen] = useState(false);
// // // // //   const [flash, setFlash] = useState(null);
// // // // //   const [eventsPreview, setEventsPreview] = useState([]);
// // // // //   const [totalRecycles, setTotalRecycles] = useState(0); // NEW

// // // // //   // Flash only
// // // // //   useEffect(() => {
// // // // //     let tFlash;
// // // // //     if (route?.params?.flash) {
// // // // //       setFlash(route.params.flash);
// // // // //       tFlash = setTimeout(() => setFlash(null), 8000);
// // // // //       navigation.setParams({ flash: undefined, addPoints: undefined });
// // // // //     }
// // // // //     return () => { if (tFlash) clearTimeout(tFlash); };
// // // // //   }, [route?.params?.flash, navigation]);

// // // // //   // Count recycle forms
// // // // //   const refreshRecycleCount = useCallback(async (uid) => {
// // // // //     try {
// // // // //       if (!uid) return;
// // // // //       const q1 = query(collection(db, "recycleForms"), where("uid", "==", uid));
// // // // //       const snap1 = await getCountFromServer(q1);
// // // // //       let count = snap1.data().count || 0;

// // // // //       if (count === 0) {
// // // // //         const q2 = query(collection(db, "recycleForms"), where("userId", "==", uid));
// // // // //         const snap2 = await getCountFromServer(q2);
// // // // //         count = Math.max(count, snap2.data().count || 0);
// // // // //       }

// // // // //       setTotalRecycles(count);
// // // // //     } catch (e) {
// // // // //       console.log("[Home] recycle count error:", e?.code, e?.message);
// // // // //     }
// // // // //   }, []);

// // // // //   // Auth + live profile
// // // // //   useEffect(() => {
// // // // //     let unsubscribeUser;

// // // // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // // // //       if (!u) {
// // // // //         setUserInfo(null);
// // // // //         setRole(null);
// // // // //         setProfile(null);
// // // // //         setTotalRecycles(0);
// // // // //         return;
// // // // //       }

// // // // //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

// // // // //       const userRef = doc(db, "users", u.uid);
// // // // //       const centerRef = doc(db, "recycleCenters", u.uid);

// // // // //       unsubscribeUser = onSnapshot(userRef, async (userSnap) => {
// // // // //         if (userSnap.exists()) {
// // // // //           const user = userSnap.data();
// // // // //           const r = user?.role ?? "customer";
// // // // //           setRole(r);

// // // // //           if (r === "center") {
// // // // //             const centerSnap = await getDoc(centerRef);
// // // // //             setProfile(centerSnap.exists() ? centerSnap.data() : user);
// // // // //           } else {
// // // // //             setProfile(user);
// // // // //           }
// // // // //         } else {
// // // // //           const centerSnap = await getDoc(centerRef);
// // // // //           if (centerSnap.exists()) {
// // // // //             setRole("center");
// // // // //             setProfile(centerSnap.data());
// // // // //           } else {
// // // // //             setRole("customer");
// // // // //             setProfile(null);
// // // // //           }
// // // // //         }
// // // // //       });
// // // // //     });

// // // // //     return () => {
// // // // //       unsub();
// // // // //       unsubscribeUser && unsubscribeUser();
// // // // //     };
// // // // //   }, []);

// // // // //   useEffect(() => {
// // // // //     if (userInfo?.uid) {
// // // // //       refreshRecycleCount(userInfo.uid);
// // // // //     }
// // // // //   }, [userInfo?.uid, profile?.points, refreshRecycleCount]);

// // // // //   // Recent events preview
// // // // //   useEffect(() => {
// // // // //     const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));
// // // // //     const unsub = onSnapshot(q, (snap) => {
// // // // //       const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// // // // //       setEventsPreview(items);
// // // // //     });
// // // // //     return () => unsub();
// // // // //   }, []);

// // // // //   const handleLogout = async () => {
// // // // //     try {
// // // // //       await signOut(auth);
// // // // //       setMenuOpen(false);
// // // // //       navigation.reset({ index: 0, routes: [{ name: "LaunchScreen" }] });
// // // // //     } catch (e) {
// // // // //       Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
// // // // //     }
// // // // //   };

// // // // //   const displayName =
// // // // //     profile?.firstName?.trim()
// // // // //       ? `${profile.firstName} ${profile?.lastName || ""}`.trim()
// // // // //       : userInfo?.displayName || "there";

// // // // //   function getUserLevelByPoints(p) {
// // // // //     if (p >= 100) return "Earth Champion";
// // // // //     if (p >= 50) return "Eco Star";
// // // // //     if (p >= 20) return "Eco Learner";
// // // // //     return "Beginner Recycler";
// // // // //   }

// // // // //   const basePoints = Number(profile?.points ?? 0);
// // // // //   const userLevel = getUserLevelByPoints(basePoints);

// // // // //   const levelThresholds = {
// // // // //     "Beginner Recycler": 20,
// // // // //     "Eco Learner": 50,
// // // // //     "Eco Star": 100,
// // // // //     "Earth Champion": 100,
// // // // //   };
// // // // //   const nextLevelPoints = levelThresholds[userLevel] || 0;
// // // // //   const progress = Math.min(nextLevelPoints ? basePoints / nextLevelPoints : 1, 1);

// // // // //   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
// // // // //   const goCenters = () => navigation.navigate("RecycleCentersScreen");
// // // // //   const goChatbot = () => navigation.navigate("ChatbotScreen");
// // // // //   const goProfile = () => navigation.navigate("ProfileScreen");

// // // // //   const MenuItem = ({ label, icon, onPress }) => (
// // // // //     <TouchableOpacity style={styles.menuItem} onPress={onPress} hitSlop={HIT}>
// // // // //       <Text style={styles.menuIcon}>{icon}</Text>
// // // // //       <Text style={styles.menuText}>{label}</Text>
// // // // //     </TouchableOpacity>
// // // // //   );

// // // // //   function EventCard({ title, onPress }) {
// // // // //     return (
// // // // //       <TouchableOpacity style={styles.eventCard} onPress={onPress} hitSlop={HIT}>
// // // // //         <View style={styles.eventImage}>
// // // // //           <Text style={{ fontSize: 18 }}>🌿</Text>
// // // // //         </View>
// // // // //         <Text style={styles.eventTitle}>{title}</Text>
// // // // //       </TouchableOpacity>
// // // // //     );
// // // // //   }

// // // // //   return (
// // // // //     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["left", "right"]}>
// // // // //       <StatusBar barStyle="light-content" backgroundColor="#809C13" />

// // // // //       <ImageBackground
// // // // //         source={require("../../assets/background_final.png")}
// // // // //         style={StyleSheet.absoluteFillObject}
// // // // //         resizeMode="cover"
// // // // //       />

// // // // //       <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
// // // // //         <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
// // // // //           <Text style={styles.iconTxt}>≡</Text>
// // // // //         </TouchableOpacity>

// // // // //         <Text style={styles.brand}>GreenLoop</Text>

// // // // //         <TouchableOpacity
// // // // //           style={styles.circleBtn}
// // // // //           onPress={() => navigation.navigate("Notifications")}
// // // // //           hitSlop={HIT}
// // // // //         >
// // // // //           <Text style={styles.iconTxt}>🔔</Text>
// // // // //         </TouchableOpacity>
// // // // //       </View>

// // // // //       {flash && (
// // // // //         <View style={styles.flashWrap}>
// // // // //           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
// // // // //           <View style={{ flex: 1 }}>
// // // // //             <Text style={styles.flashTitle}>{flash.title || "Success"}</Text>
// // // // //             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
// // // // //           </View>
// // // // //           <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}>
// // // // //             <Text style={styles.flashClose}>✕</Text>
// // // // //           </TouchableOpacity>
// // // // //         </View>
// // // // //       )}

// // // // //       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
// // // // //         <View style={[styles.card, { marginTop: 6 }]}>
// // // // //           <Text style={styles.welcomeLine}>
// // // // //             Welcome <Text style={{ color: "#eaf7de", fontWeight: "900" }}>{displayName}</Text>
// // // // //           </Text>
// // // // //           <Text style={styles.tagline}>
// // // // //             Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn Coins
// // // // //           </Text>

// // // // //           <View style={styles.ctaBanner}>
// // // // //             <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
// // // // //             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
// // // // //               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
// // // // //             </TouchableOpacity>
// // // // //           </View>
// // // // //         </View>

// // // // //         <View style={[styles.pointsCard]}>
// // // // //           <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
// // // // //           <Text style={styles.pointsValue}>{basePoints.toFixed(1)} pts</Text>
// // // // //           <Text style={styles.badge}>{BADGE_ICONS[userLevel] || "♻️"} {userLevel}</Text>
// // // // //           {userLevel !== "Earth Champion" && nextLevelPoints > 0 && (
// // // // //             <>
// // // // //               <View style={styles.progressContainer}>
// // // // //                 <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
// // // // //               </View>
// // // // //               <Text style={styles.progressText}>
// // // // //                 {basePoints}/{nextLevelPoints} points to next badge
// // // // //               </Text>
// // // // //             </>
// // // // //           )}
// // // // //         </View>

// // // // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // // // //           <Text style={styles.sectionTitle}>Analytics</Text>
// // // // //           <TouchableOpacity onPress={() => navigation.navigate("UserAnalyticsScreen")} hitSlop={HIT}>
// // // // //             <Text style={styles.sectionLink}>View all</Text>
// // // // //           </TouchableOpacity>
// // // // //         </View>

// // // // //         <View style={[styles.card, { marginTop: 8 }]}>
// // // // //           <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
// // // // //             <View style={{ alignItems: "center", flex: 1 }}>
// // // // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>{totalRecycles}</Text>
// // // // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Total Recycles</Text>
// // // // //             </View>
// // // // //             <View style={{ alignItems: "center", flex: 1 }}>
// // // // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// // // // //                 {Number(profile?.points ?? 0).toFixed(1)}
// // // // //               </Text>
// // // // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Earned Points</Text>
// // // // //             </View>
// // // // //             <View style={{ alignItems: "center", flex: 1 }}>
// // // // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// // // // //                 {BADGE_ICONS[
// // // // //                   (profile?.points != null)
// // // // //                     ? (profile.points >= 100 ? 'Earth Champion'
// // // // //                       : profile.points >= 50 ? 'Eco Star'
// // // // //                       : profile.points >= 20 ? 'Eco Learner'
// // // // //                       : 'Beginner Recycler')
// // // // //                     : 'Beginner Recycler'
// // // // //                 ]}
// // // // //               </Text>
// // // // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Current Badge</Text>
// // // // //             </View>
// // // // //           </View>
// // // // //         </View>

// // // // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // // // //           <Text style={styles.sectionTitle}>Events</Text>
// // // // //           <TouchableOpacity onPress={() => navigation.navigate("EventsListScreen")} hitSlop={HIT}>
// // // // //             <Text style={styles.sectionLink}>View all</Text>
// // // // //           </TouchableOpacity>
// // // // //         </View>

// // // // //         <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
// // // // //           {eventsPreview.length === 0 ? (
// // // // //             <>
// // // // //               <EventCard title="Recycle Day" onPress={() => navigation.navigate("EventsListScreen")} />
// // // // //               <View style={{ width: 12 }} />
// // // // //               <EventCard title="Zero-waste" onPress={() => navigation.navigate("EventsListScreen")} />
// // // // //             </>
// // // // //           ) : (
// // // // //             eventsPreview.map((ev) => (
// // // // //               <View key={ev.id} style={{ marginRight: 12 }}>
// // // // //                 <EventCard title={ev.title} onPress={() => navigation.navigate("EventDetailScreen", { event: ev })} />
// // // // //               </View>
// // // // //             ))
// // // // //           )}
// // // // //         </ScrollView>
// // // // //       </ScrollView>

// // // // //       {/* Side Menu - opens from LEFT */}
// // // // //       {menuOpen && (
// // // // //         <View style={styles.menuOverlay}>
// // // // //           <View style={[styles.menuLeft, { paddingTop: insets.top + 12 }]}>
// // // // //             <View style={styles.menuHeader}><Text style={styles.brandSmall}>GreenLoop</Text></View>

// // // // //             <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
// // // // //             <MenuItem label="Profile" icon="👤" onPress={() => navigation.navigate("ProfileScreen")} />
// // // // //             <MenuItem label="Recycle Form" icon="🧾" onPress={openRecycleForm} />
// // // // //             <MenuItem label="Recycle Centers" icon="🏢" onPress={() => navigation.navigate("RecycleCentersScreen")} />
// // // // //             <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={() => navigation.navigate("ChatbotScreen")} />
// // // // //             <MenuItem label="Events" icon="📅" onPress={() => navigation.navigate("EventsListScreen")} />

// // // // //             {role === "center" && (
// // // // //               <MenuItem
// // // // //                 label="Manage Events"
// // // // //                 icon="🛠️"
// // // // //                 onPress={() => {
// // // // //                   setMenuOpen(false);
// // // // //                   navigation.navigate("ManageEventsScreen");
// // // // //                 }}
// // // // //               />
// // // // //             )}

// // // // //             <View style={{ height: 12 }} />
// // // // //             <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} />
// // // // //           </View>

// // // // //           {/* Tap outside to close */}
// // // // //           <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
// // // // //         </View>
// // // // //       )}
// // // // //     </SafeAreaView>
// // // // //   );
// // // // // }

// // // // // const styles = StyleSheet.create({
// // // // //   safeRoot: { flex: 1, backgroundColor: BG },

// // // // //   header: {
// // // // //     paddingBottom: 10,
// // // // //     paddingHorizontal: 16,
// // // // //     flexDirection: "row",
// // // // //     alignItems: "center",
// // // // //     backgroundColor: "#809C13",
// // // // //   },
// // // // //   brand: {
// // // // //     flex: 1,
// // // // //     textAlign: "center",
// // // // //     color: "#eaf7de",
// // // // //     fontSize: 20,
// // // // //     fontWeight: "800",
// // // // //     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
// // // // //   },
// // // // //   circleBtn: {
// // // // //     width: 42, height: 42, borderRadius: 21,
// // // // //     backgroundColor: SOFT, alignItems: "center", justifyContent: "center",
// // // // //   },
// // // // //   iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

// // // // //   card: {
// // // // //     marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
// // // // //     borderWidth: 1, borderColor: SOFT, shadowColor: "#000", shadowOpacity: 0.22,
// // // // //     shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
// // // // //   },

// // // // //   welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
// // // // //   tagline: { color: "#cfe6b2", marginTop: 2 },

// // // // //   ctaBanner: { marginTop: 10, borderRadius: 14, padding: 12, backgroundColor: "#1E2500", borderWidth: 1, borderColor: SOFT },
// // // // //   ctaText: { color: "#cfe6b2", marginBottom: 10 },
// // // // //   ctaBtn: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 10, backgroundColor: ACCENT, borderRadius: 12 },
// // // // //   ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

// // // // //   pointsCard: { backgroundColor: "#1E2500", padding: 16, borderRadius: 12, margin: 16 },
// // // // //   pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
// // // // //   pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
// // // // //   badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },

// // // // //   progressContainer: { height: 8, backgroundColor: "#374151", borderRadius: 4, overflow: "hidden", marginVertical: 8 },
// // // // //   progressBar: { height: 8, backgroundColor: "#87a60d" },
// // // // //   progressText: { color: "#cbd5e1", fontSize: 12 },

// // // // //   sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
// // // // //   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
// // // // //   sectionLink: { color: TEXT_SUB, fontWeight: "700" },

// // // // //   eventCard: { backgroundColor: CARD, borderRadius: 16, padding: 12, width: width * 0.4, borderWidth: 1, borderColor: SOFT },
// // // // //   eventImage: { height: 80, borderRadius: 12, backgroundColor: "#2a3510", alignItems: "center", justifyContent: "center", marginBottom: 8 },
// // // // //   eventTitle: { color: "#fff", fontWeight: "700" },

// // // // //   menuOverlay: {
// // // // //     ...StyleSheet.absoluteFillObject, flexDirection: "row",
// // // // //     backgroundColor: "rgba(0,0,0,0.4)",
// // // // //   },
// // // // //   menuLeft: {
// // // // //     width: width * 0.72, height: "100%", backgroundColor: "#111509",
// // // // //     paddingHorizontal: 16, shadowColor: "#000", shadowOpacity: 0.4,
// // // // //     shadowRadius: 8, shadowOffset: { width: 4, height: 0 }, elevation: 12,
// // // // //   },
// // // // //   menuHeader: { paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: SOFT, marginBottom: 16 },
// // // // //   brandSmall: { fontSize: 20, fontWeight: "900", color: "#eaf7de", letterSpacing: 0.4 },
// // // // //   menuItem: { flexDirection: "row", alignItems: "center", marginBottom: 18 },
// // // // //   menuIcon: { fontSize: 20, width: 30 },
// // // // //   menuText: { color: "#eaf7de", fontSize: 15, fontWeight: "700" },

// // // // //   flashWrap: {
// // // // //     flexDirection: "row", backgroundColor: "#1e2b16", paddingHorizontal: 12, paddingVertical: 10,
// // // // //     alignItems: "center", marginHorizontal: 16, marginTop: 12, borderRadius: 12, borderWidth: 1, borderColor: "#384f2d",
// // // // //   },
// // // // //   flashBadge: { width: 30, alignItems: "center", justifyContent: "center", marginRight: 10 },
// // // // //   flashTitle: { color: "#d5f0c4", fontWeight: "800", fontSize: 15 },
// // // // //   flashMsg: { color: "#c8e3b3", fontSize: 13 },
// // // // //   flashClose: { color: "#b4ccaf", fontSize: 18, fontWeight: "900" },
// // // // // });




// // // // // // components/screens/HomeScreen.js
// // // // // import React, { useEffect, useState, useCallback } from "react";
// // // // // import {
// // // // //   View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView,
// // // // //   Platform, Alert, StatusBar, ImageBackground
// // // // // } from "react-native";
// // // // // import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// // // // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // // // import {
// // // // //   doc, getDoc, collection, query, orderBy, limit, onSnapshot,
// // // // //   where, getCountFromServer
// // // // // } from "firebase/firestore";
// // // // // import { auth, db } from "../../firebase";

// // // // // const { width } = Dimensions.get("window");
// // // // // const BG = "#1E2500";
// // // // // const CARD = "#1E2500";
// // // // // const SOFT = "rgba(255,255,255,0.08)";
// // // // // const ACCENT = "#809C13";
// // // // // const TEXT_SUB = "#a7bfae";
// // // // // const HIT = { top: 12, bottom: 12, left: 12, right: 12 };

// // // // // const BADGE_ICONS = {
// // // // //   "Beginner Recycler": "♻️",
// // // // //   "Eco Learner": "🌱",
// // // // //   "Eco Star": "⭐",
// // // // //   "Earth Champion": "🏆",
// // // // // };

// // // // // export default function HomeScreen({ navigation, route }) {
// // // // //   const insets = useSafeAreaInsets();

// // // // //   const [userInfo, setUserInfo] = useState(null);
// // // // //   const [role, setRole] = useState(null);
// // // // //   const [profile, setProfile] = useState(null);
// // // // //   const [menuOpen, setMenuOpen] = useState(false);
// // // // //   const [flash, setFlash] = useState(null);
// // // // //   const [eventsPreview, setEventsPreview] = useState([]);
// // // // //   const [totalRecycles, setTotalRecycles] = useState(0);

// // // // //   // Flash only
// // // // //   useEffect(() => {
// // // // //     let tFlash;
// // // // //     if (route?.params?.flash) {
// // // // //       setFlash(route.params.flash);
// // // // //       tFlash = setTimeout(() => setFlash(null), 8000);
// // // // //       navigation.setParams({ flash: undefined, addPoints: undefined });
// // // // //     }
// // // // //     return () => { if (tFlash) clearTimeout(tFlash); };
// // // // //   }, [route?.params?.flash, navigation]);

// // // // //   // Count recycle forms
// // // // //   const refreshRecycleCount = useCallback(async (uid) => {
// // // // //     try {
// // // // //       if (!uid) return;
// // // // //       const q1 = query(collection(db, "recycleForms"), where("uid", "==", uid));
// // // // //       const snap1 = await getCountFromServer(q1);
// // // // //       let count = snap1.data().count || 0;

// // // // //       if (count === 0) {
// // // // //         const q2 = query(collection(db, "recycleForms"), where("userId", "==", uid));
// // // // //         const snap2 = await getCountFromServer(q2);
// // // // //         count = Math.max(count, snap2.data().count || 0);
// // // // //       }

// // // // //       setTotalRecycles(count);
// // // // //     } catch (e) {
// // // // //       console.log("[Home] recycle count error:", e?.code, e?.message);
// // // // //     }
// // // // //   }, []);

// // // // //   // Auth + live profile
// // // // //   useEffect(() => {
// // // // //     let unsubscribeUser;

// // // // //     const unsub = onAuthStateChanged(auth, async (u) => {
// // // // //       if (!u) {
// // // // //         setUserInfo(null);
// // // // //         setRole(null);
// // // // //         setProfile(null);
// // // // //         setTotalRecycles(0);
// // // // //         return;
// // // // //       }

// // // // //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

// // // // //       const userRef = doc(db, "users", u.uid);
// // // // //       const centerRef = doc(db, "recycleCenters", u.uid);

// // // // //       unsubscribeUser = onSnapshot(userRef, async (userSnap) => {
// // // // //         if (userSnap.exists()) {
// // // // //           const user = userSnap.data();
// // // // //           const r = user?.role ?? "customer";
// // // // //           setRole(r);

// // // // //           if (r === "center") {
// // // // //             const centerSnap = await getDoc(centerRef);
// // // // //             setProfile(centerSnap.exists() ? centerSnap.data() : user);
// // // // //           } else {
// // // // //             setProfile(user);
// // // // //           }
// // // // //         } else {
// // // // //           const centerSnap = await getDoc(centerRef);
// // // // //           if (centerSnap.exists()) {
// // // // //             setRole("center");
// // // // //             setProfile(centerSnap.data());
// // // // //           } else {
// // // // //             setRole("customer");
// // // // //             setProfile(null);
// // // // //           }
// // // // //         }
// // // // //       });
// // // // //     });

// // // // //     return () => {
// // // // //       unsub();
// // // // //       unsubscribeUser && unsubscribeUser();
// // // // //     };
// // // // //   }, []);

// // // // //   useEffect(() => {
// // // // //     if (userInfo?.uid) {
// // // // //       refreshRecycleCount(userInfo.uid);
// // // // //     }
// // // // //   }, [userInfo?.uid, profile?.points, refreshRecycleCount]);

// // // // //   // Recent events preview
// // // // //   useEffect(() => {
// // // // //     const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));
// // // // //     const unsub = onSnapshot(q, (snap) => {
// // // // //       const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// // // // //       setEventsPreview(items);
// // // // //     });
// // // // //     return () => unsub();
// // // // //   }, []);

// // // // //   const handleLogout = async () => {
// // // // //     try {
// // // // //       await signOut(auth);
// // // // //       setMenuOpen(false);
// // // // //       navigation.reset({ index: 0, routes: [{ name: "LoginScreen" }] });
// // // // //     } catch (e) {
// // // // //       Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
// // // // //     }
// // // // //   };

// // // // //   const displayName =
// // // // //     profile?.firstName?.trim()
// // // // //       ? `${profile.firstName} ${profile?.lastName || ""}`.trim()
// // // // //       : userInfo?.displayName || "there";

// // // // //   function getUserLevelByPoints(p) {
// // // // //     if (p >= 100) return "Earth Champion";
// // // // //     if (p >= 50) return "Eco Star";
// // // // //     if (p >= 20) return "Eco Learner";
// // // // //     return "Beginner Recycler";
// // // // //   }

// // // // //   const basePoints = Number(profile?.points ?? 0);
// // // // //   const userLevel = getUserLevelByPoints(basePoints);

// // // // //   const levelThresholds = {
// // // // //     "Beginner Recycler": 20,
// // // // //     "Eco Learner": 50,
// // // // //     "Eco Star": 100,
// // // // //     "Earth Champion": 100,
// // // // //   };
// // // // //   const nextLevelPoints = levelThresholds[userLevel] || 0;
// // // // //   const progress = Math.min(nextLevelPoints ? basePoints / nextLevelPoints : 1, 1);

// // // // //   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
// // // // //   const goCenters = () => navigation.navigate("RecycleCentersScreen");
// // // // //   const goChatbot = () => navigation.navigate("ChatbotScreen");
// // // // //   const goProfile = () => navigation.navigate("ProfileScreen");

// // // // //   const MenuItem = ({ label, icon, onPress, isDivider = false, isLogout = false }) => {
// // // // //     if (isDivider) {
// // // // //       return <View style={styles.menuDivider} />;
// // // // //     }
    
// // // // //     return (
// // // // //       <TouchableOpacity 
// // // // //         style={[styles.menuItem, isLogout && styles.menuItemLogout]} 
// // // // //         onPress={onPress} 
// // // // //         hitSlop={HIT}
// // // // //         activeOpacity={0.7}
// // // // //       >
// // // // //         <View style={styles.menuIconContainer}>
// // // // //           <Text style={[styles.menuIcon, isLogout && styles.menuIconLogout]}>{icon}</Text>
// // // // //         </View>
// // // // //         <Text style={[styles.menuText, isLogout && styles.menuTextLogout]}>{label}</Text>
// // // // //         <Text style={[styles.menuArrow, isLogout && { opacity: 0 }]}>›</Text>
// // // // //       </TouchableOpacity>
// // // // //     );
// // // // //   };

// // // // //   function EventCard({ title, onPress }) {
// // // // //     return (
// // // // //       <TouchableOpacity style={styles.eventCard} onPress={onPress} hitSlop={HIT}>
// // // // //         <View style={styles.eventImage}>
// // // // //           <Text style={{ fontSize: 18 }}>🌿</Text>
// // // // //         </View>
// // // // //         <Text style={styles.eventTitle}>{title}</Text>
// // // // //       </TouchableOpacity>
// // // // //     );
// // // // //   }

// // // // //   return (
// // // // //     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["left", "right"]}>
// // // // //       <StatusBar barStyle="light-content" backgroundColor="#809C13" />

// // // // //       <ImageBackground
// // // // //         source={require("../../assets/background_final.png")}
// // // // //         style={StyleSheet.absoluteFillObject}
// // // // //         resizeMode="cover"
// // // // //       />

// // // // //       <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
// // // // //         <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
// // // // //           <Text style={styles.iconTxt}>≡</Text>
// // // // //         </TouchableOpacity>

// // // // //         <Text style={styles.brand}>GreenLoop</Text>

// // // // //         <TouchableOpacity
// // // // //           style={styles.circleBtn}
// // // // //           onPress={() => navigation.navigate("Notifications")}
// // // // //           hitSlop={HIT}
// // // // //         >
// // // // //           <Text style={styles.iconTxt}>🔔</Text>
// // // // //         </TouchableOpacity>
// // // // //       </View>

// // // // //       {flash && (
// // // // //         <View style={styles.flashWrap}>
// // // // //           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
// // // // //           <View style={{ flex: 1 }}>
// // // // //             <Text style={styles.flashTitle}>{flash.title || "Success"}</Text>
// // // // //             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
// // // // //           </View>
// // // // //           <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}>
// // // // //             <Text style={styles.flashClose}>✕</Text>
// // // // //           </TouchableOpacity>
// // // // //         </View>
// // // // //       )}

// // // // //       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
// // // // //         <View style={[styles.card, { marginTop: 6 }]}>
// // // // //           <Text style={styles.welcomeLine}>
// // // // //             Welcome <Text style={{ color: "#eaf7de", fontWeight: "900" }}>{displayName}</Text>
// // // // //           </Text>
// // // // //           <Text style={styles.tagline}>
// // // // //             Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn Coins
// // // // //           </Text>

// // // // //           <View style={styles.ctaBanner}>
// // // // //             <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
// // // // //             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
// // // // //               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
// // // // //             </TouchableOpacity>
// // // // //           </View>
// // // // //         </View>

// // // // //         <View style={[styles.pointsCard]}>
// // // // //           <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
// // // // //           <Text style={styles.pointsValue}>{basePoints.toFixed(1)} pts</Text>
// // // // //           <Text style={styles.badge}>{BADGE_ICONS[userLevel] || "♻️"} {userLevel}</Text>
// // // // //           {userLevel !== "Earth Champion" && nextLevelPoints > 0 && (
// // // // //             <>
// // // // //               <View style={styles.progressContainer}>
// // // // //                 <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
// // // // //               </View>
// // // // //               <Text style={styles.progressText}>
// // // // //                 {basePoints.toFixed(2)}/{nextLevelPoints} points to next badge
// // // // //               </Text>
// // // // //             </>
// // // // //           )}
// // // // //         </View>

// // // // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // // // //           <Text style={styles.sectionTitle}>Analytics</Text>
// // // // //           <TouchableOpacity onPress={() => navigation.navigate("UserAnalyticsScreen")} hitSlop={HIT}>
// // // // //             <Text style={styles.sectionLink}>View all</Text>
// // // // //           </TouchableOpacity>
// // // // //         </View>

// // // // //         <View style={[styles.card, { marginTop: 8 }]}>
// // // // //           <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
// // // // //             <View style={{ alignItems: "center", flex: 1 }}>
// // // // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>{totalRecycles}</Text>
// // // // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Total Recycles</Text>
// // // // //             </View>
// // // // //             <View style={{ alignItems: "center", flex: 1 }}>
// // // // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// // // // //                 {Number(profile?.points ?? 0).toFixed(1)}
// // // // //               </Text>
// // // // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Earned Points</Text>
// // // // //             </View>
// // // // //             <View style={{ alignItems: "center", flex: 1 }}>
// // // // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// // // // //                 {BADGE_ICONS[
// // // // //                   (profile?.points != null)
// // // // //                     ? (profile.points >= 100 ? 'Earth Champion'
// // // // //                       : profile.points >= 50 ? 'Eco Star'
// // // // //                       : profile.points >= 20 ? 'Eco Learner'
// // // // //                       : 'Beginner Recycler')
// // // // //                     : 'Beginner Recycler'
// // // // //                 ]}
// // // // //               </Text>
// // // // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Current Badge</Text>
// // // // //             </View>
// // // // //           </View>
// // // // //         </View>

// // // // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // // // //           <Text style={styles.sectionTitle}>Events</Text>
// // // // //           <TouchableOpacity onPress={() => navigation.navigate("EventsListScreen")} hitSlop={HIT}>
// // // // //             <Text style={styles.sectionLink}>View all</Text>
// // // // //           </TouchableOpacity>
// // // // //         </View>

// // // // //         <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
// // // // //           {eventsPreview.length === 0 ? (
// // // // //             <>
// // // // //               <EventCard title="Recycle Day" onPress={() => navigation.navigate("EventsListScreen")} />
// // // // //               <View style={{ width: 12 }} />
// // // // //               <EventCard title="Zero-waste" onPress={() => navigation.navigate("EventsListScreen")} />
// // // // //             </>
// // // // //           ) : (
// // // // //             eventsPreview.map((ev) => (
// // // // //               <View key={ev.id} style={{ marginRight: 12 }}>
// // // // //                 <EventCard title={ev.title} onPress={() => navigation.navigate("EventDetailScreen", { event: ev })} />
// // // // //               </View>
// // // // //             ))
// // // // //           )}
// // // // //         </ScrollView>
// // // // //       </ScrollView>

// // // // //       {/* Professional Side Menu */}
// // // // //       {menuOpen && (
// // // // //         <View style={styles.menuOverlay}>
// // // // //           <View style={[styles.menuLeft, { paddingTop: insets.top }]}>
// // // // //             {/* Menu Header with User Info */}
// // // // //             <View style={styles.menuHeader}>
// // // // //               <View style={styles.userAvatarContainer}>
// // // // //                 <View style={styles.userAvatar}>
// // // // //                   <Text style={styles.userAvatarText}>
// // // // //                     {displayName.charAt(0).toUpperCase()}
// // // // //                   </Text>
// // // // //                 </View>
// // // // //               </View>
// // // // //               <Text style={styles.userName} numberOfLines={1}>{displayName}</Text>
// // // // //               <Text style={styles.userEmail} numberOfLines={1}>
// // // // //                 {userInfo?.email || "user@greenloop.com"}
// // // // //               </Text>
// // // // //               <View style={styles.userBadgeContainer}>
// // // // //                 <Text style={styles.userBadgeIcon}>{BADGE_ICONS[userLevel] || "♻️"}</Text>
// // // // //                 <Text style={styles.userBadgeText}>{userLevel}</Text>
// // // // //               </View>
// // // // //             </View>

// // // // //             {/* Menu Items */}
// // // // //             <ScrollView 
// // // // //               style={styles.menuScrollView}
// // // // //               showsVerticalScrollIndicator={false}
// // // // //             >
// // // // //               <View style={styles.menuSection}>
// // // // //                 <Text style={styles.menuSectionTitle}>MAIN</Text>
// // // // //                 <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
// // // // //                 <MenuItem label="Profile" icon="👤" onPress={() => { setMenuOpen(false); navigation.navigate("ProfileScreen"); }} />
// // // // //                 <MenuItem label="Recycle Form" icon="🧾" onPress={() => { setMenuOpen(false); openRecycleForm(); }} />
// // // // //               </View>

// // // // //               <View style={styles.menuSection}>
// // // // //                 <Text style={styles.menuSectionTitle}>EXPLORE</Text>
// // // // //                 <MenuItem label="Recycle Centers" icon="🏢" onPress={() => { setMenuOpen(false); navigation.navigate("RecycleCentersScreen"); }} />
// // // // //                 <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={() => { setMenuOpen(false); navigation.navigate("ChatbotScreen"); }} />
// // // // //                 <MenuItem label="Events" icon="📅" onPress={() => { setMenuOpen(false); navigation.navigate("EventsListScreen"); }} />
// // // // //               </View>

// // // // //               {role === "center" && (
// // // // //                 <View style={styles.menuSection}>
// // // // //                   <Text style={styles.menuSectionTitle}>CENTER</Text>
// // // // //                   <MenuItem
// // // // //                     label="Manage Events"
// // // // //                     icon="🛠️"
// // // // //                     onPress={() => {
// // // // //                       setMenuOpen(false);
// // // // //                       navigation.navigate("ManageEventsScreen");
// // // // //                     }}
// // // // //                   />
// // // // //                 </View>
// // // // //               )}

// // // // //               <View style={styles.menuSection}>
// // // // //                 <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} isLogout={true} />
// // // // //               </View>
// // // // //             </ScrollView>

// // // // //             {/* Footer */}
// // // // //             <View style={styles.menuFooter}>
// // // // //               <Text style={styles.menuFooterText}>GreenLoop v1.0</Text>
// // // // //               <Text style={styles.menuFooterSubtext}>Recycle • Reuse • Reduce</Text>
// // // // //             </View>
// // // // //           </View>

// // // // //           {/* Tap outside to close */}
// // // // //           <TouchableOpacity 
// // // // //             style={{ flex: 1 }} 
// // // // //             onPress={() => setMenuOpen(false)}
// // // // //             activeOpacity={1}
// // // // //           />
// // // // //         </View>
// // // // //       )}
// // // // //     </SafeAreaView>
// // // // //   );
// // // // // }

// // // // // const styles = StyleSheet.create({
// // // // //   safeRoot: { flex: 1, backgroundColor: BG },

// // // // //   header: {
// // // // //     paddingBottom: 10,
// // // // //     paddingHorizontal: 16,
// // // // //     flexDirection: "row",
// // // // //     alignItems: "center",
// // // // //     backgroundColor: "#809C13",
// // // // //   },
// // // // //   brand: {
// // // // //     flex: 1,
// // // // //     textAlign: "center",
// // // // //     color: "#eaf7de",
// // // // //     fontSize: 20,
// // // // //     fontWeight: "800",
// // // // //     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
// // // // //   },
// // // // //   circleBtn: {
// // // // //     width: 42, height: 42, borderRadius: 21,
// // // // //     backgroundColor: SOFT, alignItems: "center", justifyContent: "center",
// // // // //   },
// // // // //   iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

// // // // //   card: {
// // // // //     marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
// // // // //     borderWidth: 1, borderColor: SOFT, shadowColor: "#000", shadowOpacity: 0.22,
// // // // //     shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
// // // // //   },

// // // // //   welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
// // // // //   tagline: { color: "#cfe6b2", marginTop: 2 },

// // // // //   ctaBanner: { marginTop: 10, borderRadius: 14, padding: 12, backgroundColor: "#1E2500", borderWidth: 1, borderColor: SOFT },
// // // // //   ctaText: { color: "#cfe6b2", marginBottom: 10 },
// // // // //   ctaBtn: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 10, backgroundColor: ACCENT, borderRadius: 12 },
// // // // //   ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

// // // // //   pointsCard: { backgroundColor: "#1E2500", padding: 16, borderRadius: 12, margin: 16 },
// // // // //   pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
// // // // //   pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
// // // // //   badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },

// // // // //   progressContainer: { height: 8, backgroundColor: "#374151", borderRadius: 4, overflow: "hidden", marginVertical: 8 },
// // // // //   progressBar: { height: 8, backgroundColor: "#87a60d" },
// // // // //   progressText: { color: "#cbd5e1", fontSize: 12 },

// // // // //   sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
// // // // //   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
// // // // //   sectionLink: { color: TEXT_SUB, fontWeight: "700" },

// // // // //   eventCard: { backgroundColor: CARD, borderRadius: 16, padding: 12, width: width * 0.4, borderWidth: 1, borderColor: SOFT },
// // // // //   eventImage: { height: 80, borderRadius: 12, backgroundColor: "#2a3510", alignItems: "center", justifyContent: "center", marginBottom: 8 },
// // // // //   eventTitle: { color: "#fff", fontWeight: "700" },

// // // // //   // Professional Sidebar Styles
// // // // //   menuOverlay: {
// // // // //     ...StyleSheet.absoluteFillObject,
// // // // //     flexDirection: "row",
// // // // //     backgroundColor: "rgba(0,0,0,0.6)",
// // // // //   },
// // // // //   menuLeft: {
// // // // //     width: width * 0.78,
// // // // //     height: "100%",
// // // // //     backgroundColor: "#0a0f05",
// // // // //     shadowColor: "#000",
// // // // //     shadowOpacity: 0.5,
// // // // //     shadowRadius: 12,
// // // // //     shadowOffset: { width: 4, height: 0 },
// // // // //     elevation: 16,
// // // // //   },
// // // // //   menuHeader: {
// // // // //     paddingHorizontal: 20,
// // // // //     paddingVertical: 24,
// // // // //     borderBottomWidth: 1,
// // // // //     borderBottomColor: "rgba(255,255,255,0.06)",
// // // // //     backgroundColor: "rgba(128,156,19,0.08)",
// // // // //   },
// // // // //   userAvatarContainer: {
// // // // //     alignItems: "center",
// // // // //     marginBottom: 16,
// // // // //   },
// // // // //   userAvatar: {
// // // // //     width: 72,
// // // // //     height: 72,
// // // // //     borderRadius: 36,
// // // // //     backgroundColor: "#809C13",
// // // // //     alignItems: "center",
// // // // //     justifyContent: "center",
// // // // //     borderWidth: 3,
// // // // //     borderColor: "rgba(128,156,19,0.3)",
// // // // //   },
// // // // //   userAvatarText: {
// // // // //     fontSize: 32,
// // // // //     fontWeight: "900",
// // // // //     color: "#eaf7de",
// // // // //   },
// // // // //   userName: {
// // // // //     fontSize: 20,
// // // // //     fontWeight: "800",
// // // // //     color: "#eaf7de",
// // // // //     textAlign: "center",
// // // // //     marginBottom: 4,
// // // // //   },
// // // // //   userEmail: {
// // // // //     fontSize: 13,
// // // // //     color: "#8a9d7a",
// // // // //     textAlign: "center",
// // // // //     marginBottom: 12,
// // // // //   },
// // // // //   userBadgeContainer: {
// // // // //     flexDirection: "row",
// // // // //     alignItems: "center",
// // // // //     justifyContent: "center",
// // // // //     backgroundColor: "rgba(128,156,19,0.15)",
// // // // //     paddingHorizontal: 14,
// // // // //     paddingVertical: 6,
// // // // //     borderRadius: 20,
// // // // //     alignSelf: "center",
// // // // //     borderWidth: 1,
// // // // //     borderColor: "rgba(128,156,19,0.3)",
// // // // //   },
// // // // //   userBadgeIcon: {
// // // // //     fontSize: 16,
// // // // //     marginRight: 6,
// // // // //   },
// // // // //   userBadgeText: {
// // // // //     fontSize: 13,
// // // // //     fontWeight: "700",
// // // // //     color: "#b8d18c",
// // // // //   },
// // // // //   menuScrollView: {
// // // // //     flex: 1,
// // // // //   },
// // // // //   menuSection: {
// // // // //     paddingTop: 8,
// // // // //     paddingBottom: 4,
// // // // //   },
// // // // //   menuSectionTitle: {
// // // // //     fontSize: 11,
// // // // //     fontWeight: "800",
// // // // //     color: "#5a6b4a",
// // // // //     paddingHorizontal: 20,
// // // // //     paddingTop: 16,
// // // // //     paddingBottom: 8,
// // // // //     letterSpacing: 1.2,
// // // // //   },
// // // // //   menuItem: {
// // // // //     flexDirection: "row",
// // // // //     alignItems: "center",
// // // // //     paddingVertical: 14,
// // // // //     paddingHorizontal: 20,
// // // // //     marginHorizontal: 8,
// // // // //     borderRadius: 10,
// // // // //     backgroundColor: "transparent",
// // // // //   },
// // // // //   menuItemLogout: {
// // // // //     backgroundColor: "rgba(220,38,38,0.08)",
// // // // //     borderWidth: 1,
// // // // //     borderColor: "rgba(220,38,38,0.2)",
// // // // //     marginTop: 8,
// // // // //   },
// // // // //   menuIconContainer: {
// // // // //     width: 40,
// // // // //     height: 40,
// // // // //     borderRadius: 10,
// // // // //     backgroundColor: "rgba(128,156,19,0.12)",
// // // // //     alignItems: "center",
// // // // //     justifyContent: "center",
// // // // //     marginRight: 14,
// // // // //   },
// // // // //   menuIcon: {
// // // // //     fontSize: 20,
// // // // //   },
// // // // //   menuIconLogout: {
// // // // //     fontSize: 18,
// // // // //   },
// // // // //   menuText: {
// // // // //     flex: 1,
// // // // //     fontSize: 16,
// // // // //     fontWeight: "600",
// // // // //     color: "#d5e8c5",
// // // // //     letterSpacing: 0.2,
// // // // //   },
// // // // //   menuTextLogout: {
// // // // //     color: "#ff6b6b",
// // // // //     fontWeight: "700",
// // // // //   },
// // // // //   menuArrow: {
// // // // //     fontSize: 24,
// // // // //     color: "#5a6b4a",
// // // // //     fontWeight: "300",
// // // // //   },
// // // // //   menuDivider: {
// // // // //     height: 1,
// // // // //     backgroundColor: "rgba(255,255,255,0.06)",
// // // // //     marginVertical: 8,
// // // // //     marginHorizontal: 20,
// // // // //   },
// // // // //   menuFooter: {
// // // // //     paddingHorizontal: 20,
// // // // //     paddingVertical: 16,
// // // // //     borderTopWidth: 1,
// // // // //     borderTopColor: "rgba(255,255,255,0.06)",
// // // // //     backgroundColor: "rgba(0,0,0,0.2)",
// // // // //   },
// // // // //   menuFooterText: {
// // // // //     fontSize: 12,
// // // // //     fontWeight: "700",
// // // // //     color: "#6b7d5b",
// // // // //     textAlign: "center",
// // // // //     marginBottom: 2,
// // // // //   },
// // // // //   menuFooterSubtext: {
// // // // //     fontSize: 10,
// // // // //     color: "#4a5a3a",
// // // // //     textAlign: "center",
// // // // //     fontWeight: "600",
// // // // //   },

// // // // //   flashWrap: {
// // // // //     flexDirection: "row", backgroundColor: "#1e2b16", paddingHorizontal: 12, paddingVertical: 10,
// // // // //     alignItems: "center", marginHorizontal: 16, marginTop: 12, borderRadius: 12, borderWidth: 1, borderColor: "#384f2d",
// // // // //   },
// // // // //   flashBadge: { width: 30, alignItems: "center", justifyContent: "center", marginRight: 10 },
// // // // //   flashTitle: { color: "#d5f0c4", fontWeight: "800", fontSize: 15 },
// // // // //   flashMsg: { color: "#c8e3b3", fontSize: 13 },
// // // // //   flashClose: { color: "#b4ccaf", fontSize: 18, fontWeight: "900" },
// // // // // });


// // // // // components/screens/HomeScreen.js
// // // // import React, { useEffect, useState, useCallback } from "react";
// // // // import {
// // // //   View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView,
// // // //   Platform, Alert, StatusBar, ImageBackground
// // // // } from "react-native";
// // // // import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// // // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // // import {
// // // //   doc, getDoc, collection, query, orderBy, limit, onSnapshot,
// // // //   where, getCountFromServer
// // // // } from "firebase/firestore";
// // // // import { auth, db } from "../../firebase";

// // // // const { width } = Dimensions.get("window");
// // // // const BG = "#1E2500";
// // // // const CARD = "#1E2500";
// // // // const SOFT = "rgba(255,255,255,0.08)";
// // // // const ACCENT = "#809C13";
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
// // // //   const [totalRecycles, setTotalRecycles] = useState(0);

// // // //   // Flash only
// // // //   useEffect(() => {
// // // //     let tFlash;
// // // //     if (route?.params?.flash) {
// // // //       setFlash(route.params.flash);
// // // //       tFlash = setTimeout(() => setFlash(null), 8000);
// // // //       navigation.setParams({ flash: undefined, addPoints: undefined });
// // // //     }
// // // //     return () => { if (tFlash) clearTimeout(tFlash); };
// // // //   }, [route?.params?.flash, navigation]);

// // // //   // Count recycle forms
// // // //   const refreshRecycleCount = useCallback(async (uid) => {
// // // //     try {
// // // //       if (!uid || !auth.currentUser) return; // guard during/after logout
// // // //       const q1 = query(collection(db, "recycleForms"), where("uid", "==", uid));
// // // //       const snap1 = await getCountFromServer(q1);
// // // //       let count = snap1.data().count || 0;

// // // //       if (count === 0) {
// // // //         const q2 = query(collection(db, "recycleForms"), where("userId", "==", uid));
// // // //         const snap2 = await getCountFromServer(q2);
// // // //         count = Math.max(count, snap2.data().count || 0);
// // // //       }

// // // //       setTotalRecycles(count);
// // // //     } catch (e) {
// // // //       // Ignore expected permission error when user is gone
// // // //       if (e?.code === "permission-denied" && !auth.currentUser) return;
// // // //       console.log("[Home] recycle count error:", e?.code, e?.message);
// // // //     }
// // // //   }, []);

// // // //   // Auth + live profile (guarded + cleaned)
// // // //   useEffect(() => {
// // // //     let mounted = true;
// // // //     let unsubscribeUser;

// // // //     const stopUserListener = () => {
// // // //       if (unsubscribeUser) {
// // // //         unsubscribeUser();
// // // //         unsubscribeUser = undefined;
// // // //       }
// // // //     };

// // // //     const unsubAuth = onAuthStateChanged(auth, async (u) => {
// // // //       // on auth change, always clear current listener/state first
// // // //       stopUserListener();

// // // //       if (!u) {
// // // //         if (!mounted) return;
// // // //         setUserInfo(null);
// // // //         setRole(null);
// // // //         setProfile(null);
// // // //         setTotalRecycles(0);
// // // //         return;
// // // //       }

// // // //       if (!mounted) return;

// // // //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

// // // //       const userRef = doc(db, "users", u.uid);
// // // //       const centerRef = doc(db, "recycleCenters", u.uid);

// // // //       unsubscribeUser = onSnapshot(
// // // //         userRef,
// // // //         async (userSnap) => {
// // // //           if (!mounted) return;
// // // //           // If user signs out between scheduling this callback and now, skip
// // // //           if (!auth.currentUser) return;

// // // //           if (userSnap.exists()) {
// // // //             const user = userSnap.data();
// // // //             const r = user?.role ?? "customer";
// // // //             setRole(r);

// // // //             if (r === "center") {
// // // //               try {
// // // //                 const centerSnap = await getDoc(centerRef);
// // // //                 if (!mounted || !auth.currentUser) return;
// // // //                 setProfile(centerSnap.exists() ? centerSnap.data() : user);
// // // //               } catch (e) {
// // // //                 if (e?.code === "permission-denied" && !auth.currentUser) return;
// // // //                 console.warn("[Home] center getDoc error", e);
// // // //               }
// // // //             } else {
// // // //               setProfile(user);
// // // //             }
// // // //           } else {
// // // //             try {
// // // //               const centerSnap = await getDoc(centerRef);
// // // //               if (!mounted || !auth.currentUser) return;
// // // //               if (centerSnap.exists()) {
// // // //                 setRole("center");
// // // //                 setProfile(centerSnap.data());
// // // //               } else {
// // // //                 setRole("customer");
// // // //                 setProfile(null);
// // // //               }
// // // //             } catch (e) {
// // // //               if (e?.code === "permission-denied" && !auth.currentUser) return;
// // // //               console.warn("[Home] user missing; center lookup error", e);
// // // //             }
// // // //           }
// // // //         },
// // // //         (err) => {
// // // //           // Ignore the expected error that fires during sign-out
// // // //           if (err?.code === "permission-denied" && !auth.currentUser) return;
// // // //           console.warn("[Home] user onSnapshot error", err);
// // // //         }
// // // //       );
// // // //     });

// // // //     return () => {
// // // //       mounted = false;
// // // //       stopUserListener();
// // // //       unsubAuth();
// // // //     };
// // // //   }, []);

// // // //   // Refresh recycle count when signed in
// // // //   useEffect(() => {
// // // //     if (userInfo?.uid) {
// // // //       refreshRecycleCount(userInfo.uid);
// // // //     }
// // // //   }, [userInfo?.uid, profile?.points, refreshRecycleCount]);

// // // //   // Recent events preview — attach ONLY while signed in (to avoid errors on logout)
// // // //   useEffect(() => {
// // // //     if (!auth.currentUser) return;

// // // //     let mounted = true;
// // // //     const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));

// // // //     const unsub = onSnapshot(
// // // //       q,
// // // //       (snap) => {
// // // //         if (!mounted || !auth.currentUser) return;
// // // //         const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// // // //         setEventsPreview(items);
// // // //       },
// // // //       (err) => {
// // // //         if (err?.code === "permission-denied" && !auth.currentUser) return;
// // // //         console.warn("[Home] events onSnapshot error", err);
// // // //       }
// // // //     );

// // // //     return () => {
// // // //       mounted = false;
// // // //       unsub();
// // // //     };
// // // //   }, [userInfo?.uid]); // re-attach when auth changes

// // // //   const handleLogout = async () => {
// // // //     try {
// // // //       // Close menu immediately so the screen stops interacting
// // // //       setMenuOpen(false);
// // // //       // Sign out: auth listener will unmount all gated listeners safely
// // // //       await signOut(auth);
// // // //       navigation.reset({ index: 0, routes: [{ name: "LoginScreen" }] });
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
// // // //     if (p >= 50) return "Eco Star";
// // // //     if (p >= 20) return "Eco Learner";
// // // //     return "Beginner Recycler";
// // // //   }

// // // //   const basePoints = Number(profile?.points ?? 0);
// // // //   const userLevel = getUserLevelByPoints(basePoints);

// // // //   const levelThresholds = {
// // // //     "Beginner Recycler": 20,
// // // //     "Eco Learner": 50,
// // // //     "Eco Star": 100,
// // // //     "Earth Champion": 100,
// // // //   };
// // // //   const nextLevelPoints = levelThresholds[userLevel] || 0;
// // // //   const progress = Math.min(nextLevelPoints ? basePoints / nextLevelPoints : 1, 1);

// // // //   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
// // // //   const goCenters = () => navigation.navigate("RecycleCentersScreen");
// // // //   const goChatbot = () => navigation.navigate("ChatbotScreen");
// // // //   const goProfile = () => navigation.navigate("ProfileScreen");

// // // //   const MenuItem = ({ label, icon, onPress, isDivider = false, isLogout = false }) => {
// // // //     if (isDivider) {
// // // //       return <View style={styles.menuDivider} />;
// // // //     }
// // // //     return (
// // // //       <TouchableOpacity
// // // //         style={[styles.menuItem, isLogout && styles.menuItemLogout]}
// // // //         onPress={onPress}
// // // //         hitSlop={HIT}
// // // //         activeOpacity={0.7}
// // // //       >
// // // //         <View style={styles.menuIconContainer}>
// // // //           <Text style={[styles.menuIcon, isLogout && styles.menuIconLogout]}>{icon}</Text>
// // // //         </View>
// // // //         <Text style={[styles.menuText, isLogout && styles.menuTextLogout]}>{label}</Text>
// // // //         <Text style={[styles.menuArrow, isLogout && { opacity: 0 }]}>›</Text>
// // // //       </TouchableOpacity>
// // // //     );
// // // //   };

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
// // // //     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["left", "right"]}>
// // // //       <StatusBar barStyle="light-content" backgroundColor="#809C13" />

// // // //       <ImageBackground
// // // //         source={require("../../assets/background_final.png")}
// // // //         style={StyleSheet.absoluteFillObject}
// // // //         resizeMode="cover"
// // // //       />

// // // //       <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
// // // //         <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
// // // //           <Text style={styles.iconTxt}>≡</Text>
// // // //         </TouchableOpacity>

// // // //         <Text style={styles.brand}>GreenLoop</Text>

// // // //         <TouchableOpacity
// // // //           style={styles.circleBtn}
// // // //           onPress={() => navigation.navigate("Notifications")}
// // // //           hitSlop={HIT}
// // // //         >
// // // //           <Text style={styles.iconTxt}>🔔</Text>
// // // //         </TouchableOpacity>
// // // //       </View>

// // // //       {flash && (
// // // //         <View style={styles.flashWrap}>
// // // //           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
// // // //           <View style={{ flex: 1 }}>
// // // //             <Text style={styles.flashTitle}>{flash.title || "Success"}</Text>
// // // //             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
// // // //           </View>
// // // //           <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}>
// // // //             <Text style={styles.flashClose}>✕</Text>
// // // //           </TouchableOpacity>
// // // //         </View>
// // // //       )}

// // // //       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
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

// // // //         <View style={[styles.pointsCard]}>
// // // //           <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
// // // //           <Text style={styles.pointsValue}>{basePoints.toFixed(1)} pts</Text>
// // // //           <Text style={styles.badge}>{BADGE_ICONS[userLevel] || "♻️"} {userLevel}</Text>
// // // //           {userLevel !== "Earth Champion" && nextLevelPoints > 0 && (
// // // //             <>
// // // //               <View style={styles.progressContainer}>
// // // //                 <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
// // // //               </View>
// // // //               <Text style={styles.progressText}>
// // // //                 {basePoints.toFixed(2)}/{nextLevelPoints} points to next badge
// // // //               </Text>
// // // //             </>
// // // //           )}
// // // //         </View>

// // // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // // //           <Text style={styles.sectionTitle}>Analytics</Text>
// // // //           <TouchableOpacity onPress={() => navigation.navigate("UserAnalyticsScreen")} hitSlop={HIT}>
// // // //             <Text style={styles.sectionLink}>View all</Text>
// // // //           </TouchableOpacity>
// // // //         </View>

// // // //         <View style={[styles.card, { marginTop: 8 }]}>
// // // //           <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
// // // //             <View style={{ alignItems: "center", flex: 1 }}>
// // // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>{totalRecycles}</Text>
// // // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Total Recycles</Text>
// // // //             </View>
// // // //             <View style={{ alignItems: "center", flex: 1 }}>
// // // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// // // //                 {Number(profile?.points ?? 0).toFixed(1)}
// // // //               </Text>
// // // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Earned Points</Text>
// // // //             </View>
// // // //             <View style={{ alignItems: "center", flex: 1 }}>
// // // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// // // //                 {BADGE_ICONS[
// // // //                   (profile?.points != null)
// // // //                     ? (profile.points >= 100 ? 'Earth Champion'
// // // //                       : profile.points >= 50 ? 'Eco Star'
// // // //                       : profile.points >= 20 ? 'Eco Learner'
// // // //                       : 'Beginner Recycler')
// // // //                     : 'Beginner Recycler'
// // // //                 ]}
// // // //               </Text>
// // // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Current Badge</Text>
// // // //             </View>
// // // //           </View>
// // // //         </View>

// // // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // // //           <Text style={styles.sectionTitle}>Events</Text>
// // // //           <TouchableOpacity onPress={() => navigation.navigate("EventsListScreen")} hitSlop={HIT}>
// // // //             <Text style={styles.sectionLink}>View all</Text>
// // // //           </TouchableOpacity>
// // // //         </View>

// // // //         <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
// // // //           {eventsPreview.length === 0 ? (
// // // //             <>
// // // //               <EventCard title="Recycle Day" onPress={() => navigation.navigate("EventsListScreen")} />
// // // //               <View style={{ width: 12 }} />
// // // //               <EventCard title="Zero-waste" onPress={() => navigation.navigate("EventsListScreen")} />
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

// // // //       {/* Professional Side Menu */}
// // // //       {menuOpen && (
// // // //         <View style={styles.menuOverlay}>
// // // //           <View style={[styles.menuLeft, { paddingTop: insets.top }]}>
// // // //             {/* Menu Header with User Info */}
// // // //             <View style={styles.menuHeader}>
// // // //               <View style={styles.userAvatarContainer}>
// // // //                 <View style={styles.userAvatar}>
// // // //                   <Text style={styles.userAvatarText}>
// // // //                     {displayName.charAt(0).toUpperCase()}
// // // //                   </Text>
// // // //                 </View>
// // // //               </View>
// // // //               <Text style={styles.userName} numberOfLines={1}>{displayName}</Text>
// // // //               <Text style={styles.userEmail} numberOfLines={1}>
// // // //                 {userInfo?.email || "user@greenloop.com"}
// // // //               </Text>
// // // //               <View style={styles.userBadgeContainer}>
// // // //                 <Text style={styles.userBadgeIcon}>{BADGE_ICONS[userLevel] || "♻️"}</Text>
// // // //                 <Text style={styles.userBadgeText}>{userLevel}</Text>
// // // //               </View>
// // // //             </View>

// // // //             {/* Menu Items */}
// // // //             <ScrollView
// // // //               style={styles.menuScrollView}
// // // //               showsVerticalScrollIndicator={false}
// // // //             >
// // // //               <View style={styles.menuSection}>
// // // //                 <Text style={styles.menuSectionTitle}>MAIN</Text>
// // // //                 <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
// // // //                 <MenuItem label="Profile" icon="👤" onPress={() => { setMenuOpen(false); navigation.navigate("ProfileScreen"); }} />
// // // //                 <MenuItem label="Recycle Form" icon="🧾" onPress={() => { setMenuOpen(false); openRecycleForm(); }} />
// // // //               </View>

// // // //               <View style={styles.menuSection}>
// // // //                 <Text style={styles.menuSectionTitle}>EXPLORE</Text>
// // // //                 <MenuItem label="Recycle Centers" icon="🏢" onPress={() => { setMenuOpen(false); navigation.navigate("RecycleCentersScreen"); }} />
// // // //                 <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={() => { setMenuOpen(false); navigation.navigate("ChatbotScreen"); }} />
// // // //                 <MenuItem label="Events" icon="📅" onPress={() => { setMenuOpen(false); navigation.navigate("EventsListScreen"); }} />
// // // //               </View>

// // // //               {role === "center" && (
// // // //                 <View style={styles.menuSection}>
// // // //                   <Text style={styles.menuSectionTitle}>CENTER</Text>
// // // //                   <MenuItem
// // // //                     label="Manage Events"
// // // //                     icon="🛠️"
// // // //                     onPress={() => {
// // // //                       setMenuOpen(false);
// // // //                       navigation.navigate("ManageEventsScreen");
// // // //                     }}
// // // //                   />
// // // //                 </View>
// // // //               )}

// // // //               <View style={styles.menuSection}>
// // // //                 <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} isLogout={true} />
// // // //               </View>
// // // //             </ScrollView>

// // // //             {/* Footer */}
// // // //             <View style={styles.menuFooter}>
// // // //               <Text style={styles.menuFooterText}>GreenLoop v1.0</Text>
// // // //               <Text style={styles.menuFooterSubtext}>Recycle • Reuse • Reduce</Text>
// // // //             </View>
// // // //           </View>

// // // //           {/* Tap outside to close */}
// // // //           <TouchableOpacity
// // // //             style={{ flex: 1 }}
// // // //             onPress={() => setMenuOpen(false)}
// // // //             activeOpacity={1}
// // // //           />
// // // //         </View>
// // // //       )}
// // // //     </SafeAreaView>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   safeRoot: { flex: 1, backgroundColor: BG },

// // // //   header: {
// // // //     paddingBottom: 10,
// // // //     paddingHorizontal: 16,
// // // //     flexDirection: "row",
// // // //     alignItems: "center",
// // // //     backgroundColor: "#809C13",
// // // //   },
// // // //   brand: {
// // // //     flex: 1,
// // // //     textAlign: "center",
// // // //     color: "#eaf7de",
// // // //     fontSize: 20,
// // // //     fontWeight: "800",
// // // //     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
// // // //   },
// // // //   circleBtn: {
// // // //     width: 42, height: 42, borderRadius: 21,
// // // //     backgroundColor: SOFT, alignItems: "center", justifyContent: "center",
// // // //   },
// // // //   iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

// // // //   card: {
// // // //     marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
// // // //     borderWidth: 1, borderColor: SOFT, shadowColor: "#000", shadowOpacity: 0.22,
// // // //     shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
// // // //   },

// // // //   welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
// // // //   tagline: { color: "#cfe6b2", marginTop: 2 },

// // // //   ctaBanner: { marginTop: 10, borderRadius: 14, padding: 12, backgroundColor: "#1E2500", borderWidth: 1, borderColor: SOFT },
// // // //   ctaText: { color: "#cfe6b2", marginBottom: 10 },
// // // //   ctaBtn: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 10, backgroundColor: ACCENT, borderRadius: 12 },
// // // //   ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

// // // //   pointsCard: { backgroundColor: "#1E2500", padding: 16, borderRadius: 12, margin: 16 },
// // // //   pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
// // // //   pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
// // // //   badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },

// // // //   progressContainer: { height: 8, backgroundColor: "#374151", borderRadius: 4, overflow: "hidden", marginVertical: 8 },
// // // //   progressBar: { height: 8, backgroundColor: "#87a60d" },
// // // //   progressText: { color: "#cbd5e1", fontSize: 12 },

// // // //   sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
// // // //   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
// // // //   sectionLink: { color: TEXT_SUB, fontWeight: "700" },

// // // //   eventCard: { backgroundColor: CARD, borderRadius: 16, padding: 12, width: width * 0.4, borderWidth: 1, borderColor: SOFT },
// // // //   eventImage: { height: 80, borderRadius: 12, backgroundColor: "#2a3510", alignItems: "center", justifyContent: "center", marginBottom: 8 },
// // // //   eventTitle: { color: "#fff", fontWeight: "700" },

// // // //   // Professional Sidebar Styles
// // // //   menuOverlay: {
// // // //     ...StyleSheet.absoluteFillObject,
// // // //     flexDirection: "row",
// // // //     backgroundColor: "rgba(0,0,0,0.6)",
// // // //   },
// // // //   menuLeft: {
// // // //     width: width * 0.78,
// // // //     height: "100%",
// // // //     backgroundColor: "#0a0f05",
// // // //     shadowColor: "#000",
// // // //     shadowOpacity: 0.5,
// // // //     shadowRadius: 12,
// // // //     shadowOffset: { width: 4, height: 0 },
// // // //     elevation: 16,
// // // //   },
// // // //   menuHeader: {
// // // //     paddingHorizontal: 20,
// // // //     paddingVertical: 24,
// // // //     borderBottomWidth: 1,
// // // //     borderBottomColor: "rgba(255,255,255,0.06)",
// // // //     backgroundColor: "rgba(128,156,19,0.08)",
// // // //   },
// // // //   userAvatarContainer: {
// // // //     alignItems: "center",
// // // //     marginBottom: 16,
// // // //   },
// // // //   userAvatar: {
// // // //     width: 72,
// // // //     height: 72,
// // // //     borderRadius: 36,
// // // //     backgroundColor: "#809C13",
// // // //     alignItems: "center",
// // // //     justifyContent: "center",
// // // //     borderWidth: 3,
// // // //     borderColor: "rgba(128,156,19,0.3)",
// // // //   },
// // // //   userAvatarText: {
// // // //     fontSize: 32,
// // // //     fontWeight: "900",
// // // //     color: "#eaf7de",
// // // //   },
// // // //   userName: {
// // // //     fontSize: 20,
// // // //     fontWeight: "800",
// // // //     color: "#eaf7de",
// // // //     textAlign: "center",
// // // //     marginBottom: 4,
// // // //   },
// // // //   userEmail: {
// // // //     fontSize: 13,
// // // //     color: "#8a9d7a",
// // // //     textAlign: "center",
// // // //     marginBottom: 12,
// // // //   },
// // // //   userBadgeContainer: {
// // // //     flexDirection: "row",
// // // //     alignItems: "center",
// // // //     justifyContent: "center",
// // // //     backgroundColor: "rgba(128,156,19,0.15)",
// // // //     paddingHorizontal: 14,
// // // //     paddingVertical: 6,
// // // //     borderRadius: 20,
// // // //     alignSelf: "center",
// // // //     borderWidth: 1,
// // // //     borderColor: "rgba(128,156,19,0.3)",
// // // //   },
// // // //   userBadgeIcon: {
// // // //     fontSize: 16,
// // // //     marginRight: 6,
// // // //   },
// // // //   userBadgeText: {
// // // //     fontSize: 13,
// // // //     fontWeight: "700",
// // // //     color: "#b8d18c",
// // // //   },
// // // //   menuScrollView: {
// // // //     flex: 1,
// // // //   },
// // // //   menuSection: {
// // // //     paddingTop: 8,
// // // //     paddingBottom: 4,
// // // //   },
// // // //   menuSectionTitle: {
// // // //     fontSize: 11,
// // // //     fontWeight: "800",
// // // //     color: "#5a6b4a",
// // // //     paddingHorizontal: 20,
// // // //     paddingTop: 16,
// // // //     paddingBottom: 8,
// // // //     letterSpacing: 1.2,
// // // //   },
// // // //   menuItem: {
// // // //     flexDirection: "row",
// // // //     alignItems: "center",
// // // //     paddingVertical: 14,
// // // //     paddingHorizontal: 20,
// // // //     marginHorizontal: 8,
// // // //     borderRadius: 10,
// // // //     backgroundColor: "transparent",
// // // //   },
// // // //   menuItemLogout: {
// // // //     backgroundColor: "rgba(220,38,38,0.08)",
// // // //     borderWidth: 1,
// // // //     borderColor: "rgba(220,38,38,0.2)",
// // // //     marginTop: 8,
// // // //   },
// // // //   menuIconContainer: {
// // // //     width: 40,
// // // //     height: 40,
// // // //     borderRadius: 10,
// // // //     backgroundColor: "rgba(128,156,19,0.12)",
// // // //     alignItems: "center",
// // // //     justifyContent: "center",
// // // //     marginRight: 14,
// // // //   },
// // // //   menuIcon: {
// // // //     fontSize: 20,
// // // //   },
// // // //   menuIconLogout: {
// // // //     fontSize: 18,
// // // //   },
// // // //   menuText: {
// // // //     flex: 1,
// // // //     fontSize: 16,
// // // //     fontWeight: "600",
// // // //     color: "#d5e8c5",
// // // //     letterSpacing: 0.2,
// // // //   },
// // // //   menuTextLogout: {
// // // //     color: "#ff6b6b",
// // // //     fontWeight: "700",
// // // //   },
// // // //   menuArrow: {
// // // //     fontSize: 24,
// // // //     color: "#5a6b4a",
// // // //     fontWeight: "300",
// // // //   },
// // // //   menuDivider: {
// // // //     height: 1,
// // // //     backgroundColor: "rgba(255,255,255,0.06)",
// // // //     marginVertical: 8,
// // // //     marginHorizontal: 20,
// // // //   },
// // // //   menuFooter: {
// // // //     paddingHorizontal: 20,
// // // //     paddingVertical: 16,
// // // //     borderTopWidth: 1,
// // // //     borderTopColor: "rgba(255,255,255,0.06)",
// // // //     backgroundColor: "rgba(0,0,0,0.2)",
// // // //   },
// // // //   menuFooterText: {
// // // //     fontSize: 12,
// // // //     fontWeight: "700",
// // // //     color: "#6b7d5b",
// // // //     textAlign: "center",
// // // //     marginBottom: 2,
// // // //   },
// // // //   menuFooterSubtext: {
// // // //     fontSize: 10,
// // // //     color: "#4a5a3a",
// // // //     textAlign: "center",
// // // //     fontWeight: "600",
// // // //   },

// // // //   flashWrap: {
// // // //     flexDirection: "row", backgroundColor: "#1e2b16", paddingHorizontal: 12, paddingVertical: 10,
// // // //     alignItems: "center", marginHorizontal: 16, marginTop: 12, borderRadius: 12, borderWidth: 1, borderColor: "#384f2d",
// // // //   },
// // // //   flashBadge: { width: 30, alignItems: "center", justifyContent: "center", marginRight: 10 },
// // // //   flashTitle: { color: "#d5f0c4", fontWeight: "800", fontSize: 15 },
// // // //   flashMsg: { color: "#c8e3b3", fontSize: 13 },
// // // //   flashClose: { color: "#b4ccaf", fontSize: 18, fontWeight: "900" },
// // // // });
// // // // components/screens/HomeScreen.js
// // // import React, { useEffect, useState, useCallback } from "react";
// // // import {
// // //   View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView,
// // //   Platform, Alert, StatusBar, ImageBackground, Image
// // // } from "react-native";
// // // import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // import {
// // //   doc, getDoc, collection, query, orderBy, limit, onSnapshot,
// // //   where, getCountFromServer
// // // } from "firebase/firestore";
// // // import { auth, db } from "../../firebase";

// // // const { width } = Dimensions.get("window");
// // // const BG = "#1E2500";
// // // const CARD = "#1E2500";
// // // const SOFT = "rgba(255,255,255,0.08)";
// // // const ACCENT = "#809C13";
// // // const TEXT_SUB = "#a7bfae";
// // // const HIT = { top: 12, bottom: 12, left: 12, right: 12 };

// // // const BADGE_ICONS = {
// // //   "Beginner Recycler": "♻️",
// // //   "Eco Learner": "🌱",
// // //   "Eco Star": "⭐",
// // //   "Earth Champion": "🏆",
// // // };

// // // // --- Event images from /assets (local) ---
// // // const IMG_GREEN_ART = require("../../assets/GreenArtWorkshop-1.jpg");
// // // const IMG_EWASTE = require("../../assets/EwasteCollectionDay.jpg");
// // // const IMG_PLASTIC_FREE = require("../../assets/PlasticFree.webp");

// // // // Map a title to one of the local images
// // // function pickEventImage(title = "") {
// // //   const t = title.toLowerCase();
// // //   if (t.includes("e-waste") || t.includes("ewaste") || t.includes("e waste")) return IMG_EWASTE;
// // //   if (t.includes("plastic")) return IMG_PLASTIC_FREE;
// // //   if (t.includes("art") || t.includes("workshop")) return IMG_GREEN_ART;
// // //   return null; // fallback will show emoji tile
// // // }

// // // export default function HomeScreen({ navigation, route }) {
// // //   const insets = useSafeAreaInsets();

// // //   const [userInfo, setUserInfo] = useState(null);
// // //   const [role, setRole] = useState(null);
// // //   const [profile, setProfile] = useState(null);
// // //   const [menuOpen, setMenuOpen] = useState(false);
// // //   const [flash, setFlash] = useState(null);
// // //   const [eventsPreview, setEventsPreview] = useState([]);
// // //   const [totalRecycles, setTotalRecycles] = useState(0);

// // //   // Flash only
// // //   useEffect(() => {
// // //     let tFlash;
// // //     if (route?.params?.flash) {
// // //       setFlash(route.params.flash);
// // //       tFlash = setTimeout(() => setFlash(null), 8000);
// // //       navigation.setParams({ flash: undefined, addPoints: undefined });
// // //     }
// // //     return () => { if (tFlash) clearTimeout(tFlash); };
// // //   }, [route?.params?.flash, navigation]);

// // //   // Count recycle forms
// // //   const refreshRecycleCount = useCallback(async (uid) => {
// // //     try {
// // //       if (!uid || !auth.currentUser) return;
// // //       const q1 = query(collection(db, "recycleForms"), where("uid", "==", uid));
// // //       const snap1 = await getCountFromServer(q1);
// // //       let count = snap1.data().count || 0;

// // //       if (count === 0) {
// // //         const q2 = query(collection(db, "recycleForms"), where("userId", "==", uid));
// // //         const snap2 = await getCountFromServer(q2);
// // //         count = Math.max(count, snap2.data().count || 0);
// // //       }

// // //       setTotalRecycles(count);
// // //     } catch (e) {
// // //       if (e?.code === "permission-denied" && !auth.currentUser) return;
// // //       console.log("[Home] recycle count error:", e?.code, e?.message);
// // //     }
// // //   }, []);

// // //   // Auth + live profile (guarded + cleaned)
// // //   useEffect(() => {
// // //     let mounted = true;
// // //     let unsubscribeUser;

// // //     const stopUserListener = () => {
// // //       if (unsubscribeUser) {
// // //         unsubscribeUser();
// // //         unsubscribeUser = undefined;
// // //       }
// // //     };

// // //     const unsubAuth = onAuthStateChanged(auth, async (u) => {
// // //       stopUserListener();

// // //       if (!u) {
// // //         if (!mounted) return;
// // //         setUserInfo(null);
// // //         setRole(null);
// // //         setProfile(null);
// // //         setTotalRecycles(0);
// // //         return;
// // //       }

// // //       if (!mounted) return;

// // //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

// // //       const userRef = doc(db, "users", u.uid);
// // //       const centerRef = doc(db, "recycleCenters", u.uid);

// // //       unsubscribeUser = onSnapshot(
// // //         userRef,
// // //         async (userSnap) => {
// // //           if (!mounted) return;
// // //           if (!auth.currentUser) return;

// // //           if (userSnap.exists()) {
// // //             const user = userSnap.data();
// // //             const r = user?.role ?? "customer";
// // //             setRole(r);

// // //             if (r === "center") {
// // //               try {
// // //                 const centerSnap = await getDoc(centerRef);
// // //                 if (!mounted || !auth.currentUser) return;
// // //                 setProfile(centerSnap.exists() ? centerSnap.data() : user);
// // //               } catch (e) {
// // //                 if (e?.code === "permission-denied" && !auth.currentUser) return;
// // //                 console.warn("[Home] center getDoc error", e);
// // //               }
// // //             } else {
// // //               setProfile(user);
// // //             }
// // //           } else {
// // //             try {
// // //               const centerSnap = await getDoc(centerRef);
// // //               if (!mounted || !auth.currentUser) return;
// // //               if (centerSnap.exists()) {
// // //                 setRole("center");
// // //                 setProfile(centerSnap.data());
// // //               } else {
// // //                 setRole("customer");
// // //                 setProfile(null);
// // //               }
// // //             } catch (e) {
// // //               if (e?.code === "permission-denied" && !auth.currentUser) return;
// // //               console.warn("[Home] user missing; center lookup error", e);
// // //             }
// // //           }
// // //         },
// // //         (err) => {
// // //           if (err?.code === "permission-denied" && !auth.currentUser) return;
// // //           console.warn("[Home] user onSnapshot error", err);
// // //         }
// // //       );
// // //     });

// // //     return () => {
// // //       mounted = false;
// // //       stopUserListener();
// // //       unsubAuth();
// // //     };
// // //   }, []);

// // //   // Refresh recycle count when signed in
// // //   useEffect(() => {
// // //     if (userInfo?.uid) {
// // //       refreshRecycleCount(userInfo.uid);
// // //     }
// // //   }, [userInfo?.uid, profile?.points, refreshRecycleCount]);

// // //   // Recent events preview — attach ONLY while signed in
// // //   useEffect(() => {
// // //     if (!auth.currentUser) return;

// // //     let mounted = true;
// // //     const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));

// // //     const unsub = onSnapshot(
// // //       q,
// // //       (snap) => {
// // //         if (!mounted || !auth.currentUser) return;
// // //         const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// // //         setEventsPreview(items);
// // //       },
// // //       (err) => {
// // //         if (err?.code === "permission-denied" && !auth.currentUser) return;
// // //         console.warn("[Home] events onSnapshot error", err);
// // //       }
// // //     );

// // //     return () => {
// // //       mounted = false;
// // //       unsub();
// // //     };
// // //   }, [userInfo?.uid]);

// // //   const handleLogout = async () => {
// // //     try {
// // //       setMenuOpen(false);
// // //       await signOut(auth);
// // //       navigation.reset({ index: 0, routes: [{ name: "LoginScreen" }] });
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
// // //   const userLevel = getUserLevelByPoints(basePoints);

// // //   const levelThresholds = {
// // //     "Beginner Recycler": 20,
// // //     "Eco Learner": 50,
// // //     "Eco Star": 100,
// // //     "Earth Champion": 100,
// // //   };
// // //   const nextLevelPoints = levelThresholds[userLevel] || 0;
// // //   const progress = Math.min(nextLevelPoints ? basePoints / nextLevelPoints : 1, 1);

// // //   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
// // //   const goCenters = () => navigation.navigate("RecycleCentersScreen");
// // //   const goChatbot = () => navigation.navigate("ChatbotScreen");
// // //   const goProfile = () => navigation.navigate("ProfileScreen");

// // //   const MenuItem = ({ label, icon, onPress, isDivider = false, isLogout = false }) => {
// // //     if (isDivider) {
// // //       return <View style={styles.menuDivider} />;
// // //     }
// // //     return (
// // //       <TouchableOpacity
// // //         style={[styles.menuItem, isLogout && styles.menuItemLogout]}
// // //         onPress={onPress}
// // //         hitSlop={HIT}
// // //         activeOpacity={0.7}
// // //       >
// // //         <View style={styles.menuIconContainer}>
// // //           <Text style={[styles.menuIcon, isLogout && styles.menuIconLogout]}>{icon}</Text>
// // //         </View>
// // //         <Text style={[styles.menuText, isLogout && styles.menuTextLogout]}>{label}</Text>
// // //         <Text style={[styles.menuArrow, isLogout && { opacity: 0 }]}>›</Text>
// // //       </TouchableOpacity>
// // //     );
// // //   };

// // //   // Image-first event card
// // //   function EventCard({ title, onPress }) {
// // //     const img = pickEventImage(title);
// // //     if (img) {
// // //       return (
// // //         <TouchableOpacity style={styles.eventCardWide} onPress={onPress} hitSlop={HIT} activeOpacity={0.9}>
// // //           <ImageBackground
// // //             source={img}
// // //             style={styles.eventImg}
// // //             imageStyle={styles.eventImgRadius}
// // //           >
// // //             <View style={styles.eventGradient} />
// // //             <Text numberOfLines={2} style={styles.eventTitleImg}>{title}</Text>
// // //           </ImageBackground>
// // //         </TouchableOpacity>
// // //       );
// // //     }
// // //     // Fallback (no matching image)
// // //     return (
// // //       <TouchableOpacity style={styles.eventCard} onPress={onPress} hitSlop={HIT}>
// // //         <View style={styles.eventImage}>
// // //           <Text style={{ fontSize: 18 }}>🌿</Text>
// // //         </View>
// // //         <Text style={styles.eventTitle}>{title}</Text>
// // //       </TouchableOpacity>
// // //     );
// // //   }

// // //   // Local placeholders if no events from Firestore
// // //   const localPlaceholders = [
// // //     { id: "ph1", title: "Green Art Workshop", img: IMG_GREEN_ART },
// // //     { id: "ph2", title: "E-Waste Collection Day", img: IMG_EWASTE },
// // //     { id: "ph3", title: "Plastic-Free Colombo", img: IMG_PLASTIC_FREE },
// // //   ];

// // //   return (
// // //     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["left", "right"]}>
// // //       <StatusBar barStyle="light-content" backgroundColor="#809C13" />

// // //       <ImageBackground
// // //         source={require("../../assets/background_final.png")}
// // //         style={StyleSheet.absoluteFillObject}
// // //         resizeMode="cover"
// // //       />

// // //       <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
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
// // //           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
// // //           <View style={{ flex: 1 }}>
// // //             <Text style={styles.flashTitle}>{flash.title || "Success"}</Text>
// // //             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
// // //           </View>
// // //           <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}>
// // //             <Text style={styles.flashClose}>✕</Text>
// // //           </TouchableOpacity>
// // //         </View>
// // //       )}

// // //       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
// // //         <View style={[styles.card, { marginTop: 6 }]}>
// // //           <Text style={styles.welcomeLine}>
// // //             Welcome <Text style={{ color: "#eaf7de", fontWeight: "900" }}>{displayName}</Text>
// // //           </Text>
// // //           <Text style={styles.tagline}>
// // //             Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn Coins
// // //           </Text>

// // //           <View style={styles.ctaBanner}>
// // //             <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
// // //             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
// // //               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
// // //             </TouchableOpacity>
// // //           </View>
// // //         </View>

// // //         <View style={[styles.pointsCard]}>
// // //           <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
// // //           <Text style={styles.pointsValue}>{basePoints.toFixed(1)} pts</Text>
// // //           <Text style={styles.badge}>{BADGE_ICONS[userLevel] || "♻️"} {userLevel}</Text>
// // //           {userLevel !== "Earth Champion" && nextLevelPoints > 0 && (
// // //             <>
// // //               <View style={styles.progressContainer}>
// // //                 <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
// // //               </View>
// // //               <Text style={styles.progressText}>
// // //                 {basePoints.toFixed(2)}/{nextLevelPoints} points to next badge
// // //               </Text>
// // //             </>
// // //           )}
// // //         </View>

// // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // //           <Text style={styles.sectionTitle}>Analytics</Text>
// // //           <TouchableOpacity onPress={() => navigation.navigate("UserAnalyticsScreen")} hitSlop={HIT}>
// // //             <Text style={styles.sectionLink}>View all</Text>
// // //           </TouchableOpacity>
// // //         </View>

// // //         <View style={[styles.card, { marginTop: 8 }]}>
// // //           <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
// // //             <View style={{ alignItems: "center", flex: 1 }}>
// // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>{totalRecycles}</Text>
// // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Total Recycles</Text>
// // //             </View>
// // //             <View style={{ alignItems: "center", flex: 1 }}>
// // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// // //                 {Number(profile?.points ?? 0).toFixed(1)}
// // //               </Text>
// // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Earned Points</Text>
// // //             </View>
// // //             <View style={{ alignItems: "center", flex: 1 }}>
// // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// // //                 {BADGE_ICONS[
// // //                   (profile?.points != null)
// // //                     ? (profile.points >= 100 ? 'Earth Champion'
// // //                       : profile.points >= 50 ? 'Eco Star'
// // //                       : profile.points >= 20 ? 'Eco Learner'
// // //                       : 'Beginner Recycler')
// // //                     : 'Beginner Recycler'
// // //                 ]}
// // //               </Text>
// // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Current Badge</Text>
// // //             </View>
// // //           </View>
// // //         </View>

// // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // //           <Text style={styles.sectionTitle}>Events</Text>
// // //           <TouchableOpacity onPress={() => navigation.navigate("EventsListScreen")} hitSlop={HIT}>
// // //             <Text style={styles.sectionLink}>View all</Text>
// // //           </TouchableOpacity>
// // //         </View>

// // //         {/* Colorful, wide image cards */}
// // //         <ScrollView
// // //           horizontal
// // //           showsHorizontalScrollIndicator={false}
// // //           contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
// // //           snapToAlignment="start"
// // //           decelerationRate="fast"
// // //           snapToInterval={width * 0.82 + 12}
// // //         >
// // //           {(eventsPreview.length ? eventsPreview : localPlaceholders).map((ev) => (
// // //             <EventCard
// // //               key={ev.id}
// // //               title={ev.title || ev.name || "GreenLoop Event"}
// // //               onPress={() =>
// // //                 navigation.navigate("EventsListScreen")
// // //               }
// // //             />
// // //           ))}
// // //         </ScrollView>
// // //       </ScrollView>

// // //       {/* Professional Side Menu */}
// // //       {menuOpen && (
// // //         <View style={styles.menuOverlay}>
// // //           <View style={[styles.menuLeft, { paddingTop: insets.top }]}>
// // //             {/* Menu Header with User Info */}
// // //             <View style={styles.menuHeader}>
// // //               <View style={styles.userAvatarContainer}>
// // //                 <View style={styles.userAvatar}>
// // //                   <Text style={styles.userAvatarText}>
// // //                     {displayName.charAt(0).toUpperCase()}
// // //                   </Text>
// // //                 </View>
// // //               </View>
// // //               <Text style={styles.userName} numberOfLines={1}>{displayName}</Text>
// // //               <Text style={styles.userEmail} numberOfLines={1}>
// // //                 {userInfo?.email || "user@greenloop.com"}
// // //               </Text>
// // //               <View style={styles.userBadgeContainer}>
// // //                 <Text style={styles.userBadgeIcon}>{BADGE_ICONS[userLevel] || "♻️"}</Text>
// // //                 <Text style={styles.userBadgeText}>{userLevel}</Text>
// // //               </View>
// // //             </View>

// // //             {/* Menu Items */}
// // //             <ScrollView
// // //               style={styles.menuScrollView}
// // //               showsVerticalScrollIndicator={false}
// // //             >
// // //               <View style={styles.menuSection}>
// // //                 <Text style={styles.menuSectionTitle}>MAIN</Text>
// // //                 <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
// // //                 <MenuItem label="Profile" icon="👤" onPress={() => { setMenuOpen(false); navigation.navigate("ProfileScreen"); }} />
// // //                 <MenuItem label="Recycle Form" icon="🧾" onPress={() => { setMenuOpen(false); openRecycleForm(); }} />
// // //               </View>

// // //               <View style={styles.menuSection}>
// // //                 <Text style={styles.menuSectionTitle}>EXPLORE</Text>
// // //                 <MenuItem label="Recycle Centers" icon="🏢" onPress={() => { setMenuOpen(false); navigation.navigate("RecycleCentersScreen"); }} />
// // //                 <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={() => { setMenuOpen(false); navigation.navigate("ChatbotScreen"); }} />
// // //                 <MenuItem label="Events" icon="📅" onPress={() => { setMenuOpen(false); navigation.navigate("EventsListScreen"); }} />
// // //               </View>

// // //               {role === "center" && (
// // //                 <View style={styles.menuSection}>
// // //                   <Text style={styles.menuSectionTitle}>CENTER</Text>
// // //                   <MenuItem
// // //                     label="Manage Events"
// // //                     icon="🛠️"
// // //                     onPress={() => {
// // //                       setMenuOpen(false);
// // //                       navigation.navigate("ManageEventsScreen");
// // //                     }}
// // //                   />
// // //                 </View>
// // //               )}

// // //               <View style={styles.menuSection}>
// // //                 <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} isLogout={true} />
// // //               </View>
// // //             </ScrollView>

// // //             {/* Footer */}
// // //             <View style={styles.menuFooter}>
// // //               <Text style={styles.menuFooterText}>GreenLoop v1.0</Text>
// // //               <Text style={styles.menuFooterSubtext}>Recycle • Reuse • Reduce</Text>
// // //             </View>
// // //           </View>

// // //           {/* Tap outside to close */}
// // //           <TouchableOpacity
// // //             style={{ flex: 1 }}
// // //             onPress={() => setMenuOpen(false)}
// // //             activeOpacity={1}
// // //           />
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
// // //     backgroundColor: "#809C13",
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
// // //     width: 42, height: 42, borderRadius: 21,
// // //     backgroundColor: SOFT, alignItems: "center", justifyContent: "center",
// // //   },
// // //   iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

// // //   card: {
// // //     marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
// // //     borderWidth: 1, borderColor: SOFT, shadowColor: "#000", shadowOpacity: 0.22,
// // //     shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
// // //   },

// // //   welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
// // //   tagline: { color: "#cfe6b2", marginTop: 2 },

// // //   ctaBanner: { marginTop: 10, borderRadius: 14, padding: 12, backgroundColor: "#1E2500", borderWidth: 1, borderColor: SOFT },
// // //   ctaText: { color: "#cfe6b2", marginBottom: 10 },
// // //   ctaBtn: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 10, backgroundColor: ACCENT, borderRadius: 12 },
// // //   ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

// // //   pointsCard: { backgroundColor: "#1E2500", padding: 16, borderRadius: 12, margin: 16 },
// // //   pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
// // //   pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
// // //   badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },

// // //   progressContainer: { height: 8, backgroundColor: "#374151", borderRadius: 4, overflow: "hidden", marginVertical: 8 },
// // //   progressBar: { height: 8, backgroundColor: "#87a60d" },
// // //   progressText: { color: "#cbd5e1", fontSize: 12 },

// // //   sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
// // //   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
// // //   sectionLink: { color: TEXT_SUB, fontWeight: "700" },

// // //   // Old small fallback card
// // //   eventCard: {
// // //     backgroundColor: CARD, borderRadius: 16, padding: 12,
// // //     width: width * 0.4, borderWidth: 1, borderColor: SOFT
// // //   },
// // //   eventImage: {
// // //     height: 80, borderRadius: 12, backgroundColor: "#2a3510",
// // //     alignItems: "center", justifyContent: "center", marginBottom: 8
// // //   },
// // //   eventTitle: { color: "#fff", fontWeight: "700" },

// // //   // New wide image card
// // //   eventCardWide: {
// // //     width: width * 0.62,
// // //     height: 150,
// // //     borderRadius: 18,
// // //     overflow: "hidden",
// // //     backgroundColor: "#223015",
// // //     borderWidth: 1,
// // //     borderColor: "rgba(255,255,255,0.08)",
// // //   },
// // //   eventImg: { flex: 1, justifyContent: "flex-end" },
// // //   eventImgRadius: { borderRadius: 18 },
// // //   eventGradient: {
// // //     ...StyleSheet.absoluteFillObject,
// // //     backgroundColor: "rgba(0,0,0,0.25)",
// // //   },
// // //   eventTitleImg: {
// // //     color: "#f1f7ec",
// // //     fontWeight: "800",
// // //     fontSize: 16,
// // //     paddingHorizontal: 14,
// // //     paddingVertical: 12,
// // //   },

// // //   // Professional Sidebar Styles
// // //   menuOverlay: {
// // //     ...StyleSheet.absoluteFillObject,
// // //     flexDirection: "row",
// // //     backgroundColor: "rgba(0,0,0,0.6)",
// // //   },
// // //   menuLeft: {
// // //     width: width * 0.78,
// // //     height: "100%",
// // //     backgroundColor: "#0a0f05",
// // //     shadowColor: "#000",
// // //     shadowOpacity: 0.5,
// // //     shadowRadius: 12,
// // //     shadowOffset: { width: 4, height: 0 },
// // //     elevation: 16,
// // //   },
// // //   menuHeader: {
// // //     paddingHorizontal: 20,
// // //     paddingVertical: 24,
// // //     borderBottomWidth: 1,
// // //     borderBottomColor: "rgba(255,255,255,0.06)",
// // //     backgroundColor: "rgba(128,156,19,0.08)",
// // //   },
// // //   userAvatarContainer: {
// // //     alignItems: "center",
// // //     marginBottom: 16,
// // //   },
// // //   userAvatar: {
// // //     width: 72,
// // //     height: 72,
// // //     borderRadius: 36,
// // //     backgroundColor: "#809C13",
// // //     alignItems: "center",
// // //     justifyContent: "center",
// // //     borderWidth: 3,
// // //     borderColor: "rgba(128,156,19,0.3)",
// // //   },
// // //   userAvatarText: {
// // //     fontSize: 32,
// // //     fontWeight: "900",
// // //     color: "#eaf7de",
// // //   },
// // //   userName: {
// // //     fontSize: 20,
// // //     fontWeight: "800",
// // //     color: "#eaf7de",
// // //     textAlign: "center",
// // //     marginBottom: 4,
// // //   },
// // //   userEmail: {
// // //     fontSize: 13,
// // //     color: "#8a9d7a",
// // //     textAlign: "center",
// // //     marginBottom: 12,
// // //   },
// // //   userBadgeContainer: {
// // //     flexDirection: "row",
// // //     alignItems: "center",
// // //     justifyContent: "center",
// // //     backgroundColor: "rgba(128,156,19,0.15)",
// // //     paddingHorizontal: 14,
// // //     paddingVertical: 6,
// // //     borderRadius: 20,
// // //     alignSelf: "center",
// // //     borderWidth: 1,
// // //     borderColor: "rgba(128,156,19,0.3)",
// // //   },
// // //   userBadgeIcon: {
// // //     fontSize: 16,
// // //     marginRight: 6,
// // //   },
// // //   userBadgeText: {
// // //     fontSize: 13,
// // //     fontWeight: "700",
// // //     color: "#b8d18c",
// // //   },
// // //   menuScrollView: { flex: 1 },
// // //   menuSection: { paddingTop: 8, paddingBottom: 4 },
// // //   menuSectionTitle: {
// // //     fontSize: 11, fontWeight: "800", color: "#5a6b4a",
// // //     paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8, letterSpacing: 1.2,
// // //   },
// // //   menuItem: {
// // //     flexDirection: "row", alignItems: "center",
// // //     paddingVertical: 14, paddingHorizontal: 20, marginHorizontal: 8,
// // //     borderRadius: 10, backgroundColor: "transparent",
// // //   },
// // //   menuItemLogout: {
// // //     backgroundColor: "rgba(220,38,38,0.08)",
// // //     borderWidth: 1, borderColor: "rgba(220,38,38,0.2)", marginTop: 8,
// // //   },
// // //   menuIconContainer: {
// // //     width: 40, height: 40, borderRadius: 10,
// // //     backgroundColor: "rgba(128,156,19,0.12)",
// // //     alignItems: "center", justifyContent: "center", marginRight: 14,
// // //   },
// // //   menuIcon: { fontSize: 20 },
// // //   menuIconLogout: { fontSize: 18 },
// // //   menuText: {
// // //     flex: 1, fontSize: 16, fontWeight: "600",
// // //     color: "#d5e8c5", letterSpacing: 0.2,
// // //   },
// // //   menuTextLogout: { color: "#ff6b6b", fontWeight: "700" },
// // //   menuArrow: { fontSize: 24, color: "#5a6b4a", fontWeight: "300" },
// // //   menuDivider: {
// // //     height: 1, backgroundColor: "rgba(255,255,255,0.06)",
// // //     marginVertical: 8, marginHorizontal: 20,
// // //   },
// // //   menuFooter: {
// // //     paddingHorizontal: 20, paddingVertical: 16,
// // //     borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.06)",
// // //     backgroundColor: "rgba(0,0,0,0.2)",
// // //   },
// // //   menuFooterText: {
// // //     fontSize: 12, fontWeight: "700",
// // //     color: "#6b7d5b", textAlign: "center", marginBottom: 2,
// // //   },
// // //   menuFooterSubtext: {
// // //     fontSize: 10, color: "#4a5a3a",
// // //     textAlign: "center", fontWeight: "600",
// // //   },

// // //   flashWrap: {
// // //     flexDirection: "row", backgroundColor: "#1e2b16",
// // //     paddingHorizontal: 12, paddingVertical: 10,
// // //     alignItems: "center", marginHorizontal: 16, marginTop: 12,
// // //     borderRadius: 12, borderWidth: 1, borderColor: "#384f2d",
// // //   },
// // //   flashBadge: { width: 30, alignItems: "center", justifyContent: "center", marginRight: 10 },
// // //   flashTitle: { color: "#d5f0c4", fontWeight: "800", fontSize: 15 },
// // //   flashMsg: { color: "#c8e3b3", fontSize: 13 },
// // //   flashClose: { color: "#b4ccaf", fontSize: 18, fontWeight: "900" },
// // // });

// // //last working 

// // // // components/screens/HomeScreen.js
// // // import React, { useEffect, useState, useCallback } from "react";
// // // import {
// // //   View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView,
// // //   Platform, Alert, StatusBar, ImageBackground, Image
// // // } from "react-native";
// // // import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // import {
// // //   doc, getDoc, collection, query, orderBy, limit, onSnapshot,
// // //   where, getCountFromServer
// // // } from "firebase/firestore";
// // // import { auth, db } from "../../firebase";

// // // // ✅ NEW: import image util
// // // import { pickEventImage, localPlaceholders } from "../../utils/eventImages";

// // // const { width } = Dimensions.get("window");
// // // const BG = "#1E2500";
// // // const CARD = "#1E2500";
// // // const SOFT = "rgba(255,255,255,0.08)";
// // // const ACCENT = "#809C13";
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
// // //   const [totalRecycles, setTotalRecycles] = useState(0);

// // //   // Flash only
// // //   useEffect(() => {
// // //     let tFlash;
// // //     if (route?.params?.flash) {
// // //       setFlash(route.params.flash);
// // //       tFlash = setTimeout(() => setFlash(null), 8000);
// // //       navigation.setParams({ flash: undefined, addPoints: undefined });
// // //     }
// // //     return () => { if (tFlash) clearTimeout(tFlash); };
// // //   }, [route?.params?.flash, navigation]);

// // //   // Count recycle forms
// // //   const refreshRecycleCount = useCallback(async (uid) => {
// // //     try {
// // //       if (!uid || !auth.currentUser) return;
// // //       const q1 = query(collection(db, "recycleForms"), where("uid", "==", uid));
// // //       const snap1 = await getCountFromServer(q1);
// // //       let count = snap1.data().count || 0;

// // //       if (count === 0) {
// // //         const q2 = query(collection(db, "recycleForms"), where("userId", "==", uid));
// // //         const snap2 = await getCountFromServer(q2);
// // //         count = Math.max(count, snap2.data().count || 0);
// // //       }

// // //       setTotalRecycles(count);
// // //     } catch (e) {
// // //       if (e?.code === "permission-denied" && !auth.currentUser) return;
// // //       console.log("[Home] recycle count error:", e?.code, e?.message);
// // //     }
// // //   }, []);

// // //   // Auth + live profile (guarded + cleaned)
// // //   useEffect(() => {
// // //     let mounted = true;
// // //     let unsubscribeUser;

// // //     const stopUserListener = () => {
// // //       if (unsubscribeUser) {
// // //         unsubscribeUser();
// // //         unsubscribeUser = undefined;
// // //       }
// // //     };

// // //     const unsubAuth = onAuthStateChanged(auth, async (u) => {
// // //       stopUserListener();

// // //       if (!u) {
// // //         if (!mounted) return;
// // //         setUserInfo(null);
// // //         setRole(null);
// // //         setProfile(null);
// // //         setTotalRecycles(0);
// // //         return;
// // //       }

// // //       if (!mounted) return;

// // //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

// // //       const userRef = doc(db, "users", u.uid);
// // //       const centerRef = doc(db, "recycleCenters", u.uid);

// // //       unsubscribeUser = onSnapshot(
// // //         userRef,
// // //         async (userSnap) => {
// // //           if (!mounted) return;
// // //           if (!auth.currentUser) return;

// // //           if (userSnap.exists()) {
// // //             const user = userSnap.data();
// // //             const r = user?.role ?? "customer";
// // //             setRole(r);

// // //             if (r === "center") {
// // //               try {
// // //                 const centerSnap = await getDoc(centerRef);
// // //                 if (!mounted || !auth.currentUser) return;
// // //                 setProfile(centerSnap.exists() ? centerSnap.data() : user);
// // //               } catch (e) {
// // //                 if (e?.code === "permission-denied" && !auth.currentUser) return;
// // //                 console.warn("[Home] center getDoc error", e);
// // //               }
// // //             } else {
// // //               setProfile(user);
// // //             }
// // //           } else {
// // //             try {
// // //               const centerSnap = await getDoc(centerRef);
// // //               if (!mounted || !auth.currentUser) return;
// // //               if (centerSnap.exists()) {
// // //                 setRole("center");
// // //                 setProfile(centerSnap.data());
// // //               } else {
// // //                 setRole("customer");
// // //                 setProfile(null);
// // //               }
// // //             } catch (e) {
// // //               if (e?.code === "permission-denied" && !auth.currentUser) return;
// // //               console.warn("[Home] user missing; center lookup error", e);
// // //             }
// // //           }
// // //         },
// // //         (err) => {
// // //           if (err?.code === "permission-denied" && !auth.currentUser) return;
// // //           console.warn("[Home] user onSnapshot error", err);
// // //         }
// // //       );
// // //     });

// // //     return () => {
// // //       mounted = false;
// // //       stopUserListener();
// // //       unsubAuth();
// // //     };
// // //   }, []);

// // //   // Refresh recycle count when signed in
// // //   useEffect(() => {
// // //     if (userInfo?.uid) {
// // //       refreshRecycleCount(userInfo.uid);
// // //     }
// // //   }, [userInfo?.uid, profile?.points, refreshRecycleCount]);

// // //   // Recent events preview — attach ONLY while signed in
// // //   useEffect(() => {
// // //     if (!auth.currentUser) return;

// // //     let mounted = true;
// // //     const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));

// // //     const unsub = onSnapshot(
// // //       q,
// // //       (snap) => {
// // //         if (!mounted || !auth.currentUser) return;
// // //         const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// // //         setEventsPreview(items);
// // //       },
// // //       (err) => {
// // //         if (err?.code === "permission-denied" && !auth.currentUser) return;
// // //         console.warn("[Home] events onSnapshot error", err);
// // //       }
// // //     );

// // //     return () => {
// // //       mounted = false;
// // //       unsub();
// // //     };
// // //   }, [userInfo?.uid]);

// // //   const handleLogout = async () => {
// // //     try {
// // //       setMenuOpen(false);
// // //       await signOut(auth);
// // //       navigation.reset({ index: 0, routes: [{ name: "LoginScreen" }] });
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
// // //   const userLevel = getUserLevelByPoints(basePoints);

// // //   const levelThresholds = {
// // //     "Beginner Recycler": 20,
// // //     "Eco Learner": 50,
// // //     "Eco Star": 100,
// // //     "Earth Champion": 100,
// // //   };
// // //   const nextLevelPoints = levelThresholds[userLevel] || 0;
// // //   const progress = Math.min(nextLevelPoints ? basePoints / nextLevelPoints : 1, 1);

// // //   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
// // //   const goCenters = () => navigation.navigate("RecycleCentersScreen");
// // //   const goChatbot = () => navigation.navigate("ChatbotScreen");
// // //   const goProfile = () => navigation.navigate("ProfileScreen");

// // //   const MenuItem = ({ label, icon, onPress, isDivider = false, isLogout = false }) => {
// // //     if (isDivider) {
// // //       return <View style={styles.menuDivider} />;
// // //     }
// // //     return (
// // //       <TouchableOpacity
// // //         style={[styles.menuItem, isLogout && styles.menuItemLogout]}
// // //         onPress={onPress}
// // //         hitSlop={HIT}
// // //         activeOpacity={0.7}
// // //       >
// // //         <View style={styles.menuIconContainer}>
// // //           <Text style={[styles.menuIcon, isLogout && styles.menuIconLogout]}>{icon}</Text>
// // //         </View>
// // //         <Text style={[styles.menuText, isLogout && styles.menuTextLogout]}>{label}</Text>
// // //         <Text style={[styles.menuArrow, isLogout && { opacity: 0 }]}>›</Text>
// // //       </TouchableOpacity>
// // //     );
// // //   };

// // //   // Image-first event card
// // //   function EventCard({ title, onPress }) {
// // //     const img = pickEventImage(title);
// // //     if (img) {
// // //       return (
// // //         <TouchableOpacity style={styles.eventCardWide} onPress={onPress} hitSlop={HIT} activeOpacity={0.9}>
// // //           <ImageBackground
// // //             source={img}
// // //             style={styles.eventImg}
// // //             imageStyle={styles.eventImgRadius}
// // //           >
// // //             {/* subtle overlay for readability */}
// // //             <View style={styles.eventGradient} />
// // //             <Text numberOfLines={2} style={styles.eventTitleImg}>{title}</Text>
// // //           </ImageBackground>
// // //         </TouchableOpacity>
// // //       );
// // //     }
// // //     // Fallback (no matching image)
// // //     return (
// // //       <TouchableOpacity style={styles.eventCard} onPress={onPress} hitSlop={HIT}>
// // //         <View style={styles.eventImage}>
// // //           <Text style={{ fontSize: 18 }}>🌿</Text>
// // //         </View>
// // //         <Text style={styles.eventTitle}>{title}</Text>
// // //       </TouchableOpacity>
// // //     );
// // //   }

// // //   // Use live events if present; otherwise local colorful placeholders
// // //   const listForRow = eventsPreview.length ? eventsPreview : localPlaceholders;

// // //   return (
// // //     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["left", "right"]}>
// // //       <StatusBar barStyle="light-content" backgroundColor="#809C13" />

// // //       <ImageBackground
// // //         source={require("../../assets/background_final.png")}
// // //         style={StyleSheet.absoluteFillObject}
// // //         resizeMode="cover"
// // //       />

// // //       <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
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
// // //           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
// // //           <View style={{ flex: 1 }}>
// // //             <Text style={styles.flashTitle}>{flash.title || "Success"}</Text>
// // //             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
// // //           </View>
// // //           <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}>
// // //             <Text style={styles.flashClose}>✕</Text>
// // //           </TouchableOpacity>
// // //         </View>
// // //       )}

// // //       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
// // //         <View style={[styles.card, { marginTop: 6 }]}>
// // //           <Text style={styles.welcomeLine}>
// // //             Welcome <Text style={{ color: "#eaf7de", fontWeight: "900" }}>{displayName}</Text>
// // //           </Text>
// // //           <Text style={styles.tagline}>
// // //             Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn Coins
// // //           </Text>

// // //           <View style={styles.ctaBanner}>
// // //             <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
// // //             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
// // //               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
// // //             </TouchableOpacity>
// // //           </View>
// // //         </View>

// // //         <View style={[styles.pointsCard]}>
// // //           <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
// // //           <Text style={styles.pointsValue}>{basePoints.toFixed(1)} pts</Text>
// // //           <Text style={styles.badge}>{BADGE_ICONS[userLevel] || "♻️"} {userLevel}</Text>
// // //           {userLevel !== "Earth Champion" && nextLevelPoints > 0 && (
// // //             <>
// // //               <View style={styles.progressContainer}>
// // //                 <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
// // //               </View>
// // //               <Text style={styles.progressText}>
// // //                 {basePoints.toFixed(2)}/{nextLevelPoints} points to next badge
// // //               </Text>
// // //             </>
// // //           )}
// // //         </View>

// // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // //           <Text style={styles.sectionTitle}>Analytics</Text>
// // //           <TouchableOpacity onPress={() => navigation.navigate("UserAnalyticsScreen")} hitSlop={HIT}>
// // //             <Text style={styles.sectionLink}>View all</Text>
// // //           </TouchableOpacity>
// // //         </View>

// // //         <View style={[styles.card, { marginTop: 8 }]}>
// // //           <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
// // //             <View style={{ alignItems: "center", flex: 1 }}>
// // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>{totalRecycles}</Text>
// // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Total Recycles</Text>
// // //             </View>
// // //             <View style={{ alignItems: "center", flex: 1 }}>
// // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// // //                 {Number(profile?.points ?? 0).toFixed(1)}
// // //               </Text>
// // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Earned Points</Text>
// // //             </View>
// // //             <View style={{ alignItems: "center", flex: 1 }}>
// // //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// // //                 {BADGE_ICONS[
// // //                   (profile?.points != null)
// // //                     ? (profile.points >= 100 ? 'Earth Champion'
// // //                       : profile.points >= 50 ? 'Eco Star'
// // //                       : profile.points >= 20 ? 'Eco Learner'
// // //                       : 'Beginner Recycler')
// // //                     : 'Beginner Recycler'
// // //                 ]}
// // //               </Text>
// // //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Current Badge</Text>
// // //             </View>
// // //           </View>
// // //         </View>

// // //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// // //           <Text style={styles.sectionTitle}>Events</Text>
// // //           <TouchableOpacity onPress={() => navigation.navigate("EventsListScreen")} hitSlop={HIT}>
// // //             <Text style={styles.sectionLink}>View all</Text>
// // //           </TouchableOpacity>
// // //         </View>

// // //         {/* Colorful, wide image cards */}
// // //         <ScrollView
// // //           horizontal
// // //           showsHorizontalScrollIndicator={false}
// // //           contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
// // //           snapToAlignment="start"
// // //           decelerationRate="fast"
// // //           snapToInterval={width * 0.82 + 12}
// // //         >
// // //           {listForRow.map((ev) => (
// // //             <EventCard
// // //               key={ev.id}
// // //               title={ev.title || ev.name || "GreenLoop Event"}
// // //               onPress={() => navigation.navigate("EventsListScreen")}
// // //             />
// // //           ))}
// // //         </ScrollView>
// // //       </ScrollView>

// // //       {/* Professional Side Menu */}
// // //       {menuOpen && (
// // //         <View style={styles.menuOverlay}>
// // //           <View style={[styles.menuLeft, { paddingTop: insets.top }]}>
// // //             {/* Menu Header with User Info */}
// // //             <View style={styles.menuHeader}>
// // //               <View style={styles.userAvatarContainer}>
// // //                 <View style={styles.userAvatar}>
// // //                   <Text style={styles.userAvatarText}>
// // //                     {displayName.charAt(0).toUpperCase()}
// // //                   </Text>
// // //                 </View>
// // //               </View>
// // //               <Text style={styles.userName} numberOfLines={1}>{displayName}</Text>
// // //               <Text style={styles.userEmail} numberOfLines={1}>
// // //                 {userInfo?.email || "user@greenloop.com"}
// // //               </Text>
// // //               <View style={styles.userBadgeContainer}>
// // //                 <Text style={styles.userBadgeIcon}>{BADGE_ICONS[userLevel] || "♻️"}</Text>
// // //                 <Text style={styles.userBadgeText}>{userLevel}</Text>
// // //               </View>
// // //             </View>

// // //             {/* Menu Items */}
// // //             <ScrollView
// // //               style={styles.menuScrollView}
// // //               showsVerticalScrollIndicator={false}
// // //             >
// // //               <View style={styles.menuSection}>
// // //                 <Text style={styles.menuSectionTitle}>MAIN</Text>
// // //                 <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
// // //                 <MenuItem label="Profile" icon="👤" onPress={() => { setMenuOpen(false); navigation.navigate("ProfileScreen"); }} />
// // //                 <MenuItem label="Recycle Form" icon="🧾" onPress={() => { setMenuOpen(false); openRecycleForm(); }} />
// // //               </View>

// // //               <View style={styles.menuSection}>
// // //                 <Text style={styles.menuSectionTitle}>EXPLORE</Text>
// // //                 <MenuItem label="Recycle Centers" icon="🏢" onPress={() => { setMenuOpen(false); navigation.navigate("RecycleCentersScreen"); }} />
// // //                 <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={() => { setMenuOpen(false); navigation.navigate("ChatbotScreen"); }} />
// // //                 <MenuItem label="Events" icon="📅" onPress={() => { setMenuOpen(false); navigation.navigate("EventsListScreen"); }} />
// // //               </View>

// // //               {role === "center" && (
// // //                 <View style={styles.menuSection}>
// // //                   <Text style={styles.menuSectionTitle}>CENTER</Text>
// // //                   <MenuItem
// // //                     label="Manage Events"
// // //                     icon="🛠️"
// // //                     onPress={() => {
// // //                       setMenuOpen(false);
// // //                       navigation.navigate("ManageEventsScreen");
// // //                     }}
// // //                   />
// // //                 </View>
// // //               )}

// // //               <View style={styles.menuSection}>
// // //                 <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} isLogout={true} />
// // //               </View>
// // //             </ScrollView>

// // //             {/* Footer */}
// // //             <View style={styles.menuFooter}>
// // //               <Text style={styles.menuFooterText}>GreenLoop v1.0</Text>
// // //               <Text style={styles.menuFooterSubtext}>Recycle • Reuse • Reduce</Text>
// // //             </View>
// // //           </View>

// // //           {/* Tap outside to close */}
// // //           <TouchableOpacity
// // //             style={{ flex: 1 }}
// // //             onPress={() => setMenuOpen(false)}
// // //             activeOpacity={1}
// // //           />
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
// // //     backgroundColor: "#809C13",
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
// // //     width: 42, height: 42, borderRadius: 21,
// // //     backgroundColor: SOFT, alignItems: "center", justifyContent: "center",
// // //   },
// // //   iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

// // //   card: {
// // //     marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
// // //     borderWidth: 1, borderColor: SOFT, shadowColor: "#000", shadowOpacity: 0.22,
// // //     shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
// // //   },

// // //   welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
// // //   tagline: { color: "#cfe6b2", marginTop: 2 },

// // //   ctaBanner: { marginTop: 10, borderRadius: 14, padding: 12, backgroundColor: "#1E2500", borderWidth: 1, borderColor: SOFT },
// // //   ctaText: { color: "#cfe6b2", marginBottom: 10 },
// // //   ctaBtn: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 10, backgroundColor: ACCENT, borderRadius: 12 },
// // //   ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

// // //   pointsCard: { backgroundColor: "#1E2500", padding: 16, borderRadius: 12, margin: 16 },
// // //   pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
// // //   pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
// // //   badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },

// // //   progressContainer: { height: 8, backgroundColor: "#374151", borderRadius: 4, overflow: "hidden", marginVertical: 8 },
// // //   progressBar: { height: 8, backgroundColor: "#87a60d" },
// // //   progressText: { color: "#cbd5e1", fontSize: 12 },

// // //   sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
// // //   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
// // //   sectionLink: { color: TEXT_SUB, fontWeight: "700" },

// // //   // Old small fallback card
// // //   eventCard: {
// // //     backgroundColor: CARD, borderRadius: 16, padding: 12,
// // //     width: width * 0.4, borderWidth: 1, borderColor: SOFT
// // //   },
// // //   eventImage: {
// // //     height: 80, borderRadius: 12, backgroundColor: "#2a3510",
// // //     alignItems: "center", justifyContent: "center", marginBottom: 8
// // //   },
// // //   eventTitle: { color: "#fff", fontWeight: "700" },

// // //   // New wide image card
// // //   eventCardWide: {
// // //     width: width * 0.62,
// // //     height: 150,
// // //     borderRadius: 18,
// // //     overflow: "hidden",
// // //     backgroundColor: "#223015",
// // //     borderWidth: 1,
// // //     borderColor: "rgba(255,255,255,0.08)",
// // //   },
// // //   eventImg: { flex: 1, justifyContent: "flex-end" },
// // //   eventImgRadius: { borderRadius: 18 },
// // //   eventGradient: {
// // //     ...StyleSheet.absoluteFillObject,
// // //     backgroundColor: "rgba(0,0,0,0.25)",
// // //   },
// // //   eventTitleImg: {
// // //     color: "#f1f7ec",
// // //     fontWeight: "800",
// // //     fontSize: 16,
// // //     paddingHorizontal: 14,
// // //     paddingVertical: 12,
// // //   },

// // //   // Professional Sidebar Styles
// // //   menuOverlay: {
// // //     ...StyleSheet.absoluteFillObject,
// // //     flexDirection: "row",
// // //     backgroundColor: "rgba(0,0,0,0.6)",
// // //   },
// // //   menuLeft: {
// // //     width: width * 0.78,
// // //     height: "100%",
// // //     backgroundColor: "#0a0f05",
// // //     shadowColor: "#000",
// // //     shadowOpacity: 0.5,
// // //     shadowRadius: 12,
// // //     shadowOffset: { width: 4, height: 0 },
// // //     elevation: 16,
// // //   },
// // //   menuHeader: {
// // //     paddingHorizontal: 20,
// // //     paddingVertical: 24,
// // //     borderBottomWidth: 1,
// // //     borderBottomColor: "rgba(255,255,255,0.06)",
// // //     backgroundColor: "rgba(128,156,19,0.08)",
// // //   },
// // //   userAvatarContainer: {
// // //     alignItems: "center",
// // //     marginBottom: 16,
// // //   },
// // //   userAvatar: {
// // //     width: 72,
// // //     height: 72,
// // //     borderRadius: 36,
// // //     backgroundColor: "#809C13",
// // //     alignItems: "center",
// // //     justifyContent: "center",
// // //     borderWidth: 3,
// // //     borderColor: "rgba(128,156,19,0.3)",
// // //   },
// // //   userAvatarText: {
// // //     fontSize: 32,
// // //     fontWeight: "900",
// // //     color: "#eaf7de",
// // //   },
// // //   userName: {
// // //     fontSize: 20,
// // //     fontWeight: "800",
// // //     color: "#eaf7de",
// // //     textAlign: "center",
// // //     marginBottom: 4,
// // //   },
// // //   userEmail: {
// // //     fontSize: 13,
// // //     color: "#8a9d7a",
// // //     textAlign: "center",
// // //     marginBottom: 12,
// // //   },
// // //   userBadgeContainer: {
// // //     flexDirection: "row",
// // //     alignItems: "center",
// // //     justifyContent: "center",
// // //     backgroundColor: "rgba(128,156,19,0.15)",
// // //     paddingHorizontal: 14,
// // //     paddingVertical: 6,
// // //     borderRadius: 20,
// // //     alignSelf: "center",
// // //     borderWidth: 1,
// // //     borderColor: "rgba(128,156,19,0.3)",
// // //   },
// // //   userBadgeIcon: {
// // //     fontSize: 16,
// // //     marginRight: 6,
// // //   },
// // //   userBadgeText: {
// // //     fontSize: 13,
// // //     fontWeight: "700",
// // //     color: "#b8d18c",
// // //   },
// // //   menuScrollView: { flex: 1 },
// // //   menuSection: { paddingTop: 8, paddingBottom: 4 },
// // //   menuSectionTitle: {
// // //     fontSize: 11, fontWeight: "800", color: "#5a6b4a",
// // //     paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8, letterSpacing: 1.2,
// // //   },
// // //   menuItem: {
// // //     flexDirection: "row", alignItems: "center",
// // //     paddingVertical: 14, paddingHorizontal: 20, marginHorizontal: 8,
// // //     borderRadius: 10, backgroundColor: "transparent",
// // //   },
// // //   menuItemLogout: {
// // //     backgroundColor: "rgba(220,38,38,0.08)",
// // //     borderWidth: 1, borderColor: "rgba(220,38,38,0.2)", marginTop: 8,
// // //   },
// // //   menuIconContainer: {
// // //     width: 40, height: 40, borderRadius: 10,
// // //     backgroundColor: "rgba(128,156,19,0.12)",
// // //     alignItems: "center", justifyContent: "center", marginRight: 14,
// // //   },
// // //   menuIcon: { fontSize: 20 },
// // //   menuIconLogout: { fontSize: 18 },
// // //   menuText: {
// // //     flex: 1, fontSize: 16, fontWeight: "600",
// // //     color: "#d5e8c5", letterSpacing: 0.2,
// // //   },
// // //   menuTextLogout: { color: "#ff6b6b", fontWeight: "700" },
// // //   menuArrow: { fontSize: 24, color: "#5a6b4a", fontWeight: "300" },
// // //   menuDivider: {
// // //     height: 1, backgroundColor: "rgba(255,255,255,0.06)",
// // //     marginVertical: 8, marginHorizontal: 20,
// // //   },
// // //   menuFooter: {
// // //     paddingHorizontal: 20, paddingVertical: 16,
// // //     borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.06)",
// // //     backgroundColor: "rgba(0,0,0,0.2)",
// // //   },
// // //   menuFooterText: {
// // //     fontSize: 12, fontWeight: "700",
// // //     color: "#6b7d5b", textAlign: "center", marginBottom: 2,
// // //   },
// // //   menuFooterSubtext: {
// // //     fontSize: 10, color: "#4a5a3a",
// // //     textAlign: "center", fontWeight: "600",
// // //   },

// // //   flashWrap: {
// // //     flexDirection: "row", backgroundColor: "#1e2b16",
// // //     paddingHorizontal: 12, paddingVertical: 10,
// // //     alignItems: "center", marginHorizontal: 16, marginTop: 12,
// // //     borderRadius: 12, borderWidth: 1, borderColor: "#384f2d",
// // //   },
// // //   flashBadge: { width: 30, alignItems: "center", justifyContent: "center", marginRight: 10 },
// // //   flashTitle: { color: "#d5f0c4", fontWeight: "800", fontSize: 15 },
// // //   flashMsg: { color: "#c8e3b3", fontSize: 13 },
// // //   flashClose: { color: "#b4ccaf", fontSize: 18, fontWeight: "900" },
// // // });

// // // components/screens/HomeScreen.js
// // import React, { useEffect, useState, useCallback } from "react";
// // import {
// //   View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView,
// //   Platform, Alert, StatusBar, ImageBackground
// // } from "react-native";
// // import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// // import { onAuthStateChanged, signOut } from "firebase/auth";
// // import {
// //   doc, getDoc, collection, query, orderBy, limit, onSnapshot,
// //   where, getCountFromServer
// // } from "firebase/firestore";
// // import { auth, db } from "../../firebase";

// // // 🔽 uses your util (unchanged)
// // import { pickEventImage, localPlaceholders } from "../../utils/eventImages";

// // const { width } = Dimensions.get("window");
// // const BG = "#1E2500";
// // const CARD = "#1E2500";
// // const SOFT = "rgba(255,255,255,0.08)";
// // const ACCENT = "#809C13";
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
// //   const [totalRecycles, setTotalRecycles] = useState(0);

// //   useEffect(() => {
// //     let tFlash;
// //     if (route?.params?.flash) {
// //       setFlash(route.params.flash);
// //       tFlash = setTimeout(() => setFlash(null), 8000);
// //       navigation.setParams({ flash: undefined, addPoints: undefined });
// //     }
// //     return () => { if (tFlash) clearTimeout(tFlash); };
// //   }, [route?.params?.flash, navigation]);

// //   const refreshRecycleCount = useCallback(async (uid) => {
// //     try {
// //       if (!uid || !auth.currentUser) return;
// //       const q1 = query(collection(db, "recycleForms"), where("uid", "==", uid));
// //       const snap1 = await getCountFromServer(q1);
// //       let count = snap1.data().count || 0;
// //       if (count === 0) {
// //         const q2 = query(collection(db, "recycleForms"), where("userId", "==", uid));
// //         const snap2 = await getCountFromServer(q2);
// //         count = Math.max(count, snap2.data().count || 0);
// //       }
// //       setTotalRecycles(count);
// //     } catch (e) {
// //       if (e?.code === "permission-denied" && !auth.currentUser) return;
// //       console.log("[Home] recycle count error:", e?.code, e?.message);
// //     }
// //   }, []);

// //   useEffect(() => {
// //     let mounted = true;
// //     let unsubscribeUser;
// //     const stopUserListener = () => { if (unsubscribeUser) { unsubscribeUser(); unsubscribeUser = undefined; } };

// //     const unsubAuth = onAuthStateChanged(auth, async (u) => {
// //       stopUserListener();
// //       if (!u) { if (!mounted) return; setUserInfo(null); setRole(null); setProfile(null); setTotalRecycles(0); return; }
// //       if (!mounted) return;
// //       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });
// //       const userRef = doc(db, "users", u.uid);
// //       const centerRef = doc(db, "recycleCenters", u.uid);

// //       unsubscribeUser = onSnapshot(
// //         userRef,
// //         async (userSnap) => {
// //           if (!mounted || !auth.currentUser) return;
// //           if (userSnap.exists()) {
// //             const user = userSnap.data();
// //             const r = user?.role ?? "customer";
// //             setRole(r);
// //             if (r === "center") {
// //               try {
// //                 const centerSnap = await getDoc(centerRef);
// //                 if (!mounted || !auth.currentUser) return;
// //                 setProfile(centerSnap.exists() ? centerSnap.data() : user);
// //               } catch (e) {
// //                 if (e?.code === "permission-denied" && !auth.currentUser) return;
// //                 console.warn("[Home] center getDoc error", e);
// //               }
// //             } else {
// //               setProfile(user);
// //             }
// //           } else {
// //             try {
// //               const centerSnap = await getDoc(centerRef);
// //               if (!mounted || !auth.currentUser) return;
// //               if (centerSnap.exists()) { setRole("center"); setProfile(centerSnap.data()); }
// //               else { setRole("customer"); setProfile(null); }
// //             } catch (e) {
// //               if (e?.code === "permission-denied" && !auth.currentUser) return;
// //               console.warn("[Home] user missing; center lookup error", e);
// //             }
// //           }
// //         },
// //         (err) => {
// //           if (err?.code === "permission-denied" && !auth.currentUser) return;
// //           console.warn("[Home] user onSnapshot error", err);
// //         }
// //       );
// //     });

// //     return () => { mounted = false; stopUserListener(); unsubAuth(); };
// //   }, []);

// //   useEffect(() => { if (userInfo?.uid) refreshRecycleCount(userInfo.uid); }, [userInfo?.uid, profile?.points, refreshRecycleCount]);

// //   useEffect(() => {
// //     if (!auth.currentUser) return;
// //     let mounted = true;
// //     const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));
// //     const unsub = onSnapshot(
// //       q,
// //       (snap) => {
// //         if (!mounted || !auth.currentUser) return;
// //         const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// //         setEventsPreview(items);
// //       },
// //       (err) => {
// //         if (err?.code === "permission-denied" && !auth.currentUser) return;
// //         console.warn("[Home] events onSnapshot error", err);
// //       }
// //     );
// //     return () => { mounted = false; unsub(); };
// //   }, [userInfo?.uid]);

// //   const handleLogout = async () => {
// //     try {
// //       setMenuOpen(false);
// //       await signOut(auth);
// //       navigation.reset({ index: 0, routes: [{ name: "LoginScreen" }] });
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
// //   const userLevel = getUserLevelByPoints(basePoints);
// //   const levelThresholds = { "Beginner Recycler": 20, "Eco Learner": 50, "Eco Star": 100, "Earth Champion": 100 };
// //   const nextLevelPoints = levelThresholds[userLevel] || 0;
// //   const progress = Math.min(nextLevelPoints ? basePoints / nextLevelPoints : 1, 1);

// //   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");

// //   // ===== Events (only UI/behavior touched) =====
// //   function EventCard({ ev }) {
// //     const title = ev.title || ev.name || "GreenLoop Event";
// //     const img = pickEventImage(title);

// //     // Tap behavior: list vs detail
// //     const go = () => {
// //       if (ev._local) navigation.navigate("EventsListScreen");
// //       else navigation.navigate("EventDetailScreen", { event: ev });
// //     };

// //     if (img) {
// //       return (
// //         <TouchableOpacity style={styles.eventCardWide} onPress={go} hitSlop={HIT} activeOpacity={0.9}>
// //           <ImageBackground source={img} style={styles.eventImg} imageStyle={styles.eventImgRadius}>
// //             <View style={styles.eventGradient} />
// //             <Text numberOfLines={2} style={styles.eventTitleImg}>{title}</Text>
// //           </ImageBackground>
// //         </TouchableOpacity>
// //       );
// //     }

// //     return (
// //       <TouchableOpacity style={styles.eventCard} onPress={go} hitSlop={HIT}>
// //         <View style={styles.eventImage}><Text style={{ fontSize: 18 }}>🌿</Text></View>
// //         <Text style={styles.eventTitle}>{title}</Text>
// //       </TouchableOpacity>
// //     );
// //   }

// //   const listForRow = eventsPreview.length ? eventsPreview : localPlaceholders;

// //   return (
// //     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["left", "right"]}>
// //       <StatusBar barStyle="light-content" backgroundColor="#809C13" />
// //       <ImageBackground source={require("../../assets/background_final.png")} style={StyleSheet.absoluteFillObject} resizeMode="cover" />

// //       {/* Header */}
// //       <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
// //         <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}><Text style={styles.iconTxt}>≡</Text></TouchableOpacity>
// //         <Text style={styles.brand}>GreenLoop</Text>
// //         <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.navigate("Notifications")} hitSlop={HIT}><Text style={styles.iconTxt}>🔔</Text></TouchableOpacity>
// //       </View>

// //       {/* Flash */}
// //       {flash && (
// //         <View style={styles.flashWrap}>
// //           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
// //           <View style={{ flex: 1 }}>
// //             <Text style={styles.flashTitle}>{flash.title || "Success"}</Text>
// //             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
// //           </View>
// //           <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}><Text style={styles.flashClose}>✕</Text></TouchableOpacity>
// //         </View>
// //       )}

// //       {/* Body */}
// //       <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 12 }}>
// //         {/* Welcome + CTA */}
// //         <View style={[styles.card, { marginTop: 6 }]}>
// //           <Text style={styles.welcomeLine}>Welcome <Text style={{ color: "#eaf7de", fontWeight: "900" }}>{displayName}</Text></Text>
// //           <Text style={styles.tagline}>Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn Coins</Text>
// //           <View style={styles.ctaBanner}>
// //             <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
// //             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}><Text style={styles.ctaBtnTxt}>Recycle Form</Text></TouchableOpacity>
// //           </View>
// //         </View>

// //         {/* Points */}
// //         <View style={[styles.pointsCard]}>
// //           <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
// //           <Text style={styles.pointsValue}>{basePoints.toFixed(1)} pts</Text>
// //           <Text style={styles.badge}>{BADGE_ICONS[userLevel] || "♻️"} {userLevel}</Text>
// //           {userLevel !== "Earth Champion" && nextLevelPoints > 0 && (
// //             <>
// //               <View style={styles.progressContainer}><View style={[styles.progressBar, { width: `${progress * 100}%` }]} /></View>
// //               <Text style={styles.progressText}>{basePoints.toFixed(2)}/{nextLevelPoints} points to next badge</Text>
// //             </>
// //           )}
// //         </View>

// //         {/* Analytics */}
// //         <View style={[styles.sectionRow, { marginTop: 12 }]}>
// //           <Text style={styles.sectionTitle}>Analytics</Text>
// //           <TouchableOpacity onPress={() => navigation.navigate("UserAnalyticsScreen")} hitSlop={HIT}><Text style={styles.sectionLink}>View all</Text></TouchableOpacity>
// //         </View>

// //         <View style={[styles.card, { marginTop: 8 }]}>
// //           <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
// //             <View style={{ alignItems: "center", flex: 1 }}>
// //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>{totalRecycles}</Text>
// //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Total Recycles</Text>
// //             </View>
// //             <View style={{ alignItems: "center", flex: 1 }}>
// //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>{Number(profile?.points ?? 0).toFixed(1)}</Text>
// //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Earned Points</Text>
// //             </View>
// //             <View style={{ alignItems: "center", flex: 1 }}>
// //               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
// //                 {BADGE_ICONS[
// //                   (profile?.points != null)
// //                     ? (profile.points >= 100 ? 'Earth Champion'
// //                       : profile.points >= 50 ? 'Eco Star'
// //                       : profile.points >= 20 ? 'Eco Learner'
// //                       : 'Beginner Recycler')
// //                     : 'Beginner Recycler'
// //                 ]}
// //               </Text>
// //               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Current Badge</Text>
// //             </View>
// //           </View>
// //         </View>

// //         {/* Events */}
// //         <View style={[styles.sectionRow, { marginTop: 12, marginBottom: 6 }]}>
// //           <Text style={styles.sectionTitle}>Events</Text>
// //           <TouchableOpacity onPress={() => navigation.navigate("EventsListScreen")} hitSlop={HIT}>
// //             <Text style={styles.sectionLink}>View all</Text>
// //           </TouchableOpacity>
// //         </View>

// //         {/* extra breathing room between title and images */}
// //         <View style={{ height: 6 }} />

// //         <ScrollView
// //           horizontal
// //           showsHorizontalScrollIndicator={false}
// //           contentContainerStyle={{ paddingHorizontal: 16, gap: 12, paddingBottom: 4 }}
// //           snapToAlignment="start"
// //           decelerationRate="fast"
// //           snapToInterval={width * 0.62 + 12}   // matches card width
// //         >
// //           { (eventsPreview.length ? eventsPreview : localPlaceholders).map((ev) => (
// //             <EventCard key={ev.id} ev={ev} />
// //           )) }
// //         </ScrollView>
// //       </ScrollView>

// //       {/* Side menu (unchanged) … */}
// //       {menuOpen && (
// //         <View style={styles.menuOverlay}>
// //           {/* left panel etc. (unchanged code stays here) */}
// //         </View>
// //       )}
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   safeRoot: { flex: 1, backgroundColor: BG },

// //   header: {
// //     paddingBottom: 10, paddingHorizontal: 16,
// //     flexDirection: "row", alignItems: "center", backgroundColor: "#809C13",
// //   },
// //   brand: {
// //     flex: 1, textAlign: "center", color: "#eaf7de",
// //     fontSize: 20, fontWeight: "800",
// //     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
// //   },
// //   circleBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: SOFT, alignItems: "center", justifyContent: "center" },
// //   iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

// //   card: {
// //     marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
// //     borderWidth: 1, borderColor: SOFT, shadowColor: "#000", shadowOpacity: 0.22,
// //     shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
// //   },

// //   welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
// //   tagline: { color: "#cfe6b2", marginTop: 2 },
// //   ctaBanner: { marginTop: 10, borderRadius: 14, padding: 12, backgroundColor: "#1E2500", borderWidth: 1, borderColor: SOFT },
// //   ctaText: { color: "#cfe6b2", marginBottom: 10 },
// //   ctaBtn: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 10, backgroundColor: ACCENT, borderRadius: 12 },
// //   ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

// //   pointsCard: { backgroundColor: "#1E2500", padding: 16, borderRadius: 12, margin: 16 },
// //   pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
// //   pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
// //   badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },
// //   progressContainer: { height: 8, backgroundColor: "#374151", borderRadius: 4, overflow: "hidden", marginVertical: 8 },
// //   progressBar: { height: 8, backgroundColor: "#87a60d" },
// //   progressText: { color: "#cbd5e1", fontSize: 12 },

// //   sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
// //   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
// //   sectionLink: { color: TEXT_SUB, fontWeight: "700" },

// //   // Small fallback
// //   eventCard: { backgroundColor: CARD, borderRadius: 16, padding: 12, width: width * 0.4, borderWidth: 1, borderColor: SOFT },
// //   eventImage: { height: 80, borderRadius: 12, backgroundColor: "#2a3510", alignItems: "center", justifyContent: "center", marginBottom: 8 },
// //   eventTitle: { color: "#fff", fontWeight: "700" },

// //   // Wide image card
// //   eventCardWide: {
// //     width: width * 0.62,
// //     height: 150,
// //     borderRadius: 18,
// //     overflow: "hidden",
// //     backgroundColor: "#223015",
// //     borderWidth: 1,
// //     borderColor: "rgba(255,255,255,0.08)",
// //   },
// //   eventImg: { flex: 1, justifyContent: "flex-end" },
// //   eventImgRadius: { borderRadius: 18 },
// //   eventGradient: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.25)" },
// //   eventTitleImg: { color: "#f1f7ec", fontWeight: "800", fontSize: 16, paddingHorizontal: 14, paddingVertical: 12 },

// //   // Sidebar + flash (unchanged)
// //   menuOverlay: { ...StyleSheet.absoluteFillObject, flexDirection: "row", backgroundColor: "rgba(0,0,0,0.6)" },

// //   menuLeft: {
// //     width: width * 0.78,
// //     height: "100%",
// //     backgroundColor: "#0a0f05",
// //     shadowColor: "#000",
// //     shadowOpacity: 0.5,
// //     shadowRadius: 12,
// //     shadowOffset: { width: 4, height: 0 },
// //     elevation: 16,
// //   },
// //   menuHeader: {
// //     paddingHorizontal: 20,
// //     paddingVertical: 24,
// //     borderBottomWidth: 1,
// //     borderBottomColor: "rgba(255,255,255,0.06)",
// //     backgroundColor: "rgba(128,156,19,0.08)",
// //   },
// //   userAvatarContainer: {
// //     alignItems: "center",
// //     marginBottom: 16,
// //   },
// //   userAvatar: {
// //     width: 72,
// //     height: 72,
// //     borderRadius: 36,
// //     backgroundColor: "#809C13",
// //     alignItems: "center",
// //     justifyContent: "center",
// //     borderWidth: 3,
// //     borderColor: "rgba(128,156,19,0.3)",
// //   },
// //   userAvatarText: {
// //     fontSize: 32,
// //     fontWeight: "900",
// //     color: "#eaf7de",
// //   },
// //   userName: {
// //     fontSize: 20,
// //     fontWeight: "800",
// //     color: "#eaf7de",
// //     textAlign: "center",
// //     marginBottom: 4,
// //   },
// //   userEmail: {
// //     fontSize: 13,
// //     color: "#8a9d7a",
// //     textAlign: "center",
// //     marginBottom: 12,
// //   },
// //   userBadgeContainer: {
// //     flexDirection: "row",
// //     alignItems: "center",
// //     justifyContent: "center",
// //     backgroundColor: "rgba(128,156,19,0.15)",
// //     paddingHorizontal: 14,
// //     paddingVertical: 6,
// //     borderRadius: 20,
// //     alignSelf: "center",
// //     borderWidth: 1,
// //     borderColor: "rgba(128,156,19,0.3)",
// //   },
// //   userBadgeIcon: {
// //     fontSize: 16,
// //     marginRight: 6,
// //   },
// //   userBadgeText: {
// //     fontSize: 13,
// //     fontWeight: "700",
// //     color: "#b8d18c",
// //   },
// //   menuScrollView: { flex: 1 },
// //   menuSection: { paddingTop: 8, paddingBottom: 4 },
// //   menuSectionTitle: {
// //     fontSize: 11, fontWeight: "800", color: "#5a6b4a",
// //     paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8, letterSpacing: 1.2,
// //   },
// //   menuItem: {
// //     flexDirection: "row", alignItems: "center",
// //     paddingVertical: 14, paddingHorizontal: 20, marginHorizontal: 8,
// //     borderRadius: 10, backgroundColor: "transparent",
// //   },
// //   menuItemLogout: {
// //     backgroundColor: "rgba(220,38,38,0.08)",
// //     borderWidth: 1, borderColor: "rgba(220,38,38,0.2)", marginTop: 8,
// //   },
// //   menuIconContainer: {
// //     width: 40, height: 40, borderRadius: 10,
// //     backgroundColor: "rgba(128,156,19,0.12)",
// //     alignItems: "center", justifyContent: "center", marginRight: 14,
// //   },
// //   menuIcon: { fontSize: 20 },
// //   menuIconLogout: { fontSize: 18 },
// //   menuText: {
// //     flex: 1, fontSize: 16, fontWeight: "600",
// //     color: "#d5e8c5", letterSpacing: 0.2,
// //   },
// //   menuTextLogout: { color: "#ff6b6b", fontWeight: "700" },
// //   menuArrow: { fontSize: 24, color: "#5a6b4a", fontWeight: "300" },
// //   menuDivider: {
// //     height: 1, backgroundColor: "rgba(255,255,255,0.06)",
// //     marginVertical: 8, marginHorizontal: 20,
// //   },
// //   menuFooter: {
// //     paddingHorizontal: 20, paddingVertical: 16,
// //     borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.06)",
// //     backgroundColor: "rgba(0,0,0,0.2)",
// //   },
// //   menuFooterText: {
// //     fontSize: 12, fontWeight: "700",
// //     color: "#6b7d5b", textAlign: "center", marginBottom: 2,
// //   },
// //   menuFooterSubtext: {
// //     fontSize: 10, color: "#4a5a3a",
// //     textAlign: "center", fontWeight: "600",
// //   },

// //   flashWrap: {
// //     flexDirection: "row", backgroundColor: "#1e2b16",
// //     paddingHorizontal: 12, paddingVertical: 10,
// //     alignItems: "center", marginHorizontal: 16, marginTop: 12,
// //     borderRadius: 12, borderWidth: 1, borderColor: "#384f2d",
// //   },
// //   flashBadge: { width: 30, alignItems: "center", justifyContent: "center", marginRight: 10 },
// //   flashTitle: { color: "#d5f0c4", fontWeight: "800", fontSize: 15 },
// //   flashMsg: { color: "#c8e3b3", fontSize: 13 },
// //   flashClose: { color: "#b4ccaf", fontSize: 18, fontWeight: "900" },

// // });

// // components/screens/HomeScreen.js
// import React, { useEffect, useState, useCallback } from "react";
// import {
//   View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView,
//   Platform, Alert, StatusBar, ImageBackground
// } from "react-native";
// import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import {
//   doc, getDoc, collection, query, orderBy, limit, onSnapshot,
//   where, getCountFromServer
// } from "firebase/firestore";
// import { auth, db } from "../../firebase";

// // images + placeholders
// import { pickEventImage, localPlaceholders } from "../../utils/eventImages";

// const { width } = Dimensions.get("window");
// const BG = "#1E2500";
// const CARD = "#1E2500";
// const SOFT = "rgba(255,255,255,0.08)";
// const ACCENT = "#809C13";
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
//   const [totalRecycles, setTotalRecycles] = useState(0);

//   // flash
//   useEffect(() => {
//     let tFlash;
//     if (route?.params?.flash) {
//       setFlash(route.params.flash);
//       tFlash = setTimeout(() => setFlash(null), 8000);
//       navigation.setParams({ flash: undefined, addPoints: undefined });
//     }
//     return () => { if (tFlash) clearTimeout(tFlash); };
//   }, [route?.params?.flash, navigation]);

//   // count recycles
//   const refreshRecycleCount = useCallback(async (uid) => {
//     try {
//       if (!uid || !auth.currentUser) return;
//       const q1 = query(collection(db, "recycleForms"), where("uid", "==", uid));
//       const snap1 = await getCountFromServer(q1);
//       let count = snap1.data().count || 0;

//       if (count === 0) {
//         const q2 = query(collection(db, "recycleForms"), where("userId", "==", uid));
//         const snap2 = await getCountFromServer(q2);
//         count = Math.max(count, snap2.data().count || 0);
//       }
//       setTotalRecycles(count);
//     } catch (e) {
//       if (e?.code === "permission-denied" && !auth.currentUser) return;
//       console.log("[Home] recycle count error:", e?.code, e?.message);
//     }
//   }, []);

//   // auth + profile
//   useEffect(() => {
//     let mounted = true;
//     let unsubscribeUser;
//     const stopUserListener = () => { if (unsubscribeUser) { unsubscribeUser(); unsubscribeUser = undefined; } };

//     const unsubAuth = onAuthStateChanged(auth, async (u) => {
//       stopUserListener();

//       if (!u) {
//         if (!mounted) return;
//         setUserInfo(null);
//         setRole(null);
//         setProfile(null);
//         setTotalRecycles(0);
//         return;
//       }

//       if (!mounted) return;

//       setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

//       const userRef = doc(db, "users", u.uid);
//       const centerRef = doc(db, "recycleCenters", u.uid);

//       unsubscribeUser = onSnapshot(
//         userRef,
//         async (userSnap) => {
//           if (!mounted || !auth.currentUser) return;

//           if (userSnap.exists()) {
//             const user = userSnap.data();
//             const r = user?.role ?? "customer";
//             setRole(r);

//             if (r === "center") {
//               try {
//                 const centerSnap = await getDoc(centerRef);
//                 if (!mounted || !auth.currentUser) return;
//                 setProfile(centerSnap.exists() ? centerSnap.data() : user);
//               } catch (e) {
//                 if (e?.code === "permission-denied" && !auth.currentUser) return;
//                 console.warn("[Home] center getDoc error", e);
//               }
//             } else {
//               setProfile(user);
//             }
//           } else {
//             try {
//               const centerSnap = await getDoc(centerRef);
//               if (!mounted || !auth.currentUser) return;
//               if (centerSnap.exists()) {
//                 setRole("center");
//                 setProfile(centerSnap.data());
//               } else {
//                 setRole("customer");
//                 setProfile(null);
//               }
//             } catch (e) {
//               if (e?.code === "permission-denied" && !auth.currentUser) return;
//               console.warn("[Home] user missing; center lookup error", e);
//             }
//           }
//         },
//         (err) => {
//           if (err?.code === "permission-denied" && !auth.currentUser) return;
//           console.warn("[Home] user onSnapshot error", err);
//         }
//       );
//     });

//     return () => {
//       mounted = false;
//       stopUserListener();
//       unsubAuth();
//     };
//   }, []);

//   // refresh count
//   useEffect(() => {
//     if (userInfo?.uid) refreshRecycleCount(userInfo.uid);
//   }, [userInfo?.uid, profile?.points, refreshRecycleCount]);

//   // live events
//   useEffect(() => {
//     if (!auth.currentUser) return;

//     let mounted = true;
//     const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));
//     const unsub = onSnapshot(
//       q,
//       (snap) => {
//         if (!mounted || !auth.currentUser) return;
//         const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
//         setEventsPreview(items);
//       },
//       (err) => {
//         if (err?.code === "permission-denied" && !auth.currentUser) return;
//         console.warn("[Home] events onSnapshot error", err);
//       }
//     );

//     return () => { mounted = false; unsub(); };
//   }, [userInfo?.uid]);

//   const handleLogout = async () => {
//     try {
//       setMenuOpen(false);
//       await signOut(auth);
//       navigation.reset({ index: 0, routes: [{ name: "LoginScreen" }] });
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
//   const userLevel = getUserLevelByPoints(basePoints);
//   const levelThresholds = { "Beginner Recycler": 20, "Eco Learner": 50, "Eco Star": 100, "Earth Champion": 100 };
//   const nextLevelPoints = levelThresholds[userLevel] || 0;
//   const progress = Math.min(nextLevelPoints ? basePoints / nextLevelPoints : 1, 1);

//   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
//   const goCenters = () => navigation.navigate("RecycleCentersScreen");
//   const goChatbot = () => navigation.navigate("ChatbotScreen");
//   const goProfile = () => navigation.navigate("ProfileScreen");

//   const MenuItem = ({ label, icon, onPress, isDivider = false, isLogout = false }) => {
//     if (isDivider) return <View style={styles.menuDivider} />;
//     return (
//       <TouchableOpacity
//         style={[styles.menuItem, isLogout && styles.menuItemLogout]}
//         onPress={onPress}
//         hitSlop={HIT}
//         activeOpacity={0.7}
//       >
//         <View style={styles.menuIconContainer}>
//           <Text style={[styles.menuIcon, isLogout && styles.menuIconLogout]}>{icon}</Text>
//         </View>
//         <Text style={[styles.menuText, isLogout && styles.menuTextLogout]}>{label}</Text>
//         <Text style={[styles.menuArrow, isLogout && { opacity: 0 }]}>›</Text>
//       </TouchableOpacity>
//     );
//   };

//   // events card
//   function EventCard({ ev }) {
//     const title = ev.title || ev.name || "GreenLoop Event";
//     const img = pickEventImage(title);

//     const go = () => {
//       const isLocal = ev._local || (typeof ev.id === "string" && ev.id.startsWith("ph"));
//       if (isLocal) navigation.navigate("EventsListScreen");
//       else navigation.navigate("EventDetailScreen", { event: ev });
//     };

//     if (img) {
//       return (
//         <TouchableOpacity style={styles.eventCardWide} onPress={go} hitSlop={HIT} activeOpacity={0.9}>
//           <ImageBackground source={img} style={styles.eventImg} imageStyle={styles.eventImgRadius}>
//             <View style={styles.eventGradient} />
//             <Text numberOfLines={2} style={styles.eventTitleImg}>{title}</Text>
//           </ImageBackground>
//         </TouchableOpacity>
//       );
//     }
//     return (
//       <TouchableOpacity style={styles.eventCard} onPress={go} hitSlop={HIT}>
//         <View style={styles.eventImage}><Text style={{ fontSize: 18 }}>🌿</Text></View>
//         <Text style={styles.eventTitle}>{title}</Text>
//       </TouchableOpacity>
//     );
//   }

//   const listForRow = eventsPreview.length ? eventsPreview : localPlaceholders;

//   return (
//     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["left", "right"]}>
//       <StatusBar barStyle="light-content" backgroundColor="#809C13" />
//       <ImageBackground
//         source={require("../../assets/background_final.png")}
//         style={StyleSheet.absoluteFillObject}
//         resizeMode="cover"
//       />

//       {/* Header */}
//       <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
//         <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
//           <Text style={styles.iconTxt}>≡</Text>
//         </TouchableOpacity>
//         <Text style={styles.brand}>GreenLoop</Text>
//         <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.navigate("Notifications")} hitSlop={HIT}>
//           <Text style={styles.iconTxt}>🔔</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Flash */}
//       {flash && (
//         <View style={styles.flashWrap}>
//           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
//           <View style={{ flex: 1 }}>
//             <Text style={styles.flashTitle}>{flash.title || "Success"}</Text>
//             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
//           </View>
//           <TouchableOpacity onPress={() => setFlash(null)} hitSlop={HIT}><Text style={styles.flashClose}>✕</Text></TouchableOpacity>
//         </View>
//       )}

//       {/* Body */}
//       <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 12 }}>
//         {/* Welcome + CTA */}
//         <View style={[styles.card, { marginTop: 6 }]}>
//           <Text style={styles.welcomeLine}>
//             Welcome <Text style={{ color: "#eaf7de", fontWeight: "900" }}>{displayName}</Text>
//           </Text>
//           <Text style={styles.tagline}>
//             Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn Coins
//           </Text>
//           <View style={styles.ctaBanner}>
//             <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
//             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
//               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Points */}
//         <View style={[styles.pointsCard]}>
//           <Text style={styles.pointsTitle}>🌿 Your Eco Score</Text>
//           <Text style={styles.pointsValue}>{basePoints.toFixed(1)} pts</Text>
//           <Text style={styles.badge}>{BADGE_ICONS[userLevel] || "♻️"} {userLevel}</Text>
//           {userLevel !== "Earth Champion" && nextLevelPoints > 0 && (
//             <>
//               <View style={styles.progressContainer}>
//                 <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
//               </View>
//               <Text style={styles.progressText}>
//                 {basePoints.toFixed(2)}/{nextLevelPoints} points to next badge
//               </Text>
//             </>
//           )}
//         </View>

//         {/* Analytics */}
//         <View style={[styles.sectionRow, { marginTop: 12 }]}>
//           <Text style={styles.sectionTitle}>Analytics</Text>
//           <TouchableOpacity onPress={() => navigation.navigate("UserAnalyticsScreen")} hitSlop={HIT}>
//             <Text style={styles.sectionLink}>View all</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={[styles.card, { marginTop: 8 }]}>
//           <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
//             <View style={{ alignItems: "center", flex: 1 }}>
//               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>{totalRecycles}</Text>
//               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Total Recycles</Text>
//             </View>
//             <View style={{ alignItems: "center", flex: 1 }}>
//               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
//                 {Number(profile?.points ?? 0).toFixed(1)}
//               </Text>
//               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Earned Points</Text>
//             </View>
//             <View style={{ alignItems: "center", flex: 1 }}>
//               <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
//                 {BADGE_ICONS[
//                   (profile?.points != null)
//                     ? (profile.points >= 100 ? 'Earth Champion'
//                       : profile.points >= 50 ? 'Eco Star'
//                       : profile.points >= 20 ? 'Eco Learner'
//                       : 'Beginner Recycler')
//                     : 'Beginner Recycler'
//                 ]}
//               </Text>
//               <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Current Badge</Text>
//             </View>
//           </View>
//         </View>

//         {/* Events */}
//         <View style={[styles.sectionRow, { marginTop: 12, marginBottom: 6 }]}>
//           <Text style={styles.sectionTitle}>Events</Text>
//           <TouchableOpacity onPress={() => navigation.navigate("EventsListScreen")} hitSlop={HIT}>
//             <Text style={styles.sectionLink}>View all</Text>
//           </TouchableOpacity>
//         </View>

//         {/* space between title and images */}
//         <View style={{ height: 6 }} />

//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={{ paddingHorizontal: 16, gap: 12, paddingBottom: 4 }}
//           snapToAlignment="start"
//           decelerationRate="fast"
//           snapToInterval={width * 0.62 + 12}
//         >
//           {(eventsPreview.length ? eventsPreview : localPlaceholders).map((ev) => (
//             <EventCard key={ev.id} ev={ev} />
//           ))}
//         </ScrollView>
//       </ScrollView>

//       {/* Professional Side Menu (unchanged functionality) */}
//       {menuOpen && (
//         <View style={styles.menuOverlay}>
//           <View style={[styles.menuLeft, { paddingTop: insets.top }]}>
//             {/* Header with user info */}
//             <View style={styles.menuHeader}>
//               <View style={styles.userAvatarContainer}>
//                 <View style={styles.userAvatar}>
//                   <Text style={styles.userAvatarText}>
//                     {displayName.charAt(0).toUpperCase()}
//                   </Text>
//                 </View>
//               </View>
//               <Text style={styles.userName} numberOfLines={1}>{displayName}</Text>
//               <Text style={styles.userEmail} numberOfLines={1}>
//                 {userInfo?.email || "user@greenloop.com"}
//               </Text>
//               <View style={styles.userBadgeContainer}>
//                 <Text style={styles.userBadgeIcon}>{BADGE_ICONS[userLevel] || "♻️"}</Text>
//                 <Text style={styles.userBadgeText}>{userLevel}</Text>
//               </View>
//             </View>

//             {/* Items */}
//             <ScrollView style={styles.menuScrollView} showsVerticalScrollIndicator={false}>
//               <View style={styles.menuSection}>
//                 <Text style={styles.menuSectionTitle}>MAIN</Text>
//                 <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
//                 <MenuItem label="Profile" icon="👤" onPress={() => { setMenuOpen(false); goProfile(); }} />
//                 <MenuItem label="Recycle Form" icon="🧾" onPress={() => { setMenuOpen(false); openRecycleForm(); }} />
//               </View>

//               <View style={styles.menuSection}>
//                 <Text style={styles.menuSectionTitle}>EXPLORE</Text>
//                 <MenuItem label="Recycle Centers" icon="🏢" onPress={() => { setMenuOpen(false); goCenters(); }} />
//                 <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={() => { setMenuOpen(false); goChatbot(); }} />
//                 <MenuItem label="Events" icon="📅" onPress={() => { setMenuOpen(false); navigation.navigate("EventsListScreen"); }} />
//               </View>

//               {role === "center" && (
//                 <View style={styles.menuSection}>
//                   <Text style={styles.menuSectionTitle}>CENTER</Text>
//                   <MenuItem
//                     label="Manage Events"
//                     icon="🛠️"
//                     onPress={() => {
//                       setMenuOpen(false);
//                       navigation.navigate("ManageEventsScreen");
//                     }}
//                   />
//                 </View>
//               )}

//               <View style={styles.menuSection}>
//                 <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} isLogout={true} />
//               </View>
//             </ScrollView>

//             {/* Footer */}
//             <View style={styles.menuFooter}>
//               <Text style={styles.menuFooterText}>GreenLoop v1.0</Text>
//               <Text style={styles.menuFooterSubtext}>Recycle • Reuse • Reduce</Text>
//             </View>
//           </View>

//           {/* Tap outside to close */}
//           <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} activeOpacity={1} />
//         </View>
//       )}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeRoot: { flex: 1, backgroundColor: BG },

//   header: {
//     paddingBottom: 10, paddingHorizontal: 16,
//     flexDirection: "row", alignItems: "center", backgroundColor: "#809C13",
//   },
//   brand: {
//     flex: 1, textAlign: "center", color: "#eaf7de",
//     fontSize: 20, fontWeight: "800",
//     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
//   },
//   circleBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: SOFT, alignItems: "center", justifyContent: "center" },
//   iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

//   card: {
//     marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
//     borderWidth: 1, borderColor: SOFT, shadowColor: "#000", shadowOpacity: 0.22,
//     shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
//   },

//   welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
//   tagline: { color: "#cfe6b2", marginTop: 2 },

//   ctaBanner: { marginTop: 10, borderRadius: 14, padding: 12, backgroundColor: "#1E2500", borderWidth: 1, borderColor: SOFT },
//   ctaText: { color: "#cfe6b2", marginBottom: 10 },
//   ctaBtn: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 10, backgroundColor: ACCENT, borderRadius: 12 },
//   ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

//   pointsCard: { backgroundColor: "#1E2500", padding: 16, borderRadius: 12, margin: 16 },
//   pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
//   pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
//   badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },

//   progressContainer: { height: 8, backgroundColor: "#374151", borderRadius: 4, overflow: "hidden", marginVertical: 8 },
//   progressBar: { height: 8, backgroundColor: "#87a60d" },
//   progressText: { color: "#cbd5e1", fontSize: 12 },

//   sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
//   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
//   sectionLink: { color: TEXT_SUB, fontWeight: "700" },

//   // small fallback
//   eventCard: { backgroundColor: CARD, borderRadius: 16, padding: 12, width: width * 0.4, borderWidth: 1, borderColor: SOFT },
//   eventImage: { height: 80, borderRadius: 12, backgroundColor: "#2a3510", alignItems: "center", justifyContent: "center", marginBottom: 8 },
//   eventTitle: { color: "#fff", fontWeight: "700" },

//   // wide card
//   eventCardWide: {
//     width: width * 0.62,
//     height: 150,
//     borderRadius: 18,
//     overflow: "hidden",
//     backgroundColor: "#223015",
//     borderWidth: 1,
//     borderColor: "rgba(255,255,255,0.08)",
//   },
//   eventImg: { flex: 1, justifyContent: "flex-end" },
//   eventImgRadius: { borderRadius: 18 },
//   eventGradient: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.25)" },
//   eventTitleImg: { color: "#f1f7ec", fontWeight: "800", fontSize: 16, paddingHorizontal: 14, paddingVertical: 12 },

//   // sidebar
//   menuOverlay: { ...StyleSheet.absoluteFillObject, flexDirection: "row", backgroundColor: "rgba(0,0,0,0.6)" },
//   menuLeft: {
//     width: width * 0.78,
//     height: "100%",
//     backgroundColor: "#0a0f05",
//     shadowColor: "#000",
//     shadowOpacity: 0.5,
//     shadowRadius: 12,
//     shadowOffset: { width: 4, height: 0 },
//     elevation: 16,
//   },
//   menuHeader: {
//     paddingHorizontal: 20,
//     paddingVertical: 24,
//     borderBottomWidth: 1,
//     borderBottomColor: "rgba(255,255,255,0.06)",
//     backgroundColor: "rgba(128,156,19,0.08)",
//   },
//   userAvatarContainer: { alignItems: "center", marginBottom: 16 },
//   userAvatar: {
//     width: 72, height: 72, borderRadius: 36, backgroundColor: "#809C13",
//     alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: "rgba(128,156,19,0.3)",
//   },
//   userAvatarText: { fontSize: 32, fontWeight: "900", color: "#eaf7de" },
//   userName: { fontSize: 20, fontWeight: "800", color: "#eaf7de", textAlign: "center", marginBottom: 4 },
//   userEmail: { fontSize: 13, color: "#8a9d7a", textAlign: "center", marginBottom: 12 },
//   userBadgeContainer: {
//     flexDirection: "row", alignItems: "center", justifyContent: "center",
//     backgroundColor: "rgba(128,156,19,0.15)", paddingHorizontal: 14, paddingVertical: 6,
//     borderRadius: 20, alignSelf: "center", borderWidth: 1, borderColor: "rgba(128,156,19,0.3)",
//   },
//   userBadgeIcon: { fontSize: 16, marginRight: 6 },
//   userBadgeText: { fontSize: 13, fontWeight: "700", color: "#b8d18c" },
//   menuScrollView: { flex: 1 },
//   menuSection: { paddingTop: 8, paddingBottom: 4 },
//   menuSectionTitle: {
//     fontSize: 11, fontWeight: "800", color: "#5a6b4a",
//     paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8, letterSpacing: 1.2,
//   },
//   menuItem: {
//     flexDirection: "row", alignItems: "center",
//     paddingVertical: 14, paddingHorizontal: 20, marginHorizontal: 8,
//     borderRadius: 10, backgroundColor: "transparent",
//   },
//   menuItemLogout: {
//     backgroundColor: "rgba(220,38,38,0.08)",
//     borderWidth: 1, borderColor: "rgba(220,38,38,0.2)", marginTop: 8,
//   },
//   menuIconContainer: {
//     width: 40, height: 40, borderRadius: 10,
//     backgroundColor: "rgba(128,156,19,0.12)",
//     alignItems: "center", justifyContent: "center", marginRight: 14,
//   },
//   menuIcon: { fontSize: 20 },
//   menuIconLogout: { fontSize: 18 },
//   menuText: { flex: 1, fontSize: 16, fontWeight: "600", color: "#d5e8c5", letterSpacing: 0.2 },
//   menuTextLogout: { color: "#ff6b6b", fontWeight: "700" },
//   menuArrow: { fontSize: 24, color: "#5a6b4a", fontWeight: "300" },
//   menuDivider: { height: 1, backgroundColor: "rgba(255,255,255,0.06)", marginVertical: 8, marginHorizontal: 20 },
//   menuFooter: {
//     paddingHorizontal: 20, paddingVertical: 16,
//     borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.06)",
//     backgroundColor: "rgba(0,0,0,0.2)",
//   },
//   menuFooterText: { fontSize: 12, fontWeight: "700", color: "#6b7d5b", textAlign: "center", marginBottom: 2 },
//   menuFooterSubtext: { fontSize: 10, color: "#4a5a3a", textAlign: "center", fontWeight: "600" },

//   // flash
//   flashWrap: {
//     flexDirection: "row", backgroundColor: "#1e2b16",
//     paddingHorizontal: 12, paddingVertical: 10,
//     alignItems: "center", marginHorizontal: 16, marginTop: 12,
//     borderRadius: 12, borderWidth: 1, borderColor: "#384f2d",
//   },
//   flashBadge: { width: 30, alignItems: "center", justifyContent: "center", marginRight: 10 },
//   flashTitle: { color: "#d5f0c4", fontWeight: "800", fontSize: 15 },
//   flashMsg: { color: "#c8e3b3", fontSize: 13 },
//   flashClose: { color: "#b4ccaf", fontSize: 18, fontWeight: "900" },
// });

// components/screens/HomeScreen.js
import React, { useEffect, useState, useCallback } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView,
  Platform, Alert, StatusBar, ImageBackground
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  doc, getDoc, collection, query, orderBy, limit, onSnapshot,
  where, getCountFromServer
} from "firebase/firestore";
import { auth, db } from "../../firebase";

// Event images + placeholders
import { pickEventImage, localPlaceholders } from "../../utils/eventImages";

const { width } = Dimensions.get("window");
const BG = "#1E2500";
const CARD = "#1E2500";
const SOFT = "rgba(255,255,255,0.08)";
const ACCENT = "#809C13";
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
  const [totalRecycles, setTotalRecycles] = useState(0);

  // Flash (toast)
  useEffect(() => {
    let tFlash;
    if (route?.params?.flash) {
      setFlash(route.params.flash);
      tFlash = setTimeout(() => setFlash(null), 8000);
      navigation.setParams({ flash: undefined, addPoints: undefined });
    }
    return () => { if (tFlash) clearTimeout(tFlash); };
  }, [route?.params?.flash, navigation]);

  // Count recycle forms
  const refreshRecycleCount = useCallback(async (uid) => {
    try {
      if (!uid || !auth.currentUser) return;
      const q1 = query(collection(db, "recycleForms"), where("uid", "==", uid));
      const snap1 = await getCountFromServer(q1);
      let count = snap1.data().count || 0;

      if (count === 0) {
        const q2 = query(collection(db, "recycleForms"), where("userId", "==", uid));
        const snap2 = await getCountFromServer(q2);
        count = Math.max(count, snap2.data().count || 0);
      }
      setTotalRecycles(count);
    } catch (e) {
      if (e?.code === "permission-denied" && !auth.currentUser) return;
      console.log("[Home] recycle count error:", e?.code, e?.message);
    }
  }, []);

  // Auth + live profile (robust role detection)
  useEffect(() => {
    let mounted = true;
    let unsubscribeUser;
    const stopUserListener = () => { if (unsubscribeUser) { unsubscribeUser(); unsubscribeUser = undefined; } };

    const unsubAuth = onAuthStateChanged(auth, async (u) => {
      stopUserListener();

      if (!u) {
        if (!mounted) return;
        setUserInfo(null);
        setRole(null);
        setProfile(null);
        setTotalRecycles(0);
        return;
      }

      if (!mounted) return;

      setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || "" });

      const userRef = doc(db, "users", u.uid);
      const centerRef = doc(db, "recycleCenters", u.uid);

      unsubscribeUser = onSnapshot(
        userRef,
        async (userSnap) => {
          if (!mounted || !auth.currentUser) return;

          if (userSnap.exists()) {
            const user = userSnap.data();
            // Prefer explicit role on the user doc; default to "customer"
            const r = (user?.role === "center" || user?.role === "customer") ? user.role : "customer";
            setRole(r);
            if (r === "center") {
              try {
                const centerSnap = await getDoc(centerRef);
                if (!mounted || !auth.currentUser) return;
                setProfile(centerSnap.exists() ? centerSnap.data() : user);
              } catch (e) {
                if (e?.code === "permission-denied" && !auth.currentUser) return;
                console.warn("[Home] center getDoc error", e);
              }
            } else {
              setProfile(user);
            }
          } else {
            // User doc missing -> only treat as center if a center doc exists
            try {
              const centerSnap = await getDoc(centerRef);
              if (!mounted || !auth.currentUser) return;
              if (centerSnap.exists()) {
                setRole("center");
                setProfile(centerSnap.data());
              } else {
                setRole("customer");
                setProfile(null);
              }
            } catch (e) {
              if (e?.code === "permission-denied" && !auth.currentUser) return;
              console.warn("[Home] user missing; center lookup error", e);
            }
          }
        },
        (err) => {
          if (err?.code === "permission-denied" && !auth.currentUser) return;
          console.warn("[Home] user onSnapshot error", err);
        }
      );
    });

    return () => {
      mounted = false;
      stopUserListener();
      unsubAuth();
    };
  }, []);

  // Refresh recycle count when signed in / points change
  useEffect(() => {
    if (userInfo?.uid) refreshRecycleCount(userInfo.uid);
  }, [userInfo?.uid, profile?.points, refreshRecycleCount]);

  // Live events preview
  useEffect(() => {
    if (!auth.currentUser) return;
    let mounted = true;
    const q = query(collection(db, "events"), orderBy("createdAt", "desc"), limit(4));
    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!mounted || !auth.currentUser) return;
        const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setEventsPreview(items);
      },
      (err) => {
        if (err?.code === "permission-denied" && !auth.currentUser) return;
        console.warn("[Home] events onSnapshot error", err);
      }
    );
    return () => { mounted = false; unsub(); };
  }, [userInfo?.uid]);

  const handleLogout = async () => {
    try {
      setMenuOpen(false);
      await signOut(auth);
      navigation.reset({ index: 0, routes: [{ name: "LoginScreen" }] });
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
  const levelThresholds = { "Beginner Recycler": 20, "Eco Learner": 50, "Eco Star": 100, "Earth Champion": 100 };
  const nextLevelPoints = levelThresholds[userLevel] || 0;
  const progress = Math.min(nextLevelPoints ? basePoints / nextLevelPoints : 1, 1);

  const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
  const goCenters = () => navigation.navigate("RecycleCentersScreen");
  const goChatbot = () => navigation.navigate("ChatbotScreen");
  // ✅ route Profile by role to avoid user seeing center editor
  const goProfile = () =>
    navigation.navigate(role === "center" ? "CenterProfileScreen" : "ProfileScreen");

  const MenuItem = ({ label, icon, onPress, isDivider = false, isLogout = false }) => {
    if (isDivider) return <View style={styles.menuDivider} />;
    return (
      <TouchableOpacity
        style={[styles.menuItem, isLogout && styles.menuItemLogout]}
        onPress={onPress}
        hitSlop={HIT}
        activeOpacity={0.7}
      >
        <View style={styles.menuIconContainer}>
          <Text style={[styles.menuIcon, isLogout && styles.menuIconLogout]}>{icon}</Text>
        </View>
        <Text style={[styles.menuText, isLogout && styles.menuTextLogout]}>{label}</Text>
        <Text style={[styles.menuArrow, isLogout && { opacity: 0 }]}>›</Text>
      </TouchableOpacity>
    );
  };

  // ----- Events -----
  function EventCard({ ev }) {
    const title = ev.title || ev.name || "GreenLoop Event";
    const img = pickEventImage(title);

    const go = () => {
      const isLocal = ev._local || (typeof ev.id === "string" && ev.id.startsWith("ph"));
      if (isLocal) navigation.navigate("EventsListScreen");
      else navigation.navigate("EventDetailScreen", { event: ev });
    };

    if (img) {
      return (
        <TouchableOpacity style={styles.eventCardWide} onPress={go} hitSlop={HIT} activeOpacity={0.9}>
          <ImageBackground source={img} style={styles.eventImg} imageStyle={styles.eventImgRadius}>
            <View style={styles.eventGradient} />
            <Text numberOfLines={2} style={styles.eventTitleImg}>{title}</Text>
          </ImageBackground>
        </TouchableOpacity>
      );
    }
    return (
      <TouchableOpacity style={styles.eventCard} onPress={go} hitSlop={HIT}>
        <View style={styles.eventImage}><Text style={{ fontSize: 18 }}>🌿</Text></View>
        <Text style={styles.eventTitle}>{title}</Text>
      </TouchableOpacity>
    );
  }

  const listForRow = eventsPreview.length ? eventsPreview : localPlaceholders;

  return (
    <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["left", "right"]}>
      <StatusBar barStyle="light-content" backgroundColor="#809C13" />
      <ImageBackground
        source={require("../../assets/background_final.png")}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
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

      {/* Flash */}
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

      {/* Body */}
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 12 }}>
        {/* Welcome + CTA */}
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

        {/* Points */}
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
                {basePoints.toFixed(2)}/{nextLevelPoints} points to next badge
              </Text>
            </>
          )}
        </View>

        {/* Analytics */}
        <View style={[styles.sectionRow, { marginTop: 12 }]}>
          <Text style={styles.sectionTitle}>Analytics</Text>
          <TouchableOpacity onPress={() => navigation.navigate("UserAnalyticsScreen")} hitSlop={HIT}>
            <Text style={styles.sectionLink}>View all</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.card, { marginTop: 8 }]}>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <View style={{ alignItems: "center", flex: 1 }}>
              <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>{totalRecycles}</Text>
              <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Total Recycles</Text>
            </View>
            <View style={{ alignItems: "center", flex: 1 }}>
              <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
                {Number(profile?.points ?? 0).toFixed(1)}
              </Text>
              <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Earned Points</Text>
            </View>
            <View style={{ alignItems: "center", flex: 1 }}>
              <Text style={{ color: "#fff", fontWeight: "900", fontSize: 18 }}>
                {BADGE_ICONS[
                  (profile?.points != null)
                    ? (profile.points >= 100 ? 'Earth Champion'
                      : profile.points >= 50 ? 'Eco Star'
                      : profile.points >= 20 ? 'Eco Learner'
                      : 'Beginner Recycler')
                    : 'Beginner Recycler'
                ]}
              </Text>
              <Text style={{ color: TEXT_SUB, fontWeight: "700", fontSize: 12 }}>Current Badge</Text>
            </View>
          </View>
        </View>

        {/* Events */}
        <View style={[styles.sectionRow, { marginTop: 12, marginBottom: 6 }]}>
          <Text style={styles.sectionTitle}>Events</Text>
          <TouchableOpacity onPress={() => navigation.navigate("EventsListScreen")} hitSlop={HIT}>
            <Text style={styles.sectionLink}>View all</Text>
          </TouchableOpacity>
        </View>

        {/* space between title and images for visibility */}
        <View style={{ height: 6 }} />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 12, paddingBottom: 4 }}
          snapToAlignment="start"
          decelerationRate="fast"
          snapToInterval={width * 0.62 + 12}
        >
          {(eventsPreview.length ? eventsPreview : localPlaceholders).map((ev) => (
            <EventCard key={ev.id} ev={ev} />
          ))}
        </ScrollView>
      </ScrollView>

      {/* Side Menu */}
      {menuOpen && (
        <View style={styles.menuOverlay}>
          <View style={[styles.menuLeft, { paddingTop: insets.top }]}>
            {/* Header with user info */}
            <View style={styles.menuHeader}>
              <View style={styles.userAvatarContainer}>
                <View style={styles.userAvatar}>
                  <Text style={styles.userAvatarText}>
                    {displayName.charAt(0).toUpperCase()}
                  </Text>
                </View>
              </View>
              <Text style={styles.userName} numberOfLines={1}>{displayName}</Text>
              <Text style={styles.userEmail} numberOfLines={1}>
                {userInfo?.email || "user@greenloop.com"}
              </Text>
              <View style={styles.userBadgeContainer}>
                <Text style={styles.userBadgeIcon}>{BADGE_ICONS[userLevel] || "♻️"}</Text>
                <Text style={styles.userBadgeText}>{userLevel}</Text>
              </View>
            </View>

            {/* Items */}
            <ScrollView style={styles.menuScrollView} showsVerticalScrollIndicator={false}>
              <View style={styles.menuSection}>
                <Text style={styles.menuSectionTitle}>MAIN</Text>
                <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
                <MenuItem label="Profile" icon="👤" onPress={() => { setMenuOpen(false); goProfile(); }} />
                <MenuItem label="Recycle Form" icon="🧾" onPress={() => { setMenuOpen(false); openRecycleForm(); }} />
              </View>

              <View style={styles.menuSection}>
                <Text style={styles.menuSectionTitle}>EXPLORE</Text>
                <MenuItem label="Recycle Centers" icon="🏢" onPress={() => { setMenuOpen(false); goCenters(); }} />
                <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={() => { setMenuOpen(false); goChatbot(); }} />
                <MenuItem label="Events" icon="📅" onPress={() => { setMenuOpen(false); navigation.navigate("EventsListScreen"); }} />
              </View>

              {role === "center" && (
                <View style={styles.menuSection}>
                  <Text style={styles.menuSectionTitle}>CENTER</Text>
                  <MenuItem
                    label="Manage Events"
                    icon="🛠️"
                    onPress={() => {
                      setMenuOpen(false);
                      navigation.navigate("ManageEventsScreen");
                    }}
                  />
                </View>
              )}

              <View style={styles.menuSection}>
                <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} isLogout={true} />
              </View>
            </ScrollView>

            {/* Footer */}
            <View style={styles.menuFooter}>
              <Text style={styles.menuFooterText}>GreenLoop v1.0</Text>
              <Text style={styles.menuFooterSubtext}>Recycle • Reuse • Reduce</Text>
            </View>
          </View>

          {/* Tap outside to close */}
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} activeOpacity={1} />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: BG },

  header: {
    paddingBottom: 10, paddingHorizontal: 16,
    flexDirection: "row", alignItems: "center", backgroundColor: "#809C13",
  },
  brand: {
    flex: 1, textAlign: "center", color: "#eaf7de",
    fontSize: 20, fontWeight: "800",
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
  },
  circleBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: SOFT, alignItems: "center", justifyContent: "center" },
  iconTxt: { color: "#eaf7de", fontSize: 18, fontWeight: "900" },

  card: {
    marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
    borderWidth: 1, borderColor: SOFT, shadowColor: "#000", shadowOpacity: 0.22,
    shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
  },

  welcomeLine: { color: "#cfe6b2", fontWeight: "700" },
  tagline: { color: "#cfe6b2", marginTop: 2 },

  ctaBanner: { marginTop: 10, borderRadius: 14, padding: 12, backgroundColor: "#1E2500", borderWidth: 1, borderColor: SOFT },
  ctaText: { color: "#cfe6b2", marginBottom: 10 },
  ctaBtn: { alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 10, backgroundColor: ACCENT, borderRadius: 12 },
  ctaBtnTxt: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.4 },

  pointsCard: { backgroundColor: "#1E2500", padding: 16, borderRadius: 12, margin: 16 },
  pointsTitle: { fontSize: 18, color: "#87a60d", fontWeight: "bold" },
  pointsValue: { fontSize: 36, color: "#fff", fontWeight: "bold", marginVertical: 4 },
  badge: { fontSize: 20, color: "#cbd5e1", fontWeight: "600", marginBottom: 8 },

  progressContainer: { height: 8, backgroundColor: "#374151", borderRadius: 4, overflow: "hidden", marginVertical: 8 },
  progressBar: { height: 8, backgroundColor: "#87a60d" },
  progressText: { color: "#cbd5e1", fontSize: 12 },

  sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { color: "#eaf7de", fontWeight: "900" },
  sectionLink: { color: TEXT_SUB, fontWeight: "700" },

  // Small fallback card
  eventCard: { backgroundColor: CARD, borderRadius: 16, padding: 12, width: width * 0.4, borderWidth: 1, borderColor: SOFT },
  eventImage: { height: 80, borderRadius: 12, backgroundColor: "#2a3510", alignItems: "center", justifyContent: "center", marginBottom: 8 },
  eventTitle: { color: "#fff", fontWeight: "700" },

  // Wide image card
  eventCardWide: {
    width: width * 0.62,
    height: 150,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: "#223015",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  eventImg: { flex: 1, justifyContent: "flex-end" },
  eventImgRadius: { borderRadius: 18 },
  eventGradient: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.25)" },
  eventTitleImg: { color: "#f1f7ec", fontWeight: "800", fontSize: 16, paddingHorizontal: 14, paddingVertical: 12 },

  // Sidebar
  menuOverlay: { ...StyleSheet.absoluteFillObject, flexDirection: "row", backgroundColor: "rgba(0,0,0,0.6)" },
  menuLeft: {
    width: width * 0.78,
    height: "100%",
    backgroundColor: "#0a0f05",
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: { width: 4, height: 0 },
    elevation: 16,
  },
  menuHeader: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
    backgroundColor: "rgba(128,156,19,0.08)",
  },
  userAvatarContainer: { alignItems: "center", marginBottom: 16 },
  userAvatar: {
    width: 72, height: 72, borderRadius: 36, backgroundColor: "#809C13",
    alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: "rgba(128,156,19,0.3)",
  },
  userAvatarText: { fontSize: 32, fontWeight: "900", color: "#eaf7de" },
  userName: { fontSize: 20, fontWeight: "800", color: "#eaf7de", textAlign: "center", marginBottom: 4 },
  userEmail: { fontSize: 13, color: "#8a9d7a", textAlign: "center", marginBottom: 12 },
  userBadgeContainer: {
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    backgroundColor: "rgba(128,156,19,0.15)", paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, alignSelf: "center", borderWidth: 1, borderColor: "rgba(128,156,19,0.3)",
  },
  userBadgeIcon: { fontSize: 16, marginRight: 6 },
  userBadgeText: { fontSize: 13, fontWeight: "700", color: "#b8d18c" },
  menuScrollView: { flex: 1 },
  menuSection: { paddingTop: 8, paddingBottom: 4 },
  menuSectionTitle: {
    fontSize: 11, fontWeight: "800", color: "#5a6b4a",
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8, letterSpacing: 1.2,
  },
  menuItem: {
    flexDirection: "row", alignItems: "center",
    paddingVertical: 14, paddingHorizontal: 20, marginHorizontal: 8,
    borderRadius: 10, backgroundColor: "transparent",
  },
  menuItemLogout: {
    backgroundColor: "rgba(220,38,38,0.08)",
    borderWidth: 1, borderColor: "rgba(220,38,38,0.2)", marginTop: 8,
  },
  menuIconContainer: {
    width: 40, height: 40, borderRadius: 10,
    backgroundColor: "rgba(128,156,19,0.12)",
    alignItems: "center", justifyContent: "center", marginRight: 14,
  },
  menuIcon: { fontSize: 20 },
  menuIconLogout: { fontSize: 18 },
  menuText: { flex: 1, fontSize: 16, fontWeight: "600", color: "#d5e8c5", letterSpacing: 0.2 },
  menuTextLogout: { color: "#ff6b6b", fontWeight: "700" },
  menuArrow: { fontSize: 24, color: "#5a6b4a", fontWeight: "300" },
  menuDivider: { height: 1, backgroundColor: "rgba(255,255,255,0.06)", marginVertical: 8, marginHorizontal: 20 },
  menuFooter: {
    paddingHorizontal: 20, paddingVertical: 16,
    borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.06)",
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  menuFooterText: { fontSize: 12, fontWeight: "700", color: "#6b7d5b", textAlign: "center", marginBottom: 2 },
  menuFooterSubtext: { fontSize: 10, color: "#4a5a3a", textAlign: "center", fontWeight: "600" },

  // Flash
  flashWrap: {
    flexDirection: "row", backgroundColor: "#1e2b16",
    paddingHorizontal: 12, paddingVertical: 10,
    alignItems: "center", marginHorizontal: 16, marginTop: 12,
    borderRadius: 12, borderWidth: 1, borderColor: "#384f2d",
  },
  flashBadge: { width: 30, alignItems: "center", justifyContent: "center", marginRight: 10 },
  flashTitle: { color: "#d5f0c4", fontWeight: "800", fontSize: 15 },
  flashMsg: { color: "#c8e3b3", fontSize: 13 },
  flashClose: { color: "#b4ccaf", fontSize: 18, fontWeight: "900" },
});
