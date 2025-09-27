// // components/screens/LoginScreen.js
// import React, { useState } from 'react';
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
// } from 'react-native';
// import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
// // ⬇️ alias to avoid "Identifier 'auth' already declared"
// import { auth as appAuth } from '../../firebase';

// const { width, height } = Dimensions.get('window');

// const LoginScreen = ({ navigation }) => {
//   const [email, setEmail]       = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading]   = useState(false);

//   const handleLogin = async () => {
//     if (!email || !password) {
//       Alert.alert('Missing info', 'Please enter email and password.');
//       return;
//     }
//     try {
//       setLoading(true);
//       await signInWithEmailAndPassword(appAuth, email.trim(), password);
//       navigation.replace('MainTabs');
//     } catch (e) {
//       Alert.alert('Login failed', e.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSignup = () => navigation.navigate('SignupScreen');
//   const handleBack   = () => navigation.goBack();

//   const handleForgot = async () => {
//     if (!email) {
//       Alert.alert('Forgot password', 'Enter your email first and tap again.');
//       return;
//     }
//     try {
//       await sendPasswordResetEmail(appAuth, email.trim());
//       Alert.alert('Check your inbox', 'Password reset email sent.');
//     } catch (e) {
//       Alert.alert('Error', e.message);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />

//       {/* Ocean Background Effect */}
//       <View style={styles.backgroundEffect}>
//         <View style={styles.fish} />
//         <View style={styles.bubble1} />
//         <View style={styles.bubble2} />
//         <View style={styles.bubble3} />
//         <View style={styles.bubble4} />
//       </View>

//       {/* Back Button */}
//       <TouchableOpacity style={styles.backButton} onPress={handleBack}>
//         <Text style={styles.backButtonText}>‹</Text>
//       </TouchableOpacity>

//       {/* Content Card */}
//       <View style={styles.contentCard}>
//         <View className="flex-row" style={styles.progressContainer}>
//           <View style={[styles.progressLine, styles.activeLine]} />
//           <View style={styles.progressLine} />
//         </View>

//         <View style={styles.header}>
//           <Text style={styles.title}>Welcome Back</Text>
//           <Text style={styles.subtitle}>Hello there, sign in to continue!</Text>
//         </View>

//         <View style={styles.formContainer}>
//           <TextInput
//             style={styles.input}
//             placeholder="Email"
//             placeholderTextColor="#9CA3AF"
//             value={email}
//             onChangeText={setEmail}
//             autoCapitalize="none"
//             keyboardType="email-address"
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Password"
//             placeholderTextColor="#9CA3AF"
//             value={password}
//             onChangeText={setPassword}
//             secureTextEntry
//           />
//           <TouchableOpacity style={styles.forgotPassword} onPress={handleForgot}>
//             <Text style={styles.forgotPasswordText}>Forgot password?</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.buttonContainer}>
//           <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading}>
//             {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.loginButtonText}>Log in</Text>}
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={styles.googleButton}
//             onPress={() => Alert.alert('Coming soon', 'Google sign-in not implemented yet.')}
//           >
//             <Text style={styles.googleIcon}>G</Text>
//             <Text style={styles.googleButtonText}>Continue with Google</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.signupContainer}>
//           <Text style={styles.signupText}>Don't have an account? </Text>
//           <TouchableOpacity onPress={handleSignup}>
//             <Text style={styles.signupLink}>Sign up</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );
// };

// export default LoginScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#1E3A8A' },
//   backgroundEffect: { position: 'absolute', top: 0, left: 0, width: width, height: height * 0.4 },
//   fish: { position: 'absolute', top: 120, right: 80, width: 50, height: 30, backgroundColor: '#F59E0B', borderRadius: 25 },
//   bubble1: { position: 'absolute', top: 100, left: 60, width: 8, height: 8, backgroundColor: '#FFFFFF', opacity: 0.6, borderRadius: 4 },
//   bubble2: { position: 'absolute', top: 140, left: 100, width: 6, height: 6, backgroundColor: '#FFFFFF', opacity: 0.4, borderRadius: 3 },
//   bubble3: { position: 'absolute', top: 160, right: 120, width: 10, height: 10, backgroundColor: '#FFFFFF', opacity: 0.5, borderRadius: 5 },
//   bubble4: { position: 'absolute', top: 180, left: 40, width: 7, height: 7, backgroundColor: '#FFFFFF', opacity: 0.3, borderRadius: 3.5 },
//   backButton: { position: 'absolute', top: 60, left: 20, width: 40, height: 40, justifyContent: 'center', alignItems: 'center', zIndex: 10 },
//   backButtonText: { fontSize: 24, color: '#FFFFFF', fontWeight: 'bold' },
//   contentCard: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFFFFF', borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 20, paddingHorizontal: 30, paddingBottom: 50, minHeight: height * 0.65 },
//   progressContainer: { flexDirection: 'row', marginBottom: 30 },
//   progressLine: { height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, flex: 1, marginHorizontal: 2 },
//   activeLine: { backgroundColor: '#8B5CF6' },
//   header: { alignItems: 'center', marginBottom: 30 },
//   title: { fontSize: 24, fontWeight: 'bold', color: '#8B5CF6', marginBottom: 8, textAlign: 'center' },
//   subtitle: { fontSize: 16, color: '#1F2937', textAlign: 'center' },
//   formContainer: { marginBottom: 30 },
//   input: { backgroundColor: '#F3F4F6', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1F2937', marginBottom: 16 },
//   forgotPassword: { alignSelf: 'flex-end' },
//   forgotPasswordText: { fontSize: 14, color: '#6B7280' },
//   buttonContainer: { marginBottom: 30 },
//   loginButton: { backgroundColor: '#1F2937', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginBottom: 16 },
//   loginButtonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
//   googleButton: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
//   googleIcon: { fontSize: 18, fontWeight: 'bold', color: '#4285F4', marginRight: 12 },
//   googleButtonText: { fontSize: 16, color: '#6B7280', fontWeight: '500' },
//   signupContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
//   signupText: { fontSize: 14, color: '#6B7280' },
//   signupLink: { fontSize: 14, color: '#8B5CF6', fontWeight: 'bold' },
// });


// // components/screens/LoginScreen.js
// import React, { useState } from 'react';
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
// } from 'react-native';
// import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
// // alias to avoid “Identifier 'auth' already declared”
// import { auth as appAuth, db } from '../../firebase';
// import { doc, getDoc } from 'firebase/firestore';

// const { width, height } = Dimensions.get('window');

// const LoginScreen = ({ navigation }) => {
//   const [email, setEmail]       = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading]   = useState(false);

//   const routeByRole = async (uid) => {
//     // 1) Prefer center doc with the same UID (your Option A for centers)
//     const centerSnap = await getDoc(doc(db, 'recycleCenters', uid));
//     if (centerSnap.exists()) {
//       // TODO: replace 'CenterTabs' with your actual center tab route (or use MainTabs while building)
//       navigation.replace('MainTabs');
//       return;
//     }

//     // 2) Otherwise check users/{uid} and look at role
//     const userSnap = await getDoc(doc(db, 'users', uid));
//     if (userSnap.exists()) {
//       const role = userSnap.data()?.role || 'customer';
//       if (role === 'center') {
//         navigation.replace('MainTabs');  // or 'MainTabs' if you don't have a separate center UI yet
//       } else {
//         navigation.replace('MainTabs');
//       }
//     } else {
//       // 3) No profile docs at all — treat as customer for now
//       navigation.replace('MainTabs');
//     }
//   };

//   const handleLogin = async () => {
//     if (!email || !password) {
//       Alert.alert('Missing info', 'Please enter email and password.');
//       return;
//     }
//     try {
//       setLoading(true);
//       const cred = await signInWithEmailAndPassword(appAuth, email.trim(), password);
//       await routeByRole(cred.user.uid);
//     } catch (e) {
//       Alert.alert('Login failed', e.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSignup = () => navigation.navigate('SignupScreen');
//   const handleBack   = () => navigation.goBack();

//   const handleForgot = async () => {
//     if (!email) {
//       Alert.alert('Forgot password', 'Enter your email first and tap again.');
//       return;
//     }
//     try {
//       await sendPasswordResetEmail(appAuth, email.trim());
//       Alert.alert('Check your inbox', 'Password reset email sent.');
//     } catch (e) {
//       Alert.alert('Error', e.message);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />

//       {/* Ocean Background Effect */}
//       <View style={styles.backgroundEffect}>
//         <View style={styles.fish} />
//         <View style={styles.bubble1} />
//         <View style={styles.bubble2} />
//         <View style={styles.bubble3} />
//         <View style={styles.bubble4} />
//       </View>

//       {/* Back Button */}
//       <TouchableOpacity style={styles.backButton} onPress={handleBack}>
//         <Text style={styles.backButtonText}>‹</Text>
//       </TouchableOpacity>

//       {/* Content Card */}
//       <View style={styles.contentCard}>
//         <View className="flex-row" style={styles.progressContainer}>
//           <View style={[styles.progressLine, styles.activeLine]} />
//           <View style={styles.progressLine} />
//         </View>

//         <View style={styles.header}>
//           <Text style={styles.title}>Welcome Back</Text>
//           <Text style={styles.subtitle}>Hello there, sign in to continue!</Text>
//         </View>

//         <View style={styles.formContainer}>
//           <TextInput
//             style={styles.input}
//             placeholder="Email"
//             placeholderTextColor="#9CA3AF"
//             value={email}
//             onChangeText={setEmail}
//             autoCapitalize="none"
//             keyboardType="email-address"
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Password"
//             placeholderTextColor="#9CA3AF"
//             value={password}
//             onChangeText={setPassword}
//             secureTextEntry
//           />
//           <TouchableOpacity style={styles.forgotPassword} onPress={handleForgot}>
//             <Text style={styles.forgotPasswordText}>Forgot password?</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.buttonContainer}>
//           <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading}>
//             {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.loginButtonText}>Log in</Text>}
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={styles.googleButton}
//             onPress={() => Alert.alert('Coming soon', 'Google sign-in not implemented yet.')}
//           >
//             <Text style={styles.googleIcon}>G</Text>
//             <Text style={styles.googleButtonText}>Continue with Google</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.signupContainer}>
//           <Text style={styles.signupText}>Don't have an account? </Text>
//           <TouchableOpacity onPress={handleSignup}>
//             <Text style={styles.signupLink}>Sign up</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );
// };

// export default LoginScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#1E3A8A' },
//   backgroundEffect: { position: 'absolute', top: 0, left: 0, width: width, height: height * 0.4 },
//   fish: { position: 'absolute', top: 120, right: 80, width: 50, height: 30, backgroundColor: '#F59E0B', borderRadius: 25 },
//   bubble1: { position: 'absolute', top: 100, left: 60, width: 8, height: 8, backgroundColor: '#FFFFFF', opacity: 0.6, borderRadius: 4 },
//   bubble2: { position: 'absolute', top: 140, left: 100, width: 6, height: 6, backgroundColor: '#FFFFFF', opacity: 0.4, borderRadius: 3 },
//   bubble3: { position: 'absolute', top: 160, right: 120, width: 10, height: 10, backgroundColor: '#FFFFFF', opacity: 0.5, borderRadius: 5 },
//   bubble4: { position: 'absolute', top: 180, left: 40, width: 7, height: 7, backgroundColor: '#FFFFFF', opacity: 0.3, borderRadius: 3.5 },
//   backButton: { position: 'absolute', top: 60, left: 20, width: 40, height: 40, justifyContent: 'center', alignItems: 'center', zIndex: 10 },
//   backButtonText: { fontSize: 24, color: '#FFFFFF', fontWeight: 'bold' },
//   contentCard: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFFFFF', borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 20, paddingHorizontal: 30, paddingBottom: 50, minHeight: height * 0.65 },
//   progressContainer: { flexDirection: 'row', marginBottom: 30 },
//   progressLine: { height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, flex: 1, marginHorizontal: 2 },
//   activeLine: { backgroundColor: '#8B5CF6' },
//   header: { alignItems: 'center', marginBottom: 30 },
//   title: { fontSize: 24, fontWeight: 'bold', color: '#8B5CF6', marginBottom: 8, textAlign: 'center' },
//   subtitle: { fontSize: 16, color: '#1F2937', textAlign: 'center' },
//   formContainer: { marginBottom: 30 },
//   input: { backgroundColor: '#F3F4F6', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1F2937', marginBottom: 16 },
//   forgotPassword: { alignSelf: 'flex-end' },
//   forgotPasswordText: { fontSize: 14, color: '#6B7280' },
//   buttonContainer: { marginBottom: 30 },
//   loginButton: { backgroundColor: '#1F2937', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginBottom: 16 },
//   loginButtonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
//   googleButton: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
//   googleIcon: { fontSize: 18, fontWeight: 'bold', color: '#4285F4', marginRight: 12 },
//   googleButtonText: { fontSize: 16, color: '#6B7280', fontWeight: '500' },
//   signupContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
//   signupText: { fontSize: 14, color: '#6B7280' },
//   signupLink: { fontSize: 14, color: '#8B5CF6', fontWeight: 'bold' },
// });

// components/screens/LoginScreen.js
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  Dimensions, StatusBar, Alert, ActivityIndicator,
} from 'react-native';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { auth as appAuth, db } from '../../firebase';
import { doc, getDoc } from 'firebase/firestore';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);

  const goToTabs = (role) => {
    const target = 'MainTabs';
    console.log('➡️ navigating to', target, 'with role =', role);
    // Use reset to clear auth screens from history
    navigation.reset({
      index: 0,
      routes: [{ name: target, params: { role } }],
    });
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Missing info', 'Please enter email and password.');
      return;
    }
    try {
      setLoading(true);
      const cred = await signInWithEmailAndPassword(appAuth, email.trim(), password);
      const uid = cred.user.uid;

      // Determine role:
      // 1) If there's a center doc with id = uid -> role = 'center'
      // 2) Else, read users/{uid} and use its role (default 'customer')
      let role = 'customer';

      const centerSnap = await getDoc(doc(db, 'recycleCenters', uid));
      if (centerSnap.exists()) {
        role = 'center';
      } else {
        const userSnap = await getDoc(doc(db, 'users', uid));
        if (userSnap.exists()) {
          role = userSnap.data()?.role || 'customer';
        }
      }

      goToTabs(role);
    } catch (e) {
      Alert.alert('Login failed', e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = () => navigation.navigate('SignupScreen');
  const handleBack   = () => navigation.goBack();

  const handleForgot = async () => {
    if (!email) {
      Alert.alert('Forgot password', 'Enter your email first and tap again.');
      return;
    }
    try {
      await sendPasswordResetEmail(appAuth, email.trim());
      Alert.alert('Check your inbox', 'Password reset email sent.');
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />

      {/* Ocean Background Effect */}
      <View style={styles.backgroundEffect}>
        <View style={styles.fish} />
        <View style={styles.bubble1} />
        <View style={styles.bubble2} />
        <View style={styles.bubble3} />
        <View style={styles.bubble4} />
      </View>

      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={handleBack}>
        <Text style={styles.backButtonText}>‹</Text>
      </TouchableOpacity>

      {/* Content Card */}
      <View style={styles.contentCard}>
        <View style={styles.progressContainer}>
          <View style={[styles.progressLine, styles.activeLine]} />
          <View style={styles.progressLine} />
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Hello there, sign in to continue!</Text>
        </View>

        <View style={styles.formContainer}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#9CA3AF"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#9CA3AF"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <TouchableOpacity style={styles.forgotPassword} onPress={handleForgot}>
            <Text style={styles.forgotPasswordText}>Forgot password?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.loginButtonText}>Log in</Text>}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.googleButton}
            onPress={() => Alert.alert('Coming soon', 'Google sign-in not implemented yet.')}
          >
            <Text style={styles.googleIcon}>G</Text>
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>Don't have an account? </Text>
          <TouchableOpacity onPress={handleSignup}>
            <Text style={styles.signupLink}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1E3A8A' },
  backgroundEffect: { position: 'absolute', top: 0, left: 0, width: width, height: height * 0.4 },
  fish: { position: 'absolute', top: 120, right: 80, width: 50, height: 30, backgroundColor: '#F59E0B', borderRadius: 25 },
  bubble1: { position: 'absolute', top: 100, left: 60, width: 8, height: 8, backgroundColor: '#FFFFFF', opacity: 0.6, borderRadius: 4 },
  bubble2: { position: 'absolute', top: 140, left: 100, width: 6, height: 6, backgroundColor: '#FFFFFF', opacity: 0.4, borderRadius: 3 },
  bubble3: { position: 'absolute', top: 160, right: 120, width: 10, height: 10, backgroundColor: '#FFFFFF', opacity: 0.5, borderRadius: 5 },
  bubble4: { position: 'absolute', top: 180, left: 40, width: 7, height: 7, backgroundColor: '#FFFFFF', opacity: 0.3, borderRadius: 3.5 },
  backButton: { position: 'absolute', top: 60, left: 20, width: 40, height: 40, justifyContent: 'center', alignItems: 'center', zIndex: 10 },
  backButtonText: { fontSize: 24, color: '#FFFFFF', fontWeight: 'bold' },
  contentCard: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFFFFF', borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 20, paddingHorizontal: 30, paddingBottom: 50, minHeight: height * 0.65 },
  progressContainer: { flexDirection: 'row', marginBottom: 30 },
  progressLine: { height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, flex: 1, marginHorizontal: 2 },
  activeLine: { backgroundColor: '#8B5CF6' },
  header: { alignItems: 'center', marginBottom: 30 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#8B5CF6', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#1F2937', textAlign: 'center' },
  formContainer: { marginBottom: 30 },
  input: { backgroundColor: '#F3F4F6', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1F2937', marginBottom: 16 },
  forgotPassword: { alignSelf: 'flex-end' },
  forgotPasswordText: { fontSize: 14, color: '#6B7280' },
  buttonContainer: { marginBottom: 30 },
  loginButton: { backgroundColor: '#1F2937', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginBottom: 16 },
  loginButtonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
  googleButton: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  googleIcon: { fontSize: 18, fontWeight: 'bold', color: '#4285F4', marginRight: 12 },
  googleButtonText: { fontSize: 16, color: '#6B7280', fontWeight: '500' },
  signupContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  signupText: { fontSize: 14, color: '#6B7280' },
  signupLink: { fontSize: 14, color: '#8B5CF6', fontWeight: 'bold' },
});
