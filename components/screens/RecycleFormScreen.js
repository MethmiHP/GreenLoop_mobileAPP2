// import React, { useMemo, useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   StatusBar,
//   ScrollView,
//   TouchableOpacity,
//   TextInput,
//   KeyboardAvoidingView,
//   Platform,
//   Modal,
//   FlatList,
//   Alert,
//   ImageBackground,
// } from 'react-native';
// import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

// import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
// import { auth, db } from '../../firebase';

// const { width, height } = Dimensions.get('window');

// const DISTRICTS_LK = [
//   'Colombo','Gampaha','Kalutara',
//   'Kandy','Matale','Nuwara Eliya',
//   'Galle','Matara','Hambantota',
//   'Jaffna','Kilinochchi','Mannar','Vavuniya','Mullaitivu',
//   'Batticaloa','Ampara','Trincomalee',
//   'Kurunegala','Puttalam',
//   'Anuradhapura','Polonnaruwa',
//   'Badulla','Monaragala',
//   'Ratnapura','Kegalle',
// ];

// const CATEGORY_META = [
//   { key: 'metal',     label: 'Metal',     emoji: '🛠️' },
//   { key: 'plastic',   label: 'Plastic',   emoji: '🧴' },
//   { key: 'polythene', label: 'Polythene', emoji: '🛍️' },
//   { key: 'eWaste',    label: 'E-waste',   emoji: '💻' },
//   { key: 'clothes',   label: 'Clothes',   emoji: '👕' },
//   { key: 'paper',     label: 'Paper',     emoji: '📄' },
//   { key: 'regiform',  label: 'Regiform',  emoji: '📦' },
// ];

// const GREEN_BG = '#10270a';
// const GREEN_CARD = '#172f10';
// const GREEN_ACCENT = '#87a60d';
// const SOFT = 'rgba(255,255,255,0.08)';
// const TEXT = '#e6f3d6';
// const SUB = '#cbd5e1';

// export default function RecycleFormScreen({ navigation }) {
//   const insets = useSafeAreaInsets();

//   // quantities in kg
//   const [weights, setWeights] = useState({
//     metal: 0, plastic: 0, polythene: 0, eWaste: 0, clothes: 0, paper: 0, regiform: 0,
//   });

//   const [district, setDistrict] = useState('');
//   const [city, setCity] = useState('');
//   const [districtOpen, setDistrictOpen] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [flash, setFlash] = useState(null);

//   useEffect(() => {
//     if (!flash) return;
//     const t = setTimeout(() => setFlash(null), 10000);
//     return () => clearTimeout(t);
//   }, [flash]);

//   const selectedCount = useMemo(
//     () => Object.values(weights).filter(n => Number(n) > 0).length,
//     [weights]
//   );

//   const step = 0.1;

//   const setWeight = (key, value) => {
//     let v = String(value).replace(',', '.');
//     if (v === '') {
//       setWeights(prev => ({ ...prev, [key]: '' }));
//       return;
//     }
//     const n = Math.max(0, Math.min(999, parseFloat(v)));
//     setWeights(prev => ({ ...prev, [key]: isNaN(n) ? 0 : parseFloat(n.toFixed(1)) }));
//   };

//   const nudge = (key, delta) => {
//     const current = parseFloat(weights[key] || 0);
//     const next = Math.max(0, parseFloat((current + delta).toFixed(1)));
//     setWeights(prev => ({ ...prev, [key]: next }));
//   };

//   // simple client-side points formula (move to Cloud Function later)
//   // 1 kg = 1 point
//   const computePoints = (obj) =>
//     Object.values(obj).reduce((sum, v) => sum + (Number(v) || 0), 0);

//   // ---- YOUR ORIGINAL SUBMIT LOGIC (unchanged) ----
//   const handleSubmit = async () => {
//     // build items map with only > 0 values (normalize eWaste -> ewaste for storage)
//     const items = {};
//     const keyMap = { eWaste: 'ewaste' };
//     CATEGORY_META.forEach(({ key }) => {
//       const v = Number(weights[key]);
//       if (v > 0) items[keyMap[key] || key] = v;
//     });

//     if (Object.keys(items).length === 0) {
//       Alert.alert('Add items', 'Please enter at least one category with a weight (kg).');
//       return;
//     }
//     if (!district) {
//       Alert.alert('District required', 'Please select your district.');
//       return;
//     }
//     if (!city.trim()) {
//       Alert.alert('City required', 'Please enter your city.');
//       return;
//     }

//     const totalKg = parseFloat(computePoints(items).toFixed(1));
//     const pointsEarned = totalKg;

//     const formDoc = {
//       uid: auth.currentUser?.uid || 'unknown',
//       categories: items,
//       district,
//       city: city.trim(),
//       totalKg,
//       pointsEarned,
//       pointsAwarded: false,
//       status: 'pending',
//       notes: '',
//       createdAt: serverTimestamp(),
//       updatedAt: serverTimestamp(),
//     };

//     try {
//       setSaving(true);
//       const ref = await addDoc(collection(db, 'recycleForms'), formDoc);

//       // Navigate (replace) to the submission summary screen and show a banner there
//       navigation.replace('SubmissionSummaryScreen', {
//         formId: ref.id,
//         ...formDoc,
//         flash: {
//           title: 'Form submitted successfully',
//           message: `Total ${totalKg} kg • ${district}, ${formDoc.city}`,
//           type: 'success',
//         },
//       });
//     } catch (e) {
//       Alert.alert('Submit failed', e.message);
//     } finally {
//       setSaving(false);
//     }
//   };
//   // -----------------------------------------------

//   const BOX_W = (width - 16 * 2 - 12) / 2; // two columns inside the card

//   return (
//     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
//       <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

//       <ImageBackground
//         source={require('../../assets/background.png')}
//         resizeMode="cover"
//         style={styles.bg}
//         imageStyle={styles.bgImg}
//       >
//         {flash && (
//           <View style={styles.flashWrap}>
//             <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
//             <View style={{ flex: 1 }}>
//               <Text style={styles.flashTitle}>{flash.title}</Text>
//               {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
//             </View>
//             <TouchableOpacity onPress={() => setFlash(null)}>
//               <Text style={styles.flashClose}>✕</Text>
//             </TouchableOpacity>
//           </View>
//         )}
//         {/* Notch-safe header */}
//         <View style={[styles.headerRow, { paddingTop: insets.top + 2 }]}>
//           <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
//             <Text style={styles.headerBtnText}>‹</Text>
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Recycle Form</Text>
//           <View style={{ width: 40 }} />
//         </View>

//         <KeyboardAvoidingView
//           behavior={Platform.select({ ios: 'padding', android: undefined })}
//           style={{ flex: 1 }}
//           keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top + 64 : 0}
//         >
//           <ScrollView
//             contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
//             showsVerticalScrollIndicator={false}
//           >
//             <View style={styles.card}>
//               {/* Grid of categories (2 columns, all 7 items) */}
//               <View style={styles.gridWrap}>
//                 {CATEGORY_META.map(({ key, label, emoji }) => {
//                   const value = weights[key];
//                   const active = Number(value) > 0;
//                   return (
//                     <View
//                       key={key}
//                       style={[
//                         styles.catBox,
//                         { width: BOX_W },
//                         active && { borderColor: GREEN_ACCENT },
//                       ]}
//                     >
//                       <Text style={styles.catEmoji}>{emoji}</Text>
//                       <Text style={styles.catLabel}>{label}</Text>

//                       <View style={styles.qtyRow}>
//                         <TouchableOpacity style={styles.stepBtn} onPress={() => nudge(key, -step)}>
//                           <Text style={styles.stepTxt}>−</Text>
//                         </TouchableOpacity>

//                         <TextInput
//                           value={String(value)}
//                           onChangeText={(t) => setWeight(key, t)}
//                           keyboardType="decimal-pad"
//                           placeholder="0.0"
//                           placeholderTextColor="#94a3b8"
//                           style={styles.qtyInput}
//                         />

//                         <TouchableOpacity style={styles.stepBtn} onPress={() => nudge(key, step)}>
//                           <Text style={styles.stepTxt}>+</Text>
//                         </TouchableOpacity>
//                       </View>

//                       <Text style={styles.kg}>kg</Text>
//                     </View>
//                   );
//                 })}
//               </View>

//               {/* District */}
//               <Text style={styles.fieldLabel}>District</Text>
//               <TouchableOpacity
//                 onPress={() => setDistrictOpen(true)}
//                 activeOpacity={0.9}
//                 style={styles.dropdown}
//               >
//                 <Text style={[styles.dropdownText, !district && { color: '#9CA3AF' }]}>
//                   {district || 'Select district'}
//                 </Text>
//                 <Text style={styles.dropdownCaret}>▾</Text>
//               </TouchableOpacity>

//               {/* City */}
//               <Text style={[styles.fieldLabel, { marginTop: 12 }]}>City</Text>
//               <TextInput
//                 placeholder="City"
//                 placeholderTextColor="#9CA3AF"
//                 value={city}
//                 onChangeText={setCity}
//                 style={styles.input}
//               />

//               {/* Submit */}
//               <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={saving}>
//                 <Text style={styles.submitTxt}>
//                   {saving ? 'SAVING…' : selectedCount > 0 ? `SUBMIT (${selectedCount})` : 'SUBMIT'}
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </ScrollView>
//         </KeyboardAvoidingView>

//         {/* District modal */}
//         <Modal visible={districtOpen} animationType="slide" transparent>
//           <View style={styles.modalBackdrop}>
//             <View style={styles.modalSheet}>
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalTitle}>Select District</Text>
//                 <TouchableOpacity onPress={() => setDistrictOpen(false)}>
//                   <Text style={styles.modalClose}>Close</Text>
//                 </TouchableOpacity>
//               </View>

//               <FlatList
//                 data={DISTRICTS_LK}
//                 keyExtractor={(item) => item}
//                 renderItem={({ item }) => (
//                   <TouchableOpacity
//                     style={styles.modalItem}
//                     onPress={() => {
//                       setDistrict(item);
//                       setDistrictOpen(false);
//                     }}
//                   >
//                     <Text style={styles.modalItemTxt}>{item}</Text>
//                     {district === item ? <Text style={styles.modalTick}>✓</Text> : null}
//                   </TouchableOpacity>
//                 )}
//                 ItemSeparatorComponent={() => (
//                   <View style={{ height: 1, backgroundColor: '#e5e7eb' }} />
//                 )}
//               />
//             </View>
//           </View>
//         </Modal>
//       </ImageBackground>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeRoot: { flex: 1, backgroundColor: GREEN_BG },
//   bg: { flex: 1 },
//   bgImg: { opacity: 0.35 },

//   headerRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 12,
//     paddingBottom: 8,
//   },
//   headerBtn: {
//     width: 40, height: 40, borderRadius: 20,
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     alignItems: 'center', justifyContent: 'center',
//   },
//   headerBtnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
//   headerTitle: {
//     flex: 1, textAlign: 'center', color: TEXT,
//     fontSize: 22, fontWeight: '800',
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },

//   card: {
//     marginHorizontal: 16,
//     marginTop: 8,
//     padding: 16,
//     borderRadius: 18,
//     backgroundColor: GREEN_CARD,
//     borderWidth: 1,
//     borderColor: SOFT,
//     shadowColor: '#000',
//     shadowOpacity: 0.2,
//     shadowRadius: 12,
//     shadowOffset: { width: 0, height: 8 },
//     elevation: 8,
//   },

//   gridWrap: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     gap: 12,
//   },
//   catBox: {
//     backgroundColor: '#0f2010',
//     borderRadius: 16,
//     paddingVertical: 14,
//     paddingHorizontal: 12,
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.06)',
//     marginBottom: 12,
//     alignItems: 'center',
//   },
//   catEmoji: { fontSize: 28, textAlign: 'center', marginBottom: 8 },
//   catLabel: { color: '#e2e8f0', fontWeight: '700', textAlign: 'center', marginBottom: 10 },

//   qtyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
//   stepBtn: {
//     width: 36, height: 36, borderRadius: 10,
//     alignItems: 'center', justifyContent: 'center',
//     backgroundColor: 'rgba(255,255,255,0.08)',
//   },
//   stepTxt: { color: '#e2e8f0', fontSize: 18, fontWeight: '900' },
//   qtyInput: {
//     width: 84, height: 36, borderRadius: 10,
//     backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2e8f0',
//     textAlign: 'center', paddingHorizontal: 8, marginHorizontal: 8,
//   },
//   kg: { color: '#9fb180', fontSize: 12, textAlign: 'center', marginTop: 6 },

//   fieldLabel: { color: SUB, marginTop: 8, marginBottom: 8, fontWeight: '700' },
//   dropdown: {
//     height: 48, borderRadius: 12, paddingHorizontal: 14,
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
//   },
//   dropdownText: { color: '#e2e8f0', fontSize: 16 },
//   dropdownCaret: { color: '#e2e8f0', fontSize: 16 },

//   input: {
//     height: 48, borderRadius: 12, paddingHorizontal: 14,
//     backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2e8f0', fontSize: 16,
//   },

//   submitBtn: {
//     marginTop: 18, height: 52, borderRadius: 14,
//     backgroundColor: GREEN_ACCENT, alignItems: 'center', justifyContent: 'center',
//     shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 6 },
//     elevation: 6,
//   },
//   submitTxt: { color: '#10270a', fontWeight: '900', letterSpacing: 0.8 },

//   // district modal
//   modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
//   modalSheet: {
//     maxHeight: height * 0.65, backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20,
//     overflow: 'hidden',
//   },
//   modalHeader: {
//     paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row',
//     alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f3f4f6',
//   },
//   modalTitle: { fontSize: 16, fontWeight: '800', color: '#111827' },
//   modalClose: { color: '#2563EB', fontWeight: '700' },
//   modalItem: { paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
//   modalItemTxt: { fontSize: 16, color: '#111827' },
//   modalTick: { color: '#16a34a', fontSize: 18, fontWeight: '900' },

//   // flash styles (top popup)
//   flashWrap: {
//     position: 'absolute', top: 8, left: 12, right: 12,
//     padding: 12, borderRadius: 14, backgroundColor: '#113018',
//     borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
//     flexDirection: 'row', alignItems: 'center', zIndex: 10,
//   },
//   flashBadge: {
//     width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.08)',
//     alignItems: 'center', justifyContent: 'center', marginRight: 10,
//   },
//   flashTitle: { color: '#eaf7de', fontWeight: '900' },
//   flashMsg: { color: '#cfe6b2', marginTop: 2 },
//   flashClose: { color: '#cfe6b2', fontWeight: '900', fontSize: 16, paddingHorizontal: 6 },
// });






// import React, { useMemo, useState, useEffect } from 'react';
// import {
//   View, Text, StyleSheet, Dimensions, StatusBar, ScrollView,
//   TouchableOpacity, TextInput, KeyboardAvoidingView, Platform,
//   Modal, FlatList, Alert, ImageBackground,
// } from 'react-native';
// import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
// import { auth, db } from '../../firebase';

// const { width, height } = Dimensions.get('window');

// const DISTRICTS_LK = [
//   'Colombo','Gampaha','Kalutara','Kandy','Matale','Nuwara Eliya',
//   'Galle','Matara','Hambantota','Jaffna','Kilinochchi','Mannar','Vavuniya','Mullaitivu',
//   'Batticaloa','Ampara','Trincomalee','Kurunegala','Puttalam',
//   'Anuradhapura','Polonnaruwa','Badulla','Monaragala','Ratnapura','Kegalle',
// ];

// const CATEGORY_META = [
//   { key: 'metal', label: 'Metal', emoji: '🛠️' },
//   { key: 'plastic', label: 'Plastic', emoji: '🧴' },
//   { key: 'polythene', label: 'Polythene', emoji: '🛍️' },
//   { key: 'eWaste', label: 'E-waste', emoji: '💻' },
//   { key: 'clothes', label: 'Clothes', emoji: '👕' },
//   { key: 'paper', label: 'Paper', emoji: '📄' },
//   { key: 'regiform', label: 'Regiform', emoji: '📦' },
// ];

// const GREEN_BG = '#10270a';
// const GREEN_CARD = '#172f10';
// const GREEN_ACCENT = '#87a60d';
// const SOFT = 'rgba(255,255,255,0.08)';
// const TEXT = '#e6f3d6';
// const SUB = '#cbd5e1';

// // New helper function to submit recycle forms
// async function submitRecycleForm(uid, formData) {
//   await addDoc(collection(db, "recycleForms"), {
//     ...formData,
//     uid,
//     totalKg: formData.totalKg,
//     pointsAwarded: false,
//     createdAt: serverTimestamp(),
//     updatedAt: serverTimestamp()
//   });
// }

// export default function RecycleFormScreen({ navigation }) {
//   const insets = useSafeAreaInsets();

//   const [weights, setWeights] = useState({
//     metal: 0, plastic: 0, polythene: 0,
//     eWaste: 0, clothes: 0, paper: 0, regiform: 0,
//   });

//   const [district, setDistrict] = useState('');
//   const [city, setCity] = useState('');
//   const [districtOpen, setDistrictOpen] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [flash, setFlash] = useState(null);

//   useEffect(() => {
//     if (!flash) return;
//     const t = setTimeout(() => setFlash(null), 10000);
//     return () => clearTimeout(t);
//   }, [flash]);

//   const selectedCount = useMemo(
//     () => Object.values(weights).filter(n => Number(n) > 0).length,
//     [weights]
//   );

//   const step = 0.1;

//   const setWeight = (key, value) => {
//     let v = String(value).replace(',', '.');
//     if (v === '') {
//       setWeights(prev => ({ ...prev, [key]: '' }));
//       return;
//     }
//     const n = Math.max(0, Math.min(999, parseFloat(v)));
//     setWeights(prev => ({ ...prev, [key]: isNaN(n) ? 0 : parseFloat(n.toFixed(1)) }));
//   };

//   const nudge = (key, delta) => {
//     const current = parseFloat(weights[key] || 0);
//     const next = Math.max(0, parseFloat((current + delta).toFixed(1)));
//     setWeights(prev => ({ ...prev, [key]: next }));
//   };

//   const computePoints = (obj) =>
//     Object.values(obj).reduce((sum, v) => sum + (Number(v) || 0), 0);

//   const handleSubmit = async () => {
//     const items = {};
//     const keyMap = { eWaste: 'ewaste' };
//     CATEGORY_META.forEach(({ key }) => {
//       const v = Number(weights[key]);
//       if (v > 0) items[keyMap[key] || key] = v;
//     });

//     if (Object.keys(items).length === 0) {
//       Alert.alert('Add items', 'Please enter at least one category with a weight (kg).');
//       return;
//     }
//     if (!district) {
//       Alert.alert('District required', 'Please select your district.');
//       return;
//     }
//     if (!city.trim()) {
//       Alert.alert('City required', 'Please enter your city.');
//       return;
//     }

//     const totalKg = parseFloat(computePoints(items).toFixed(1));
//     const pointsEarned = totalKg;

//     const formDoc = {
//       categories: items,
//       district,
//       city: city.trim(),
//       totalKg,
//       pointsEarned,
//       status: 'pending',
//       notes: '',
//     };

//     try {
//       setSaving(true);
//       await submitRecycleForm(auth.currentUser.uid, formDoc);

//       navigation.replace('SubmissionSummaryScreen', {
//         formId: '', // no direct ID, optional
//         ...formDoc,
//         flash: {
//           title: 'Form submitted successfully',
//           message: `Total ${totalKg} kg • ${district}, ${formDoc.city}`,
//           type: 'success',
//         },
//       });
//     } catch (e) {
//       Alert.alert('Submit failed', e.message);
//     } finally {
//       setSaving(false);
//     }
//   };

//   const BOX_W = (width - 16 * 2 - 12) / 2;

//   return (
//     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
//       <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

//       <ImageBackground
//         source={require('../../assets/background.png')}
//         resizeMode="cover"
//         style={styles.bg}
//         imageStyle={styles.bgImg}
//       >
//         {flash && (
//           <View style={styles.flashWrap}>
//             <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
//             <View style={{ flex: 1 }}>
//               <Text style={styles.flashTitle}>{flash.title}</Text>
//               {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
//             </View>
//             <TouchableOpacity onPress={() => setFlash(null)}>
//               <Text style={styles.flashClose}>✕</Text>
//             </TouchableOpacity>
//           </View>
//         )}

//         <View style={[styles.headerRow, { paddingTop: insets.top + 2 }]}>
//           <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
//             <Text style={styles.headerBtnText}>‹</Text>
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Recycle Form</Text>
//           <View style={{ width: 40 }} />
//         </View>

//         <KeyboardAvoidingView
//           behavior={Platform.select({ ios: 'padding', android: undefined })}
//           style={{ flex: 1 }}
//           keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top + 64 : 0}
//         >
//           <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }} showsVerticalScrollIndicator={false}>
//             <View style={styles.card}>
//               <View style={styles.gridWrap}>
//                 {CATEGORY_META.map(({ key, label, emoji }) => {
//                   const value = weights[key];
//                   const active = Number(value) > 0;
//                   return (
//                     <View
//                       key={key}
//                       style={[styles.catBox, { width: BOX_W }, active && { borderColor: GREEN_ACCENT }]}
//                     >
//                       <Text style={styles.catEmoji}>{emoji}</Text>
//                       <Text style={styles.catLabel}>{label}</Text>

//                       <View style={styles.qtyRow}>
//                         <TouchableOpacity style={styles.stepBtn} onPress={() => nudge(key, -step)}>
//                           <Text style={styles.stepTxt}>−</Text>
//                         </TouchableOpacity>

//                         <TextInput
//                           value={String(value)}
//                           onChangeText={(t) => setWeight(key, t)}
//                           keyboardType="decimal-pad"
//                           placeholder="0.0"
//                           placeholderTextColor="#94a3b8"
//                           style={styles.qtyInput}
//                         />

//                         <TouchableOpacity style={styles.stepBtn} onPress={() => nudge(key, step)}>
//                           <Text style={styles.stepTxt}>+</Text>
//                         </TouchableOpacity>
//                       </View>

//                       <Text style={styles.kg}>kg</Text>
//                     </View>
//                   );
//                 })}
//               </View>

//               <Text style={styles.fieldLabel}>District</Text>
//               <TouchableOpacity onPress={() => setDistrictOpen(true)} activeOpacity={0.9} style={styles.dropdown}>
//                 <Text style={[styles.dropdownText, !district && { color: '#9CA3AF' }]}>
//                   {district || 'Select district'}
//                 </Text>
//                 <Text style={styles.dropdownCaret}>▾</Text>
//               </TouchableOpacity>

//               <Text style={[styles.fieldLabel, { marginTop: 12 }]}>City</Text>
//               <TextInput
//                 placeholder="City"
//                 placeholderTextColor="#9CA3AF"
//                 value={city}
//                 onChangeText={setCity}
//                 style={styles.input}
//               />

//               <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={saving}>
//                 <Text style={styles.submitTxt}>
//                   {saving ? 'SAVING…' : selectedCount > 0 ? `SUBMIT (${selectedCount})` : 'SUBMIT'}
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </ScrollView>
//         </KeyboardAvoidingView>

//         <Modal visible={districtOpen} animationType="slide" transparent>
//           <View style={styles.modalBackdrop}>
//             <View style={styles.modalSheet}>
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalTitle}>Select District</Text>
//                 <TouchableOpacity onPress={() => setDistrictOpen(false)}>
//                   <Text style={styles.modalClose}>Close</Text>
//                 </TouchableOpacity>
//               </View>

//               <FlatList
//                 data={DISTRICTS_LK}
//                 keyExtractor={(item) => item}
//                 renderItem={({ item }) => (
//                   <TouchableOpacity
//                     style={styles.modalItem}
//                     onPress={() => {
//                       setDistrict(item);
//                       setDistrictOpen(false);
//                     }}
//                   >
//                     <Text style={styles.modalItemTxt}>{item}</Text>
//                     {district === item ? <Text style={styles.modalTick}>✓</Text> : null}
//                   </TouchableOpacity>
//                 )}
//                 ItemSeparatorComponent={() => (<View style={{ height: 1, backgroundColor: '#e5e7eb' }} />)}
//               />
//             </View>
//           </View>
//         </Modal>
//       </ImageBackground>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeRoot: { flex: 1, backgroundColor: GREEN_BG },
//   bg: { flex: 1 },
//   bgImg: { opacity: 0.35 },
//   headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingBottom: 8 },
//   headerBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' },
//   headerBtnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
//   headerTitle: { flex: 1, textAlign: 'center', color: TEXT, fontSize: 22, fontWeight: '800', fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }) },
//   card: { marginHorizontal: 16, marginTop: 8, padding: 16, borderRadius: 18, backgroundColor: GREEN_CARD, borderWidth: 1, borderColor: SOFT, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 12, shadowOffset: { width: 0, height: 8 }, elevation: 8 },
//   gridWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
//   catBox: { backgroundColor: '#0f2010', borderRadius: 16, paddingVertical: 14, paddingHorizontal: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)', marginBottom: 12, alignItems: 'center' },
//   catEmoji: { fontSize: 28, textAlign: 'center', marginBottom: 8 },
//   catLabel: { color: '#e2e8f0', fontWeight: '700', textAlign: 'center', marginBottom: 10 },
//   qtyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
//   stepBtn: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.08)' },
//   stepTxt: { color: '#e2e8f0', fontSize: 18, fontWeight: '900' },
//   qtyInput: { width: 84, height: 36, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2e8f0', textAlign: 'center', paddingHorizontal: 8, marginHorizontal: 8 },
//   kg: { color: '#9fb180', fontSize: 12, textAlign: 'center', marginTop: 6 },
//   fieldLabel: { color: SUB, marginTop: 8, marginBottom: 8, fontWeight: '700' },
//   dropdown: { height: 48, borderRadius: 12, paddingHorizontal: 14, backgroundColor: 'rgba(255,255,255,0.08)', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
//   dropdownText: { color: '#e2e8f0', fontSize: 16 },
//   dropdownCaret: { color: '#e2e8f0', fontSize: 16 },
//   input: { height: 48, borderRadius: 12, paddingHorizontal: 14, backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2e8f0', fontSize: 16 },
//   submitBtn: { marginTop: 18, height: 52, borderRadius: 14, backgroundColor: GREEN_ACCENT, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 6 }, elevation: 6 },
//   submitTxt: { color: '#10270a', fontWeight: '900', letterSpacing: 0.8 },
//   modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
//   modalSheet: { maxHeight: height * 0.65, backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, overflow: 'hidden' },
//   modalHeader: { paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f3f4f6' },
//   modalTitle: { fontSize: 16, fontWeight: '800', color: '#111827' },
//   modalClose: { color: '#2563EB', fontWeight: '700' },
//   modalItem: { paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
//   modalItemTxt: { fontSize: 16, color: '#111827' },
//   modalTick: { color: '#16a34a', fontSize: 18, fontWeight: '900' },
//   flashWrap: { position: 'absolute', top: 8, left: 12, right: 12, padding: 12, borderRadius: 14, backgroundColor: '#113018', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', flexDirection: 'row', alignItems: 'center', zIndex: 10 },
//   flashBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
//   flashTitle: { color: '#eaf7de', fontWeight: '900' },
//   flashMsg: { color: '#cfe6b2', marginTop: 2 },
//   flashClose: { color: '#cfe6b2', fontWeight: '900', fontSize: 16, paddingHorizontal: 6 },
// });



// RecycleFormScreen.js
import React, { useMemo, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Modal,
  FlatList,
  Alert,
  ImageBackground,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { addDoc, collection, serverTimestamp, doc, updateDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../../firebase";

const { width, height } = Dimensions.get("window");

const DISTRICTS_LK = [
  "Colombo","Gampaha","Kalutara","Kandy","Matale","Nuwara Eliya",
  "Galle","Matara","Hambantota","Jaffna","Kilinochchi","Mannar","Vavuniya","Mullaitivu",
  "Batticaloa","Ampara","Trincomalee","Kurunegala","Puttalam",
  "Anuradhapura","Polonnaruwa","Badulla","Monaragala","Ratnapura","Kegalle",
];

const CATEGORY_META = [
  { key: "metal", label: "Metal", emoji: "🛠️" },
  { key: "plastic", label: "Plastic", emoji: "🧴" },
  { key: "polythene", label: "Polythene", emoji: "🛍️" },
  { key: "eWaste", label: "E-waste", emoji: "💻" },
  { key: "clothes", label: "Clothes", emoji: "👕" },
  { key: "paper", label: "Paper", emoji: "📄" },
  { key: "regiform", label: "Regiform", emoji: "📦" },
];

const GREEN_BG = "#10270a";
const GREEN_CARD = "#172f10";
const GREEN_ACCENT = "#87a60d";
const SOFT = "rgba(255,255,255,0.08)";
const TEXT = "#e6f3d6";
const SUB = "#cbd5e1";

async function submitRecycleForm(uid, formData) {
  await addDoc(collection(db, "recycleForms"), {
    ...formData,
    uid,
    totalKg: formData.totalKg,
    pointsAwarded: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}

// Badge level system
function getUserLevel(points) {
  if (points >= 100) return "Earth Champion";
  if (points >= 50) return "Eco Star";
  if (points >= 20) return "Eco Learner";
  return "Beginner Recycler";
}

export default function RecycleFormScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const [weights, setWeights] = useState({
    metal: 0, plastic: 0, polythene: 0,
    eWaste: 0, clothes: 0, paper: 0, regiform: 0,
  });

  const [district, setDistrict] = useState("");
  const [city, setCity] = useState("");
  const [districtOpen, setDistrictOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 10000);
    return () => clearTimeout(t);
  }, [flash]);

  const selectedCount = useMemo(
    () => Object.values(weights).filter(n => Number(n) > 0).length,
    [weights]
  );

  const step = 0.1;

  const setWeight = (key, value) => {
    let v = String(value).replace(",", ".");
    if (v === "") {
      setWeights(prev => ({ ...prev, [key]: "" }));
      return;
    }
    const n = Math.max(0, Math.min(999, parseFloat(v)));
    setWeights(prev => ({ ...prev, [key]: isNaN(n) ? 0 : parseFloat(n.toFixed(1)) }));
  };

  const nudge = (key, delta) => {
    const current = parseFloat(weights[key] || 0);
    const next = Math.max(0, parseFloat((current + delta).toFixed(1)));
    setWeights(prev => ({ ...prev, [key]: next }));
  };

  const computePoints = (obj) =>
    Object.values(obj).reduce((sum, v) => sum + (Number(v) || 0), 0);

  const handleSubmit = async () => {
    const items = {};
    const keyMap = { eWaste: "ewaste" };
    CATEGORY_META.forEach(({ key }) => {
      const v = Number(weights[key]);
      if (v > 0) items[keyMap[key] || key] = v;
    });

    if (Object.keys(items).length === 0) {
      Alert.alert("Add items", "Please enter at least one category with a weight (kg).");
      return;
    }
    if (!district) {
      Alert.alert("District required", "Please select your district.");
      return;
    }
    if (!city.trim()) {
      Alert.alert("City required", "Please enter your city.");
      return;
    }

    const totalKg = parseFloat(computePoints(items).toFixed(1));
    const pointsEarned = totalKg;

    const formDoc = {
      categories: items,
      district,
      city: city.trim(),
      totalKg,
      pointsEarned,
      status: "pending",
      notes: "",
    };

    try {
      setSaving(true);
      await submitRecycleForm(auth.currentUser.uid, formDoc);

      navigation.replace("SubmissionSummaryScreen", {
        formId: "",
        ...formDoc,
        flash: {
          title: "Form submitted successfully",
          message: `Total ${totalKg} kg • ${district}, ${formDoc.city}`,
          type: "success",
        },
      });
    } catch (e) {
      Alert.alert("Submit failed", e.message);
    } finally {
      setSaving(false);
    }
  };

  const BOX_W = (width - 16 * 2 - 12) / 2;

  return (
    <SafeAreaView edges={["bottom"]} style={styles.safeRoot}>
      <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

      {/* Background */}
      <ImageBackground
        source={require("../../assets/background.png")}
        resizeMode="cover"
        style={styles.bg}
        imageStyle={styles.bgImg}
      >
        {/* Flash Message */}
        {flash && (
          <View style={styles.flashWrap}>
            <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.flashTitle}>{flash.title}</Text>
              {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
            </View>
            <TouchableOpacity onPress={() => setFlash(null)}>
              <Text style={styles.flashClose}>✕</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Header */}
        <View style={[styles.headerRow, { paddingTop: insets.top + 2 }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
            <Text style={styles.headerBtnText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Recycle Form</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Form */}
        <KeyboardAvoidingView behavior={Platform.select({ ios: "padding", android: undefined })} style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }} showsVerticalScrollIndicator={false}>
            <View style={styles.card}>
              <View style={styles.gridWrap}>
                {CATEGORY_META.map(({ key, label, emoji }) => {
                  const value = weights[key];
                  const active = Number(value) > 0;
                  return (
                    <View key={key} style={[styles.catBox, { width: BOX_W }, active && { borderColor: GREEN_ACCENT }]}>
                      <Text style={styles.catEmoji}>{emoji}</Text>
                      <Text style={styles.catLabel}>{label}</Text>

                      <View style={styles.qtyRow}>
                        <TouchableOpacity style={styles.stepBtn} onPress={() => nudge(key, -step)}>
                          <Text style={styles.stepTxt}>−</Text>
                        </TouchableOpacity>

                        <TextInput
                          value={String(value)}
                          onChangeText={(t) => setWeight(key, t)}
                          keyboardType="decimal-pad"
                          placeholder="0.0"
                          placeholderTextColor="#94a3b8"
                          style={styles.qtyInput}
                        />

                        <TouchableOpacity style={styles.stepBtn} onPress={() => nudge(key, step)}>
                          <Text style={styles.stepTxt}>+</Text>
                        </TouchableOpacity>
                      </View>

                      <Text style={styles.kg}>kg</Text>
                    </View>
                  );
                })}
              </View>

              <Text style={styles.fieldLabel}>District</Text>
              <TouchableOpacity onPress={() => setDistrictOpen(true)} activeOpacity={0.9} style={styles.dropdown}>
                <Text style={[styles.dropdownText, !district && { color: "#9CA3AF" }]}>{district || "Select district"}</Text>
                <Text style={styles.dropdownCaret}>▾</Text>
              </TouchableOpacity>

              <Text style={[styles.fieldLabel, { marginTop: 12 }]}>City</Text>
              <TextInput placeholder="City" placeholderTextColor="#9CA3AF" value={city} onChangeText={setCity} style={styles.input} />

              <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={saving}>
                <Text style={styles.submitTxt}>{saving ? "SAVING…" : selectedCount > 0 ? `SUBMIT (${selectedCount})` : "SUBMIT"}</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* District Modal */}
        <Modal visible={districtOpen} animationType="slide" transparent>
          <View style={styles.modalBackdrop}>
            <View style={styles.modalSheet}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select District</Text>
                <TouchableOpacity onPress={() => setDistrictOpen(false)}>
                  <Text style={styles.modalClose}>Close</Text>
                </TouchableOpacity>
              </View>

              <FlatList
                data={DISTRICTS_LK}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.modalItem} onPress={() => { setDistrict(item); setDistrictOpen(false); }}>
                    <Text style={styles.modalItemTxt}>{item}</Text>
                    {district === item && <Text style={styles.modalTick}>✓</Text>}
                  </TouchableOpacity>
                )}
                ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: "#e5e7eb" }} />}
              />
            </View>
          </View>
        </Modal>
      </ImageBackground>
    </SafeAreaView>
  );
}

// styles omitted for brevity — keep as in your original


const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: GREEN_BG },
  bg: { flex: 1 },
  bgImg: { opacity: 0.35 },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  headerBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center', justifyContent: 'center',
  },
  headerBtnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  headerTitle: {
    flex: 1, textAlign: 'center', color: TEXT,
    fontSize: 22, fontWeight: '800',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },

  card: {
    marginHorizontal: 16,
    marginTop: 8,
    padding: 16,
    borderRadius: 18,
    backgroundColor: GREEN_CARD,
    borderWidth: 1,
    borderColor: SOFT,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  gridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  catBox: {
    backgroundColor: '#0f2010',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    marginBottom: 12,
    alignItems: 'center',
  },
  catEmoji: { fontSize: 28, textAlign: 'center', marginBottom: 8 },
  catLabel: { color: '#e2e8f0', fontWeight: '700', textAlign: 'center', marginBottom: 10 },

  qtyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stepBtn: {
    width: 36, height: 36, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  stepTxt: { color: '#e2e8f0', fontSize: 18, fontWeight: '900' },
  qtyInput: {
    width: 84, height: 36, borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2e8f0',
    textAlign: 'center', paddingHorizontal: 8, marginHorizontal: 8,
  },
  kg: { color: '#9fb180', fontSize: 12, textAlign: 'center', marginTop: 6 },

  fieldLabel: { color: SUB, marginTop: 8, marginBottom: 8, fontWeight: '700' },
  dropdown: {
    height: 48, borderRadius: 12, paddingHorizontal: 14,
    backgroundColor: 'rgba(255,255,255,0.08)',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  dropdownText: { color: '#e2e8f0', fontSize: 16 },
  dropdownCaret: { color: '#e2e8f0', fontSize: 16 },

  input: {
    height: 48, borderRadius: 12, paddingHorizontal: 14,
    backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2e8f0', fontSize: 16,
  },

  submitBtn: {
    marginTop: 18, height: 52, borderRadius: 14,
    backgroundColor: GREEN_ACCENT, alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  submitTxt: { color: '#10270a', fontWeight: '900', letterSpacing: 0.8 },

  // district modal
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalSheet: {
    maxHeight: height * 0.65, backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  modalHeader: {
    paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f3f4f6',
  },
  modalTitle: { fontSize: 16, fontWeight: '800', color: '#111827' },
  modalClose: { color: '#2563EB', fontWeight: '700' },
  modalItem: { paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  modalItemTxt: { fontSize: 16, color: '#111827' },
  modalTick: { color: '#16a34a', fontSize: 18, fontWeight: '900' },
});
