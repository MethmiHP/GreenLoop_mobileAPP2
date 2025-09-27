// // // // components/screens/SubmissionSummaryScreen.js
// // // import React, { useMemo } from 'react';
// // // import {
// // //   View, Text, StyleSheet, TouchableOpacity, ScrollView,
// // //   Dimensions, StatusBar, Platform
// // // } from 'react-native';
// // // import { useRoute, useNavigation } from '@react-navigation/native';

// // // const { width } = Dimensions.get('window');

// // // // keep keys in lower-case for display; note "ewaste"
// // // const CATEGORY_META = {
// // //   metal:     { label: 'Metal',     emoji: '🛠️' },
// // //   plastic:   { label: 'Plastic',   emoji: '🧴' },
// // //   polythene: { label: 'Polythene', emoji: '🛍️' },
// // //   ewaste:    { label: 'E-waste',   emoji: '💻' },
// // //   clothes:   { label: 'Clothes',   emoji: '👕' },
// // //   paper:     { label: 'Paper',     emoji: '📄' },
// // //   regiform:  { label: 'Regiform',  emoji: '📦' },
// // // };

// // // const GREEN_BG = '#10270a';
// // // const GREEN_CARD = '#172f10';
// // // const GREEN_ACCENT = '#87a60d';

// // // export default function SubmissionSummaryScreen() {
// // //   const navigation = useNavigation();
// // //   const { params } = useRoute();

// // //   // graceful fallbacks if opened directly
// // //   const formId       = params?.formId ?? '';
// // //   const categories   = params?.categories ?? {};
// // //   const pointsEarned = Number(params?.pointsEarned ?? 0);
// // //   const district     = params?.district ?? '';
// // //   const city         = params?.city ?? '';

// // //   const items = useMemo(() => {
// // //     return Object.entries(categories)
// // //       .filter(([, v]) => Number(v) > 0)
// // //       .map(([k, v]) => {
// // //         const meta = CATEGORY_META[k] ?? { label: k, emoji: '♻️' };
// // //         return { key: k, kg: Number(v), ...meta };
// // //       });
// // //   }, [categories]);

// // //   const goHome = () => {
// // //     // back to your main tabs stack
// // //     navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
// // //   };

// // //   const goReuseIdeas = () => {
// // //     // TODO: change the route name to your chatbot screen
// // //     navigation.navigate('ChatbotHome', { categories, district, city });
// // //   };

// // //   const goNearbyCenters = () => {
// // //     // TODO: change the route name to your centers list / map screen
// // //     navigation.navigate('NearbyCentersScreen', { district, city, need: Object.keys(categories) });
// // //   };

// // //   return (
// // //     <View style={styles.root}>
// // //       <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />
// // //       <View style={styles.headerRow}>
// // //         <TouchableOpacity onPress={goHome} style={styles.headerBtn}>
// // //           <Text style={styles.headerBtnText}>‹</Text>
// // //         </TouchableOpacity>
// // //         <Text style={styles.headerTitle}>GreenLoop</Text>
// // //         <View style={{ width: 40 }} />
// // //       </View>

// // //       <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
// // //         {/* success card */}
// // //         <View style={styles.panel}>
// // //           <View style={styles.badge}>
// // //             <Text style={{ fontSize: 24 }}>✅</Text>
// // //           </View>
// // //           <Text style={styles.title}>Form Submitted{'\n'}Successfully!</Text>
// // //           <Text style={styles.sub}>
// // //             Thank you for contributing to a sustainable{'\n'}future.
// // //           </Text>

// // //           {/* details block */}
// // //           <View style={styles.detailsBox}>
// // //             <Text style={styles.detailsTitle}>Submission Details</Text>

// // //             <View style={styles.itemsWrap}>
// // //               {items.length === 0 ? (
// // //                 <Text style={styles.emptyTxt}>No items found.</Text>
// // //               ) : (
// // //                 items.map((it) => (
// // //                   <View key={it.key} style={styles.itemCard}>
// // //                     <Text style={styles.itemEmoji}>{it.emoji}</Text>
// // //                     <Text style={styles.itemName}>{it.label}</Text>
// // //                     <Text style={styles.itemQty}>{it.kg} kg</Text>
// // //                   </View>
// // //                 ))
// // //               )}
// // //             </View>

// // //             <View style={styles.pointsRow}>
// // //               <Text style={styles.star}>⭐</Text>
// // //               <Text style={styles.pointsLabel}>Points Earned</Text>
// // //               <Text style={styles.pointsVal}>{pointsEarned.toFixed(1)}</Text>
// // //             </View>

// // //             {(district || city) ? (
// // //               <Text style={styles.locationNote}>
// // //                 Location: {city ? `${city}, ` : ''}{district}
// // //                 {formId ? `   •   #${formId.slice(0,6).toUpperCase()}` : ''}
// // //               </Text>
// // //             ) : null}
// // //           </View>

// // //           <Text style={styles.nextQ}>What would you like to do next ?</Text>

// // //           <TouchableOpacity style={styles.cta} onPress={goReuseIdeas}>
// // //             <Text style={styles.ctaIcon}>♻️</Text>
// // //             <View style={{ flex: 1 }}>
// // //               <Text style={styles.ctaTitle}>Reuse Ideas</Text>
// // //               <Text style={styles.ctaSub}>Discover creative ways to reuse your items</Text>
// // //             </View>
// // //           </TouchableOpacity>

// // //           <TouchableOpacity style={[styles.cta, { marginTop: 12 }]} onPress={goNearbyCenters}>
// // //             <Text style={styles.ctaIcon}>📍</Text>
// // //             <View style={{ flex: 1 }}>
// // //               <Text style={styles.ctaTitle}>Find Recycle Centers</Text>
// // //               <Text style={styles.ctaSub}>Locate nearby recycling facilities</Text>
// // //             </View>
// // //           </TouchableOpacity>
// // //         </View>

// // //         <TouchableOpacity onPress={goHome} style={styles.doneBtn}>
// // //           <Text style={styles.doneTxt}>Done</Text>
// // //         </TouchableOpacity>
// // //       </ScrollView>
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   root: { flex: 1, backgroundColor: GREEN_BG },
// // //   headerRow: {
// // //     flexDirection: 'row', alignItems: 'center',
// // //     paddingTop: 14, paddingHorizontal: 12, paddingBottom: 8,
// // //   },
// // //   headerBtn: {
// // //     width: 40, height: 40, borderRadius: 20,
// // //     backgroundColor: 'rgba(255,255,255,0.08)',
// // //     alignItems: 'center', justifyContent: 'center',
// // //   },
// // //   headerBtnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
// // //   headerTitle: {
// // //     flex: 1, textAlign: 'center', color: '#e6f3d6',
// // //     fontSize: 20, fontWeight: '800',
// // //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// // //   },

// // //   panel: {
// // //     backgroundColor: GREEN_CARD, borderRadius: 18, padding: 16,
// // //     shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 12, shadowOffset: { width: 0, height: 10 },
// // //   },
// // //   badge: {
// // //     width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.1)',
// // //     alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginTop: 4, marginBottom: 8,
// // //   },
// // //   title: { color: '#a7d34d', fontWeight: '800', fontSize: 18, textAlign: 'center', lineHeight: 24 },
// // //   sub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 10 },

// // //   detailsBox: {
// // //     marginTop: 10, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
// // //     padding: 12,
// // //   },
// // //   detailsTitle: {
// // //     color: '#cfe6b2', fontWeight: '800', textAlign: 'center', marginBottom: 8,
// // //   },
// // //   itemsWrap: {
// // //     flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between',
// // //   },
// // //   itemCard: {
// // //     width: (width - 16 * 2 - 12 * 2 - 8) / 2,  // two columns inside panel
// // //     borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
// // //     paddingVertical: 10, paddingHorizontal: 12, marginBottom: 10,
// // //     backgroundColor: '#0f2010',
// // //   },
// // //   itemEmoji: { fontSize: 22, textAlign: 'center' },
// // //   itemName: { color: '#e2e8f0', textAlign: 'center', marginTop: 4, fontWeight: '700' },
// // //   itemQty: { color: '#9fb180', textAlign: 'center', marginTop: 2, fontWeight: '700' },

// // //   pointsRow: {
// // //     marginTop: 8, paddingVertical: 10, borderRadius: 12,
// // //     backgroundColor: 'rgba(255,255,255,0.05)', flexDirection: 'row',
// // //     alignItems: 'center', justifyContent: 'center',
// // //   },
// // //   star: { marginRight: 8, fontSize: 18 },
// // //   pointsLabel: { color: '#d8e7c3', fontWeight: '800', marginRight: 10 },
// // //   pointsVal: { color: '#fff', fontWeight: '900' },

// // //   locationNote: { color: '#b7caa0', marginTop: 8, textAlign: 'center' },
// // //   nextQ: { color: '#e7f2d9', textAlign: 'center', marginTop: 16, marginBottom: 8, fontWeight: '700' },

// // //   cta: {
// // //     flexDirection: 'row', alignItems: 'center',
// // //     paddingVertical: 14, paddingHorizontal: 14,
// // //     borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
// // //     backgroundColor: '#0f2010',
// // //   },
// // //   ctaIcon: { fontSize: 18, marginRight: 12 },
// // //   ctaTitle: { color: '#e7f2d9', fontWeight: '800' },
// // //   ctaSub: { color: '#b7caa0', fontSize: 12 },

// // //   doneBtn: {
// // //     marginTop: 16, height: 48, borderRadius: 12,
// // //     alignItems: 'center', justifyContent: 'center',
// // //     backgroundColor: GREEN_ACCENT,
// // //   },
// // //   doneTxt: { color: '#10270a', fontWeight: '900', letterSpacing: 0.7 },
// // // });

// // // components/screens/SubmissionSummaryScreen.js
// // import React, { useMemo, useState } from 'react';
// // import {
// //   View, Text, StyleSheet, TouchableOpacity, ScrollView,
// //   Dimensions, StatusBar, Platform, ActivityIndicator, Alert
// // } from 'react-native';
// // import { findNearbyCentersByCityDistrict } from '../../services/centers';

// // const { width } = Dimensions.get('window');

// // // keep keys lower-case; note "ewaste"
// // const CATEGORY_META = {
// //   metal:     { label: 'Metal',     emoji: '🛠️' },
// //   plastic:   { label: 'Plastic',   emoji: '🧴' },
// //   polythene: { label: 'Polythene', emoji: '🛍️' },
// //   ewaste:    { label: 'E-waste',   emoji: '💻' },
// //   clothes:   { label: 'Clothes',   emoji: '👕' },
// //   paper:     { label: 'Paper',     emoji: '📄' },
// //   regiform:  { label: 'Regiform',  emoji: '📦' },
// // };

// // const GREEN_BG = '#10270a';
// // const GREEN_CARD = '#172f10';
// // const GREEN_ACCENT = '#87a60d';

// // export default function SubmissionSummaryScreen({ route, navigation }) {
// //   const params = route?.params ?? {};

// //   // payload from RecycleFormScreen
// //   const formId       = params.formId ?? '';
// //   const categories   = params.categories ?? {};
// //   const pointsEarned = Number(params.pointsEarned ?? 0);
// //   const district     = params.district ?? '';
// //   const city         = params.city ?? '';

// //   const [loadingCenters, setLoadingCenters] = useState(false);

// //   const items = useMemo(() => {
// //     return Object.entries(categories)
// //       .filter(([, v]) => Number(v) > 0)
// //       .map(([k, v]) => {
// //         const meta = CATEGORY_META[k] ?? { label: k, emoji: '♻️' };
// //         return { key: k, kg: Number(v), ...meta };
// //       });
// //   }, [categories]);

// //   const goHome = () => {
// //     navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
// //   };

// //   const goReuseIdeas = () => {
// //     // TODO: point this to your chatbot screen if different
// //     navigation.navigate('ChatbotHome', { categories, district, city });
// //   };

// //   const handleFindCenters = async () => {
// //     try {
// //       setLoadingCenters(true);
// //       const formKeys = Object.keys(categories); // e.g. ['metal','plastic']
// //       const centers = await findNearbyCentersByCityDistrict({
// //         city,
// //         district,
// //         formCategoriesKeys: formKeys,
// //       });
// //       navigation.navigate('CentersListScreen', { centers, city, district, formKeys });
// //     } catch (e) {
// //       Alert.alert('Error', e.message);
// //     } finally {
// //       setLoadingCenters(false);
// //     }
// //   };

// //   return (
// //     <View style={styles.root}>
// //       <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />
// //       <View style={styles.headerRow}>
// //         <TouchableOpacity onPress={goHome} style={styles.headerBtn}>
// //           <Text style={styles.headerBtnText}>‹</Text>
// //         </TouchableOpacity>
// //         <Text style={styles.headerTitle}>GreenLoop</Text>
// //         <View style={{ width: 40 }} />
// //       </View>

// //       <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
// //         {/* success card */}
// //         <View style={styles.panel}>
// //           <View style={styles.badge}>
// //             <Text style={{ fontSize: 24 }}>✅</Text>
// //           </View>
// //           <Text style={styles.title}>Form Submitted{'\n'}Successfully!</Text>
// //           <Text style={styles.sub}>
// //             Thank you for contributing to a sustainable{'\n'}future.
// //           </Text>

// //           {/* details block */}
// //           <View style={styles.detailsBox}>
// //             <Text style={styles.detailsTitle}>Submission Details</Text>

// //             <View style={styles.itemsWrap}>
// //               {items.length === 0 ? (
// //                 <Text style={styles.emptyTxt}>No items found.</Text>
// //               ) : (
// //                 items.map((it) => (
// //                   <View key={it.key} style={styles.itemCard}>
// //                     <Text style={styles.itemEmoji}>{it.emoji}</Text>
// //                     <Text style={styles.itemName}>{it.label}</Text>
// //                     <Text style={styles.itemQty}>{it.kg} kg</Text>
// //                   </View>
// //                 ))
// //               )}
// //             </View>

// //             <View style={styles.pointsRow}>
// //               <Text style={styles.star}>⭐</Text>
// //               <Text style={styles.pointsLabel}>Points Earned</Text>
// //               <Text style={styles.pointsVal}>{pointsEarned.toFixed(1)}</Text>
// //             </View>

// //             {(district || city) ? (
// //               <Text style={styles.locationNote}>
// //                 Location: {city ? `${city}, ` : ''}{district}
// //                 {formId ? `   •   #${formId.slice(0,6).toUpperCase()}` : ''}
// //               </Text>
// //             ) : null}
// //           </View>

// //           <Text style={styles.nextQ}>What would you like to do next ?</Text>

// //           <TouchableOpacity style={styles.cta} onPress={goReuseIdeas}>
// //             <Text style={styles.ctaIcon}>♻️</Text>
// //             <View style={{ flex: 1 }}>
// //               <Text style={styles.ctaTitle}>Reuse Ideas</Text>
// //               <Text style={styles.ctaSub}>Discover creative ways to reuse your items</Text>
// //             </View>
// //           </TouchableOpacity>

// //           <TouchableOpacity
// //             style={[styles.cta, { marginTop: 12, opacity: loadingCenters ? 0.7 : 1 }]}
// //             onPress={handleFindCenters}
// //             disabled={loadingCenters}
// //           >
// //             <Text style={styles.ctaIcon}>📍</Text>
// //             <View style={{ flex: 1 }}>
// //               <Text style={styles.ctaTitle}>Find Recycle Centers</Text>
// //               <Text style={styles.ctaSub}>Locate nearby recycling facilities</Text>
// //             </View>
// //             {loadingCenters ? <ActivityIndicator /> : null}
// //           </TouchableOpacity>
// //         </View>

// //         <TouchableOpacity onPress={goHome} style={styles.doneBtn}>
// //           <Text style={styles.doneTxt}>Done</Text>
// //         </TouchableOpacity>
// //       </ScrollView>
// //     </View>
// //   );
// // }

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
// //   headerTitle: {
// //     flex: 1, textAlign: 'center', color: '#e6f3d6',
// //     fontSize: 20, fontWeight: '800',
// //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// //   },

// //   panel: {
// //     backgroundColor: GREEN_CARD, borderRadius: 18, padding: 16,
// //     shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 12, shadowOffset: { width: 0, height: 10 },
// //   },
// //   badge: {
// //     width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.1)',
// //     alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginTop: 4, marginBottom: 8,
// //   },
// //   title: { color: '#a7d34d', fontWeight: '800', fontSize: 18, textAlign: 'center', lineHeight: 24 },
// //   sub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 10 },

// //   detailsBox: {
// //     marginTop: 10, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
// //     padding: 12,
// //   },
// //   detailsTitle: { color: '#cfe6b2', fontWeight: '800', textAlign: 'center', marginBottom: 8 },
// //   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
// //   itemCard: {
// //     width: (width - 16 * 2 - 12 * 2 - 8) / 2,
// //     borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
// //     paddingVertical: 10, paddingHorizontal: 12, marginBottom: 10,
// //     backgroundColor: '#0f2010',
// //   },
// //   itemEmoji: { fontSize: 22, textAlign: 'center' },
// //   itemName: { color: '#e2e8f0', textAlign: 'center', marginTop: 4, fontWeight: '700' },
// //   itemQty: { color: '#9fb180', textAlign: 'center', marginTop: 2, fontWeight: '700' },

// //   pointsRow: {
// //     marginTop: 8, paddingVertical: 10, borderRadius: 12,
// //     backgroundColor: 'rgba(255,255,255,0.05)', flexDirection: 'row',
// //     alignItems: 'center', justifyContent: 'center',
// //   },
// //   star: { marginRight: 8, fontSize: 18 },
// //   pointsLabel: { color: '#d8e7c3', fontWeight: '800', marginRight: 10 },
// //   pointsVal: { color: '#fff', fontWeight: '900' },

// //   locationNote: { color: '#b7caa0', marginTop: 8, textAlign: 'center' },
// //   nextQ: { color: '#e7f2d9', textAlign: 'center', marginTop: 16, marginBottom: 8, fontWeight: '700' },

// //   cta: {
// //     flexDirection: 'row', alignItems: 'center',
// //     paddingVertical: 14, paddingHorizontal: 14,
// //     borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
// //     backgroundColor: '#0f2010',
// //   },
// //   ctaIcon: { fontSize: 18, marginRight: 12 },
// //   ctaTitle: { color: '#e7f2d9', fontWeight: '800' },
// //   ctaSub: { color: '#b7caa0', fontSize: 12 },

// //   doneBtn: {
// //     marginTop: 16, height: 48, borderRadius: 12,
// //     alignItems: 'center', justifyContent: 'center',
// //     backgroundColor: GREEN_ACCENT,
// //   },
// //   doneTxt: { color: '#10270a', fontWeight: '900', letterSpacing: 0.7 },
// // });


// // components/screens/SubmissionSummaryScreen.js
// import React, { useMemo, useState } from 'react';
// import {
//   View, Text, StyleSheet, TouchableOpacity, ScrollView,
//   Dimensions, StatusBar, Platform, ActivityIndicator, Alert
// } from 'react-native';
// import { findNearbyCentersByCityDistrict } from '../../services/centers';

// const { width } = Dimensions.get('window');

// // keep keys lower-case; note "ewaste"
// const CATEGORY_META = {
//   metal:     { label: 'Metal',     emoji: '🛠️' },
//   plastic:   { label: 'Plastic',   emoji: '🧴' },
//   polythene: { label: 'Polythene', emoji: '🛍️' },
//   ewaste:    { label: 'E-waste',   emoji: '💻' },
//   clothes:   { label: 'Clothes',   emoji: '👕' },
//   paper:     { label: 'Paper',     emoji: '📄' },
//   regiform:  { label: 'Regiform',  emoji: '📦' },
// };

// const GREEN_BG = '#10270a';
// const GREEN_CARD = '#172f10';
// const GREEN_ACCENT = '#87a60d';

// export default function SubmissionSummaryScreen({ route, navigation }) {
//   const params = route?.params ?? {};

//   // payload from RecycleFormScreen
//   const formId       = params.formId ?? '';
//   const categories   = params.categories ?? {};
//   const pointsEarned = Number(params.pointsEarned ?? 0);
//   const district     = params.district ?? '';
//   const city         = params.city ?? '';

//   const [loadingCenters, setLoadingCenters] = useState(false);

//   const items = useMemo(() => {
//     return Object.entries(categories)
//       .filter(([, v]) => Number(v) > 0)
//       .map(([k, v]) => {
//         const meta = CATEGORY_META[k] ?? { label: k, emoji: '♻️' };
//         return { key: k, kg: Number(v), ...meta };
//       });
//   }, [categories]);

//   const goHome = () => {
//     navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
//   };

//   // ⬇️ updated to navigate to ChatbotScreen with params
//   const goReuseIdeas = () => {
//     const itemKeys = Object.keys(categories || {}); // e.g. ['metal','plastic']
//     navigation.navigate('ChatbotScreen', { items: itemKeys, city, district });
//   };

//   const handleFindCenters = async () => {
//     try {
//       setLoadingCenters(true);
//       const formKeys = Object.keys(categories); // e.g. ['metal','plastic']
//       const centers = await findNearbyCentersByCityDistrict({
//         city,
//         district,
//         formCategoriesKeys: formKeys,
//       });
//       navigation.navigate('CentersListScreen', { centers, city, district, formKeys });
//     } catch (e) {
//       Alert.alert('Error', e.message);
//     } finally {
//       setLoadingCenters(false);
//     }
//   };

//   return (
//     <View style={styles.root}>
//       <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />
//       <View style={styles.headerRow}>
//         <TouchableOpacity onPress={goHome} style={styles.headerBtn}>
//           <Text style={styles.headerBtnText}>‹</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>GreenLoop</Text>
//         <View style={{ width: 40 }} />
//       </View>

//       <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
//         {/* success card */}
//         <View style={styles.panel}>
//           <View style={styles.badge}>
//             <Text style={{ fontSize: 24 }}>✅</Text>
//           </View>
//           <Text style={styles.title}>Form Submitted{'\n'}Successfully!</Text>
//           <Text style={styles.sub}>
//             Thank you for contributing to a sustainable{'\n'}future.
//           </Text>

//           {/* details block */}
//           <View style={styles.detailsBox}>
//             <Text style={styles.detailsTitle}>Submission Details</Text>

//             <View style={styles.itemsWrap}>
//               {items.length === 0 ? (
//                 <Text style={styles.emptyTxt}>No items found.</Text>
//               ) : (
//                 items.map((it) => (
//                   <View key={it.key} style={styles.itemCard}>
//                     <Text style={styles.itemEmoji}>{it.emoji}</Text>
//                     <Text style={styles.itemName}>{it.label}</Text>
//                     <Text style={styles.itemQty}>{it.kg} kg</Text>
//                   </View>
//                 ))
//               )}
//             </View>

//             <View style={styles.pointsRow}>
//               <Text style={styles.star}>⭐</Text>
//               <Text style={styles.pointsLabel}>Points Earned</Text>
//               <Text style={styles.pointsVal}>{pointsEarned.toFixed(1)}</Text>
//             </View>

//             {(district || city) ? (
//               <Text style={styles.locationNote}>
//                 Location: {city ? `${city}, ` : ''}{district}
//                 {formId ? `   •   #${formId.slice(0,6).toUpperCase()}` : ''}
//               </Text>
//             ) : null}
//           </View>

//           <Text style={styles.nextQ}>What would you like to do next ?</Text>

//           <TouchableOpacity style={styles.cta} onPress={goReuseIdeas}>
//             <Text style={styles.ctaIcon}>♻️</Text>
//             <View style={{ flex: 1 }}>
//               <Text style={styles.ctaTitle}>Reuse Ideas</Text>
//               <Text style={styles.ctaSub}>Discover creative ways to reuse your items</Text>
//             </View>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[styles.cta, { marginTop: 12, opacity: loadingCenters ? 0.7 : 1 }]}
//             onPress={handleFindCenters}
//             disabled={loadingCenters}
//           >
//             <Text style={styles.ctaIcon}>📍</Text>
//             <View style={{ flex: 1 }}>
//               <Text style={styles.ctaTitle}>Find Recycle Centers</Text>
//               <Text style={styles.ctaSub}>Locate nearby recycling facilities</Text>
//             </View>
//             {loadingCenters ? <ActivityIndicator /> : null}
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity onPress={goHome} style={styles.doneBtn}>
//           <Text style={styles.doneTxt}>Done</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </View>
//   );
// }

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
//   headerTitle: {
//     flex: 1, textAlign: 'center', color: '#e6f3d6',
//     fontSize: 20, fontWeight: '800',
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },

//   panel: {
//     backgroundColor: GREEN_CARD, borderRadius: 18, padding: 16,
//     shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 12, shadowOffset: { width: 0, height: 10 },
//   },
//   badge: {
//     width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.1)',
//     alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginTop: 4, marginBottom: 8,
//   },
//   title: { color: '#a7d34d', fontWeight: '800', fontSize: 18, textAlign: 'center', lineHeight: 24 },
//   sub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 10 },

//   detailsBox: {
//     marginTop: 10, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
//     padding: 12,
//   },
//   detailsTitle: { color: '#cfe6b2', fontWeight: '800', textAlign: 'center', marginBottom: 8 },
//   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
//   itemCard: {
//     width: (width - 16 * 2 - 12 * 2 - 8) / 2,
//     borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
//     paddingVertical: 10, paddingHorizontal: 12, marginBottom: 10,
//     backgroundColor: '#0f2010',
//   },
//   itemEmoji: { fontSize: 22, textAlign: 'center' },
//   itemName: { color: '#e2e8f0', textAlign: 'center', marginTop: 4, fontWeight: '700' },
//   itemQty: { color: '#9fb180', textAlign: 'center', marginTop: 2, fontWeight: '700' },

//   pointsRow: {
//     marginTop: 8, paddingVertical: 10, borderRadius: 12,
//     backgroundColor: 'rgba(255,255,255,0.05)', flexDirection: 'row',
//     alignItems: 'center', justifyContent: 'center',
//   },
//   star: { marginRight: 8, fontSize: 18 },
//   pointsLabel: { color: '#d8e7c3', fontWeight: '800', marginRight: 10 },
//   pointsVal: { color: '#fff', fontWeight: '900' },

//   locationNote: { color: '#b7caa0', marginTop: 8, textAlign: 'center' },
//   nextQ: { color: '#e7f2d9', textAlign: 'center', marginTop: 16, marginBottom: 8, fontWeight: '700' },

//   cta: {
//     flexDirection: 'row', alignItems: 'center',
//     paddingVertical: 14, paddingHorizontal: 14,
//     borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
//     backgroundColor: '#0f2010',
//   },
//   ctaIcon: { fontSize: 18, marginRight: 12 },
//   ctaTitle: { color: '#e7f2d9', fontWeight: '800' },
//   ctaSub: { color: '#b7caa0', fontSize: 12 },

//   doneBtn: {
//     marginTop: 16, height: 48, borderRadius: 12,
//     alignItems: 'center', justifyContent: 'center',
//     backgroundColor: GREEN_ACCENT,
//   },
//   doneTxt: { color: '#10270a', fontWeight: '900', letterSpacing: 0.7 },
// });


// components/screens/SubmissionSummaryScreen.js
import React, { useMemo, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Dimensions, StatusBar, Platform, ActivityIndicator, Alert
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { findNearbyCentersByCityDistrict } from '../../services/centers';

const { width } = Dimensions.get('window');

// keep keys lower-case; note "ewaste"
const CATEGORY_META = {
  metal:     { label: 'Metal',     emoji: '🛠️' },
  plastic:   { label: 'Plastic',   emoji: '🧴' },
  polythene: { label: 'Polythene', emoji: '🛍️' },
  ewaste:    { label: 'E-waste',   emoji: '💻' },
  clothes:   { label: 'Clothes',   emoji: '👕' },
  paper:     { label: 'Paper',     emoji: '📄' },
  regiform:  { label: 'Regiform',  emoji: '📦' },
};

const GREEN_BG = '#10270a';
const GREEN_CARD = '#172f10';
const GREEN_ACCENT = '#87a60d';

export default function SubmissionSummaryScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();

  const params = route?.params ?? {};
  const formId       = params.formId ?? '';
  const categories   = params.categories ?? {};
  const pointsEarned = Number(params.pointsEarned ?? 0);
  const district     = params.district ?? '';
  const city         = params.city ?? '';

  const [loadingCenters, setLoadingCenters] = useState(false);

  const items = useMemo(() => {
    return Object.entries(categories)
      .filter(([, v]) => Number(v) > 0)
      .map(([k, v]) => {
        const meta = CATEGORY_META[k] ?? { label: k, emoji: '♻️' };
        return { key: k, kg: Number(v), ...meta };
      });
  }, [categories]);

  const goHome = () => {
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  };

  // navigate to Chatbot with context
  const goReuseIdeas = () => {
    const itemKeys = Object.keys(categories || {});
    navigation.navigate('ChatbotScreen', { items: itemKeys, city, district });
  };

  const handleFindCenters = async () => {
    try {
      setLoadingCenters(true);
      const formKeys = Object.keys(categories);
      const centers = await findNearbyCentersByCityDistrict({
        city,
        district,
        formCategoriesKeys: formKeys,
      });
      navigation.navigate('CentersListScreen', { centers, city, district, formKeys });
    } catch (e) {
      Alert.alert('Error', e.message);
    } finally {
      setLoadingCenters(false);
    }
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
      <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

      {/* Notch-safe header */}
      <View style={[styles.headerRow, { paddingTop: insets.top + 2 }]}>
        <TouchableOpacity onPress={goHome} style={styles.headerBtn}>
          <Text style={styles.headerBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>GreenLoop</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 28 }}>
        {/* success card */}
        <View style={styles.panel}>
          <View style={styles.badge}>
            <Text style={{ fontSize: 24 }}>✅</Text>
          </View>
          <Text style={styles.title}>Form Submitted{'\n'}Successfully!</Text>
          <Text style={styles.sub}>
            Thank you for contributing to a sustainable{'\n'}future.
          </Text>

          {/* details block */}
          <View style={styles.detailsBox}>
            <Text style={styles.detailsTitle}>Submission Details</Text>

            <View style={styles.itemsWrap}>
              {items.length === 0 ? (
                <Text style={styles.emptyTxt}>No items found.</Text>
              ) : (
                items.map((it) => (
                  <View key={it.key} style={styles.itemCard}>
                    <Text style={styles.itemEmoji}>{it.emoji}</Text>
                    <Text style={styles.itemName}>{it.label}</Text>
                    <Text style={styles.itemQty}>{it.kg} kg</Text>
                  </View>
                ))
              )}
            </View>

            <View style={styles.pointsRow}>
              <Text style={styles.star}>⭐</Text>
              <Text style={styles.pointsLabel}>Points Earned</Text>
              <Text style={styles.pointsVal}>{pointsEarned.toFixed(1)}</Text>
            </View>

            {(district || city) ? (
              <Text style={styles.locationNote}>
                Location: {city ? `${city}, ` : ''}{district}
                {formId ? `   •   #${formId.slice(0,6).toUpperCase()}` : ''}
              </Text>
            ) : null}
          </View>

          <Text style={styles.nextQ}>What would you like to do next ?</Text>

          <TouchableOpacity style={styles.cta} onPress={goReuseIdeas}>
            <Text style={styles.ctaIcon}>♻️</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.ctaTitle}>Reuse Ideas</Text>
              <Text style={styles.ctaSub}>Discover creative ways to reuse your items</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.cta, { marginTop: 12, opacity: loadingCenters ? 0.7 : 1 }]}
            onPress={handleFindCenters}
            disabled={loadingCenters}
          >
            <Text style={styles.ctaIcon}>📍</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.ctaTitle}>Find Recycle Centers</Text>
              <Text style={styles.ctaSub}>Locate nearby recycling facilities</Text>
            </View>
            {loadingCenters ? <ActivityIndicator /> : null}
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={goHome} style={styles.doneBtn}>
          <Text style={styles.doneTxt}>Done</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: GREEN_BG },

  headerRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 12, paddingBottom: 8,
  },
  headerBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center', justifyContent: 'center',
  },
  headerBtnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  headerTitle: {
    flex: 1, textAlign: 'center', color: '#e6f3d6',
    fontSize: 20, fontWeight: '800',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },

  panel: {
    backgroundColor: GREEN_CARD, borderRadius: 18, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 12, shadowOffset: { width: 0, height: 10 },
  },
  badge: {
    width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.1)',
    alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginTop: 4, marginBottom: 8,
  },
  title: { color: '#a7d34d', fontWeight: '800', fontSize: 18, textAlign: 'center', lineHeight: 24 },
  sub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 10 },

  detailsBox: {
    marginTop: 10, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
    padding: 12,
  },
  detailsTitle: { color: '#cfe6b2', fontWeight: '800', textAlign: 'center', marginBottom: 8 },
  itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  itemCard: {
    width: (width - 16 * 2 - 12 * 2 - 8) / 2,
    borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 10, paddingHorizontal: 12, marginBottom: 10,
    backgroundColor: '#0f2010',
  },
  itemEmoji: { fontSize: 22, textAlign: 'center' },
  itemName: { color: '#e2e8f0', textAlign: 'center', marginTop: 4, fontWeight: '700' },
  itemQty: { color: '#9fb180', textAlign: 'center', marginTop: 2, fontWeight: '700' },

  pointsRow: {
    marginTop: 8, paddingVertical: 10, borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.05)', flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center',
  },
  star: { marginRight: 8, fontSize: 18 },
  pointsLabel: { color: '#d8e7c3', fontWeight: '800', marginRight: 10 },
  pointsVal: { color: '#fff', fontWeight: '900' },

  locationNote: { color: '#b7caa0', marginTop: 8, textAlign: 'center' },
  nextQ: { color: '#e7f2d9', textAlign: 'center', marginTop: 16, marginBottom: 8, fontWeight: '700' },

  cta: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, paddingHorizontal: 14,
    borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: '#0f2010',
  },
  ctaIcon: { fontSize: 18, marginRight: 12 },
  ctaTitle: { color: '#e7f2d9', fontWeight: '800' },
  ctaSub: { color: '#b7caa0', fontSize: 12 },

  doneBtn: {
    marginTop: 16, height: 48, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: GREEN_ACCENT,
  },
  doneTxt: { color: '#10270a', fontWeight: '900', letterSpacing: 0.7 },
});
