// // // // components/screens/SignupScreen.js
// // // import React, { useState } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   StyleSheet,
// // //   TextInput,
// // //   TouchableOpacity,
// // //   Dimensions,
// // //   StatusBar,
// // //   Alert,
// // //   ActivityIndicator,
// // // } from 'react-native';

// // // import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
// // // import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

// // // // 👇 import your initialized instances (alias auth to avoid any conflicts)
// // // import { auth as appAuth, db } from '../../firebase';

// // // const { width, height } = Dimensions.get('window');

// // // const SignupScreen = ({ navigation }) => {
// // //   const [username, setUsername] = useState('');
// // //   const [email, setEmail]       = useState('');
// // //   const [password, setPassword] = useState('');
// // //   const [role, setRole]         = useState('customer'); // 'customer' | 'center'
// // //   const [loading, setLoading]   = useState(false);

// // //   const handleSignup = async () => {
// // //     if (!email || !password || !username) {
// // //       Alert.alert('Missing info', 'Please fill username, email, and password.');
// // //       return;
// // //     }

// // //     try {
// // //       setLoading(true);

// // //       // 1) Create Firebase Auth user
// // //       const cred = await createUserWithEmailAndPassword(appAuth, email.trim(), password);

// // //       // 2) Update Auth profile (displayName)
// // //       await updateProfile(cred.user, { displayName: username });

// // //       // 3) Create Firestore user profile
// // //       await setDoc(doc(db, 'users', cred.user.uid), {
// // //         role,                    // "customer" or "center"
// // //         email: cred.user.email,
// // //         displayName: username,
// // //         points: 0,
// // //         createdAt: serverTimestamp(),
// // //       });

// // //       // 4) If recycling center, also create a store doc
// // //       if (role === 'center') {
// // //         await setDoc(doc(db, 'stores', cred.user.uid), {
// // //           ownerId: cred.user.uid,
// // //           name: username || 'New Recycling Center',
// // //           city: '',
// // //           phone: '',
// // //           categories: [],
// // //           createdAt: serverTimestamp(),
// // //         });
// // //       }

// // //       // 5) Go to app
// // //       navigation.replace('MainTabs');
// // //     } catch (e) {
// // //       Alert.alert('Signup failed', e.message);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleLogin = () => navigation.navigate('LoginScreen');
// // //   const handleBack  = () => navigation.goBack();

// // //   return (
// // //     <View style={styles.container}>
// // //       <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />

// // //       {/* Background Effect */}
// // //       <View style={styles.backgroundEffect}>
// // //         <View style={styles.jellyfish1} />
// // //         <View style={styles.jellyfish2} />
// // //         <View style={styles.jellyfish3} />
// // //       </View>

// // //       {/* Back */}
// // //       <TouchableOpacity style={styles.backButton} onPress={handleBack}>
// // //         <Text style={styles.backButtonText}>‹</Text>
// // //       </TouchableOpacity>

// // //       {/* Card */}
// // //       <View style={styles.contentCard}>
// // //         {/* Progress */}
// // //         <View style={styles.progressContainer}>
// // //           <View style={[styles.progressLine, styles.activeLine]} />
// // //           <View style={styles.progressLine} />
// // //         </View>

// // //         {/* Header */}
// // //         <View style={styles.header}>
// // //           <Text style={styles.title}>Welcome to GreenLoop</Text>
// // //           <Text style={styles.subtitle}>Create your account to get started</Text>
// // //         </View>

// // //         {/* Role toggle */}
// // //         <View style={styles.roleRow}>
// // //           <TouchableOpacity
// // //             style={[styles.rolePill, role === 'customer' && styles.rolePillActive]}
// // //             onPress={() => setRole('customer')}
// // //           >
// // //             <Text style={[styles.roleText, role === 'customer' && styles.roleTextActive]}>
// // //               I’m a Customer
// // //             </Text>
// // //           </TouchableOpacity>

// // //           <TouchableOpacity
// // //             style={[styles.rolePill, role === 'center' && styles.rolePillActive]}
// // //             onPress={() => setRole('center')}
// // //           >
// // //             <Text style={[styles.roleText, role === 'center' && styles.roleTextActive]}>
// // //               I’m a Recycling Center
// // //             </Text>
// // //           </TouchableOpacity>
// // //         </View>

// // //         {/* Form */}
// // //         <View style={styles.formContainer}>
// // //           <TextInput
// // //             style={styles.input}
// // //             placeholder="Username"
// // //             placeholderTextColor="#9CA3AF"
// // //             value={username}
// // //             onChangeText={setUsername}
// // //           />
// // //           <TextInput
// // //             style={styles.input}
// // //             placeholder="Email"
// // //             placeholderTextColor="#9CA3AF"
// // //             value={email}
// // //             onChangeText={setEmail}
// // //             keyboardType="email-address"
// // //             autoCapitalize="none"
// // //           />
// // //           <TextInput
// // //             style={styles.input}
// // //             placeholder="Password"
// // //             placeholderTextColor="#9CA3AF"
// // //             value={password}
// // //             onChangeText={setPassword}
// // //             secureTextEntry
// // //           />
// // //         </View>

// // //         {/* Buttons */}
// // //         <View style={styles.buttonContainer}>
// // //           <TouchableOpacity style={styles.signupButton} onPress={handleSignup} disabled={loading}>
// // //             {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.signupButtonText}>Sign up</Text>}
// // //           </TouchableOpacity>

// // //           <TouchableOpacity
// // //             style={styles.googleButton}
// // //             onPress={() => Alert.alert('Coming soon', 'Google sign-in not implemented yet.')}
// // //           >
// // //             <Text style={styles.googleIcon}>G</Text>
// // //             <Text style={styles.googleButtonText}>Continue with Google</Text>
// // //           </TouchableOpacity>
// // //         </View>

// // //         {/* Login link */}
// // //         <View style={styles.loginContainer}>
// // //           <Text style={styles.loginText}>Already have an account? </Text>
// // //           <TouchableOpacity onPress={handleLogin}>
// // //             <Text style={styles.loginLink}>Sign in</Text>
// // //           </TouchableOpacity>
// // //         </View>
// // //       </View>
// // //     </View>
// // //   );
// // // };

// // // export default SignupScreen;

// // // const styles = StyleSheet.create({
// // //   container: { flex: 1, backgroundColor: '#1E3A8A' },
// // //   backgroundEffect: { position: 'absolute', top: 0, left: 0, width: width, height: height * 0.4 },
// // //   jellyfish1: { position: 'absolute', top: 80, left: 50, width: 40, height: 40, backgroundColor: '#60A5FA', opacity: 0.6, borderRadius: 20 },
// // //   jellyfish2: { position: 'absolute', top: 120, right: 80, width: 30, height: 30, backgroundColor: '#3B82F6', opacity: 0.5, borderRadius: 15 },
// // //   jellyfish3: { position: 'absolute', top: 160, left: 120, width: 35, height: 35, backgroundColor: '#2563EB', opacity: 0.4, borderRadius: 17.5 },
// // //   backButton: { position: 'absolute', top: 60, left: 20, width: 40, height: 40, justifyContent: 'center', alignItems: 'center', zIndex: 10 },
// // //   backButtonText: { fontSize: 24, color: '#FFFFFF', fontWeight: 'bold' },
// // //   contentCard: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFFFFF', borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 20, paddingHorizontal: 30, paddingBottom: 50, minHeight: height * 0.65 },
// // //   progressContainer: { flexDirection: 'row', marginBottom: 30 },
// // //   progressLine: { height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, flex: 1, marginHorizontal: 2 },
// // //   activeLine: { backgroundColor: '#8B5CF6' },
// // //   header: { alignItems: 'center', marginBottom: 20 },
// // //   title: { fontSize: 24, fontWeight: 'bold', color: '#8B5CF6', marginBottom: 8, textAlign: 'center' },
// // //   subtitle: { fontSize: 16, color: '#6B7280', textAlign: 'center' },
// // //   roleRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 16 },
// // //   rolePill: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F3F4F6', marginHorizontal: 6 },
// // //   rolePillActive: { backgroundColor: '#EDE9FE' },
// // //   roleText: { color: '#374151', fontWeight: '600' },
// // //   roleTextActive: { color: '#6D28D9' },
// // //   formContainer: { marginBottom: 24 },
// // //   input: { backgroundColor: '#F3F4F6', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1F2937', marginBottom: 16 },
// // //   buttonContainer: { marginBottom: 20 },
// // //   signupButton: { backgroundColor: '#1F2937', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginBottom: 16 },
// // //   signupButtonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
// // //   googleButton: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
// // //   googleIcon: { fontSize: 18, fontWeight: 'bold', color: '#4285F4', marginRight: 12 },
// // //   googleButtonText: { fontSize: 16, color: '#6B7280', fontWeight: '500' },
// // //   loginContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
// // //   loginText: { fontSize: 14, color: '#6B7280' },
// // //   loginLink: { fontSize: 14, color: '#8B5CF6', fontWeight: 'bold' },
// // // });

// // // components/screens/SignupScreen.js
// // import React, { useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   TextInput,
// //   TouchableOpacity,
// //   Dimensions,
// //   StatusBar,
// //   Alert,
// //   ActivityIndicator,
// // } from 'react-native';

// // import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
// // import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
// // import { auth as appAuth, db } from '../../firebase'; // your initialized app

// // const { width, height } = Dimensions.get('window');

// // // simple options for the center’s accepted items
// // const ITEM_OPTIONS = ['plastic', 'paper', 'glass', 'metal', 'e-waste', 'organic'];

// // const SignupScreen = ({ navigation }) => {
// //   // common fields
// //   const [role, setRole] = useState('customer'); // 'customer' | 'center'
// //   const [username, setUsername] = useState('');
// //   const [email, setEmail]       = useState('');
// //   const [password, setPassword] = useState('');

// //   // optional customer extras (you can show these in UI if you want)
// //   const [firstName, setFirstName] = useState('');
// //   const [lastName, setLastName]   = useState('');

// //   // center-only fields
// //   const [centerName, setCenterName] = useState('');
// //   const [centerPhone, setCenterPhone] = useState('');
// //   const [centerAddress, setCenterAddress] = useState('');
// //   const [centerCity, setCenterCity] = useState('');
// //   const [centerWebsite, setCenterWebsite] = useState('');
// //   const [acceptedItems, setAcceptedItems] = useState([]);

// //   const [loading, setLoading] = useState(false);

// //   const toggleItem = (item) => {
// //     setAcceptedItems((prev) =>
// //       prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
// //     );
// //   };

// //   const handleSignup = async () => {
// //     // basic validation
// //     if (!username || !email || !password) {
// //       Alert.alert('Missing info', 'Please fill username, email and password.');
// //       return;
// //     }
// //     if (role === 'center') {
// //       if (!centerName || !centerPhone || !centerCity) {
// //         Alert.alert('Center info', 'Please fill Name, Phone and City for the recycling center.');
// //         return;
// //       }
// //     }

// //     try {
// //       setLoading(true);

// //       // 1) Create Auth user
// //       const cred = await createUserWithEmailAndPassword(appAuth, email.trim(), password);

// //       // 2) Update Auth display name
// //       await updateProfile(cred.user, { displayName: username });

// //       // 3) Create Firestore user profile (users/{uid})
// //       const userDoc = {
// //         role,                            // "customer" or "center"
// //         email: cred.user.email,
// //         displayName: username,
// //         firstName: firstName || '',
// //         lastName: lastName || '',
// //         points: 0,
// //         status: 'active',
// //         createdAt: serverTimestamp(),
// //       };
// //       await setDoc(doc(db, 'users', cred.user.uid), userDoc);

// //       // 4) If recycling center, also create recycleCenters/{uid}
// //       if (role === 'center') {
// //         const centerDoc = {
// //           name: centerName,
// //           email: cred.user.email,
// //           contactNumber: centerPhone,
// //           address: centerAddress || '',
// //           location: { city: centerCity },        // expand later to {lat, lng} if you add maps
// //           website: centerWebsite || '',
// //           acceptedItems,
// //           createdAt: serverTimestamp(),
// //         };
// //         await setDoc(doc(db, 'recycleCenters', cred.user.uid), centerDoc);
// //       }

// //       // 5) Go in-app. (While you build a center UI, route to MainTabs for both.)
// //       navigation.replace('MainTabs');
// //     } catch (e) {
// //       Alert.alert('Signup failed', e.message);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleLogin = () => navigation.navigate('LoginScreen');
// //   const handleBack  = () => navigation.goBack();

// //   return (
// //     <View style={styles.container}>
// //       <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />

// //       {/* Background Effect */}
// //       <View style={styles.backgroundEffect}>
// //         <View style={styles.jellyfish1} />
// //         <View style={styles.jellyfish2} />
// //         <View style={styles.jellyfish3} />
// //       </View>

// //       {/* Back */}
// //       <TouchableOpacity style={styles.backButton} onPress={handleBack}>
// //         <Text style={styles.backButtonText}>‹</Text>
// //       </TouchableOpacity>

// //       {/* Card */}
// //       <View style={styles.contentCard}>
// //         {/* Progress */}
// //         <View style={styles.progressContainer}>
// //           <View style={[styles.progressLine, styles.activeLine]} />
// //           <View style={styles.progressLine} />
// //         </View>

// //         {/* Header */}
// //         <View style={styles.header}>
// //           <Text style={styles.title}>Welcome to GreenLoop</Text>
// //           <Text style={styles.subtitle}>Create your account to get started</Text>
// //         </View>

// //         {/* Role toggle */}
// //         <View style={styles.roleRow}>
// //           <TouchableOpacity
// //             style={[styles.rolePill, role === 'customer' && styles.rolePillActive]}
// //             onPress={() => setRole('customer')}
// //           >
// //             <Text style={[styles.roleText, role === 'customer' && styles.roleTextActive]}>
// //               I’m a Customer
// //             </Text>
// //           </TouchableOpacity>

// //           <TouchableOpacity
// //             style={[styles.rolePill, role === 'center' && styles.rolePillActive]}
// //             onPress={() => setRole('center')}
// //           >
// //             <Text style={[styles.roleText, role === 'center' && styles.roleTextActive]}>
// //               I’m a Recycling Center
// //             </Text>
// //           </TouchableOpacity>
// //         </View>

// //         {/* Common form */}
// //         <View style={styles.formContainer}>
// //           <TextInput
// //             style={styles.input}
// //             placeholder="Username"
// //             placeholderTextColor="#9CA3AF"
// //             value={username}
// //             onChangeText={setUsername}
// //           />
// //           <TextInput
// //             style={styles.input}
// //             placeholder="Email"
// //             placeholderTextColor="#9CA3AF"
// //             value={email}
// //             onChangeText={setEmail}
// //             keyboardType="email-address"
// //             autoCapitalize="none"
// //           />
// //           <TextInput
// //             style={styles.input}
// //             placeholder="Password"
// //             placeholderTextColor="#9CA3AF"
// //             value={password}
// //             onChangeText={setPassword}
// //             secureTextEntry
// //           />

// //           {/* Optional customer extras (show always or only for customers) */}
// //           {role === 'customer' && (
// //             <>
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="First name (optional)"
// //                 placeholderTextColor="#9CA3AF"
// //                 value={firstName}
// //                 onChangeText={setFirstName}
// //               />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="Last name (optional)"
// //                 placeholderTextColor="#9CA3AF"
// //                 value={lastName}
// //                 onChangeText={setLastName}
// //               />
// //             </>
// //           )}

// //           {/* Center-only fields */}
// //           {role === 'center' && (
// //             <>
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="Center name"
// //                 placeholderTextColor="#9CA3AF"
// //                 value={centerName}
// //                 onChangeText={setCenterName}
// //               />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="Phone (+94...)"
// //                 placeholderTextColor="#9CA3AF"
// //                 value={centerPhone}
// //                 onChangeText={setCenterPhone}
// //                 keyboardType="phone-pad"
// //               />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="City"
// //                 placeholderTextColor="#9CA3AF"
// //                 value={centerCity}
// //                 onChangeText={setCenterCity}
// //               />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="Address (optional)"
// //                 placeholderTextColor="#9CA3AF"
// //                 value={centerAddress}
// //                 onChangeText={setCenterAddress}
// //               />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="Website (optional)"
// //                 placeholderTextColor="#9CA3AF"
// //                 value={centerWebsite}
// //                 onChangeText={setCenterWebsite}
// //                 autoCapitalize="none"
// //               />

// //               {/* accepted items chips */}
// //               <Text style={styles.sectionLabel}>Accepted items</Text>
// //               <View style={styles.chipsRow}>
// //                 {ITEM_OPTIONS.map((item) => {
// //                   const active = acceptedItems.includes(item);
// //                   return (
// //                     <TouchableOpacity
// //                       key={item}
// //                       style={[styles.chip, active && styles.chipActive]}
// //                       onPress={() => toggleItem(item)}
// //                     >
// //                       <Text style={[styles.chipText, active && styles.chipTextActive]}>
// //                         {item}
// //                       </Text>
// //                     </TouchableOpacity>
// //                   );
// //                 })}
// //               </View>
// //             </>
// //           )}
// //         </View>

// //         {/* Buttons */}
// //         <View style={styles.buttonContainer}>
// //           <TouchableOpacity style={styles.signupButton} onPress={handleSignup} disabled={loading}>
// //             {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.signupButtonText}>Sign up</Text>}
// //           </TouchableOpacity>

// //           <TouchableOpacity
// //             style={styles.googleButton}
// //             onPress={() => Alert.alert('Coming soon', 'Google sign-in not implemented yet.')}
// //           >
// //             <Text style={styles.googleIcon}>G</Text>
// //             <Text style={styles.googleButtonText}>Continue with Google</Text>
// //           </TouchableOpacity>
// //         </View>

// //         {/* Login link */}
// //         <View style={styles.loginContainer}>
// //           <Text style={styles.loginText}>Already have an account? </Text>
// //           <TouchableOpacity onPress={handleLogin}>
// //             <Text style={styles.loginLink}>Sign in</Text>
// //           </TouchableOpacity>
// //         </View>
// //       </View>
// //     </View>
// //   );
// // };

// // export default SignupScreen;

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: '#1E3A8A' },
// //   backgroundEffect: { position: 'absolute', top: 0, left: 0, width: width, height: height * 0.4 },
// //   jellyfish1: { position: 'absolute', top: 80, left: 50, width: 40, height: 40, backgroundColor: '#60A5FA', opacity: 0.6, borderRadius: 20 },
// //   jellyfish2: { position: 'absolute', top: 120, right: 80, width: 30, height: 30, backgroundColor: '#3B82F6', opacity: 0.5, borderRadius: 15 },
// //   jellyfish3: { position: 'absolute', top: 160, left: 120, width: 35, height: 35, backgroundColor: '#2563EB', opacity: 0.4, borderRadius: 17.5 },
// //   backButton: { position: 'absolute', top: 60, left: 20, width: 40, height: 40, justifyContent: 'center', alignItems: 'center', zIndex: 10 },
// //   backButtonText: { fontSize: 24, color: '#FFFFFF', fontWeight: 'bold' },
// //   contentCard: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFFFFF', borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 20, paddingHorizontal: 30, paddingBottom: 50, minHeight: height * 0.65 },
// //   progressContainer: { flexDirection: 'row', marginBottom: 30 },
// //   progressLine: { height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, flex: 1, marginHorizontal: 2 },
// //   activeLine: { backgroundColor: '#8B5CF6' },
// //   header: { alignItems: 'center', marginBottom: 20 },
// //   title: { fontSize: 24, fontWeight: 'bold', color: '#8B5CF6', marginBottom: 8, textAlign: 'center' },
// //   subtitle: { fontSize: 16, color: '#6B7280', textAlign: 'center' },
// //   roleRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 16 },
// //   rolePill: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F3F4F6', marginHorizontal: 6 },
// //   rolePillActive: { backgroundColor: '#EDE9FE' },
// //   roleText: { color: '#374151', fontWeight: '600' },
// //   roleTextActive: { color: '#6D28D9' },
// //   formContainer: { marginBottom: 24 },
// //   input: { backgroundColor: '#F3F4F6', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1F2937', marginBottom: 16 },
// //   sectionLabel: { marginTop: 6, marginBottom: 8, fontWeight: '700', color: '#374151' },
// //   chipsRow: { flexDirection: 'row', flexWrap: 'wrap' },
// //   chip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16, backgroundColor: '#F3F4F6', marginRight: 8, marginBottom: 8 },
// //   chipActive: { backgroundColor: '#D1FAE5' },
// //   chipText: { color: '#374151', fontWeight: '600' },
// //   chipTextActive: { color: '#065F46' },
// //   buttonContainer: { marginBottom: 20 },
// //   signupButton: { backgroundColor: '#1F2937', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginBottom: 16 },
// //   signupButtonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
// //   googleButton: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
// //   googleIcon: { fontSize: 18, fontWeight: 'bold', color: '#4285F4', marginRight: 12 },
// //   googleButtonText: { fontSize: 16, color: '#6B7280', fontWeight: '500' },
// //   loginContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
// //   loginText: { fontSize: 14, color: '#6B7280' },
// //   loginLink: { fontSize: 14, color: '#8B5CF6', fontWeight: 'bold' },
// // });

// // // components/screens/SignupScreen.js
// // import React, { useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   TextInput,
// //   TouchableOpacity,
// //   Dimensions,
// //   StatusBar,
// //   Alert,
// //   ActivityIndicator,
// //   ScrollView,
// //   KeyboardAvoidingView,
// //   Platform,
// // } from 'react-native';

// // import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
// // import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
// // import { auth as appAuth, db } from '../../firebase';

// // const { width, height } = Dimensions.get('window');

// // // Simple options for a center’s accepted items
// // const ITEM_OPTIONS = ['plastic', 'paper', 'glass', 'metal', 'e-waste', 'organic'];

// // const SignupScreen = ({ navigation }) => {
// //   // common fields
// //   const [role, setRole] = useState('customer'); // 'customer' | 'center'
// //   const [username, setUsername] = useState('');
// //   const [email, setEmail]       = useState('');
// //   const [password, setPassword] = useState('');

// //   // customer fields (incl. your new ones)
// //   const [firstName, setFirstName] = useState('');
// //   const [lastName, setLastName]   = useState('');
// //   const [phone, setPhone]         = useState('');
// //   const [address, setAddress]     = useState('');
// //   const [photoURL, setPhotoURL]   = useState(''); // optional

// //   // center-only fields
// //   const [centerName, setCenterName]       = useState('');
// //   const [centerPhone, setCenterPhone]     = useState('');
// //   const [centerCity, setCenterCity]       = useState('');
// //   const [centerAddress, setCenterAddress] = useState('');
// //   const [centerWebsite, setCenterWebsite] = useState('');
// //   const [acceptedItems, setAcceptedItems] = useState([]); // <-- fixed

// //   const [loading, setLoading] = useState(false);

// //   const toggleItem = (item) => { // <-- fixed
// //     setAcceptedItems((prev) =>
// //       prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
// //     );
// //   };

// //   const handleSignup = async () => {
// //     if (!username || !email || !password) {
// //       Alert.alert('Missing info', 'Please fill username, email and password.');
// //       return;
// //     }
// //     if (role === 'center') {
// //       if (!centerName || !centerPhone || !centerCity) {
// //         Alert.alert('Center info', 'Please fill Name, Phone and City for the recycling center.');
// //         return;
// //       }
// //     }

// //     try {
// //       setLoading(true);

// //       // 1) Create Auth user
// //       const cred = await createUserWithEmailAndPassword(appAuth, email.trim(), password);

// //       // 2) Update Auth display name
// //       await updateProfile(cred.user, { displayName: username });

// //       // 3) Create Firestore user profile (users/{uid})
// //       const userDoc = {
// //         role,                               // "customer" or "center"
// //         email: cred.user.email,
// //         displayName: username,
// //         firstName: firstName || '',
// //         lastName: lastName || '',
// //         phone: phone || '',
// //         address: address || '',
// //         photoURL: photoURL || '',
// //         userLevel: 'Beginner Recycler',     // default for all new users
// //         points: 0,
// //         status: 'active',
// //         createdAt: serverTimestamp(),
// //       };
// //       await setDoc(doc(db, 'users', cred.user.uid), userDoc);

// //       // 4) If recycling center, create recycleCenters/{uid}
// //       if (role === 'center') {
// //         const centerDoc = {
// //           name: centerName,
// //           email: cred.user.email,
// //           contactNumber: centerPhone,
// //           address: centerAddress || '',
// //           location: { city: centerCity },
// //           website: centerWebsite || '',
// //           acceptedItems,
// //           createdAt: serverTimestamp(),
// //         };
// //         await setDoc(doc(db, 'recycleCenters', cred.user.uid), centerDoc);
// //       }

// //       // 5) Go in-app
// //       navigation.replace('MainTabs');
// //     } catch (e) { // <-- fixed
// //       Alert.alert('Signup failed', e.message);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleLogin = () => navigation.navigate('LoginScreen');
// //   const handleBack  = () => navigation.goBack();

// //   return (
// //     <View style={styles.container}>
// //       <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />

// //       {/* Background Effect */}
// //       <View style={styles.backgroundEffect}>
// //         <View style={styles.jellyfish1} />
// //         <View style={styles.jellyfish2} />
// //         <View style={styles.jellyfish3} />
// //       </View>

// //       {/* Back */}
// //       <TouchableOpacity style={styles.backButton} onPress={handleBack}>
// //         <Text style={styles.backButtonText}>‹</Text>
// //       </TouchableOpacity>

// //       {/* Card */}
// //       <KeyboardAvoidingView
// //         behavior={Platform.select({ ios: 'padding', android: undefined })}
// //         style={styles.contentCard}
// //       >
// //         <ScrollView
// //           contentContainerStyle={{ paddingBottom: 32 }}
// //           showsVerticalScrollIndicator={false}
// //         >
// //           {/* Progress */}
// //           <View style={styles.progressContainer}>
// //             <View style={[styles.progressLine, styles.activeLine]} />
// //             <View style={styles.progressLine} />
// //           </View>

// //           {/* Header */}
// //           <View style={styles.header}>
// //             <Text style={styles.title}>Welcome to GreenLoop</Text>
// //             <Text style={styles.subtitle}>Create your account to get started</Text>
// //           </View>

// //           {/* Role toggle */}
// //           <View style={styles.roleRow}>
// //             <TouchableOpacity
// //               style={[styles.rolePill, role === 'customer' && styles.rolePillActive]}
// //               onPress={() => setRole('customer')}
// //             >
// //               <Text style={[styles.roleText, role === 'customer' && styles.roleTextActive]}>
// //                 I’m a Customer
// //               </Text>
// //             </TouchableOpacity>

// //             <TouchableOpacity
// //               style={[styles.rolePill, role === 'center' && styles.rolePillActive]}
// //               onPress={() => setRole('center')}
// //             >
// //               <Text style={[styles.roleText, role === 'center' && styles.roleTextActive]}>
// //                 I’m a Recycling Center
// //               </Text>
// //             </TouchableOpacity>
// //           </View>

// //           {/* Common form */}
// //           <View style={styles.formContainer}>
// //             <TextInput
// //               style={styles.input}
// //               placeholder="Username"
// //               placeholderTextColor="#9CA3AF"
// //               value={username}
// //               onChangeText={setUsername}
// //             />
// //             <TextInput
// //               style={styles.input}
// //               placeholder="Email"
// //               placeholderTextColor="#9CA3AF"
// //               value={email}
// //               onChangeText={setEmail}
// //               keyboardType="email-address"
// //               autoCapitalize="none"
// //             />
// //             <TextInput
// //               style={styles.input}
// //               placeholder="Password"
// //               placeholderTextColor="#9CA3AF"
// //               value={password}
// //               onChangeText={setPassword}
// //               secureTextEntry
// //             />

// //             {/* Customer-only extras */}
// //             {role === 'customer' && (
// //               <>
// //                 <TextInput
// //                   style={styles.input}
// //                   placeholder="First name (optional)"
// //                   placeholderTextColor="#9CA3AF"
// //                   value={firstName}
// //                   onChangeText={setFirstName}
// //                 />
// //                 <TextInput
// //                   style={styles.input}
// //                   placeholder="Last name (optional)"
// //                   placeholderTextColor="#9CA3AF"
// //                   value={lastName}
// //                   onChangeText={setLastName}
// //                 />
// //                 <TextInput
// //                   style={styles.input}
// //                   placeholder="Phone (optional)"
// //                   placeholderTextColor="#9CA3AF"
// //                   value={phone}
// //                   onChangeText={setPhone}
// //                   keyboardType="phone-pad"
// //                 />
// //                 <TextInput
// //                   style={styles.input}
// //                   placeholder="Address (optional)"
// //                   placeholderTextColor="#9CA3AF"
// //                   value={address}
// //                   onChangeText={setAddress}
// //                 />
// //                 <TextInput
// //                   style={styles.input}
// //                   placeholder="Photo URL (optional)"
// //                   placeholderTextColor="#9CA3AF"
// //                   value={photoURL}
// //                   onChangeText={setPhotoURL}
// //                   autoCapitalize="none"
// //                 />
// //                 {/* userLevel not shown; defaults in code */}
// //               </>
// //             )}

// //             {/* Center-only fields */}
// //             {role === 'center' && (
// //               <>
// //                 <TextInput
// //                   style={styles.input}
// //                   placeholder="Center name"
// //                   placeholderTextColor="#9CA3AF"
// //                   value={centerName}
// //                   onChangeText={setCenterName}
// //                 />
// //                 <TextInput
// //                   style={styles.input}
// //                   placeholder="Phone (+94...)"
// //                   placeholderTextColor="#9CA3AF"
// //                   value={centerPhone}
// //                   onChangeText={setCenterPhone}
// //                   keyboardType="phone-pad"
// //                 />
// //                 <TextInput
// //                   style={styles.input}
// //                   placeholder="City"
// //                   placeholderTextColor="#9CA3AF"
// //                   value={centerCity}
// //                   onChangeText={setCenterCity}
// //                 />
// //                 <TextInput
// //                   style={styles.input}
// //                   placeholder="Address (optional)"
// //                   placeholderTextColor="#9CA3AF"
// //                   value={centerAddress}
// //                   onChangeText={setCenterAddress}
// //                 />
// //                 <TextInput
// //                   style={styles.input}
// //                   placeholder="Website (optional)"
// //                   placeholderTextColor="#9CA3AF"
// //                   value={centerWebsite}
// //                   onChangeText={setCenterWebsite}
// //                   autoCapitalize="none"
// //                 />

// //                 <Text style={styles.sectionLabel}>Accepted items</Text>
// //                 <View style={styles.chipsRow}>
// //                   {ITEM_OPTIONS.map((item) => {
// //                     const active = acceptedItems.includes(item);
// //                     return (
// //                       <TouchableOpacity
// //                         key={item}
// //                         style={[styles.chip, active && styles.chipActive]}
// //                         onPress={() => toggleItem(item)}
// //                       >
// //                         <Text style={[styles.chipText, active && styles.chipTextActive]}>
// //                           {item}
// //                         </Text>
// //                       </TouchableOpacity>
// //                     );
// //                   })}
// //                 </View>
// //               </>
// //             )}
// //           </View>

// //           {/* Buttons */}
// //           <View style={styles.buttonContainer}>
// //             <TouchableOpacity style={styles.signupButton} onPress={handleSignup} disabled={loading}>
// //               {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.signupButtonText}>Sign up</Text>}
// //             </TouchableOpacity>

// //             <TouchableOpacity
// //               style={styles.googleButton}
// //               onPress={() => Alert.alert('Coming soon', 'Google sign-in not implemented yet.')}
// //             >
// //               <Text style={styles.googleIcon}>G</Text>
// //               <Text style={styles.googleButtonText}>Continue with Google</Text>
// //             </TouchableOpacity>
// //           </View>

// //           {/* Login link */}
// //           <View style={styles.loginContainer}>
// //             <Text style={styles.loginText}>Already have an account? </Text>
// //             <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
// //               <Text style={styles.loginLink}>Sign in</Text>
// //             </TouchableOpacity>
// //           </View>
// //         </ScrollView>
// //       </KeyboardAvoidingView>
// //     </View>
// //   );
// // };

// // export default SignupScreen;

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: '#1E3A8A' },
// //   backgroundEffect: { position: 'absolute', top: 0, left: 0, width: width, height: height * 0.4 },
// //   jellyfish1: { position: 'absolute', top: 80, left: 50, width: 40, height: 40, backgroundColor: '#60A5FA', opacity: 0.6, borderRadius: 20 },
// //   jellyfish2: { position: 'absolute', top: 120, right: 80, width: 30, height: 30, backgroundColor: '#3B82F6', opacity: 0.5, borderRadius: 15 },
// //   jellyfish3: { position: 'absolute', top: 160, left: 120, width: 35, height: 35, backgroundColor: '#2563EB', opacity: 0.4, borderRadius: 17.5 },
// //   backButton: { position: 'absolute', top: 60, left: 20, width: 40, height: 40, justifyContent: 'center', alignItems: 'center', zIndex: 10 },
// //   backButtonText: { fontSize: 24, color: '#FFFFFF', fontWeight: 'bold' },
// //   contentCard: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFFFFF', borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 20, paddingHorizontal: 30, minHeight: height * 0.65 },
// //   progressContainer: { flexDirection: 'row', marginBottom: 30 },
// //   progressLine: { height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, flex: 1, marginHorizontal: 2 },
// //   activeLine: { backgroundColor: '#8B5CF6' },
// //   header: { alignItems: 'center', marginBottom: 20 },
// //   title: { fontSize: 24, fontWeight: 'bold', color: '#8B5CF6', marginBottom: 8, textAlign: 'center' },
// //   subtitle: { fontSize: 16, color: '#6B7280', textAlign: 'center' },
// //   roleRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 16 },
// //   rolePill: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F3F4F6', marginHorizontal: 6 },
// //   rolePillActive: { backgroundColor: '#EDE9FE' },
// //   roleText: { color: '#374151', fontWeight: '600' },
// //   roleTextActive: { color: '#6D28D9' },
// //   formContainer: { marginBottom: 24 },
// //   input: { backgroundColor: '#F3F4F6', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1F2937', marginBottom: 16 },
// //   sectionLabel: { marginTop: 6, marginBottom: 8, fontWeight: '700', color: '#374151' },
// //   chipsRow: { flexDirection: 'row', flexWrap: 'wrap' },
// //   chip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16, backgroundColor: '#F3F4F6', marginRight: 8, marginBottom: 8 },
// //   chipActive: { backgroundColor: '#D1FAE5' },
// //   chipText: { color: '#374151', fontWeight: '600' },
// //   chipTextActive: { color: '#065F46' },
// //   buttonContainer: { marginBottom: 20 },
// //   signupButton: { backgroundColor: '#1F2937', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginBottom: 16 },
// //   signupButtonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
// //   googleButton: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
// //   googleIcon: { fontSize: 18, fontWeight: 'bold', color: '#4285F4', marginRight: 12 },
// //   googleButtonText: { fontSize: 16, color: '#6B7280', fontWeight: '500' },
// //   loginContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
// //   loginText: { fontSize: 14, color: '#6B7280' },
// //   loginLink: { fontSize: 14, color: '#8B5CF6', fontWeight: 'bold' },
// // });

// // components/screens/SignupScreen.js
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
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';

// import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
// import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
// import { auth as appAuth, db } from '../../firebase';

// const { width, height } = Dimensions.get('window');

// // Simple options for a center’s accepted items
// const ITEM_OPTIONS = ['plastic', 'paper', 'glass', 'metal', 'e-waste', 'organic'];

// const SignupScreen = ({ navigation }) => {
//   // common fields
//   const [role, setRole] = useState('customer'); // 'customer' | 'center'
//   const [username, setUsername] = useState('');
//   const [email, setEmail]       = useState('');
//   const [password, setPassword] = useState('');

//   // customer fields
//   const [firstName, setFirstName] = useState('');
//   const [lastName, setLastName]   = useState('');
//   const [phone, setPhone]         = useState('');
//   const [address, setAddress]     = useState('');
//   const [photoURL, setPhotoURL]   = useState(''); // optional

//   // center-only fields
//   const [centerName, setCenterName]         = useState('');
//   const [centerPhone, setCenterPhone]       = useState('');
//   const [centerDistrict, setCenterDistrict] = useState(''); // NEW
//   const [centerCity, setCenterCity]         = useState('');
//   const [centerAddress, setCenterAddress]   = useState('');
//   const [centerWebsite, setCenterWebsite]   = useState('');
//   const [acceptedItems, setAcceptedItems]   = useState([]);

//   const [loading, setLoading] = useState(false);

//   const toggleItem = (item) => {
//     setAcceptedItems((prev) =>
//       prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
//     );
//   };

//   const handleSignup = async () => {
//     if (!username || !email || !password) {
//       Alert.alert('Missing info', 'Please fill username, email and password.');
//       return;
//     }
//     if (role === 'center') {
//       if (!centerName || !centerPhone || !centerDistrict || !centerCity) {
//         Alert.alert('Center info', 'Please fill Name, Phone, District and City for the recycling center.');
//         return;
//       }
//     }

//     try {
//       setLoading(true);

//       // 1) Create Auth user
//       const cred = await createUserWithEmailAndPassword(appAuth, email.trim(), password);

//       // 2) Update Auth display name
//       await updateProfile(cred.user, { displayName: username });

//       // 3) Create Firestore user profile (users/{uid})
//       const userDoc = {
//         role,                               // "customer" or "center"
//         email: cred.user.email,
//         displayName: username,
//         firstName: firstName || '',
//         lastName: lastName || '',
//         phone: phone || '',
//         address: address || '',
//         photoURL: photoURL || '',
//         userLevel: 'Beginner Recycler',     // default for all new users
//         points: 0,
//         status: 'active',
//         createdAt: serverTimestamp(),
//       };
//       await setDoc(doc(db, 'users', cred.user.uid), userDoc);

//       // inside handleSignup(), when role === 'center'
// const cityClean = (centerCity || '').trim();
// const districtClean = (centerDistrict || '').trim(); // <-- add centerDistrict field in your UI

//       // 4) If recycling center, create recycleCenters/{uid}
//       if (role === 'center') {
//         const centerDoc = {
//           ownerId: cred.user.uid,
//           name: centerName,
//           email: cred.user.email,
//           contactNumber: centerPhone,
//           address: centerAddress || '',
//           location: {
//             district: centerDistrict,       // <-- NEW
//             city: centerCity,
//             cityNorm: cityClean.toLowerCase(),
//             districtNorm: districtClean.toLowerCase(),
//             // later: lat, lng
//           },
//           website: centerWebsite || '',
//           acceptedItems,
//           createdAt: serverTimestamp(),
//         };
//         await setDoc(doc(db, 'recycleCenters', cred.user.uid), centerDoc);
//       }

//       // 5) Go in-app
//       navigation.replace('MainTabs');
//     } catch (e) {
//       Alert.alert('Signup failed', e.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBack  = () => navigation.goBack();

//   return (
//     <View style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />

//       {/* Background Effect */}
//       <View style={styles.backgroundEffect}>
//         <View style={styles.jellyfish1} />
//         <View style={styles.jellyfish2} />
//         <View style={styles.jellyfish3} />
//       </View>

//       {/* Back */}
//       <TouchableOpacity style={styles.backButton} onPress={handleBack}>
//         <Text style={styles.backButtonText}>‹</Text>
//       </TouchableOpacity>

//       {/* Card */}
//       <KeyboardAvoidingView
//         behavior={Platform.select({ ios: 'padding', android: undefined })}
//         style={styles.contentCard}
//       >
//         <ScrollView
//           contentContainerStyle={{ paddingBottom: 32 }}
//           showsVerticalScrollIndicator={false}
//         >
//           {/* Progress */}
//           <View style={styles.progressContainer}>
//             <View style={[styles.progressLine, styles.activeLine]} />
//             <View style={styles.progressLine} />
//           </View>

//           {/* Header */}
//           <View style={styles.header}>
//             <Text style={styles.title}>Welcome to GreenLoop</Text>
//             <Text style={styles.subtitle}>Create your account to get started</Text>
//           </View>

//           {/* Role toggle */}
//           <View style={styles.roleRow}>
//             <TouchableOpacity
//               style={[styles.rolePill, role === 'customer' && styles.rolePillActive]}
//               onPress={() => setRole('customer')}
//             >
//               <Text style={[styles.roleText, role === 'customer' && styles.roleTextActive]}>
//                 I’m a Customer
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[styles.rolePill, role === 'center' && styles.rolePillActive]}
//               onPress={() => setRole('center')}
//             >
//               <Text style={[styles.roleText, role === 'center' && styles.roleTextActive]}>
//                 I’m a Recycling Center
//               </Text>
//             </TouchableOpacity>
//           </View>

//           {/* Common form */}
//           <View style={styles.formContainer}>
//             <TextInput
//               style={styles.input}
//               placeholder="Username"
//               placeholderTextColor="#9CA3AF"
//               value={username}
//               onChangeText={setUsername}
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Email"
//               placeholderTextColor="#9CA3AF"
//               value={email}
//               onChangeText={setEmail}
//               keyboardType="email-address"
//               autoCapitalize="none"
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Password"
//               placeholderTextColor="#9CA3AF"
//               value={password}
//               onChangeText={setPassword}
//               secureTextEntry
//             />

//             {/* Customer-only extras */}
//             {role === 'customer' && (
//               <>
//                 <TextInput
//                   style={styles.input}
//                   placeholder="First name (optional)"
//                   placeholderTextColor="#9CA3AF"
//                   value={firstName}
//                   onChangeText={setFirstName}
//                 />
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Last name (optional)"
//                   placeholderTextColor="#9CA3AF"
//                   value={lastName}
//                   onChangeText={setLastName}
//                 />
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Phone (optional)"
//                   placeholderTextColor="#9CA3AF"
//                   value={phone}
//                   onChangeText={setPhone}
//                   keyboardType="phone-pad"
//                 />
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Address (optional)"
//                   placeholderTextColor="#9CA3AF"
//                   value={address}
//                   onChangeText={setAddress}
//                 />
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Photo URL (optional)"
//                   placeholderTextColor="#9CA3AF"
//                   value={photoURL}
//                   onChangeText={setPhotoURL}
//                   autoCapitalize="none"
//                 />
//               </>
//             )}

//             {/* Center-only fields */}
//             {role === 'center' && (
//               <>
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Center name"
//                   placeholderTextColor="#9CA3AF"
//                   value={centerName}
//                   onChangeText={setCenterName}
//                 />
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Phone (+94...)"
//                   placeholderTextColor="#9CA3AF"
//                   value={centerPhone}
//                   onChangeText={setCenterPhone}
//                   keyboardType="phone-pad"
//                 />

//                 {/* NEW district + city */}
//                 <TextInput
//                   style={styles.input}
//                   placeholder="District"
//                   placeholderTextColor="#9CA3AF"
//                   value={centerDistrict}
//                   onChangeText={setCenterDistrict}
//                 />
//                 <TextInput
//                   style={styles.input}
//                   placeholder="City"
//                   placeholderTextColor="#9CA3AF"
//                   value={centerCity}
//                   onChangeText={setCenterCity}
//                 />

//                 <TextInput
//                   style={styles.input}
//                   placeholder="Address (optional)"
//                   placeholderTextColor="#9CA3AF"
//                   value={centerAddress}
//                   onChangeText={setCenterAddress}
//                 />
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Website (optional)"
//                   placeholderTextColor="#9CA3AF"
//                   value={centerWebsite}
//                   onChangeText={setCenterWebsite}
//                   autoCapitalize="none"
//                 />

//                 <Text style={styles.sectionLabel}>Accepted items</Text>
//                 <View style={styles.chipsRow}>
//                   {ITEM_OPTIONS.map((item) => {
//                     const active = acceptedItems.includes(item);
//                     return (
//                       <TouchableOpacity
//                         key={item}
//                         style={[styles.chip, active && styles.chipActive]}
//                         onPress={() => toggleItem(item)}
//                       >
//                         <Text style={[styles.chipText, active && styles.chipTextActive]}>
//                           {item}
//                         </Text>
//                       </TouchableOpacity>
//                     );
//                   })}
//                 </View>
//               </>
//             )}
//           </View>

//           {/* Buttons */}
//           <View style={styles.buttonContainer}>
//             <TouchableOpacity style={styles.signupButton} onPress={handleSignup} disabled={loading}>
//               {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.signupButtonText}>Sign up</Text>}
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.googleButton}
//               onPress={() => Alert.alert('Coming soon', 'Google sign-in not implemented yet.')}
//             >
//               <Text style={styles.googleIcon}>G</Text>
//               <Text style={styles.googleButtonText}>Continue with Google</Text>
//             </TouchableOpacity>
//           </View>

//           {/* Login link */}
//           <View style={styles.loginContainer}>
//             <Text style={styles.loginText}>Already have an account? </Text>
//             <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
//               <Text style={styles.loginLink}>Sign in</Text>
//             </TouchableOpacity>
//           </View>
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </View>
//   );
// };

// export default SignupScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#1E3A8A' },
//   backgroundEffect: { position: 'absolute', top: 0, left: 0, width: width, height: height * 0.4 },
//   jellyfish1: { position: 'absolute', top: 80, left: 50, width: 40, height: 40, backgroundColor: '#60A5FA', opacity: 0.6, borderRadius: 20 },
//   jellyfish2: { position: 'absolute', top: 120, right: 80, width: 30, height: 30, backgroundColor: '#3B82F6', opacity: 0.5, borderRadius: 15 },
//   jellyfish3: { position: 'absolute', top: 160, left: 120, width: 35, height: 35, backgroundColor: '#2563EB', opacity: 0.4, borderRadius: 17.5 },
//   backButton: { position: 'absolute', top: 60, left: 20, width: 40, height: 40, justifyContent: 'center', alignItems: 'center', zIndex: 10 },
//   backButtonText: { fontSize: 24, color: '#FFFFFF', fontWeight: 'bold' },

//   contentCard: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFFFFF', borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 20, paddingHorizontal: 30, minHeight: height * 0.65 },
//   progressContainer: { flexDirection: 'row', marginBottom: 30 },
//   progressLine: { height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, flex: 1, marginHorizontal: 2 },
//   activeLine: { backgroundColor: '#8B5CF6' },
//   header: { alignItems: 'center', marginBottom: 20 },
//   title: { fontSize: 24, fontWeight: 'bold', color: '#8B5CF6', marginBottom: 8, textAlign: 'center' },
//   subtitle: { fontSize: 16, color: '#6B7280', textAlign: 'center' },

//   roleRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 16 },
//   rolePill: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F3F4F6', marginHorizontal: 6 },
//   rolePillActive: { backgroundColor: '#EDE9FE' },
//   roleText: { color: '#374151', fontWeight: '600' },
//   roleTextActive: { color: '#6D28D9' },

//   formContainer: { marginBottom: 24 },
//   input: { backgroundColor: '#F3F4F6', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#1F2937', marginBottom: 16 },

//   sectionLabel: { marginTop: 6, marginBottom: 8, fontWeight: '700', color: '#374151' },
//   chipsRow: { flexDirection: 'row', flexWrap: 'wrap' },
//   chip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16, backgroundColor: '#F3F4F6', marginRight: 8, marginBottom: 8 },
//   chipActive: { backgroundColor: '#D1FAE5' },
//   chipText: { color: '#374151', fontWeight: '600' },
//   chipTextActive: { color: '#065F46' },

//   buttonContainer: { marginBottom: 20 },
//   signupButton: { backgroundColor: '#1F2937', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginBottom: 16 },
//   signupButtonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
//   googleButton: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
//   googleIcon: { fontSize: 18, fontWeight: 'bold', color: '#4285F4', marginRight: 12 },
//   googleButtonText: { fontSize: 16, color: '#6B7280', fontWeight: '500' },

//   loginContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
//   loginText: { fontSize: 14, color: '#6B7280' },
//   loginLink: { fontSize: 14, color: '#8B5CF6', fontWeight: 'bold' },
// });

// components/screens/SignupScreen.js
import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity, Dimensions,
  StatusBar, Alert, ActivityIndicator, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRoute } from '@react-navigation/native';

import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth as appAuth, db } from '../../firebase';

const { width, height } = Dimensions.get('window');

const GREEN_BG = '#0b1d12';
const GREEN_CARD = '#102a19';
const GREEN_SOFT = 'rgba(255,255,255,0.08)';
const GREEN_ACCENT = '#92c21a';
const TEXT_SUB = '#a7bfae';

// Simple options for a center’s accepted items
const ITEM_OPTIONS = ['plastic', 'paper', 'glass', 'metal', 'e-waste', 'organic'];

export default function SignupScreen({ navigation }) {
  const { params } = useRoute();

  // ---- state
  const [role, setRole] = useState(params?.role === 'center' ? 'center' : 'customer'); // preselect from Login buttons
  const [username, setUsername] = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');

  // customer fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName]   = useState('');
  const [phone, setPhone]         = useState('');
  const [address, setAddress]     = useState('');
  const [photoURL, setPhotoURL]   = useState('');

  // center-only fields
  const [centerName, setCenterName]         = useState('');
  const [centerPhone, setCenterPhone]       = useState('');
  const [centerDistrict, setCenterDistrict] = useState('');
  const [centerCity, setCenterCity]         = useState('');
  const [centerAddress, setCenterAddress]   = useState('');
  const [centerWebsite, setCenterWebsite]   = useState('');
  const [acceptedItems, setAcceptedItems]   = useState([]);

  const [loading, setLoading] = useState(false);

  const toggleItem = (item) => {
    setAcceptedItems((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSignup = async () => {
    if (!username || !email || !password) {
      Alert.alert('Missing info', 'Please fill username, email and password.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Password weak', 'Use at least 6 characters.');
      return;
    }
    if (role === 'center') {
      if (!centerName || !centerPhone || !centerDistrict || !centerCity) {
        Alert.alert('Center info', 'Please fill Name, Phone, District and City for the recycling center.');
        return;
      }
    }

    try {
      setLoading(true);

      // 1) auth
      const cred = await createUserWithEmailAndPassword(appAuth, email.trim(), password);
      await updateProfile(cred.user, { displayName: username });

      // 2) users/{uid}
      const userDoc = {
        role,
        email: cred.user.email,
        displayName: username,
        firstName: firstName || '',
        lastName: lastName || '',
        phone: phone || '',
        address: address || '',
        photoURL: photoURL || '',
        userLevel: 'Beginner Recycler',
        points: 0,
        status: 'active',
        createdAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'users', cred.user.uid), userDoc);

      // 3) recycleCenters/{uid} for centers
      if (role === 'center') {
        const cityClean = (centerCity || '').trim();
        const districtClean = (centerDistrict || '').trim();

        const centerDoc = {
          ownerId: cred.user.uid,
          name: centerName,
          email: cred.user.email,
          contactNumber: centerPhone,
          address: centerAddress || '',
          location: {
            district: centerDistrict,
            city: centerCity,
            cityNorm: cityClean.toLowerCase(),
            districtNorm: districtClean.toLowerCase(),
          },
          website: centerWebsite || '',
          acceptedItems,
          createdAt: serverTimestamp(),
        };
        await setDoc(doc(db, 'recycleCenters', cred.user.uid), centerDoc);
      }

      navigation.replace('MainTabs');
    } catch (e) {
      Alert.alert('Signup failed', e.message);
    } finally {
      setLoading(false);
    }
  };

  const roleTitle = useMemo(
    () => (role === 'center' ? 'Register Recycling Center' : 'Create Account'),
    [role]
  );

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

      <KeyboardAvoidingView behavior={Platform.select({ ios: 'padding', android: undefined })} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ paddingBottom: 36 }}>
          {/* header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Text style={styles.backTxt}>‹</Text>
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
              <Text style={styles.brand}>GreenLoop</Text>
              <Text style={styles.subHeader}>{roleTitle}</Text>
            </View>
            <View style={{ width: 40 }} />
          </View>

          {/* card */}
          <View style={styles.card}>
            {/* role toggle */}
            <View style={styles.toggleRow}>
              <TouchableOpacity
                onPress={() => setRole('customer')}
                style={[styles.toggle, role === 'customer' && styles.toggleActive]}
              >
                <Text style={[styles.toggleTxt, role === 'customer' && styles.toggleTxtActive]}>Customer</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setRole('center')}
                style={[styles.toggle, role === 'center' && styles.toggleActive]}
              >
                <Text style={[styles.toggleTxt, role === 'center' && styles.toggleTxtActive]}>Recycling Center</Text>
              </TouchableOpacity>
            </View>

            {/* common */}
            <TextInput
              style={styles.input}
              placeholder="Username"
              placeholderTextColor={TEXT_SUB}
              value={username}
              onChangeText={setUsername}
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={TEXT_SUB}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={TEXT_SUB}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            {role === 'customer' ? (
              <>
                <TextInput
                  style={styles.input}
                  placeholder="First name (optional)"
                  placeholderTextColor={TEXT_SUB}
                  value={firstName}
                  onChangeText={setFirstName}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Last name (optional)"
                  placeholderTextColor={TEXT_SUB}
                  value={lastName}
                  onChangeText={setLastName}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Phone (optional)"
                  placeholderTextColor={TEXT_SUB}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Address (optional)"
                  placeholderTextColor={TEXT_SUB}
                  value={address}
                  onChangeText={setAddress}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Photo URL (optional)"
                  placeholderTextColor={TEXT_SUB}
                  value={photoURL}
                  onChangeText={setPhotoURL}
                  autoCapitalize="none"
                />
              </>
            ) : (
              <>
                <TextInput
                  style={styles.input}
                  placeholder="Center name"
                  placeholderTextColor={TEXT_SUB}
                  value={centerName}
                  onChangeText={setCenterName}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Phone (+94 …)"
                  placeholderTextColor={TEXT_SUB}
                  value={centerPhone}
                  onChangeText={setCenterPhone}
                  keyboardType="phone-pad"
                />

                {/* district + city */}
                <View style={{ flexDirection: 'row', gap: 10 }}>
                  <TextInput
                    style={[styles.input, { flex: 1 }]}
                    placeholder="District"
                    placeholderTextColor={TEXT_SUB}
                    value={centerDistrict}
                    onChangeText={setCenterDistrict}
                  />
                  <TextInput
                    style={[styles.input, { flex: 1 }]}
                    placeholder="City"
                    placeholderTextColor={TEXT_SUB}
                    value={centerCity}
                    onChangeText={setCenterCity}
                  />
                </View>

                <TextInput
                  style={styles.input}
                  placeholder="Address (optional)"
                  placeholderTextColor={TEXT_SUB}
                  value={centerAddress}
                  onChangeText={setCenterAddress}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Website (optional)"
                  placeholderTextColor={TEXT_SUB}
                  value={centerWebsite}
                  onChangeText={setCenterWebsite}
                  autoCapitalize="none"
                />

                <Text style={styles.sectionLabel}>Accepted items</Text>
                <View style={styles.chipsRow}>
                  {ITEM_OPTIONS.map((item) => {
                    const active = acceptedItems.includes(item);
                    return (
                      <TouchableOpacity
                        key={item}
                        onPress={() => toggleItem(item)}
                        style={[styles.chip, active && styles.chipActive]}
                      >
                        <Text style={[styles.chipTxt, active && styles.chipTxtActive]}>{item}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </>
            )}

            <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={handleSignup} disabled={loading}>
              {loading ? <ActivityIndicator color="#0b1d12" /> : <Text style={styles.btnPrimaryText}>SIGN UP</Text>}
            </TouchableOpacity>

            <View style={styles.loginRow}>
              <Text style={{ color: TEXT_SUB }}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
                <Text style={styles.linkStrong}>LOGIN</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: GREEN_BG },
  header: {
    paddingTop: 46, paddingBottom: 12, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center',
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center',
    backgroundColor: GREEN_SOFT,
  },
  backTxt: { color: '#e8f6d6', fontSize: 20, fontWeight: '900' },
  brand: {
    color: '#e8f6d6', fontSize: 22, fontWeight: '900',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
    marginLeft: 8,
  },
  subHeader: { color: TEXT_SUB, marginLeft: 8, marginTop: 4 },

  card: {
    marginHorizontal: 16, padding: 18, borderRadius: 20, backgroundColor: GREEN_CARD,
    borderWidth: 1, borderColor: GREEN_SOFT, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
  },

  toggleRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  toggle: { flex: 1, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.06)', alignItems: 'center', justifyContent: 'center' },
  toggleActive: { backgroundColor: '#174327', borderWidth: 1, borderColor: GREEN_ACCENT },
  toggleTxt: { color: TEXT_SUB, fontWeight: '700' },
  toggleTxtActive: { color: '#eaf7de' },

  input: {
    height: 52, borderRadius: 14, paddingHorizontal: 14, marginTop: 12,
    backgroundColor: 'rgba(255,255,255,0.06)', color: '#eef7e8',
  },

  sectionLabel: { color: '#e8f6d6', fontWeight: '800', marginTop: 16, marginBottom: 8 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.06)' },
  chipActive: { backgroundColor: '#1a4d31', borderColor: GREEN_ACCENT, borderWidth: 1 },
  chipTxt: { color: TEXT_SUB, fontWeight: '700' },
  chipTxtActive: { color: '#eaf7de' },

  btn: { height: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginTop: 18 },
  btnPrimary: { backgroundColor: GREEN_ACCENT },
  btnPrimaryText: { color: '#0b1d12', fontWeight: '900', letterSpacing: 0.6 },

  loginRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 18 },
  linkStrong: { color: '#eaf7de', fontWeight: '900' },
});
