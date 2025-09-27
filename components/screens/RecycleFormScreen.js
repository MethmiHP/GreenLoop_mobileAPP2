// // // components/screens/RecycleFormScreen.js
// // import React, { useMemo, useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   Dimensions,
// //   StatusBar,
// //   ScrollView,
// //   TouchableOpacity,
// //   TextInput,
// //   KeyboardAvoidingView,
// //   Platform,
// //   Modal,
// //   FlatList,
// //   Alert,
// // } from 'react-native';

// // const { width, height } = Dimensions.get('window');

// // const DISTRICTS_LK = [
// //   'Colombo','Gampaha','Kalutara',
// //   'Kandy','Matale','Nuwara Eliya',
// //   'Galle','Matara','Hambantota',
// //   'Jaffna','Kilinochchi','Mannar','Vavuniya','Mullaitivu',
// //   'Batticaloa','Ampara','Trincomalee',
// //   'Kurunegala','Puttalam',
// //   'Anuradhapura','Polonnaruwa',
// //   'Badulla','Monaragala',
// //   'Ratnapura','Kegalle',
// // ];

// // const CATEGORY_META = [
// //   { key: 'metal',     label: 'Metal',     emoji: '🛠️' },
// //   { key: 'plastic',   label: 'Plastic',   emoji: '🧴' },
// //   { key: 'polythene', label: 'Polythene', emoji: '🛍️' },
// //   { key: 'eWaste',    label: 'E-waste',   emoji: '💻' },
// //   { key: 'clothes',   label: 'Clothes',   emoji: '👕' },
// //   { key: 'paper',     label: 'Paper',     emoji: '📄' },
// //   { key: 'regiform',  label: 'Regiform',  emoji: '📦' },
// // ];

// // export default function RecycleFormScreen({ navigation }) {
// //   const [weights, setWeights] = useState({
// //     metal: 0, plastic: 0, polythene: 0, eWaste: 0, clothes: 0, paper: 0, regiform: 0,
// //   });

// //   const [district, setDistrict] = useState('');
// //   const [city, setCity] = useState('');
// //   const [districtOpen, setDistrictOpen] = useState(false);

// //   const selectedCount = useMemo(
// //     () => Object.values(weights).filter(n => Number(n) > 0).length,
// //     [weights]
// //   );

// //   const step = 0.1;

// //   const setWeight = (key, value) => {
// //     let v = String(value).replace(',', '.');
// //     // allow empty, otherwise clamp to 0..999 with one decimal
// //     if (v === '') {
// //       setWeights(prev => ({ ...prev, [key]: '' }));
// //       return;
// //     }
// //     const n = Math.max(0, Math.min(999, parseFloat(v)));
// //     setWeights(prev => ({ ...prev, [key]: isNaN(n) ? 0 : parseFloat(n.toFixed(1)) }));
// //   };

// //   const nudge = (key, delta) => {
// //     const current = parseFloat(weights[key] || 0);
// //     const next = Math.max(0, parseFloat((current + delta).toFixed(1)));
// //     setWeights(prev => ({ ...prev, [key]: next }));
// //   };

// //   const computePoints = (w) => {
// //     // simple client-side formula; replace later with Cloud Function
// //     const factors = { metal: 2.0, plastic: 1.5, polythene: 1.3, eWaste: 3.0, clothes: 0.8, paper: 1.0, regiform: 1.2 };
// //     return Object.keys(w).reduce((sum, k) => sum + (Number(w[k]) || 0) * (factors[k] || 1), 0).toFixed(1);
// //   };

// //   const handleSubmit = () => {
// //     const items = {};
// //     CATEGORY_META.forEach(({ key }) => {
// //       const v = Number(weights[key]);
// //       if (v > 0) items[key] = v;
// //     });

// //     if (Object.keys(items).length === 0) {
// //       Alert.alert('Add items', 'Please enter at least one category with a weight (kg).');
// //       return;
// //     }
// //     if (!district) {
// //       Alert.alert('District required', 'Please select your district.');
// //       return;
// //     }
// //     if (!city.trim()) {
// //       Alert.alert('City required', 'Please enter your city.');
// //       return;
// //     }

// //     const payload = {
// //       items,
// //       district,
// //       city: city.trim(),
// //       points: Number(computePoints(items)),
// //     };

// //     // Navigate to your summary screen with the payload
// //     navigation.navigate('SubmissionSummaryScreen', payload);
// //   };

// //   return (
// //     <View style={styles.root}>
// //       <StatusBar barStyle="light-content" backgroundColor="#1f3d0c" />
// //       <View style={styles.headerRow}>
// //         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
// //           <Text style={styles.headerBtnText}>‹</Text>
// //         </TouchableOpacity>
// //         <Text style={styles.headerTitle}>Recycle Form</Text>
// //         <View style={styles.headerSpacer} />
// //       </View>

// //       <KeyboardAvoidingView
// //         behavior={Platform.select({ ios: 'padding', android: undefined })}
// //         style={{ flex: 1 }}
// //       >
// //         <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
// //           {/* Card */}
// //           <View style={styles.card}>
// //             {/* Categories row */}
// //             <ScrollView
// //               horizontal
// //               showsHorizontalScrollIndicator={false}
// //               contentContainerStyle={{ paddingHorizontal: 12 }}
// //             >
// //               {CATEGORY_META.map(({ key, label, emoji }) => {
// //                 const value = weights[key];
// //                 const active = Number(value) > 0;
// //                 return (
// //                   <View key={key} style={[styles.catCard, active && styles.catCardActive]}>
// //                     <Text style={styles.catEmoji}>{emoji}</Text>
// //                     <Text style={styles.catLabel}>{label}</Text>

// //                     <View style={styles.qtyRow}>
// //                       <TouchableOpacity style={styles.stepBtn} onPress={() => nudge(key, -step)}>
// //                         <Text style={styles.stepTxt}>−</Text>
// //                       </TouchableOpacity>

// //                       <TextInput
// //                         value={String(value)}
// //                         onChangeText={(t) => setWeight(key, t)}
// //                         keyboardType="decimal-pad"
// //                         placeholder="0.0"
// //                         placeholderTextColor="#94a3b8"
// //                         style={styles.qtyInput}
// //                       />

// //                       <TouchableOpacity style={styles.stepBtn} onPress={() => nudge(key, step)}>
// //                         <Text style={styles.stepTxt}>+</Text>
// //                       </TouchableOpacity>
// //                     </View>

// //                     <Text style={styles.kg}>kg</Text>
// //                   </View>
// //                 );
// //               })}
// //             </ScrollView>

// //             {/* District dropdown */}
// //             <Text style={styles.fieldLabel}>District</Text>
// //             <TouchableOpacity
// //               onPress={() => setDistrictOpen(true)}
// //               activeOpacity={0.9}
// //               style={styles.dropdown}
// //             >
// //               <Text style={[styles.dropdownText, !district && { color: '#9CA3AF' }]}>
// //                 {district || 'Select district'}
// //               </Text>
// //               <Text style={styles.dropdownCaret}>▾</Text>
// //             </TouchableOpacity>

// //             {/* City */}
// //             <Text style={styles.fieldLabel}>City</Text>
// //             <TextInput
// //               placeholder="City"
// //               placeholderTextColor="#9CA3AF"
// //               value={city}
// //               onChangeText={setCity}
// //               style={styles.input}
// //             />

// //             {/* Submit */}
// //             <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
// //               <Text style={styles.submitTxt}>
// //                 {selectedCount > 0 ? `SUBMIT (${selectedCount})` : 'SUBMIT'}
// //               </Text>
// //             </TouchableOpacity>
// //           </View>
// //         </ScrollView>
// //       </KeyboardAvoidingView>

// //       {/* District modal */}
// //       <Modal visible={districtOpen} animationType="slide" transparent>
// //         <View style={styles.modalBackdrop}>
// //           <View style={styles.modalSheet}>
// //             <View style={styles.modalHeader}>
// //               <Text style={styles.modalTitle}>Select District</Text>
// //               <TouchableOpacity onPress={() => setDistrictOpen(false)}>
// //                 <Text style={styles.modalClose}>Close</Text>
// //               </TouchableOpacity>
// //             </View>

// //             <FlatList
// //               data={DISTRICTS_LK}
// //               keyExtractor={(item) => item}
// //               renderItem={({ item }) => (
// //                 <TouchableOpacity
// //                   style={styles.modalItem}
// //                   onPress={() => {
// //                     setDistrict(item);
// //                     setDistrictOpen(false);
// //                   }}
// //                 >
// //                   <Text style={styles.modalItemTxt}>{item}</Text>
// //                   {district === item ? <Text style={styles.modalTick}>✓</Text> : null}
// //                 </TouchableOpacity>
// //               )}
// //               ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#e5e7eb' }} />}
// //             />
// //           </View>
// //         </View>
// //       </Modal>
// //     </View>
// //   );
// // }

// // const GREEN_BG = '#10270a';
// // const GREEN_CARD = '#172f10';
// // const GREEN_ACCENT = '#87a60d';

// // const styles = StyleSheet.create({
// //   root: { flex: 1, backgroundColor: GREEN_BG },
// //   headerRow: {
// //     flexDirection: 'row', alignItems: 'center',
// //     paddingTop: 14, paddingHorizontal: 12, paddingBottom: 8,
// //   },
// //   headerBtn: {
// //     width: 40, height: 40, borderRadius: 20,
// //     backgroundColor: 'rgba(255,255,255,0.08)',
// //     alignItems: 'center', justifyContent: 'center',
// //   },
// //   headerBtnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
// //   headerTitle: { flex: 1, textAlign: 'center', color: '#e6f3d6', fontSize: 20, fontWeight: '800', fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }) },
// //   headerSpacer: { width: 40 },

// //   card: {
// //     margin: 16, padding: 16, borderRadius: 18,
// //     backgroundColor: GREEN_CARD,
// //     shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 10, shadowOffset: { width: 0, height: 6 }, elevation: 8,
// //   },

// //   catCard: {
// //     width: width * 0.42, marginRight: 12,
// //     backgroundColor: '#0f2010', borderRadius: 16, paddingVertical: 14, paddingHorizontal: 12,
// //     borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)',
// //   },
// //   catCardActive: { borderColor: GREEN_ACCENT },
// //   catEmoji: { fontSize: 28, textAlign: 'center', marginBottom: 8 },
// //   catLabel: { color: '#e2e8f0', fontWeight: '700', textAlign: 'center', marginBottom: 10 },
// //   qtyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
// //   stepBtn: {
// //     width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center',
// //     backgroundColor: 'rgba(255,255,255,0.08)',
// //   },
// //   stepTxt: { color: '#e2e8f0', fontSize: 18, fontWeight: '900' },
// //   qtyInput: {
// //     flex: 1, marginHorizontal: 8, height: 36, borderRadius: 10,
// //     backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2e8f0',
// //     textAlign: 'center', paddingHorizontal: 8,
// //   },
// //   kg: { color: '#9fb180', fontSize: 12, textAlign: 'center', marginTop: 6 },

// //   fieldLabel: { color: '#cbd5e1', marginTop: 18, marginBottom: 8, fontWeight: '700' },
// //   dropdown: {
// //     height: 48, borderRadius: 12, paddingHorizontal: 14,
// //     backgroundColor: 'rgba(255,255,255,0.08)',
// //     flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
// //   },
// //   dropdownText: { color: '#e2e8f0', fontSize: 16 },
// //   dropdownCaret: { color: '#e2e8f0', fontSize: 16 },

// //   input: {
// //     height: 48, borderRadius: 12, paddingHorizontal: 14,
// //     backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2e8f0', fontSize: 16,
// //   },

// //   submitBtn: {
// //     marginTop: 22, height: 52, borderRadius: 14,
// //     backgroundColor: GREEN_ACCENT, alignItems: 'center', justifyContent: 'center',
// //     shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 6 }, elevation: 6,
// //   },
// //   submitTxt: { color: '#10270a', fontWeight: '900', letterSpacing: 0.8 },

// //   // district modal
// //   modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
// //   modalSheet: {
// //     maxHeight: height * 0.65, backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20,
// //     overflow: 'hidden',
// //   },
// //   modalHeader: {
// //     paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row',
// //     alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f3f4f6',
// //   },
// //   modalTitle: { fontSize: 16, fontWeight: '800', color: '#111827' },
// //   modalClose: { color: '#2563EB', fontWeight: '700' },
// //   modalItem: { paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
// //   modalItemTxt: { fontSize: 16, color: '#111827' },
// //   modalTick: { color: '#16a34a', fontSize: 18, fontWeight: '900' },
// // });

// // components/screens/RecycleFormScreen.js
// import React, { useMemo, useState } from 'react';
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
// } from 'react-native';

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

// export default function RecycleFormScreen({ navigation }) {
//   // quantities in kg
//   const [weights, setWeights] = useState({
//     metal: 0, plastic: 0, polythene: 0, eWaste: 0, clothes: 0, paper: 0, regiform: 0,
//   });

//   const [district, setDistrict] = useState('');
//   const [city, setCity] = useState('');
//   const [districtOpen, setDistrictOpen] = useState(false);
//   const [saving, setSaving] = useState(false);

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
// // 1 kg = 1 point
// const computePoints = (obj) =>
//   Object.values(obj).reduce((sum, v) => sum + (Number(v) || 0), 0);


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
//       categories: items,            // e.g. { metal: 0.7, plastic: 0.5, ewaste: 0.2 }
//       district,
//       city: city.trim(),
//       totalKg,
//       pointsEarned,
//       pointsAwarded: false,
//       status: 'pending',
//       notes: '',
//       createdAt: serverTimestamp(),
//       updatedAt: serverTimestamp(),
//       // centerId: '...' // add when you route to a specific center
//     };

//     try {
//       setSaving(true);
//       const ref = await addDoc(collection(db, 'recycleForms'), formDoc);

//       navigation.navigate('SubmissionSummaryScreen', {
//         formId: ref.id,
//         ...formDoc,
//       });
//     } catch (e) {
//       Alert.alert('Submit failed', e.message);
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <View style={styles.root}>
//       <StatusBar barStyle="light-content" backgroundColor="#1f3d0c" />
//       <View style={styles.headerRow}>
//         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
//           <Text style={styles.headerBtnText}>‹</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Recycle Form</Text>
//         <View style={styles.headerSpacer} />
//       </View>

//       <KeyboardAvoidingView
//         behavior={Platform.select({ ios: 'padding', android: undefined })}
//         style={{ flex: 1 }}
//       >
//         <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
//           <View style={styles.card}>
//             {/* Categories row */}
//             <ScrollView
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               contentContainerStyle={{ paddingHorizontal: 12 }}
//             >
//               {CATEGORY_META.map(({ key, label, emoji }) => {
//                 const value = weights[key];
//                 const active = Number(value) > 0;
//                 return (
//                   <View key={key} style={[styles.catCard, active && styles.catCardActive]}>
//                     <Text style={styles.catEmoji}>{emoji}</Text>
//                     <Text style={styles.catLabel}>{label}</Text>

//                     <View style={styles.qtyRow}>
//                       <TouchableOpacity style={styles.stepBtn} onPress={() => nudge(key, -step)}>
//                         <Text style={styles.stepTxt}>−</Text>
//                       </TouchableOpacity>

//                       <TextInput
//                         value={String(value)}
//                         onChangeText={(t) => setWeight(key, t)}
//                         keyboardType="decimal-pad"
//                         placeholder="0.0"
//                         placeholderTextColor="#94a3b8"
//                         style={styles.qtyInput}
//                       />

//                       <TouchableOpacity style={styles.stepBtn} onPress={() => nudge(key, step)}>
//                         <Text style={styles.stepTxt}>+</Text>
//                       </TouchableOpacity>
//                     </View>

//                     <Text style={styles.kg}>kg</Text>
//                   </View>
//                 );
//               })}
//             </ScrollView>

//             {/* District dropdown */}
//             <Text style={styles.fieldLabel}>District</Text>
//             <TouchableOpacity
//               onPress={() => setDistrictOpen(true)}
//               activeOpacity={0.9}
//               style={styles.dropdown}
//             >
//               <Text style={[styles.dropdownText, !district && { color: '#9CA3AF' }]}>
//                 {district || 'Select district'}
//               </Text>
//               <Text style={styles.dropdownCaret}>▾</Text>
//             </TouchableOpacity>

//             {/* City */}
//             <Text style={styles.fieldLabel}>City</Text>
//             <TextInput
//               placeholder="City"
//               placeholderTextColor="#9CA3AF"
//               value={city}
//               onChangeText={setCity}
//               style={styles.input}
//             />

//             {/* Submit */}
//             <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={saving}>
//               <Text style={styles.submitTxt}>
//                 {saving ? 'SAVING…' : selectedCount > 0 ? `SUBMIT (${selectedCount})` : 'SUBMIT'}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </ScrollView>
//       </KeyboardAvoidingView>

//       {/* District modal */}
//       <Modal visible={districtOpen} animationType="slide" transparent>
//         <View style={styles.modalBackdrop}>
//           <View style={styles.modalSheet}>
//             <View style={styles.modalHeader}>
//               <Text style={styles.modalTitle}>Select District</Text>
//               <TouchableOpacity onPress={() => setDistrictOpen(false)}>
//                 <Text style={styles.modalClose}>Close</Text>
//               </TouchableOpacity>
//             </View>

//             <FlatList
//               data={DISTRICTS_LK}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   style={styles.modalItem}
//                   onPress={() => {
//                     setDistrict(item);
//                     setDistrictOpen(false);
//                   }}
//                 >
//                   <Text style={styles.modalItemTxt}>{item}</Text>
//                   {district === item ? <Text style={styles.modalTick}>✓</Text> : null}
//                 </TouchableOpacity>
//               )}
//               ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#e5e7eb' }} />}
//             />
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// }

// const GREEN_BG = '#10270a';
// const GREEN_CARD = '#172f10';
// const GREEN_ACCENT = '#87a60d';

// const styles = StyleSheet.create({
//   root: { flex: 1, backgroundColor: GREEN_BG },
//   headerRow: {
//     flexDirection: 'row', alignItems: 'center',
//     paddingTop: 14, paddingHorizontal: 12, paddingBottom: 8,
//   },
//   headerBtn: {
//     width: 40, height: 40, borderRadius: 20,
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     alignItems: 'center', justifyContent: 'center',
//   },
//   headerBtnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
//   headerTitle: { flex: 1, textAlign: 'center', color: '#e6f3d6', fontSize: 20, fontWeight: '800', fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }) },
//   headerSpacer: { width: 40 },

//   card: {
//     margin: 16, padding: 16, borderRadius: 18,
//     backgroundColor: GREEN_CARD,
//     shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 10, shadowOffset: { width: 0, height: 6 }, elevation: 8,
//   },

//   catCard: {
//     width: width * 0.42, marginRight: 12,
//     backgroundColor: '#0f2010', borderRadius: 16, paddingVertical: 14, paddingHorizontal: 12,
//     borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)',
//   },
//   catCardActive: { borderColor: GREEN_ACCENT },
//   catEmoji: { fontSize: 28, textAlign: 'center', marginBottom: 8 },
//   catLabel: { color: '#e2e8f0', fontWeight: '700', textAlign: 'center', marginBottom: 10 },
//   qtyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
//   stepBtn: {
//     width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center',
//     backgroundColor: 'rgba(255,255,255,0.08)',
//   },
//   stepTxt: { color: '#e2e8f0', fontSize: 18, fontWeight: '900' },
//   qtyInput: {
//     flex: 1, marginHorizontal: 8, height: 36, borderRadius: 10,
//     backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2e8f0',
//     textAlign: 'center', paddingHorizontal: 8,
//   },
//   kg: { color: '#9fb180', fontSize: 12, textAlign: 'center', marginTop: 6 },

//   fieldLabel: { color: '#cbd5e1', marginTop: 18, marginBottom: 8, fontWeight: '700' },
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
//     marginTop: 22, height: 52, borderRadius: 14,
//     backgroundColor: GREEN_ACCENT, alignItems: 'center', justifyContent: 'center',
//     shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 6 }, elevation: 6,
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
// });

import React, { useMemo, useState } from 'react';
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
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../../firebase';

const { width, height } = Dimensions.get('window');

const DISTRICTS_LK = [
  'Colombo','Gampaha','Kalutara',
  'Kandy','Matale','Nuwara Eliya',
  'Galle','Matara','Hambantota',
  'Jaffna','Kilinochchi','Mannar','Vavuniya','Mullaitivu',
  'Batticaloa','Ampara','Trincomalee',
  'Kurunegala','Puttalam',
  'Anuradhapura','Polonnaruwa',
  'Badulla','Monaragala',
  'Ratnapura','Kegalle',
];

const CATEGORY_META = [
  { key: 'metal',     label: 'Metal',     emoji: '🛠️' },
  { key: 'plastic',   label: 'Plastic',   emoji: '🧴' },
  { key: 'polythene', label: 'Polythene', emoji: '🛍️' },
  { key: 'eWaste',    label: 'E-waste',   emoji: '💻' },
  { key: 'clothes',   label: 'Clothes',   emoji: '👕' },
  { key: 'paper',     label: 'Paper',     emoji: '📄' },
  { key: 'regiform',  label: 'Regiform',  emoji: '📦' },
];

const GREEN_BG = '#10270a';
const GREEN_CARD = '#172f10';
const GREEN_ACCENT = '#87a60d';
const SOFT = 'rgba(255,255,255,0.08)';
const TEXT = '#e6f3d6';
const SUB = '#cbd5e1';

export default function RecycleFormScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  // quantities in kg
  const [weights, setWeights] = useState({
    metal: 0, plastic: 0, polythene: 0, eWaste: 0, clothes: 0, paper: 0, regiform: 0,
  });

  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('');
  const [districtOpen, setDistrictOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const selectedCount = useMemo(
    () => Object.values(weights).filter(n => Number(n) > 0).length,
    [weights]
  );

  const step = 0.1;

  const setWeight = (key, value) => {
    let v = String(value).replace(',', '.');
    if (v === '') {
      setWeights(prev => ({ ...prev, [key]: '' }));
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

  // simple client-side points formula (move to Cloud Function later)
  // 1 kg = 1 point
  const computePoints = (obj) =>
    Object.values(obj).reduce((sum, v) => sum + (Number(v) || 0), 0);

  // ---- YOUR ORIGINAL SUBMIT LOGIC (unchanged) ----
  const handleSubmit = async () => {
    // build items map with only > 0 values (normalize eWaste -> ewaste for storage)
    const items = {};
    const keyMap = { eWaste: 'ewaste' };
    CATEGORY_META.forEach(({ key }) => {
      const v = Number(weights[key]);
      if (v > 0) items[keyMap[key] || key] = v;
    });

    if (Object.keys(items).length === 0) {
      Alert.alert('Add items', 'Please enter at least one category with a weight (kg).');
      return;
    }
    if (!district) {
      Alert.alert('District required', 'Please select your district.');
      return;
    }
    if (!city.trim()) {
      Alert.alert('City required', 'Please enter your city.');
      return;
    }

    const totalKg = parseFloat(computePoints(items).toFixed(1));
    const pointsEarned = totalKg;

    const formDoc = {
      uid: auth.currentUser?.uid || 'unknown',
      categories: items,
      district,
      city: city.trim(),
      totalKg,
      pointsEarned,
      pointsAwarded: false,
      status: 'pending',
      notes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      setSaving(true);
      const ref = await addDoc(collection(db, 'recycleForms'), formDoc);

      navigation.navigate('SubmissionSummaryScreen', {
        formId: ref.id,
        ...formDoc,
      });
    } catch (e) {
      Alert.alert('Submit failed', e.message);
    } finally {
      setSaving(false);
    }
  };
  // -----------------------------------------------

  const BOX_W = (width - 16 * 2 - 12) / 2; // two columns inside the card

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
      <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

      <ImageBackground
        source={require('../../assets/background.png')}
        resizeMode="cover"
        style={styles.bg}
        imageStyle={styles.bgImg}
      >
        {/* Notch-safe header */}
        <View style={[styles.headerRow, { paddingTop: insets.top + 2 }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
            <Text style={styles.headerBtnText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Recycle Form</Text>
          <View style={{ width: 40 }} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.select({ ios: 'padding', android: undefined })}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top + 64 : 0}
        >
          <ScrollView
            contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.card}>
              {/* Grid of categories (2 columns, all 7 items) */}
              <View style={styles.gridWrap}>
                {CATEGORY_META.map(({ key, label, emoji }) => {
                  const value = weights[key];
                  const active = Number(value) > 0;
                  return (
                    <View
                      key={key}
                      style={[
                        styles.catBox,
                        { width: BOX_W },
                        active && { borderColor: GREEN_ACCENT },
                      ]}
                    >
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

              {/* District */}
              <Text style={styles.fieldLabel}>District</Text>
              <TouchableOpacity
                onPress={() => setDistrictOpen(true)}
                activeOpacity={0.9}
                style={styles.dropdown}
              >
                <Text style={[styles.dropdownText, !district && { color: '#9CA3AF' }]}>
                  {district || 'Select district'}
                </Text>
                <Text style={styles.dropdownCaret}>▾</Text>
              </TouchableOpacity>

              {/* City */}
              <Text style={[styles.fieldLabel, { marginTop: 12 }]}>City</Text>
              <TextInput
                placeholder="City"
                placeholderTextColor="#9CA3AF"
                value={city}
                onChangeText={setCity}
                style={styles.input}
              />

              {/* Submit */}
              <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={saving}>
                <Text style={styles.submitTxt}>
                  {saving ? 'SAVING…' : selectedCount > 0 ? `SUBMIT (${selectedCount})` : 'SUBMIT'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* District modal */}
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
                  <TouchableOpacity
                    style={styles.modalItem}
                    onPress={() => {
                      setDistrict(item);
                      setDistrictOpen(false);
                    }}
                  >
                    <Text style={styles.modalItemTxt}>{item}</Text>
                    {district === item ? <Text style={styles.modalTick}>✓</Text> : null}
                  </TouchableOpacity>
                )}
                ItemSeparatorComponent={() => (
                  <View style={{ height: 1, backgroundColor: '#e5e7eb' }} />
                )}
              />
            </View>
          </View>
        </Modal>
      </ImageBackground>
    </SafeAreaView>
  );
}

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
