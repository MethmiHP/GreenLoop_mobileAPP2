// // components/screens/LoginScreen.js
// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   Dimensions,
//   StatusBar,
//   Alert,
//   ActivityIndicator,
//   Platform,
//   KeyboardAvoidingView,
//   ScrollView,
//   ImageBackground,
// } from "react-native";
// import {
//   signInWithEmailAndPassword,
//   sendPasswordResetEmail,
// } from "firebase/auth";
// import { auth as appAuth, db } from "../../firebase";
// import { doc, getDoc } from "firebase/firestore";

// const { width } = Dimensions.get("window");

// const GREEN_BG = "#1E2500";
// const GREEN_CARD = "#1E2500";
// const GREEN_SOFT = "rgba(255,255,255,0.06)";
// const GREEN_ACCENT = "#809C13";
// const TEXT_SUB = "#9fb5a4";

// export default function LoginScreen({ navigation }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const goToTabs = (role) => {
//     if (role === "center") {
//       navigation.reset({
//         index: 0,
//         routes: [{ name: "CenterHome" }],
//       });
//     } else {
//       navigation.reset({
//         index: 0,
//         routes: [{ name: "HomeScreen" }],
//       });
//     }
//   };

//   const handleLogin = async () => {
//     if (!email || !password) {
//       Alert.alert("Missing info", "Please enter email and password.");
//       return;
//     }
//     try {
//       setLoading(true);
//       const cred = await signInWithEmailAndPassword(
//         appAuth,
//         email.trim(),
//         password
//       );
//       const uid = cred.user?.uid;

//       let role = "customer";
//       try {
//         const centerSnap = await getDoc(doc(db, "recycleCenters", uid));
//         if (centerSnap.exists()) {
//           role = "center";
//         } else {
//           const userSnap = await getDoc(doc(db, "users", uid));
//           if (userSnap.exists) role = userSnap.data()?.role || "customer";
//         }
//       } catch (e) {}

//       goToTabs(role);
//     } catch (e) {
//       Alert.alert(
//         "Login failed",
//         e?.message || "Please check your credentials and try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleForgot = async () => {
//     if (!email) {
//       Alert.alert("Forgot password", "Enter your email first and tap again.");
//       return;
//     }
//     try {
//       await sendPasswordResetEmail(appAuth, email.trim());
//       Alert.alert("Check your inbox", "Password reset email sent.");
//     } catch (e) {
//       Alert.alert("Error", e?.message || "Could not send reset email.");
//     }
//   };

//   const goRegisterCustomer = () =>
//     navigation.navigate("SignupScreen", { role: "customer" });
//   const goRegisterCenter = () =>
//     navigation.navigate("SignupScreen", { role: "center" });

//   return (
//     <ImageBackground
//       source={require("../../assets/background_final.png")}
//       style={styles.background}
//       resizeMode="cover"
//     >
//       <View style={styles.root}>
//         <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

//         <View style={styles.bgLayer}>
//           <View
//             style={[
//               styles.blob,
//               { top: -40, left: -30, width: 180, height: 180, opacity: 0.18 },
//             ]}
//           />
//           <View
//             style={[
//               styles.blob,
//               { top: 40, right: -20, width: 120, height: 120, opacity: 0.14 },
//             ]}
//           />
//           <View
//             style={[
//               styles.blob,
//               { bottom: -30, left: 40, width: 160, height: 160, opacity: 0.12 },
//             ]}
//           />
//         </View>

//         <KeyboardAvoidingView
//           behavior={Platform.select({ ios: "padding", android: undefined })}
//           style={{ flex: 1 }}
//         >
//           <ScrollView
//             contentContainerStyle={{ paddingBottom: 32 }}
//             keyboardShouldPersistTaps="handled"
//           >
//             <View style={styles.header}>
//               <Text style={styles.brand}>GreenLoop</Text>
//               <Text style={styles.tagline}>
//                 Log in to continue your sustainable journey
//               </Text>
//             </View>

//             <View style={styles.card}>
//               <Text style={styles.cardTitle}>Welcome Back</Text>

//               <TextInput
//                 style={styles.input}
//                 placeholder="Email"
//                 placeholderTextColor={TEXT_SUB}
//                 value={email}
//                 onChangeText={setEmail}
//                 autoCapitalize="none"
//                 keyboardType="email-address"
//               />
//               <TextInput
//                 style={styles.input}
//                 placeholder="Password"
//                 placeholderTextColor={TEXT_SUB}
//                 value={password}
//                 onChangeText={setPassword}
//                 secureTextEntry
//               />

//               <TouchableOpacity
//                 style={{ alignSelf: "flex-end" }}
//                 onPress={handleForgot}
//               >
//                 <Text style={styles.linkSub}>Forgot Password?</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={[
//                   styles.btn,
//                   styles.btnPrimary,
//                   { opacity: loading ? 0.7 : 1 },
//                 ]}
//                 onPress={handleLogin}
//                 disabled={loading}
//               >
//                 {loading ? (
//                   <ActivityIndicator color="#0b1d12" />
//                 ) : (
//                   <Text style={styles.btnPrimaryText}>LOGIN</Text>
//                 )}
//               </TouchableOpacity>

//               <View style={styles.dividerRow}>
//                 <View style={styles.hr} />
//                 <Text style={styles.dividerTxt}>or</Text>
//                 <View style={styles.hr} />
//               </View>

//               <TouchableOpacity
//                 style={[styles.btn, styles.btnOutline]}
//                 onPress={goRegisterCustomer}
//               >
//                 <Text style={styles.btnOutlineText}>REGISTER AS CUSTOMER</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={[styles.btn, styles.btnOutline]}
//                 onPress={goRegisterCenter}
//               >
//                 <Text style={styles.btnOutlineText}>
//                   REGISTER AS RECYCLE CENTER
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </ScrollView>
//         </KeyboardAvoidingView>
//       </View>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   background: {
//     flex: 1,
//     width: "100%",
//     height: "100%",
//   },
//   root: { flex: 1, backgroundColor: "transparent" },
//   bgLayer: { ...StyleSheet.absoluteFillObject },
//   blob: { position: "absolute", backgroundColor: "#a4d04a", borderRadius: 100 },
//   header: {
//     paddingTop: 48,
//     paddingHorizontal: 22,
//     paddingBottom: 12,
//     backgroundColor: "transparent",
//   },
//   brand: {
//     color: "#e8f6d6",
//     fontSize: 28,
//     fontWeight: "900",
//     fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
//   },
//   tagline: { color: "#c2d6c7", marginTop: 6 },
//   card: {
//     marginHorizontal: 16,
//     padding: 18,
//     borderRadius: 20,
//     backgroundColor: GREEN_CARD,
//     borderWidth: 1,
//     borderColor: GREEN_SOFT,
//     shadowColor: "#000",
//     shadowOpacity: 0.2,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 8 },
//     elevation: 8,
//     marginTop: 20,
//   },
//   cardTitle: {
//     color: "#e8f6d6",
//     fontSize: 18,
//     fontWeight: "800",
//     marginBottom: 12,
//   },
//   input: {
//     height: 52,
//     borderRadius: 14,
//     paddingHorizontal: 14,
//     marginTop: 12,
//     backgroundColor: "rgba(255,255,255,0.06)",
//     color: "#eef7e8",
//   },
//   linkSub: { color: TEXT_SUB, marginTop: 10, fontWeight: "600" },
//   btn: {
//     height: 50,
//     borderRadius: 14,
//     alignItems: "center",
//     justifyContent: "center",
//     marginTop: 14,
//   },
//   btnPrimary: { backgroundColor: GREEN_ACCENT },
//   btnPrimaryText: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.6 },
//   btnOutline: {
//     borderWidth: 1,
//     borderColor: GREEN_ACCENT,
//     backgroundColor: "transparent",
//   },
//   btnOutlineText: { color: "#d8f0bf", fontWeight: "800", letterSpacing: 0.4 },
//   dividerRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginTop: 16,
//     marginBottom: 6,
//   },
//   dividerTxt: { color: TEXT_SUB, marginHorizontal: 8 },
//   hr: { flex: 1, height: 1, backgroundColor: GREEN_SOFT },
// });


// components/screens/LoginScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Alert,
  ActivityIndicator,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  ImageBackground,
} from "react-native";
import {
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth as appAuth, db } from "../../firebase";
import { doc, getDoc } from "firebase/firestore";

const { width } = Dimensions.get("window");

const GREEN_BG = "#1E2500";
const GREEN_CARD = "#1E2500";
const GREEN_SOFT = "rgba(255,255,255,0.06)";
const GREEN_ACCENT = "#809C13";
const TEXT_SUB = "#9fb5a4";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const goToTabs = (role) => {
    if (role === "center") {
      navigation.reset({
        index: 0,
        routes: [{ name: "CenterHome" }],
      });
    } else {
      navigation.reset({
        index: 0,
        routes: [{ name: "HomeScreen" }],
      });
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Missing info", "Please enter email and password.");
      return;
    }
    try {
      setLoading(true);
      const cred = await signInWithEmailAndPassword(
        appAuth,
        email.trim(),
        password
      );
      const uid = cred.user?.uid;

      let role = "customer";
      try {
        const centerSnap = await getDoc(doc(db, "recycleCenters", uid));
        if (centerSnap.exists()) {
          role = "center";
        } else {
          const userSnap = await getDoc(doc(db, "users", uid));
          if (userSnap.exists) role = userSnap.data()?.role || "customer";
        }
      } catch (e) {}

      goToTabs(role);
    } catch (e) {
      Alert.alert(
        "Login failed",
        e?.message || "Please check your credentials and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const goRegisterCustomer = () =>
    navigation.navigate("SignupScreen", { role: "customer" });
  const goRegisterCenter = () =>
    navigation.navigate("SignupScreen", { role: "center" });

  return (
    <ImageBackground
      source={require("../../assets/background_final.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.root}>
        <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

        <View style={styles.bgLayer}>
          <View
            style={[
              styles.blob,
              { top: -40, left: -30, width: 180, height: 180, opacity: 0.18 },
            ]}
          />
          <View
            style={[
              styles.blob,
              { top: 40, right: -20, width: 120, height: 120, opacity: 0.14 },
            ]}
          />
          <View
            style={[
              styles.blob,
              { bottom: -30, left: 40, width: 160, height: 160, opacity: 0.12 },
            ]}
          />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.select({ ios: "padding", android: undefined })}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={{ paddingBottom: 32 }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.header}>
              <Text style={styles.brand}>GreenLoop</Text>
              <Text style={styles.tagline}>
                Log in to continue your sustainable journey
              </Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Welcome Back</Text>

              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor={TEXT_SUB}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor={TEXT_SUB}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              {/* Updated Forgot Password Link */}
              <TouchableOpacity
                style={{ alignSelf: "flex-end" }}
                onPress={() => navigation.navigate("ForgotPasswordScreen")}
              >
                <Text style={styles.linkSub}>Forgot Password?</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.btn,
                  styles.btnPrimary,
                  { opacity: loading ? 0.7 : 1 },
                ]}
                onPress={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#0b1d12" />
                ) : (
                  <Text style={styles.btnPrimaryText}>LOGIN</Text>
                )}
              </TouchableOpacity>

              <View style={styles.dividerRow}>
                <View style={styles.hr} />
                <Text style={styles.dividerTxt}>or</Text>
                <View style={styles.hr} />
              </View>

              <TouchableOpacity
                style={[styles.btn, styles.btnOutline]}
                onPress={goRegisterCustomer}
              >
                <Text style={styles.btnOutlineText}>REGISTER AS CUSTOMER</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btn, styles.btnOutline]}
                onPress={goRegisterCenter}
              >
                <Text style={styles.btnOutlineText}>
                  REGISTER AS RECYCLE CENTER
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  root: { flex: 1, backgroundColor: "transparent" },
  bgLayer: { ...StyleSheet.absoluteFillObject },
  blob: { position: "absolute", backgroundColor: "#a4d04a", borderRadius: 100 },
  header: {
    paddingTop: 48,
    paddingHorizontal: 22,
    paddingBottom: 12,
    backgroundColor: "transparent",
  },
  brand: {
    color: "#e8f6d6",
    fontSize: 28,
    fontWeight: "900",
    fontFamily: Platform.select({ ios: "Georgia", android: "serif" }),
  },
  tagline: { color: "#c2d6c7", marginTop: 6 },
  card: {
    marginHorizontal: 16,
    padding: 18,
    borderRadius: 20,
    backgroundColor: GREEN_CARD,
    borderWidth: 1,
    borderColor: GREEN_SOFT,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
    marginTop: 20,
  },
  cardTitle: {
    color: "#e8f6d6",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 12,
  },
  input: {
    height: 52,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginTop: 12,
    backgroundColor: "rgba(255,255,255,0.06)",
    color: "#eef7e8",
  },
  linkSub: { color: TEXT_SUB, marginTop: 10, fontWeight: "600" },
  btn: {
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 14,
  },
  btnPrimary: { backgroundColor: GREEN_ACCENT },
  btnPrimaryText: { color: "#0b1d12", fontWeight: "900", letterSpacing: 0.6 },
  btnOutline: {
    borderWidth: 1,
    borderColor: GREEN_ACCENT,
    backgroundColor: "transparent",
  },
  btnOutlineText: { color: "#d8f0bf", fontWeight: "800", letterSpacing: 0.4 },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    marginBottom: 6,
  },
  dividerTxt: { color: TEXT_SUB, marginHorizontal: 8 },
  hr: { flex: 1, height: 1, backgroundColor: GREEN_SOFT },
});
