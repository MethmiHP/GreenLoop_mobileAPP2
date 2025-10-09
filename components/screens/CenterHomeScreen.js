// // components/screens/CenterHomeScreen.js
// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Platform,
//   Alert,
//   ImageBackground,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import { doc, getDoc } from "firebase/firestore";
// import { auth, db } from "../../firebase";

// const BG = "#1E2500";
// const CARD = "#102a19";
// const SOFT = "rgba(255,255,255,0.08)";
// const ACCENT = "#809C13";

// export default function CenterHomeScreen({ navigation }) {
//   const [center, setCenter] = useState(null);

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, async (u) => {
//       if (!u) return setCenter(null);
//       const snap = await getDoc(doc(db, "recycleCenters", u.uid));
//       setCenter(snap.exists() ? { id: u.uid, ...snap.data() } : null);
//     });
//     return unsub;
//   }, []);

//   const handleLogout = async () => {
//     try {
//       await signOut(auth);
//       navigation.reset({
//         index: 0,
//         routes: [{ name: "LoginScreen" }],
//       });
//     } catch (e) {
//       Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
//     }
//   };

//   return (
//     <ImageBackground
//       source={require("../../assets/background_final.png")}
//       style={styles.background}
//       resizeMode="cover"
//     >
//       <SafeAreaView style={{ flex: 1 }}>
//         <View style={[styles.header, { paddingTop: 8 }]}>
//           <Text style={styles.brand}>GreenLoop — Center</Text>
//           <TouchableOpacity onPress={handleLogout} style={styles.circle}>
//             <Text style={styles.icon}>↩️</Text>
//           </TouchableOpacity>
//         </View>

//         <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
//           <View style={styles.card}>
//             <Text style={styles.title}>
//               Welcome{center?.name ? `, ${center.name}` : ""}
//             </Text>
//             <Text style={styles.sub}>
//               Manage events, view submissions, and keep your center info up to
//               date.
//             </Text>

//             <TouchableOpacity
//               style={styles.btn}
//               onPress={() => navigation.navigate("ManageEvents")}
//             >
//               <Text style={styles.btnTxt}>Manage Events</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[styles.btn, { marginTop: 10 }]}
//               onPress={() => navigation.navigate("CenterProfile")}
//             >
//               <Text style={styles.btnTxt}>Edit Profile</Text>
//             </TouchableOpacity>
//           </View>
//         </ScrollView>
//       </SafeAreaView>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   background: {
//     flex: 1,
//     width: "100%",
//     height: "100%",
//   },
//   header: {
//     paddingHorizontal: 16,
//     paddingBottom: 10,
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "transparent",
//   },
//   brand: {
//     flex: 1,
//     textAlign: "center",
//     color: "#eaf7de",
//     fontSize: 18,
//     fontWeight: "800",
//     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
//   },
//   circle: {
//     width: 42,
//     height: 42,
//     borderRadius: 21,
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: SOFT,
//   },
//   icon: { color: "#eaf7de", fontWeight: "900" },

//   card: {
//     margin: 16,
//     padding: 16,
//     borderRadius: 18,
//     backgroundColor: CARD,
//     borderWidth: 1,
//     borderColor: SOFT,
//   },
//   title: { color: "#eaf7de", fontWeight: "900", fontSize: 18 },
//   sub: { color: "#cfe6b2", marginTop: 6 },

//   btn: {
//     marginTop: 16,
//     backgroundColor: ACCENT,
//     borderRadius: 12,
//     height: 48,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   btnTxt: { color: "#0b1d12", fontWeight: "900" },
// });


// components/screens/CenterHomeScreen.js
// components/screens/CenterHomeScreen.js
// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Platform,
//   StatusBar,
//   Alert,
//   ImageBackground,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import { doc, getDoc } from "firebase/firestore";
// import { auth, db } from "../../firebase";

// const BG = "#1E2500";
// const CARD = "#1E2500"; // Box color change
// const SOFT = "rgba(255,255,255,0.08)";
// const ACCENT = "#809C13";

// export default function CenterHomeScreen({ navigation }) {
//   const [center, setCenter] = useState(null);

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, async (u) => {
//       if (!u) return setCenter(null);
//       const snap = await getDoc(doc(db, "recycleCenters", u.uid));
//       setCenter(snap.exists() ? { id: u.uid, ...snap.data() } : null);
//     });
//     return unsub;
//   }, []);

//   const handleLogout = async () => {
//     try {
//       await signOut(auth);
//       navigation.reset({
//         index: 0,
//         routes: [{ name: "LoginScreen" }],
//       });
//     } catch (e) {
//       Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
//     }
//   };

//   return (
//     <ImageBackground
//       source={require("../../assets/background_final.png")}
//       style={styles.background}
//       resizeMode="cover"
//     >
//       <SafeAreaView style={{ flex: 1, paddingTop: 0 }}>
//         {/* Top header bar */}
//         <View style={styles.topHeader}>
//           <Text style={styles.headerTitle}>GreenLoop — Center</Text>
//           <TouchableOpacity onPress={handleLogout} style={styles.circle}>
//             <Text style={styles.icon}>↩️</Text>
//           </TouchableOpacity>
//         </View>

//         <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
//           <View style={styles.card}>
//             <Text style={styles.title}>
//               Welcome{center?.name ? `, ${center.name}` : ""}
//             </Text>
//             <Text style={styles.sub}>
//               Manage events, view submissions, and keep your center info up to date.
//             </Text>

//             <TouchableOpacity
//               style={styles.btn}
//               onPress={() => navigation.navigate("ManageEvents")}
//             >
//               <Text style={styles.btnTxt}>Manage Events</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[styles.btn, { marginTop: 10 }]}
//               onPress={() => navigation.navigate("CenterProfile")}
//             >
//               <Text style={styles.btnTxt}>Edit Profile</Text>
//             </TouchableOpacity>
//           </View>
//         </ScrollView>
//       </SafeAreaView>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   background: {
//     flex: 1,
//     width: "100%",
//     height: "100%",
//   },

//   topHeader: {
//     backgroundColor: ACCENT,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#eaf7de",
//     flex: 1,
//     textAlign: "center",
//   },
//   circle: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: SOFT,
//   },
//   icon: { color: "#eaf7de", fontWeight: "900" },

//   card: {
//     margin: 16,
//     padding: 16,
//     borderRadius: 18,
//     backgroundColor: CARD,
//     borderWidth: 1,
//     borderColor: SOFT,
//   },
//   title: { color: "#eaf7de", fontWeight: "900", fontSize: 18 },
//   sub: { color: "#cfe6b2", marginTop: 6 },

//   btn: {
//     marginTop: 16,
//     backgroundColor: ACCENT,
//     borderRadius: 12,
//     height: 48,
//     alignItems: "center",
//     justifyContent: "center",
//     paddingHorizontal: 20,
//   },
//   btnTxt: { color: "#0b1d12", fontWeight: "900" },
// });



// components/screens/CenterHomeScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  StatusBar,
  Alert,
  ImageBackground,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../firebase";

const BG = "#1E2500";
const CARD = "#1E2500"; // Box color change
const SOFT = "rgba(255,255,255,0.08)";
const ACCENT = "#809C13";

export default function CenterHomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [center, setCenter] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) return setCenter(null);
      const snap = await getDoc(doc(db, "recycleCenters", u.uid));
      setCenter(snap.exists() ? { id: u.uid, ...snap.data() } : null);
    });
    return unsub;
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.reset({
        index: 0,
        routes: [{ name: "LoginScreen" }],
      });
    } catch (e) {
      Alert.alert("Error", e?.message || "Failed to log out. Please try again.");
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/background_final.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={{ flex: 1, backgroundColor: "transparent" }}>
        {/* Top header bar */}
        <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
          <TouchableOpacity onPress={handleLogout} style={styles.headerBtn}>
            <Text style={styles.headerBtnTxt}>↩️</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>GreenLoop — Center</Text>
          <View style={{ width: 42 }} />
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
          <View style={styles.card}>
            <Text style={styles.title}>
              Welcome{center?.name ? `, ${center.name}` : ""}
            </Text>
            <Text style={styles.sub}>
              Manage events, view submissions, and keep your center info up to date.
            </Text>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => navigation.navigate("ManageEvents")}
            >
              <Text style={styles.btnTxt}>Manage Events</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btn, { marginTop: 10 }]}
              onPress={() => navigation.navigate("CenterProfile")}
            >
              <Text style={styles.btnTxt}>Edit Profile</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  header: {
    paddingBottom: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: ACCENT,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  headerBtnTxt: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "900",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#ffffff",
    flex: 1,
    textAlign: "center",
  },

  card: {
    margin: 16,
    padding: 16,
    borderRadius: 18,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: SOFT,
  },
  title: { color: "#eaf7de", fontWeight: "900", fontSize: 18 },
  sub: { color: "#cfe6b2", marginTop: 6 },

  btn: {
    marginTop: 16,
    backgroundColor: ACCENT,
    borderRadius: 12,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  btnTxt: { color: "#0b1d12", fontWeight: "900" },
});
