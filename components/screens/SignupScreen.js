// // // components/screens/SignupScreen.js
// // import React, { useState, useMemo } from 'react';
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
// //   ImageBackground,
// // } from 'react-native';
// // import { useRoute } from '@react-navigation/native';
// // import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
// // import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
// // import { auth as appAuth, db } from '../../firebase';
// // import { Ionicons } from '@expo/vector-icons';

// // const { width, height } = Dimensions.get('window');

// // const BG = '#1E2500';
// // const CARD = '#1E2500';
// // const SOFT = 'rgba(255,255,255,0.08)';
// // const ACCENT = '#809C13';
// // const SUB = '#a7bfae';

// // const ITEM_OPTIONS = ['plastic', 'paper', 'glass', 'metal', 'e-waste', 'organic'];

// // export default function SignupScreen({ navigation }) {
// //   const { params } = useRoute();

// //   const [role, setRole] = useState(params?.role === 'center' ? 'center' : 'customer');
// //   const [username, setUsername] = useState('');
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');

// //   const [firstName, setFirstName] = useState('');
// //   const [lastName, setLastName] = useState('');
// //   const [phone, setPhone] = useState('');
// //   const [address, setAddress] = useState('');
// //   const [photoURL, setPhotoURL] = useState('');

// //   const [centerName, setCenterName] = useState('');
// //   const [centerPhone, setCenterPhone] = useState('');
// //   const [centerDistrict, setCenterDistrict] = useState('');
// //   const [centerCity, setCenterCity] = useState('');
// //   const [centerAddress, setCenterAddress] = useState('');
// //   const [centerWebsite, setCenterWebsite] = useState('');
// //   const [acceptedItems, setAcceptedItems] = useState([]);

// //   const [loading, setLoading] = useState(false);

// //   const toggleItem = (item) => {
// //     setAcceptedItems((prev) =>
// //       prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
// //     );
// //   };

// //   const handleSignup = async () => {
// //     if (!username || !email || !password) {
// //       Alert.alert('Missing info', 'Please fill username, email and password.');
// //       return;
// //     }
// //     if (password.length < 6) {
// //       Alert.alert('Password weak', 'Use at least 6 characters.');
// //       return;
// //     }
// //     if (role === 'center') {
// //       if (!centerName || !centerPhone || !centerDistrict || !centerCity) {
// //         Alert.alert(
// //           'Center info',
// //           'Please fill Name, Phone, District and City for the recycling center.'
// //         );
// //         return;
// //       }
// //     }

// //     try {
// //       setLoading(true);
// //       const cred = await createUserWithEmailAndPassword(appAuth, email.trim(), password);
// //       await updateProfile(cred.user, { displayName: username });

// //       const userDoc = {
// //         role,
// //         email: cred.user.email,
// //         displayName: username,
// //         firstName: firstName || '',
// //         lastName: lastName || '',
// //         phone: phone || '',
// //         address: address || '',
// //         photoURL: photoURL || '',
// //         userLevel: 'Beginner Recycler',
// //         points: 0,
// //         status: 'active',
// //         createdAt: serverTimestamp(),
// //       };
// //       await setDoc(doc(db, 'users', cred.user.uid), userDoc, { merge: true });

// //       if (role === 'center') {
// //         const cityClean = (centerCity || '').trim();
// //         const districtClean = (centerDistrict || '').trim();

// //         const centerDoc = {
// //           ownerId: cred.user.uid,
// //           name: centerName,
// //           email: cred.user.email,
// //           contactNumber: centerPhone,
// //           address: centerAddress || '',
// //           location: {
// //             district: centerDistrict,
// //             city: centerCity,
// //             cityNorm: cityClean.toLowerCase(),
// //             districtNorm: districtClean.toLowerCase(),
// //           },
// //           website: centerWebsite || '',
// //           acceptedItems,
// //           createdAt: serverTimestamp(),
// //         };
// //         await setDoc(doc(db, 'recycleCenters', cred.user.uid), centerDoc);
// //       }

// //       await appAuth.signOut();

// //       Alert.alert('Sign up successful', 'Your account was created. Please log in.', [
// //         {
// //           text: 'OK',
// //           onPress: () => {
// //             navigation.reset({
// //               index: 0,
// //               routes: [{ name: 'LoginScreen' }],
// //             });
// //           },
// //         },
// //       ]);
// //     } catch (e) {
// //       Alert.alert('Signup failed', e.message);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const roleTitle = useMemo(
// //     () => (role === 'center' ? 'Register Recycling Center' : 'Create Account'),
// //     [role]
// //   );

// //   return (
// //     <ImageBackground
// //       source={require('../../assets/background_final.png')}
// //       style={styles.background}
// //       resizeMode="cover"
// //     >
// //       <View style={styles.root}>
// //         <StatusBar barStyle="light-content" backgroundColor={ACCENT} />

// //         {/* Header - matches EventsListScreen style (no right icon) */}
// //         <View style={styles.header}>
// //           <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
// //             <Ionicons name="chevron-back" size={22} color="#eaf7de" />
// //           </TouchableOpacity>

// //           <Text style={styles.headerTitle}>Signup</Text>

// //           <View style={{ width: 42, height: 42 }} /> {/* Empty space for symmetry */}
// //         </View>

// //         <KeyboardAvoidingView
// //           behavior={Platform.select({ ios: 'padding', android: undefined })}
// //           style={{ flex: 1 }}
// //         >
// //           <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
// //             {/* Form Card */}
// //             <View style={[styles.card, { marginTop: height * 0.04 }]}>
// //               <View style={styles.toggleRow}>
// //                 <TouchableOpacity
// //                   onPress={() => setRole('customer')}
// //                   style={[styles.toggle, role === 'customer' && styles.toggleActive]}
// //                 >
// //                   <Text style={[styles.toggleTxt, role === 'customer' && styles.toggleTxtActive]}>
// //                     Customer
// //                   </Text>
// //                 </TouchableOpacity>
// //                 <TouchableOpacity
// //                   onPress={() => setRole('center')}
// //                   style={[styles.toggle, role === 'center' && styles.toggleActive]}
// //                 >
// //                   <Text style={[styles.toggleTxt, role === 'center' && styles.toggleTxtActive]}>
// //                     Recycling Center
// //                   </Text>
// //                 </TouchableOpacity>
// //               </View>

// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="Username"
// //                 placeholderTextColor={SUB}
// //                 value={username}
// //                 onChangeText={setUsername}
// //               />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="Email"
// //                 placeholderTextColor={SUB}
// //                 value={email}
// //                 onChangeText={setEmail}
// //                 keyboardType="email-address"
// //                 autoCapitalize="none"
// //               />
// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="Password"
// //                 placeholderTextColor={SUB}
// //                 value={password}
// //                 onChangeText={setPassword}
// //                 secureTextEntry
// //               />

// //               {role === 'customer' ? (
// //                 <>
// //                   <TextInput
// //                     style={styles.input}
// //                     placeholder="First name (optional)"
// //                     placeholderTextColor={SUB}
// //                     value={firstName}
// //                     onChangeText={setFirstName}
// //                   />
// //                   <TextInput
// //                     style={styles.input}
// //                     placeholder="Last name (optional)"
// //                     placeholderTextColor={SUB}
// //                     value={lastName}
// //                     onChangeText={setLastName}
// //                   />
// //                   <TextInput
// //                     style={styles.input}
// //                     placeholder="Phone (optional)"
// //                     placeholderTextColor={SUB}
// //                     value={phone}
// //                     onChangeText={setPhone}
// //                     keyboardType="phone-pad"
// //                   />
// //                   <TextInput
// //                     style={styles.input}
// //                     placeholder="Address (optional)"
// //                     placeholderTextColor={SUB}
// //                     value={address}
// //                     onChangeText={setAddress}
// //                   />
// //                   <TextInput
// //                     style={styles.input}
// //                     placeholder="Photo URL (optional)"
// //                     placeholderTextColor={SUB}
// //                     value={photoURL}
// //                     onChangeText={setPhotoURL}
// //                     autoCapitalize="none"
// //                   />
// //                 </>
// //               ) : (
// //                 <>
// //                   <TextInput
// //                     style={styles.input}
// //                     placeholder="Center name"
// //                     placeholderTextColor={SUB}
// //                     value={centerName}
// //                     onChangeText={setCenterName}
// //                   />
// //                   <TextInput
// //                     style={styles.input}
// //                     placeholder="Phone (+94 …)"
// //                     placeholderTextColor={SUB}
// //                     value={centerPhone}
// //                     onChangeText={setCenterPhone}
// //                     keyboardType="phone-pad"
// //                   />

// //                   <View style={{ flexDirection: 'row', gap: 10 }}>
// //                     <TextInput
// //                       style={[styles.input, { flex: 1 }]}
// //                       placeholder="District"
// //                       placeholderTextColor={SUB}
// //                       value={centerDistrict}
// //                       onChangeText={setCenterDistrict}
// //                     />
// //                     <TextInput
// //                       style={[styles.input, { flex: 1 }]}
// //                       placeholder="City"
// //                       placeholderTextColor={SUB}
// //                       value={centerCity}
// //                       onChangeText={setCenterCity}
// //                     />
// //                   </View>

// //                   <TextInput
// //                     style={styles.input}
// //                     placeholder="Address (optional)"
// //                     placeholderTextColor={SUB}
// //                     value={centerAddress}
// //                     onChangeText={setCenterAddress}
// //                   />
// //                   <TextInput
// //                     style={styles.input}
// //                     placeholder="Website (optional)"
// //                     placeholderTextColor={SUB}
// //                     value={centerWebsite}
// //                     onChangeText={setCenterWebsite}
// //                     autoCapitalize="none"
// //                   />

// //                   <Text style={styles.sectionLabel}>Accepted items</Text>
// //                   <View style={styles.chipsRow}>
// //                     {ITEM_OPTIONS.map((item) => {
// //                       const active = acceptedItems.includes(item);
// //                       return (
// //                         <TouchableOpacity
// //                           key={item}
// //                           onPress={() => toggleItem(item)}
// //                           style={[styles.chip, active && styles.chipActive]}
// //                         >
// //                           <Text style={[styles.chipTxt, active && styles.chipTxtActive]}>
// //                             {item}
// //                           </Text>
// //                         </TouchableOpacity>
// //                       );
// //                     })}
// //                   </View>
// //                 </>
// //               )}

// //               <TouchableOpacity
// //                 style={[styles.btn, styles.btnPrimary]}
// //                 onPress={handleSignup}
// //                 disabled={loading}
// //               >
// //                 {loading ? (
// //                   <ActivityIndicator color="#0b1d12" />
// //                 ) : (
// //                   <Text style={styles.btnPrimaryText}>SIGN UP</Text>
// //                 )}
// //               </TouchableOpacity>

// //               <View style={styles.loginRow}>
// //                 <Text style={{ color: SUB }}>Already have an account? </Text>
// //                 <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
// //                   <Text style={styles.linkStrong}>LOGIN</Text>
// //                 </TouchableOpacity>
// //               </View>
// //             </View>
// //           </ScrollView>
// //         </KeyboardAvoidingView>
// //       </View>
// //     </ImageBackground>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   root: { flex: 1 },
// //   background: { flex: 1, width: '100%', height: '100%' },

// //   // Header (same style as EventsListScreen, no right icon)
// //   header: {
// //     backgroundColor: ACCENT,
// //     paddingTop: Platform.OS === 'ios' ? 50 : 40,
// //     paddingBottom: 12,
// //     paddingHorizontal: 16,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //   },
// //   circleBtn: {
// //     width: 42,
// //     height: 42,
// //     borderRadius: 21,
// //     backgroundColor: SOFT,
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //   },
// //   headerTitle: {
// //     flex: 1,
// //     textAlign: 'center',
// //     color: '#eaf7de',
// //     fontSize: 22,
// //     fontWeight: '900',
// //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// //   },

// //   card: {
// //     marginHorizontal: 16,
// //     padding: 18,
// //     borderRadius: 20,
// //     backgroundColor: CARD,
// //     borderWidth: 1,
// //     borderColor: SOFT,
// //     shadowColor: '#000',
// //     shadowOpacity: 0.2,
// //     shadowRadius: 10,
// //     shadowOffset: { width: 0, height: 8 },
// //     elevation: 8,
// //   },
// //   toggleRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
// //   toggle: {
// //     flex: 1,
// //     height: 40,
// //     borderRadius: 12,
// //     backgroundColor: 'rgba(255,255,255,0.06)',
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //   },
// //   toggleActive: { backgroundColor: '#174327', borderWidth: 1, borderColor: ACCENT },
// //   toggleTxt: { color: SUB, fontWeight: '700' },
// //   toggleTxtActive: { color: '#eaf7de' },
// //   input: {
// //     height: 52,
// //     borderRadius: 14,
// //     paddingHorizontal: 14,
// //     marginTop: 12,
// //     backgroundColor: 'rgba(255,255,255,0.06)',
// //     color: '#eef7e8',
// //   },
// //   sectionLabel: { color: '#e8f6d6', fontWeight: '800', marginTop: 16, marginBottom: 8 },
// //   chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
// //   chip: {
// //     paddingHorizontal: 12,
// //     paddingVertical: 8,
// //     borderRadius: 16,
// //     backgroundColor: 'rgba(255,255,255,0.06)',
// //   },
// //   chipActive: { backgroundColor: '#1E2500', borderColor: ACCENT, borderWidth: 1 },
// //   chipTxt: { color: SUB, fontWeight: '700' },
// //   chipTxtActive: { color: '#eaf7de' },
// //   btn: {
// //     height: 50,
// //     borderRadius: 14,
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //     marginTop: 18,
// //   },
// //   btnPrimary: { backgroundColor: ACCENT },
// //   btnPrimaryText: { color: '#0b1d12', fontWeight: '900', letterSpacing: 0.6 },
// //   loginRow: {
// //     flexDirection: 'row',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginTop: 18,
// //   },
// //   linkStrong: { color: '#eaf7de', fontWeight: '900' },
// // });

// // components/screens/SignupScreen.js
// import React, { useState, useMemo } from 'react';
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
//   ImageBackground,
// } from 'react-native';
// import { useRoute } from '@react-navigation/native';
// import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
// import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
// import { auth as appAuth, db } from '../../firebase';
// import { Ionicons } from '@expo/vector-icons';

// const { width, height } = Dimensions.get('window');

// const BG = '#1E2500';
// const CARD = '#1E2500';
// const SOFT = 'rgba(255,255,255,0.08)';
// const ACCENT = '#809C13';
// const SUB = '#a7bfae';

// const ITEM_OPTIONS = ['plastic', 'paper', 'glass', 'metal', 'e-waste', 'organic'];

// export default function SignupScreen({ navigation }) {
//   const { params } = useRoute();

//   const [role, setRole] = useState(params?.role === 'center' ? 'center' : 'customer');
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const [firstName, setFirstName] = useState('');
//   const [lastName, setLastName] = useState('');
//   const [phone, setPhone] = useState('');
//   const [address, setAddress] = useState('');
//   const [photoURL, setPhotoURL] = useState('');

//   const [centerName, setCenterName] = useState('');
//   const [centerPhone, setCenterPhone] = useState('');
//   const [centerDistrict, setCenterDistrict] = useState('');
//   const [centerCity, setCenterCity] = useState('');
//   const [centerAddress, setCenterAddress] = useState('');
//   const [centerWebsite, setCenterWebsite] = useState('');
//   const [acceptedItems, setAcceptedItems] = useState([]);
//   const [centerLogoUrl, setCenterLogoUrl] = useState('');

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
//     if (password.length < 6) {
//       Alert.alert('Password weak', 'Use at least 6 characters.');
//       return;
//     }
//     if (role === 'center') {
//       if (!centerName || !centerPhone || !centerDistrict || !centerCity) {
//         Alert.alert(
//           'Center info',
//           'Please fill Name, Phone, District and City for the recycling center.'
//         );
//         return;
//       }
//     }

//     try {
//       setLoading(true);
//       const cred = await createUserWithEmailAndPassword(appAuth, email.trim(), password);
//       await updateProfile(cred.user, { displayName: username });

//       const userDoc = {
//         role,
//         email: cred.user.email,
//         displayName: username,
//         firstName: firstName || '',
//         lastName: lastName || '',
//         phone: phone || '',
//         address: address || '',
//         photoURL: photoURL || '',
//         userLevel: 'Beginner Recycler',
//         points: 0,
//         status: 'active',
//         createdAt: serverTimestamp(),
//       };
//       await setDoc(doc(db, 'users', cred.user.uid), userDoc, { merge: true });

//       if (role === 'center') {
//         const cityClean = (centerCity || '').trim();
//         const districtClean = (centerDistrict || '').trim();

//         const centerDoc = {
//           ownerId: cred.user.uid,
//           name: centerName,
//           email: cred.user.email,
//           contactNumber: centerPhone,
//           address: centerAddress || '',
//           location: {
//             district: centerDistrict,
//             city: centerCity,
//             cityNorm: cityClean.toLowerCase(),
//             districtNorm: districtClean.toLowerCase(),
//           },
//           website: centerWebsite || '',
//           acceptedItems,
//           logoUrl: centerLogoUrl.trim() || '',
//           createdAt: serverTimestamp(),
//         };
//         await setDoc(doc(db, 'recycleCenters', cred.user.uid), centerDoc);
//       }

//       await appAuth.signOut();

//       Alert.alert('Sign up successful', 'Your account was created. Please log in.', [
//         {
//           text: 'OK',
//           onPress: () => {
//             navigation.reset({
//               index: 0,
//               routes: [{ name: 'LoginScreen' }],
//             });
//           },
//         },
//       ]);
//     } catch (e) {
//       Alert.alert('Signup failed', e.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const roleTitle = useMemo(
//     () => (role === 'center' ? 'Register Recycling Center' : 'Create Account'),
//     [role]
//   );

//   return (
//     <ImageBackground
//       source={require('../../assets/background_final.png')}
//       style={styles.background}
//       resizeMode="cover"
//     >
//       <View style={styles.root}>
//         <StatusBar barStyle="light-content" backgroundColor={ACCENT} />

//         {/* Header - matches EventsListScreen style (no right icon) */}
//         <View style={styles.header}>
//           <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
//             <Ionicons name="chevron-back" size={22} color="#eaf7de" />
//           </TouchableOpacity>

//           <Text style={styles.headerTitle}>Signup</Text>

//           <View style={{ width: 42, height: 42 }} /> {/* Empty space for symmetry */}
//         </View>

//         <KeyboardAvoidingView
//           behavior={Platform.select({ ios: 'padding', android: undefined })}
//           style={{ flex: 1 }}
//         >
//           <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
//             {/* Form Card */}
//             <View style={[styles.card, { marginTop: height * 0.04 }]}>
//               <View style={styles.toggleRow}>
//                 <TouchableOpacity
//                   onPress={() => setRole('customer')}
//                   style={[styles.toggle, role === 'customer' && styles.toggleActive]}
//                 >
//                   <Text style={[styles.toggleTxt, role === 'customer' && styles.toggleTxtActive]}>
//                     Customer
//                   </Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                   onPress={() => setRole('center')}
//                   style={[styles.toggle, role === 'center' && styles.toggleActive]}
//                 >
//                   <Text style={[styles.toggleTxt, role === 'center' && styles.toggleTxtActive]}>
//                     Recycling Center
//                   </Text>
//                 </TouchableOpacity>
//               </View>

//               <TextInput
//                 style={styles.input}
//                 placeholder="Username"
//                 placeholderTextColor={SUB}
//                 value={username}
//                 onChangeText={setUsername}
//               />
//               <TextInput
//                 style={styles.input}
//                 placeholder="Email"
//                 placeholderTextColor={SUB}
//                 value={email}
//                 onChangeText={setEmail}
//                 keyboardType="email-address"
//                 autoCapitalize="none"
//               />
//               <TextInput
//                 style={styles.input}
//                 placeholder="Password"
//                 placeholderTextColor={SUB}
//                 value={password}
//                 onChangeText={setPassword}
//                 secureTextEntry
//               />

//               {role === 'customer' ? (
//                 <>
//                   <TextInput
//                     style={styles.input}
//                     placeholder="First name (optional)"
//                     placeholderTextColor={SUB}
//                     value={firstName}
//                     onChangeText={setFirstName}
//                   />
//                   <TextInput
//                     style={styles.input}
//                     placeholder="Last name (optional)"
//                     placeholderTextColor={SUB}
//                     value={lastName}
//                     onChangeText={setLastName}
//                   />
//                   <TextInput
//                     style={styles.input}
//                     placeholder="Phone (optional)"
//                     placeholderTextColor={SUB}
//                     value={phone}
//                     onChangeText={setPhone}
//                     keyboardType="phone-pad"
//                   />
//                   <TextInput
//                     style={styles.input}
//                     placeholder="Address (optional)"
//                     placeholderTextColor={SUB}
//                     value={address}
//                     onChangeText={setAddress}
//                   />
//                   <TextInput
//                     style={styles.input}
//                     placeholder="Photo URL (optional)"
//                     placeholderTextColor={SUB}
//                     value={photoURL}
//                     onChangeText={setPhotoURL}
//                     autoCapitalize="none"
//                   />
//                 </>
//               ) : (
//                 <>
//                   <TextInput
//                     style={styles.input}
//                     placeholder="Center name"
//                     placeholderTextColor={SUB}
//                     value={centerName}
//                     onChangeText={setCenterName}
//                   />
//                   <TextInput
//                     style={styles.input}
//                     placeholder="Phone (+94 …)"
//                     placeholderTextColor={SUB}
//                     value={centerPhone}
//                     onChangeText={setCenterPhone}
//                     keyboardType="phone-pad"
//                   />

//                   <View style={{ flexDirection: 'row', gap: 10 }}>
//                     <TextInput
//                       style={[styles.input, { flex: 1 }]}
//                       placeholder="District"
//                       placeholderTextColor={SUB}
//                       value={centerDistrict}
//                       onChangeText={setCenterDistrict}
//                     />
//                     <TextInput
//                       style={[styles.input, { flex: 1 }]}
//                       placeholder="City"
//                       placeholderTextColor={SUB}
//                       value={centerCity}
//                       onChangeText={setCenterCity}
//                     />
//                   </View>

//                   <TextInput
//                     style={styles.input}
//                     placeholder="Address (optional)"
//                     placeholderTextColor={SUB}
//                     value={centerAddress}
//                     onChangeText={setCenterAddress}
//                   />
//                   <TextInput
//                     style={styles.input}
//                     placeholder="Website (optional)"
//                     placeholderTextColor={SUB}
//                     value={centerWebsite}
//                     onChangeText={setCenterWebsite}
//                     autoCapitalize="none"
//                   />
//                   <TextInput
//   style={styles.input}
//   placeholder="Logo/Image URL (optional)"
//   placeholderTextColor={SUB}
//   value={centerLogoUrl}
//   onChangeText={setCenterLogoUrl}
//   autoCapitalize="none"
// />


//                   <Text style={styles.sectionLabel}>Accepted items</Text>
//                   <View style={styles.chipsRow}>
//                     {ITEM_OPTIONS.map((item) => {
//                       const active = acceptedItems.includes(item);
//                       return (
//                         <TouchableOpacity
//                           key={item}
//                           onPress={() => toggleItem(item)}
//                           style={[styles.chip, active && styles.chipActive]}
//                         >
//                           <Text style={[styles.chipTxt, active && styles.chipTxtActive]}>
//                             {item}
//                           </Text>
//                         </TouchableOpacity>
//                       );
//                     })}
//                   </View>
//                 </>
//               )}

//               <TouchableOpacity
//                 style={[styles.btn, styles.btnPrimary]}
//                 onPress={handleSignup}
//                 disabled={loading}
//               >
//                 {loading ? (
//                   <ActivityIndicator color="#0b1d12" />
//                 ) : (
//                   <Text style={styles.btnPrimaryText}>SIGN UP</Text>
//                 )}
//               </TouchableOpacity>

//               <View style={styles.loginRow}>
//                 <Text style={{ color: SUB }}>Already have an account? </Text>
//                 <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
//                   <Text style={styles.linkStrong}>LOGIN</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </ScrollView>
//         </KeyboardAvoidingView>
//       </View>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   root: { flex: 1 },
//   background: { flex: 1, width: '100%', height: '100%' },

//   // Header (same style as EventsListScreen, no right icon)
//   header: {
//     backgroundColor: ACCENT,
//     paddingTop: Platform.OS === 'ios' ? 50 : 40,
//     paddingBottom: 12,
//     paddingHorizontal: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   circleBtn: {
//     width: 42,
//     height: 42,
//     borderRadius: 21,
//     backgroundColor: SOFT,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   headerTitle: {
//     flex: 1,
//     textAlign: 'center',
//     color: '#eaf7de',
//     fontSize: 22,
//     fontWeight: '900',
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },

//   card: {
//     marginHorizontal: 16,
//     padding: 18,
//     borderRadius: 20,
//     backgroundColor: CARD,
//     borderWidth: 1,
//     borderColor: SOFT,
//     shadowColor: '#000',
//     shadowOpacity: 0.2,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 8 },
//     elevation: 8,
//   },
//   toggleRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
//   toggle: {
//     flex: 1,
//     height: 40,
//     borderRadius: 12,
//     backgroundColor: 'rgba(255,255,255,0.06)',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   toggleActive: { backgroundColor: '#174327', borderWidth: 1, borderColor: ACCENT },
//   toggleTxt: { color: SUB, fontWeight: '700' },
//   toggleTxtActive: { color: '#eaf7de' },
//   input: {
//     height: 52,
//     borderRadius: 14,
//     paddingHorizontal: 14,
//     marginTop: 12,
//     backgroundColor: 'rgba(255,255,255,0.06)',
//     color: '#eef7e8',
//   },
//   sectionLabel: { color: '#e8f6d6', fontWeight: '800', marginTop: 16, marginBottom: 8 },
//   chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
//   chip: {
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     borderRadius: 16,
//     backgroundColor: 'rgba(255,255,255,0.06)',
//   },
//   chipActive: { backgroundColor: '#1E2500', borderColor: ACCENT, borderWidth: 1 },
//   chipTxt: { color: SUB, fontWeight: '700' },
//   chipTxtActive: { color: '#eaf7de' },
//   btn: {
//     height: 50,
//     borderRadius: 14,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 18,
//   },
//   btnPrimary: { backgroundColor: ACCENT },
//   btnPrimaryText: { color: '#0b1d12', fontWeight: '900', letterSpacing: 0.6 },
//   loginRow: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 18,
//   },
//   linkStrong: { color: '#eaf7de', fontWeight: '900' },
// });

// components/screens/SignupScreen.js
import React, { useMemo, useState } from 'react';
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
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth as appAuth, db } from '../../firebase';

const { height } = Dimensions.get('window');

const BG = '#1E2500';
const CARD = '#1E2500';
const SOFT = 'rgba(255,255,255,0.08)';
const ACCENT = '#809C13';
const SUB = '#a7bfae';

const ITEM_OPTIONS = ['plastic', 'paper', 'glass', 'metal', 'e-waste', 'organic'];

export default function SignupScreen({ navigation }) {
  const { params } = useRoute();

  // ---- State (top-level; no conditional hooks) ----
  const [role, setRole] = useState(params?.role === 'center' ? 'center' : 'customer');

  // common
  const [username, setUsername] = useState('');
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');

  // customer
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName]   = useState('');
  const [phone, setPhone]         = useState('');
  const [address, setAddress]     = useState('');
  // const [photoURL, setPhotoURL]   = useState('');

  // center
  const [centerName, setCenterName]         = useState('');
  const [centerPhone, setCenterPhone]       = useState('');
  const [centerDistrict, setCenterDistrict] = useState('');
  const [centerCity, setCenterCity]         = useState('');
  const [centerAddress, setCenterAddress]   = useState('');
  const [centerWebsite, setCenterWebsite]   = useState('');
  const [centerLogoUrl, setCenterLogoUrl]   = useState('');
  const [acceptedItems, setAcceptedItems]   = useState([]);

  const [loading, setLoading] = useState(false);

  const roleTitle = useMemo(
    () => (role === 'center' ? 'Register Recycling Center' : 'Create Account'),
    [role]
  );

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
        Alert.alert(
          'Center info',
          'Please fill Name, Phone, District and City for the recycling center.'
        );
        return;
      }
    }

    try {
      setLoading(true);

      const cred = await createUserWithEmailAndPassword(appAuth, email.trim(), password);
      await updateProfile(cred.user, { displayName: username });

      // base user doc
      const userDoc = {
        role,
        email: cred.user.email,
        displayName: username,
        firstName: firstName || '',
        lastName: lastName || '',
        phone: phone || '',
        address: address || '',
        // photoURL: photoURL || '',
        userLevel: 'Beginner Recycler',
        points: 0,
        status: 'active',
        createdAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'users', cred.user.uid), userDoc, { merge: true });

      // optional center doc
      if (role === 'center') {
        const cityClean = (centerCity || '').trim().toLowerCase();
        const districtClean = (centerDistrict || '').trim().toLowerCase();

        const centerDoc = {
          ownerId: cred.user.uid,
          name: centerName,
          email: cred.user.email,
          contactNumber: centerPhone,
          address: centerAddress || '',
          location: {
            district: centerDistrict,
            city: centerCity,
            cityNorm: cityClean,
            districtNorm: districtClean,
          },
          website: centerWebsite || '',
          acceptedItems,
          logoUrl: (centerLogoUrl || '').trim(),
          createdAt: serverTimestamp(),
        };

        await setDoc(doc(db, 'recycleCenters', cred.user.uid), centerDoc, { merge: true });
      }

      await appAuth.signOut();

      Alert.alert('Sign up successful', 'Your account was created. Please log in.', [
        {
          text: 'OK',
          onPress: () => {
            navigation.reset({ index: 0, routes: [{ name: 'LoginScreen' }] });
          },
        },
      ]);
    } catch (e) {
      Alert.alert('Signup failed', e?.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/background_final.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.root}>
        <StatusBar barStyle="light-content" backgroundColor={ACCENT} />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={22} color="#eaf7de" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Signup</Text>

          {/* Right spacer (keep empty view; DO NOT put any stray text here) */}
          <View style={{ width: 42, height: 42 }} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.select({ ios: 'padding', android: undefined })}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
            <View style={[styles.card, { marginTop: height * 0.04 }]}>
              {/* Role toggle */}
              <View style={styles.toggleRow}>
                <TouchableOpacity
                  onPress={() => setRole('customer')}
                  style={[styles.toggle, role === 'customer' && styles.toggleActive]}
                >
                  <Text style={[styles.toggleTxt, role === 'customer' && styles.toggleTxtActive]}>
                    Customer
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setRole('center')}
                  style={[styles.toggle, role === 'center' && styles.toggleActive]}
                >
                  <Text style={[styles.toggleTxt, role === 'center' && styles.toggleTxtActive]}>
                    Recycling Center
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Common fields */}
              <TextInput
                style={styles.input}
                placeholder="Username"
                placeholderTextColor={SUB}
                value={username}
                onChangeText={setUsername}
              />
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor={SUB}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor={SUB}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              {/* Role-specific fields */}
              {role === 'customer' ? (
                <>
                  <TextInput
                    style={styles.input}
                    placeholder="First name (optional)"
                    placeholderTextColor={SUB}
                    value={firstName}
                    onChangeText={setFirstName}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Last name (optional)"
                    placeholderTextColor={SUB}
                    value={lastName}
                    onChangeText={setLastName}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Phone (optional)"
                    placeholderTextColor={SUB}
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Address (optional)"
                    placeholderTextColor={SUB}
                    value={address}
                    onChangeText={setAddress}
                  />
                  {/* <TextInput
                    style={styles.input}
                    placeholder="Photo URL (optional)"
                    placeholderTextColor={SUB}
                    value={photoURL}
                    onChangeText={setPhotoURL}
                    autoCapitalize="none"
                  /> */}
                </>
              ) : (
                <>
                  <TextInput
                    style={styles.input}
                    placeholder="Center name"
                    placeholderTextColor={SUB}
                    value={centerName}
                    onChangeText={setCenterName}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Phone (+94 …)"
                    placeholderTextColor={SUB}
                    value={centerPhone}
                    onChangeText={setCenterPhone}
                    keyboardType="phone-pad"
                  />

                  <View style={{ flexDirection: 'row', gap: 10 }}>
                    <TextInput
                      style={[styles.input, { flex: 1 }]}
                      placeholder="District"
                      placeholderTextColor={SUB}
                      value={centerDistrict}
                      onChangeText={setCenterDistrict}
                    />
                    <TextInput
                      style={[styles.input, { flex: 1 }]}
                      placeholder="City"
                      placeholderTextColor={SUB}
                      value={centerCity}
                      onChangeText={setCenterCity}
                    />
                  </View>

                  <TextInput
                    style={styles.input}
                    placeholder="Address (optional)"
                    placeholderTextColor={SUB}
                    value={centerAddress}
                    onChangeText={setCenterAddress}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Website (optional)"
                    placeholderTextColor={SUB}
                    value={centerWebsite}
                    onChangeText={setCenterWebsite}
                    autoCapitalize="none"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Logo/Image URL (optional)"
                    placeholderTextColor={SUB}
                    value={centerLogoUrl}
                    onChangeText={setCenterLogoUrl}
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
                          <Text style={[styles.chipTxt, active && styles.chipTxtActive]}>
                            {item}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </>
              )}

              <TouchableOpacity
                style={[styles.btn, styles.btnPrimary]}
                onPress={handleSignup}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#0b1d12" />
                ) : (
                  <Text style={styles.btnPrimaryText}>SIGN UP</Text>
                )}
              </TouchableOpacity>

              <View style={styles.loginRow}>
                <Text style={{ color: SUB }}>Already have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
                  <Text style={styles.linkStrong}>LOGIN</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  background: { flex: 1, width: '100%', height: '100%' },

  header: {
    backgroundColor: ACCENT,
    paddingTop: Platform.OS === 'ios' ? 50 : 40,
    paddingBottom: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  circleBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: SOFT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#eaf7de',
    fontSize: 22,
    fontWeight: '900',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },

  card: {
    marginHorizontal: 16,
    padding: 18,
    borderRadius: 20,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: SOFT,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  toggleRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  toggle: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleActive: { backgroundColor: '#174327', borderWidth: 1, borderColor: ACCENT },
  toggleTxt: { color: SUB, fontWeight: '700' },
  toggleTxtActive: { color: '#eaf7de' },

  input: {
    height: 52,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginTop: 12,
    backgroundColor: 'rgba(255,255,255,0.06)',
    color: '#eef7e8',
  },

  sectionLabel: { color: '#e8f6d6', fontWeight: '800', marginTop: 16, marginBottom: 8 },

  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  chipActive: { backgroundColor: '#1E2500', borderColor: ACCENT, borderWidth: 1 },
  chipTxt: { color: SUB, fontWeight: '700' },
  chipTxtActive: { color: '#eaf7de' },

  btn: {
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  btnPrimary: { backgroundColor: ACCENT },
  btnPrimaryText: { color: '#0b1d12', fontWeight: '900', letterSpacing: 0.6 },

  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },
  linkStrong: { color: '#eaf7de', fontWeight: '900' },
});
