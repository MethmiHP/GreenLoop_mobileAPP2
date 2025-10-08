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
//   const [totalRecycles, setTotalRecycles] = useState(0); // NEW

//   // Flash only (no optimistic points, no Firestore writes)
//   useEffect(() => {
//     let tFlash;
//     if (route?.params?.flash) {
//       setFlash(route.params.flash);
//       tFlash = setTimeout(() => setFlash(null), 8000);
//       // Clear param so it won't re-trigger on re-render
//       navigation.setParams({ flash: undefined, addPoints: undefined });
//     }
//     return () => { if (tFlash) clearTimeout(tFlash); };
//   }, [route?.params?.flash, navigation]);

//   // Helper: count this user's recycle forms (lifetime)
//   const refreshRecycleCount = useCallback(async (uid) => {
//     try {
//       if (!uid) return;
//       // prefer 'uid' field; if your oldest docs only have 'userId', add a fallback query
//       const q1 = query(collection(db, "recycleForms"), where("uid", "==", uid));
//       const snap1 = await getCountFromServer(q1);
//       let count = snap1.data().count || 0;

//       // Fallback for legacy docs that may only have userId (optional)
//       if (count === 0) {
//         const q2 = query(collection(db, "recycleForms"), where("userId", "==", uid));
//         const snap2 = await getCountFromServer(q2);
//         count = Math.max(count, snap2.data().count || 0);
//       }

//       setTotalRecycles(count);
//     } catch (e) {
//       console.log("[Home] recycle count error:", e?.code, e?.message);
//       // keep UI stable; you can show a toast/alert if you prefer
//     }
//   }, []);

//   // Auth + live user profile (server truth only)
//   useEffect(() => {
//     let unsubscribeUser;

//     const unsub = onAuthStateChanged(auth, async (u) => {
//       if (!u) {
//         setUserInfo(null);
//         setRole(null);
//         setProfile(null);
//         setTotalRecycles(0); // reset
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
//         } else {
//           const centerSnap = await getDoc(centerRef);
//           if (centerSnap.exists()) {
//             setRole("center");
//             setProfile(centerSnap.data());
//           } else {
//             setRole("customer");
//             setProfile(null);
//           }
//         }
//       });
//     });

//     return () => {
//       unsub();
//       unsubscribeUser && unsubscribeUser();
//     };
//   }, []);

//   // Recalculate count whenever uid is known or points change (after a submission)
//   useEffect(() => {
//     if (userInfo?.uid) {
//       refreshRecycleCount(userInfo.uid);
//     }
//   }, [userInfo?.uid, profile?.points, refreshRecycleCount]);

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
//   const userLevel = getUserLevelByPoints(basePoints);

//   const levelThresholds = {
//     "Beginner Recycler": 20,
//     "Eco Learner": 50,
//     "Eco Star": 100,
//     "Earth Champion": 100,
//   };
//   const nextLevelPoints = levelThresholds[userLevel] || 0;
//   const progress = Math.min(nextLevelPoints ? basePoints / nextLevelPoints : 1, 1);

//   const openRecycleForm = () => navigation.navigate("RecycleFormScreen");
//   const goCenters = () => navigation.navigate("RecycleCentersScreen");
//   const goChatbot = () => navigation.navigate("ChatbotScreen");
//   const goProfile = () => navigation.navigate("ProfileScreen");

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
//     <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={["left", "right"]}>
//       <StatusBar barStyle="light-content" backgroundColor="#809C13" />

//       {/* Home background image */}
//       <ImageBackground
//         source={require("../../assets/background_final.png")}
//         style={StyleSheet.absoluteFillObject}
//         resizeMode="cover"
//       />

//       <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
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
//           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
//           <View style={{ flex: 1 }}>
//             <Text style={styles.flashTitle}>{flash.title || "Success"}</Text>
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
//             Recycle your <Text style={{ color: "#eaf7de", fontWeight: "800" }}>Eco Waste</Text> & Earn Coins
//           </Text>

//           <View style={styles.ctaBanner}>
//             <Text style={styles.ctaText}>Turn Waste Into Wonder — Recycle Today!</Text>
//             <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
//               <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Points Card (server truth only) */}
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
//                 {basePoints}/{nextLevelPoints} points to next badge
//               </Text>
//             </>
//           )}
//         </View>

//         {/* Stats
//         <View style={[styles.card, { marginTop: 12 }]}>
//           <View style={styles.statsHeader}>
//             <View style={styles.sproutBadge}><Text style={{ fontSize: 18 }}>🌱</Text></View>
//             <View style={{ marginLeft: 8 }}>
//               <Text style={styles.statsTitle}>Eco level</Text>
//               <Text style={styles.statsLevel}>{userLevel}</Text>
//             </View>
//             <View style={{ flex: 1 }} />
//             <View style={{ alignItems: "flex-end" }}>
//               <Text style={styles.statsTitle}>Total Points</Text>
//               <Text style={styles.pointsVal}>{Number(basePoints).toFixed(2)}</Text>
//             </View>
//           </View>
//         </View> */}

//         {/* Analytics preview + View All */}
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
//         <View style={[styles.sectionRow, { marginTop: 12 }]}>
//           <Text style={styles.sectionTitle}>Events</Text>
//           <TouchableOpacity onPress={() => navigation.navigate("EventsListScreen")} hitSlop={HIT}>
//             <Text style={styles.sectionLink}>View all</Text>
//           </TouchableOpacity>
//         </View>

//         <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
//           {eventsPreview.length === 0 ? (
//             <>
//               <EventCard title="Recycle Day" onPress={() => navigation.navigate("EventsListScreen")} />
//               <View style={{ width: 12 }} />
//               <EventCard title="Zero-waste" onPress={() => navigation.navigate("EventsListScreen")} />
//             </>
//           ) : (
//             eventsPreview.map((ev) => (
//               <View key={ev.id} style={{ marginRight: 12 }}>
//                 <EventCard title={ev.title} onPress={() => navigation.navigate("EventDetailScreen", { event: ev })} />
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
//             <View style={styles.menuHeader}><Text style={styles.brandSmall}>GreenLoop</Text></View>

//             <MenuItem label="Home" icon="🏠" onPress={() => setMenuOpen(false)} />
//             <MenuItem label="Profile" icon="👤" onPress={() => navigation.navigate("ProfileScreen")} />
//             <MenuItem label="Recycle Form" icon="🧾" onPress={openRecycleForm} />
//             <MenuItem label="Recycle Centers" icon="🏢" onPress={() => navigation.navigate("RecycleCentersScreen")} />
//             <MenuItem label="AI Reuse Ideas" icon="🤖" onPress={() => navigation.navigate("ChatbotScreen")} />
//             <MenuItem label="Events" icon="📅" onPress={() => navigation.navigate("EventsListScreen")} />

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
//     backgroundColor: "#809C13",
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
//     width: 42, height: 42, borderRadius: 21,
//     backgroundColor: SOFT, alignItems: "center", justifyContent: "center",
//   },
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

//   statsHeader: { flexDirection: "row", alignItems: "center" },
//   sproutBadge: { width: 36, height: 36, borderRadius: 18, backgroundColor: SOFT, alignItems: "center", justifyContent: "center" },
//   statsTitle: { color: TEXT_SUB, fontSize: 12, fontWeight: "700" },
//   statsLevel: { color: "#eaf7de", fontWeight: "900" },
//   pointsVal: { color: "#eaf7de", fontWeight: "900", fontSize: 16 },

//   sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
//   sectionTitle: { color: "#eaf7de", fontWeight: "900" },
//   sectionLink: { color: TEXT_SUB, fontWeight: "700" },

//   eventCard: { width: width * 0.52, backgroundColor: CARD, borderRadius: 16, padding: 12, borderWidth: 1, borderColor: SOFT, marginTop: 8 },
//   eventImage: { height: 96, borderRadius: 12, backgroundColor: "#1E2500", alignItems: "center", justifyContent: "center", marginBottom: 8 },
//   eventTitle: { color: "#eaf7de", fontWeight: "800" },

//   menuOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.35)", flexDirection: "row" },
//   menu: { width: Math.min(300, width * 0.78), backgroundColor: "#1E2500", paddingBottom: 24, borderTopRightRadius: 12, borderBottomRightRadius: 12, borderRightWidth: 1, borderColor: SOFT },
//   menuHeader: { paddingHorizontal: 18, paddingBottom: 8 },
//   brandSmall: { color: "#eaf7de", fontSize: 18, fontWeight: "900", fontFamily: Platform.select({ ios: "Georgia", android: "serif" }) },
//   menuItem: { flexDirection: "row", alignItems: "center", paddingVertical: 12, paddingHorizontal: 18 },
//   menuIcon: { width: 26, fontSize: 16, color: "#eaf7de" },
//   menuText: { color: "#eaf7de", fontWeight: "700" },

//   flashWrap: { marginHorizontal: 16, marginTop: 8, marginBottom: 8, padding: 12, borderRadius: 14, backgroundColor: "#113018", borderWidth: 1, borderColor: "rgba(255,255,255,0.08)", flexDirection: "row", alignItems: "center" },
//   flashBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#1E2500", alignItems: "center", justifyContent: "center", marginRight: 10 },
//   flashTitle: { color: "#eaf7de", fontWeight: "900" },
//   flashMsg: { color: "#cfe6b2", marginTop: 2 },
//   flashClose: { color: "#cfe6b2", fontWeight: "900", fontSize: 16, paddingHorizontal: 6 },
// });



import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import * as Animatable from "react-native-animatable";

const { width } = Dimensions.get("window");
const SOFT = "#cfe6b2";
const DARK = "#1E2500";
const GREEN = "#9ACD32";

export default function AnalyticsScreen({ navigation, route }) {
  const { profile } = route.params;
  const [basePoints, setBasePoints] = useState(0);

  useEffect(() => {
    if (profile?.points) {
      const pts = Number(profile.points);
      setBasePoints(isNaN(pts) ? 0 : pts);
    }
  }, [profile]);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.brand}>GreenLoop</Text>
        <TouchableOpacity
          style={styles.profile}
          onPress={() => navigation.navigate("Profile", { profile })}
        >
          <FontAwesome5 name="user" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Analytics Overview */}
      <Animatable.View
        animation="fadeInUp"
        duration={600}
        style={styles.analyticsCard}
      >
        <Text style={styles.sectionTitle}>Analytics Overview</Text>

        <View style={styles.analyticsRow}>
          <View style={styles.analyticsItem}>
            <MaterialIcons name="eco" size={24} color={GREEN} />
            <Text style={styles.analyticsLabel}>Eco Score</Text>
            <Text style={styles.analyticsValue}>
              {basePoints.toFixed(2)} pts
            </Text>
          </View>

          <View style={styles.analyticsItem}>
            <MaterialIcons name="leaderboard" size={24} color={GREEN} />
            <Text style={styles.analyticsLabel}>Rank</Text>
            <Text style={styles.analyticsValue}>#12</Text>
          </View>
        </View>

        <View style={styles.analyticsRow}>
          <View style={styles.analyticsItem}>
            <MaterialIcons name="trending-up" size={24} color={GREEN} />
            <Text style={styles.analyticsLabel}>Progress</Text>
            <Text style={styles.analyticsValue}>+5.4%</Text>
          </View>

          <View style={styles.analyticsItem}>
            <MaterialIcons name="emoji-events" size={24} color={GREEN} />
            <Text style={styles.analyticsLabel}>Badges</Text>
            <Text style={styles.analyticsValue}>8</Text>
          </View>
        </View>
      </Animatable.View>

      {/* Points Summary */}
      <Animatable.View
        animation="fadeInUp"
        duration={700}
        style={styles.pointsCard}
      >
        <Text style={styles.sectionTitle}>Your Impact</Text>
        <View style={styles.pointsRow}>
          <View style={styles.pointsBox}>
            <Text style={styles.pointsLabel}>Earned Points</Text>
            <Text style={styles.pointsValue}>
              {Number(profile?.points ?? 0).toFixed(2)}
            </Text>
          </View>

          <View style={styles.pointsBox}>
            <Text style={styles.pointsLabel}>Recycled Items</Text>
            <Text style={styles.pointsValue}>152</Text>
          </View>
        </View>
      </Animatable.View>

      {/* Rewards */}
      <Animatable.View
        animation="fadeInUp"
        duration={800}
        style={styles.rewardsCard}
      >
        <Text style={styles.sectionTitle}>Redeem Rewards</Text>
        <View style={styles.rewardRow}>
          <View style={styles.rewardBox}>
            <Text style={styles.rewardPoints}>100 pts</Text>
            <Text style={styles.rewardLabel}>Plant a Tree</Text>
          </View>

          <View style={styles.rewardBox}>
            <Text style={styles.rewardPoints}>200 pts</Text>
            <Text style={styles.rewardLabel}>Eco Bottle</Text>
          </View>
        </View>
      </Animatable.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: DARK },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  brand: { color: SOFT, fontWeight: "900", fontSize: 22 },
  profile: {
    backgroundColor: GREEN,
    padding: 8,
    borderRadius: 50,
  },
  analyticsCard: {
    backgroundColor: "#2b3310",
    borderRadius: 16,
    padding: 16,
    margin: 16,
  },
  sectionTitle: {
    color: "#eaf7de",
    fontWeight: "900",
    fontSize: 18,
    marginBottom: 12,
  },
  analyticsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  analyticsItem: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#3c4516",
    paddingVertical: 16,
    borderRadius: 12,
    marginHorizontal: 4,
  },
  analyticsLabel: { color: "#eaf7de", fontSize: 14, marginTop: 8 },
  analyticsValue: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 18,
    marginTop: 4,
  },
  pointsCard: {
    backgroundColor: "#2b3310",
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  pointsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  pointsBox: {
    backgroundColor: "#3c4516",
    flex: 1,
    alignItems: "center",
    marginHorizontal: 4,
    paddingVertical: 16,
    borderRadius: 12,
  },
  pointsLabel: { color: "#eaf7de", fontSize: 14 },
  pointsValue: { color: "#fff", fontWeight: "900", fontSize: 18 },
  rewardsCard: {
    backgroundColor: "#2b3310",
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  rewardRow: { flexDirection: "row", justifyContent: "space-between" },
  rewardBox: {
    flex: 1,
    backgroundColor: "#3c4516",
    borderRadius: 12,
    alignItems: "center",
    paddingVertical: 16,
    marginHorizontal: 4,
  },
  rewardPoints: { color: GREEN, fontWeight: "900", fontSize: 16 },
  rewardLabel: { color: "#eaf7de", marginTop: 6, fontSize: 14 },
});
