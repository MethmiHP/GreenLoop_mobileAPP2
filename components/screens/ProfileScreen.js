// // components/screens/ProfileScreen.js
// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   Alert,
//   ScrollView,
//   StatusBar,
//   KeyboardAvoidingView,
//   Platform,
//   SafeAreaView,
//   ImageBackground,
//   Image,
// } from 'react-native';
// import { auth, db } from '../../firebase';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { doc, getDoc, updateDoc } from 'firebase/firestore';
// import { updateProfile } from 'firebase/auth';

// const ACCENT = '#809C13';

// export default function ProfileScreen({ navigation }) {
//   const insets = useSafeAreaInsets();
//   const uid = auth.currentUser?.uid;

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [form, setForm] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     phone: '',
//     address: '',
//     photoURL: '',
//   });

//   useEffect(() => {
//     let mounted = true;

//     const loadProfile = async () => {
//       if (!uid) {
//         Alert.alert('Error', 'No authenticated user found.');
//         navigation.goBack();
//         return;
//       }

//       try {
//         const userRef = doc(db, 'users', uid);
//         const userSnap = await getDoc(userRef);
//         if (userSnap.exists() && mounted) {
//           const d = userSnap.data();
//           setForm({
//             firstName: d.firstName || '',
//             lastName: d.lastName || '',
//             email: d.email || auth.currentUser.email || '',
//             phone: d.phone || '',
//             address: d.address || '',
//             photoURL: d.photoURL || '',
//           });
//         }
//       } catch (e) {
//         Alert.alert('Error', e.message || 'Could not load profile.');
//       } finally {
//         if (mounted) setLoading(false);
//       }
//     };

//     loadProfile();
//     return () => { mounted = false; };
//   }, [uid, navigation]);

//   const setField = (k, v) => setForm((s) => ({ ...s, [k]: v }));

//   const handleSave = async () => {
//     if (!uid) return;

//     setSaving(true);
//     try {
//       const userRef = doc(db, 'users', uid);
//       await updateDoc(userRef, {
//         firstName: form.firstName,
//         lastName: form.lastName,
//         email: form.email,
//         phone: form.phone,
//         address: form.address,
//         photoURL: form.photoURL || '',
//       });

//       // ✅ fix: proper template string for displayName
//       await updateProfile(auth.currentUser, {
//         displayName: `${form.firstName} ${form.lastName}`.trim(),
//         photoURL: form.photoURL || null,
//       });

//       Alert.alert('Saved', 'Profile updated successfully.');
//       navigation.goBack();
//     } catch (e) {
//       Alert.alert('Error', e.message || 'Could not save profile.');
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <View style={styles.loading}>
//         <ActivityIndicator size="large" color={ACCENT} />
//       </View>
//     );
//   }

//   return (
//     <KeyboardAvoidingView
//       style={{ flex: 1 }}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <ImageBackground
//         source={require('../../assets/background_final.png')}
//         style={styles.bg}
//         resizeMode="cover"
//       >
//         {/* Make the green strip fully cover the iOS status area (matches Home) */}
//         <View style={[styles.statusOverlay, { height: insets.top }]} />

//         <SafeAreaView style={{ flex: 1 }}>
//           <StatusBar barStyle="light-content" backgroundColor={ACCENT} />

//           {/* Header identical to Home (no extra gap, same color) */}
//           <View style={styles.header}>
//             <TouchableOpacity
//               style={styles.headerBtn}
//               onPress={() => navigation.goBack()}
//               hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}
//             >
//               <Text style={styles.headerBtnTxt}>‹</Text>
//             </TouchableOpacity>

//             <Text style={styles.headerTitle}>Edit Profile</Text>

//             {/* spacer to balance layout */}
//             <View style={styles.headerRightSpacer} />
//           </View>

//           <ScrollView contentContainerStyle={styles.scrollContainer}>
//             <View style={styles.card}>
//               <View style={styles.avatarContainer}>
//                 <Image
//                   source={
//                     form.photoURL
//                       ? { uri: form.photoURL }
//                       : require('../../assets/default_user.png')
//                   }
//                   style={styles.avatar}
//                 />
//                 <Text style={styles.avatarText}>Edit Profile Picture</Text>
//               </View>

//               <View style={styles.inputRow}>
//                 <TextInput
//                   style={[styles.input, { flex: 1, marginRight: 6 }]}
//                   placeholder="First Name"
//                   placeholderTextColor="#B0B0B0"
//                   value={form.firstName}
//                   onChangeText={(t) => setField('firstName', t)}
//                 />
//                 <TextInput
//                   style={[styles.input, { flex: 1, marginLeft: 6 }]}
//                   placeholder="Last Name"
//                   placeholderTextColor="#B0B0B0"
//                   value={form.lastName}
//                   onChangeText={(t) => setField('lastName', t)}
//                 />
//               </View>

//               <TextInput
//                 style={styles.input}
//                 placeholder="Email"
//                 placeholderTextColor="#B0B0B0"
//                 keyboardType="email-address"
//                 autoCapitalize="none"
//                 value={form.email}
//                 onChangeText={(t) => setField('email', t)}
//               />
//               <TextInput
//                 style={styles.input}
//                 placeholder="Phone Number"
//                 placeholderTextColor="#B0B0B0"
//                 keyboardType="phone-pad"
//                 value={form.phone}
//                 onChangeText={(t) => setField('phone', t)}
//               />
//               <TextInput
//                 style={styles.input}
//                 placeholder="Address"
//                 placeholderTextColor="#B0B0B0"
//                 value={form.address}
//                 onChangeText={(t) => setField('address', t)}
//               />

//               <TouchableOpacity
//                 style={styles.saveBtn}
//                 onPress={handleSave}
//                 disabled={saving}
//               >
//                 {saving ? (
//                   <ActivityIndicator color="#fff" />
//                 ) : (
//                   <Text style={styles.saveTxt}>SAVE</Text>
//                 )}
//               </TouchableOpacity>
//             </View>
//           </ScrollView>
//         </SafeAreaView>
//       </ImageBackground>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   bg: { flex: 1, width: '100%', height: '100%' },

//   // green strip behind the status indicators (to remove the gap)
//   statusOverlay: {
//     position: 'absolute',
//     top: 0, left: 0, right: 0,
//     backgroundColor: ACCENT,
//     zIndex: 1,
//   },

//   // Header (matches Home)
//   header: {
//     backgroundColor: ACCENT,
//     paddingHorizontal: 16,
//     paddingBottom: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   headerBtn: {
//     width: 42,
//     height: 42,
//     borderRadius: 21,
//     // transparent to avoid white/soft background on the icon
//     backgroundColor: 'transparent',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   headerBtnTxt: { color: '#eaf7de', fontSize: 20, fontWeight: '900' },
//   headerTitle: {
//     flex: 1,
//     textAlign: 'center',
//     color: '#eaf7de',
//     fontSize: 20,
//     fontWeight: '800',
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },
//   headerRightSpacer: { width: 42, height: 42 },

//   scrollContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 20,
//   },
//   card: {
//     width: '90%',
//     backgroundColor: '#1E2500',
//     borderRadius: 16,
//     padding: 20,
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.08)',
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowOffset: { width: 0, height: 5 },
//     shadowRadius: 10,
//     elevation: 6,
//   },
//   avatarContainer: { alignItems: 'center', marginBottom: 20 },
//   avatar: {
//     width: 92,
//     height: 92,
//     borderRadius: 46,
//     backgroundColor: '#ffffff',
//     marginBottom: 8,
//   },
//   avatarText: { color: '#eaf7de', fontSize: 14 },
//   inputRow: { flexDirection: 'row', marginBottom: 8 },
//   input: {
//     backgroundColor: '#ffffff',
//     borderRadius: 10,
//     height: 48,
//     paddingHorizontal: 12,
//     marginVertical: 6,
//     fontSize: 14,
//   },
//   saveBtn: {
//     backgroundColor: ACCENT,
//     borderRadius: 12,
//     paddingVertical: 12,
//     alignItems: 'center',
//     marginTop: 12,
//   },
//   saveTxt: { color: '#0b1d12', fontSize: 16, fontWeight: '900' },

//   loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'transparent' },
// });


// components/screens/ProfileScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ImageBackground,
  Image,
} from 'react-native';
import { auth, db } from '../../firebase';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';

const ACCENT = '#809C13';
const ITEM_OPTIONS = ['plastic', 'paper', 'glass', 'metal', 'e-waste', 'organic'];

export default function ProfileScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const uid = auth.currentUser?.uid;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [role, setRole] = useState('customer'); // default
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    photoURL: '',
    // center-specific fields
    centerName: '',
    centerPhone: '',
    centerDistrict: '',
    centerCity: '',
    centerAddress: '',
    centerWebsite: '',
    acceptedItems: [],
  });

  useEffect(() => {
    let mounted = true;

    const loadProfile = async () => {
      if (!uid) {
        Alert.alert('Error', 'No authenticated user found.');
        navigation.goBack();
        return;
      }

      try {
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) return;

        const userData = userSnap.data();
        if (!mounted) return;

        setRole(userData.role || 'customer');

        if (userData.role === 'center') {
          const centerRef = doc(db, 'recycleCenters', uid);
          const centerSnap = await getDoc(centerRef);
          if (centerSnap.exists()) {
            const c = centerSnap.data();
            setForm({
              centerName: c.name || '',
              email: c.email || '',
              centerPhone: c.contactNumber || '',
              centerDistrict: c.location?.district || '',
              centerCity: c.location?.city || '',
              centerAddress: c.address || '',
              centerWebsite: c.website || '',
              acceptedItems: c.acceptedItems || [],
              firstName: '', lastName: '', phone: '', address: '', photoURL: '',
            });
          }
        } else {
          setForm({
            firstName: userData.firstName || '',
            lastName: userData.lastName || '',
            email: userData.email || auth.currentUser.email || '',
            phone: userData.phone || '',
            address: userData.address || '',
            photoURL: userData.photoURL || '',
            centerName: '',
            centerPhone: '',
            centerDistrict: '',
            centerCity: '',
            centerAddress: '',
            centerWebsite: '',
            acceptedItems: [],
          });
        }
      } catch (e) {
        Alert.alert('Error', e.message || 'Could not load profile.');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadProfile();
    return () => { mounted = false; };
  }, [uid, navigation]);

  const setField = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const toggleItem = (item) => {
    setForm((s) => ({
      ...s,
      acceptedItems: s.acceptedItems.includes(item)
        ? s.acceptedItems.filter((x) => x !== item)
        : [...s.acceptedItems, item],
    }));
  };

  const handleSave = async () => {
    if (!uid) return;

    setSaving(true);
    try {
      if (role === 'center') {
        const centerRef = doc(db, 'recycleCenters', uid);
        await updateDoc(centerRef, {
          name: form.centerName,
          email: form.email,
          contactNumber: form.centerPhone,
          address: form.centerAddress,
          location: {
            district: form.centerDistrict,
            city: form.centerCity,
            districtNorm: form.centerDistrict.trim().toLowerCase(),
            cityNorm: form.centerCity.trim().toLowerCase(),
          },
          website: form.centerWebsite || '',
          acceptedItems: form.acceptedItems,
        });

        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, { email: form.email });
        Alert.alert('Saved', 'Center profile updated successfully.');
      } else {
        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          address: form.address,
          photoURL: form.photoURL || '',
        });

        await updateProfile(auth.currentUser, {
          displayName: `${form.firstName} ${form.lastName}`.trim(),
          photoURL: form.photoURL || null,
        });

        Alert.alert('Saved', 'Profile updated successfully.');
      }
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e.message || 'Could not save profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={ACCENT} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ImageBackground
        source={require('../../assets/background_final.png')}
        style={styles.bg}
        resizeMode="cover"
      >
        <View style={[styles.statusOverlay, { height: insets.top }]} />

        <SafeAreaView style={{ flex: 1 }}>
          <StatusBar barStyle="light-content" backgroundColor={ACCENT} />

          <View style={styles.header}>
            <TouchableOpacity
              style={styles.headerBtn}
              onPress={() => navigation.goBack()}
              hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}
            >
              <Text style={styles.headerBtnTxt}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Edit Profile</Text>
            <View style={styles.headerRightSpacer} />
          </View>

          <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={styles.card}>
              {role === 'customer' ? (
                <>
                  <View style={styles.avatarContainer}>
                    <Image
                      source={
                        form.photoURL
                          ? { uri: form.photoURL }
                          : require('../../assets/user_avatar.png')
                      }
                      style={styles.avatar}
                    />
                    {/* <Text style={styles.avatarText}>Profile Picture</Text> */}
                  </View>
                  <View style={styles.inputRow}>
                    <TextInput
                      style={[styles.input, { flex: 1, marginRight: 6 }]}
                      placeholder="First Name"
                      placeholderTextColor="#B0B0B0"
                      value={form.firstName}
                      onChangeText={(t) => setField('firstName', t)}
                    />
                    <TextInput
                      style={[styles.input, { flex: 1, marginLeft: 6 }]}
                      placeholder="Last Name"
                      placeholderTextColor="#B0B0B0"
                      value={form.lastName}
                      onChangeText={(t) => setField('lastName', t)}
                    />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#B0B0B0"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={form.email}
                    onChangeText={(t) => setField('email', t)}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Phone Number"
                    placeholderTextColor="#B0B0B0"
                    keyboardType="phone-pad"
                    value={form.phone}
                    onChangeText={(t) => setField('phone', t)}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Address"
                    placeholderTextColor="#B0B0B0"
                    value={form.address}
                    onChangeText={(t) => setField('address', t)}
                  />
                </>
              ) : (
                <>
                  <TextInput
                    style={styles.input}
                    placeholder="Center Name"
                    placeholderTextColor="#B0B0B0"
                    value={form.centerName}
                    onChangeText={(t) => setField('centerName', t)}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#B0B0B0"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={form.email}
                    onChangeText={(t) => setField('email', t)}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Phone (+94 …)"
                    placeholderTextColor="#B0B0B0"
                    keyboardType="phone-pad"
                    value={form.centerPhone}
                    onChangeText={(t) => setField('centerPhone', t)}
                  />
                  <View style={{ flexDirection: 'row', gap: 10 }}>
                    <TextInput
                      style={[styles.input, { flex: 1 }]}
                      placeholder="District"
                      placeholderTextColor="#B0B0B0"
                      value={form.centerDistrict}
                      onChangeText={(t) => setField('centerDistrict', t)}
                    />
                    <TextInput
                      style={[styles.input, { flex: 1 }]}
                      placeholder="City"
                      placeholderTextColor="#B0B0B0"
                      value={form.centerCity}
                      onChangeText={(t) => setField('centerCity', t)}
                    />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="Address (optional)"
                    placeholderTextColor="#B0B0B0"
                    value={form.centerAddress}
                    onChangeText={(t) => setField('centerAddress', t)}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Website (optional)"
                    placeholderTextColor="#B0B0B0"
                    value={form.centerWebsite}
                    onChangeText={(t) => setField('centerWebsite', t)}
                  />
                  <Text style={styles.sectionLabel}>Accepted Items</Text>
                  <View style={styles.chipsRow}>
                    {ITEM_OPTIONS.map((item) => {
                      const active = form.acceptedItems.includes(item);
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

              <TouchableOpacity
                style={styles.saveBtn}
                onPress={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.saveTxt}>SAVE</Text>
                )}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </SafeAreaView>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, width: '100%', height: '100%' },
  statusOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    backgroundColor: ACCENT,
    zIndex: 1,
  },
  header: {
    backgroundColor: ACCENT,
    paddingHorizontal: 16,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBtnTxt: { color: '#eaf7de', fontSize: 20, fontWeight: '900' },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#eaf7de',
    fontSize: 20,
    fontWeight: '800',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  headerRightSpacer: { width: 42, height: 42 },
  scrollContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 20 },
  card: {
    width: '90%',
    backgroundColor: '#1E2500',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 6,
  },
  avatarContainer: { alignItems: 'center', marginBottom: 20 },
  avatar: { width: 92, height: 92, borderRadius: 46, backgroundColor: '#ffffff', marginBottom: 8 },
  avatarText: { color: '#eaf7de', fontSize: 14 },
  inputRow: { flexDirection: 'row', marginBottom: 8 },
  input: { backgroundColor: '#ffffff', borderRadius: 10, height: 48, paddingHorizontal: 12, marginVertical: 6, fontSize: 14 },
  saveBtn: { backgroundColor: ACCENT, borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 12 },
  saveTxt: { color: '#0b1d12', fontSize: 16, fontWeight: '900' },
  sectionLabel: { color: '#eaf7de', fontWeight: '800', marginTop: 16, marginBottom: 8 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.06)' },
  chipActive: { backgroundColor: '#1E2500', borderColor: ACCENT, borderWidth: 1 },
  chipTxt: { color: '#B0B0B0', fontWeight: '700' },
  chipTxtActive: { color: '#eaf7de' },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'transparent' },
});
