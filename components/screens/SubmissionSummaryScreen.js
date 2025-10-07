// // // // // components/screens/SubmissionSummaryScreen.js
// // // // import React, { useEffect, useMemo, useState } from 'react';
// // // // import {
// // // //   View, Text, StyleSheet, TouchableOpacity, ScrollView,
// // // //   Dimensions, StatusBar, Platform, ActivityIndicator, Alert
// // // // } from 'react-native';
// // // // import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// // // // import { findNearbyCentersByCityDistrict } from '../../services/centers';
// // // // import { auth, db } from '../../firebase';
// // // // import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// // // // const { width } = Dimensions.get('window');

// // // // // keep keys lower-case; note "ewaste"
// // // // const CATEGORY_META = {
// // // //   metal:     { label: 'Metal',     emoji: '🛠️' },
// // // //   plastic:   { label: 'Plastic',   emoji: '🧴' },
// // // //   polythene: { label: 'Polythene', emoji: '🛍️' },
// // // //   ewaste:    { label: 'E-waste',   emoji: '💻' },
// // // //   clothes:   { label: 'Clothes',   emoji: '👕' },
// // // //   paper:     { label: 'Paper',     emoji: '📄' },
// // // //   regiform:  { label: 'Regiform',  emoji: '📦' },
// // // // };

// // // // const GREEN_BG = '#10270a';
// // // // const GREEN_CARD = '#172f10';
// // // // const GREEN_ACCENT = '#87a60d';

// // // // export default function SubmissionSummaryScreen({ route, navigation }) {
// // // //   const insets = useSafeAreaInsets();

// // // //   const params = route?.params ?? {};
// // // //   const formId       = params.formId ?? '';
// // // //   const categories   = params.categories ?? {};
// // // //   const pointsEarned = Number(params.pointsEarned ?? 0);
// // // //   const district     = params.district ?? '';
// // // //   const city         = params.city ?? '';

// // // //   const [loadingCenters, setLoadingCenters] = useState(false);
// // // //   const [flash, setFlash] = useState(null);

// // // //   // Function to save notification to Firebase
// // // //   const saveNotificationToFirebase = async (notificationData) => {
// // // //     try {
// // // //       const uid = auth.currentUser?.uid;
// // // //       if (!uid) return;

// // // //       await addDoc(collection(db, 'notifications'), {
// // // //         uid: uid,
// // // //         title: notificationData.title,
// // // //         message: notificationData.message || '',
// // // //         type: 'recycle_form',
// // // //         isRead: false,
// // // //         payload: {
// // // //           formId: formId,
// // // //           categories: categories,
// // // //           pointsEarned: pointsEarned,
// // // //           district: district,
// // // //           city: city,
// // // //         },
// // // //         createdAt: serverTimestamp(),
// // // //       });
// // // //     } catch (error) {
// // // //       console.error('Error saving notification:', error);
// // // //     }
// // // //   };

// // // //   useEffect(() => {
// // // //     if (route?.params?.flash) {
// // // //       setFlash(route.params.flash);
      
// // // //       // Save notification to Firebase
// // // //       saveNotificationToFirebase(route.params.flash);
      
// // // //       const t = setTimeout(() => setFlash(null), 10000);
// // // //       return () => clearTimeout(t);
// // // //     }
// // // //   }, [route?.params?.flash]);

// // // //   const items = useMemo(() => {
// // // //     return Object.entries(categories)
// // // //       .filter(([, v]) => Number(v) > 0)
// // // //       .map(([k, v]) => {
// // // //         const meta = CATEGORY_META[k] ?? { label: k, emoji: '♻️' };
// // // //         return { key: k, kg: Number(v), ...meta };
// // // //       });
// // // //   }, [categories]);

// // // //   const goHome = () => {
// // // //     navigation.reset({ index: 0, routes: [{ name: 'HomeScreen', params: {
// // // //       addPoints: pointsEarned,
// // // //       flash: {
// // // //         title: 'Points added',
// // // //         message: `+${pointsEarned.toFixed(1)} pts for your latest submission`,
// // // //         type: 'success',
// // // //       }
// // // //     } }] });
// // // //   };

// // // //   // navigate to Chatbot with context
// // // //   const goReuseIdeas = () => {
// // // //     const itemKeys = Object.keys(categories || {});
// // // //     navigation.navigate('ChatbotScreen', { items: itemKeys, city, district });
// // // //   };

// // // //   const handleFindCenters = async () => {
// // // //     try {
// // // //       setLoadingCenters(true);
// // // //       const formKeys = Object.keys(categories);
// // // //       const centers = await findNearbyCentersByCityDistrict({
// // // //         city,
// // // //         district,
// // // //         formCategoriesKeys: formKeys,
// // // //       });
// // // //       navigation.navigate('CentersListScreen', { centers, city, district, formKeys });
// // // //     } catch (e) {
// // // //       Alert.alert('Error', e.message);
// // // //     } finally {
// // // //       setLoadingCenters(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
// // // //       <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

// // // //       {/* Notch-safe header */}
// // // //       <View style={[styles.headerRow, { paddingTop: insets.top + 2 }]}>
// // // //         <TouchableOpacity onPress={goHome} style={styles.headerBtn}>
// // // //           <Text style={styles.headerBtnText}>‹</Text>
// // // //         </TouchableOpacity>
// // // //         <Text style={styles.headerTitle}>GreenLoop</Text>
// // // //         <View style={{ width: 40 }} />
// // // //       </View>

// // // //       {flash && (
// // // //         <View style={styles.flashWrap}>
// // // //           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
// // // //           <View style={{ flex: 1 }}>
// // // //             <Text style={styles.flashTitle}>{flash.title}</Text>
// // // //             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
// // // //           </View>
// // // //           <TouchableOpacity onPress={() => setFlash(null)}>
// // // //             <Text style={styles.flashClose}>✕</Text>
// // // //           </TouchableOpacity>
// // // //         </View>
// // // //       )}

// // // //       <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 28 }}>
// // // //         {/* success card */}
// // // //         <View style={styles.panel}>
// // // //           <View style={styles.badge}>
// // // //             <Text style={{ fontSize: 24 }}>✅</Text>
// // // //           </View>
// // // //           <Text style={styles.title}>Form Submitted{'\n'}Successfully!</Text>
// // // //           <Text style={styles.sub}>
// // // //             Thank you for contributing to a sustainable{'\n'}future.
// // // //           </Text>

// // // //           {/* details block */}
// // // //           <View style={styles.detailsBox}>
// // // //             <Text style={styles.detailsTitle}>Submission Details</Text>

// // // //             <View style={styles.itemsWrap}>
// // // //               {items.length === 0 ? (
// // // //                 <Text style={styles.emptyTxt}>No items found.</Text>
// // // //               ) : (
// // // //                 items.map((it) => (
// // // //                   <View key={it.key} style={styles.itemCard}>
// // // //                     <Text style={styles.itemEmoji}>{it.emoji}</Text>
// // // //                     <Text style={styles.itemName}>{it.label}</Text>
// // // //                     <Text style={styles.itemQty}>{it.kg} kg</Text>
// // // //                   </View>
// // // //                 ))
// // // //               )}
// // // //             </View>

// // // //             <View style={styles.pointsRow}>
// // // //               <Text style={styles.star}>⭐</Text>
// // // //               <Text style={styles.pointsLabel}>Points Earned</Text>
// // // //               <Text style={styles.pointsVal}>{pointsEarned.toFixed(1)}</Text>
// // // //             </View>

// // // //             {(district || city) ? (
// // // //               <Text style={styles.locationNote}>
// // // //                 Location: {city ? `${city}, ` : ''}{district}
// // // //                 {formId ? `   •   #${formId.slice(0,6).toUpperCase()}` : ''}
// // // //               </Text>
// // // //             ) : null}
// // // //           </View>

// // // //           <Text style={styles.nextQ}>What would you like to do next ?</Text>

// // // //           <TouchableOpacity style={styles.cta} onPress={goReuseIdeas}>
// // // //             <Text style={styles.ctaIcon}>♻️</Text>
// // // //             <View style={{ flex: 1 }}>
// // // //               <Text style={styles.ctaTitle}>Reuse Ideas</Text>
// // // //               <Text style={styles.ctaSub}>Discover creative ways to reuse your items</Text>
// // // //             </View>
// // // //           </TouchableOpacity>

// // // //           <TouchableOpacity
// // // //             style={[styles.cta, { marginTop: 12, opacity: loadingCenters ? 0.7 : 1 }]}
// // // //             onPress={handleFindCenters}
// // // //             disabled={loadingCenters}
// // // //           >
// // // //             <Text style={styles.ctaIcon}>📍</Text>
// // // //             <View style={{ flex: 1 }}>
// // // //               <Text style={styles.ctaTitle}>Find Recycle Centers</Text>
// // // //               <Text style={styles.ctaSub}>Locate nearby recycling facilities</Text>
// // // //             </View>
// // // //             {loadingCenters ? <ActivityIndicator /> : null}
// // // //           </TouchableOpacity>
// // // //         </View>

// // // //         <TouchableOpacity onPress={goHome} style={styles.doneBtn}>
// // // //           <Text style={styles.doneTxt}>Done</Text>
// // // //         </TouchableOpacity>
// // // //       </ScrollView>
// // // //     </SafeAreaView>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   safeRoot: { flex: 1, backgroundColor: GREEN_BG },

// // // //   headerRow: {
// // // //     flexDirection: 'row', alignItems: 'center',
// // // //     paddingHorizontal: 12, paddingBottom: 8,
// // // //   },
// // // //   headerBtn: {
// // // //     width: 40, height: 40, borderRadius: 20,
// // // //     backgroundColor: 'rgba(255,255,255,0.08)',
// // // //     alignItems: 'center', justifyContent: 'center',
// // // //   },
// // // //   headerBtnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
// // // //   headerTitle: {
// // // //     flex: 1, textAlign: 'center', color: '#e6f3d6',
// // // //     fontSize: 20, fontWeight: '800',
// // // //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// // // //   },

// // // //   panel: {
// // // //     backgroundColor: GREEN_CARD, borderRadius: 18, padding: 16,
// // // //     shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 12, shadowOffset: { width: 0, height: 10 },
// // // //   },
// // // //   badge: {
// // // //     width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.1)',
// // // //     alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginTop: 4, marginBottom: 8,
// // // //   },
// // // //   title: { color: '#a7d34d', fontWeight: '800', fontSize: 18, textAlign: 'center', lineHeight: 24 },
// // // //   sub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 10 },

// // // //   detailsBox: {
// // // //     marginTop: 10, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
// // // //     padding: 12,
// // // //   },
// // // //   detailsTitle: { color: '#cfe6b2', fontWeight: '800', textAlign: 'center', marginBottom: 8 },
// // // //   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
// // // //   itemCard: {
// // // //     width: (width - 16 * 2 - 12 * 2 - 8) / 2,
// // // //     borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
// // // //     paddingVertical: 10, paddingHorizontal: 12, marginBottom: 10,
// // // //     backgroundColor: '#0f2010',
// // // //   },
// // // //   itemEmoji: { fontSize: 22, textAlign: 'center' },
// // // //   itemName: { color: '#e2e8f0', textAlign: 'center', marginTop: 4, fontWeight: '700' },
// // // //   itemQty: { color: '#9fb180', textAlign: 'center', marginTop: 2, fontWeight: '700' },

// // // //   pointsRow: {
// // // //     marginTop: 8, paddingVertical: 10, borderRadius: 12,
// // // //     backgroundColor: 'rgba(255,255,255,0.05)', flexDirection: 'row',
// // // //     alignItems: 'center', justifyContent: 'center',
// // // //   },
// // // //   star: { marginRight: 8, fontSize: 18 },
// // // //   pointsLabel: { color: '#d8e7c3', fontWeight: '800', marginRight: 10 },
// // // //   pointsVal: { color: '#fff', fontWeight: '900' },

// // // //   locationNote: { color: '#b7caa0', marginTop: 8, textAlign: 'center' },
// // // //   nextQ: { color: '#e7f2d9', textAlign: 'center', marginTop: 16, marginBottom: 8, fontWeight: '700' },

// // // //   cta: {
// // // //     flexDirection: 'row', alignItems: 'center',
// // // //     paddingVertical: 14, paddingHorizontal: 14,
// // // //     borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
// // // //     backgroundColor: '#0f2010',
// // // //   },
// // // //   ctaIcon: { fontSize: 18, marginRight: 12 },
// // // //   ctaTitle: { color: '#e7f2d9', fontWeight: '800' },
// // // //   ctaSub: { color: '#b7caa0', fontSize: 12 },

// // // //   doneBtn: {
// // // //     marginTop: 16, height: 48, borderRadius: 12,
// // // //     alignItems: 'center', justifyContent: 'center',
// // // //     backgroundColor: GREEN_ACCENT,
// // // //   },
// // // //   doneTxt: { color: '#10270a', fontWeight: '900', letterSpacing: 0.7 },

// // // //   // flash styles (match Home)
// // // //   flashWrap: {
// // // //     marginHorizontal: 16, marginTop: 8, marginBottom: 8,
// // // //     padding: 12, borderRadius: 14, backgroundColor: '#113018',
// // // //     borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
// // // //     flexDirection: 'row', alignItems: 'center',
// // // //   },
// // // //   flashBadge: {
// // // //     width: 32, height: 32, borderRadius: 16, backgroundColor: '#0f2010',
// // // //     alignItems: 'center', justifyContent: 'center', marginRight: 10,
// // // //   },
// // // //   flashTitle: { color: '#eaf7de', fontWeight: '900' },
// // // //   flashMsg: { color: '#cfe6b2', marginTop: 2 },
// // // //   flashClose: { color: '#cfe6b2', fontWeight: '900', fontSize: 16, paddingHorizontal: 6 },
// // // // });

// // // // components/screens/SubmissionSummaryScreen.js
// // // import React, { useMemo, useState } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   StyleSheet,
// // //   TouchableOpacity,
// // //   ScrollView,
// // //   Dimensions,
// // //   StatusBar,
// // //   Platform,
// // //   ActivityIndicator,
// // //   Alert,
// // // } from 'react-native';
// // // import { findNearbyCentersByCityDistrict } from '../../services/centers';

// // // const GREEN_BG = '#10270a';
// // // const GREEN_CARD = '#172f10';
// // // const GREEN_ACCENT = '#87a60d';

// // // const { width } = Dimensions.get('window');

// // // // keep keys lower-case; note "ewaste"
// // // const CATEGORY_META = {
// // //   metal:     { label: 'Metal',     emoji: '🛠️' },
// // //   plastic:   { label: 'Plastic',   emoji: '🧴' },
// // //   polythene: { label: 'Polythene', emoji: '🛍️' },
// // //   ewaste:    { label: 'E-waste',   emoji: '💻' },
// // //   clothes:   { label: 'Clothes',   emoji: '👕' },
// // //   paper:     { label: 'Paper',     emoji: '📄' },
// // //   regiform:  { label: 'Regiform',  emoji: '📦' },
// // // };

// // // export default function SubmissionSummaryScreen({ route, navigation }) {
// // //   const params       = route?.params ?? {};
// // //   const formId       = params.formId ?? '';
// // //   const categories   = params.categories ?? {};
// // //   const pointsEarned = Number(params.pointsEarned ?? 0);
// // //   const district     = params.district ?? '';
// // //   const city         = params.city ?? '';

// // //   const [loadingCenters, setLoadingCenters] = useState(false);

// // //   const items = useMemo(() => {
// // //     return Object.entries(categories)
// // //       .filter(([, v]) => Number(v) > 0)
// // //       .map(([k, v]) => {
// // //         const meta = CATEGORY_META[k] ?? { label: k, emoji: '♻️' };
// // //         return { key: k, kg: Number(v), ...meta };
// // //       });
// // //   }, [categories]);

// // //   const goHome = () => {
// // //     // Reset to MainTabs and target the Home tab/screen with a flash message.
// // //     // Adjust "screen: 'HomeScreen'" if your TabNavigator uses a different route name for Home.
// // //     navigation.reset({
// // //       index: 0,
// // //       routes: [
// // //         {
// // //           name: 'MainTabs',
// // //           params: {
// // //             screen: 'HomeScreen',
// // //             params: {
// // //               flash: {
// // //                 title: 'Form submitted!',
// // //                 message: `You earned ${pointsEarned.toFixed(1)} points.`,
// // //               },
// // //             },
// // //           },
// // //         },
// // //       ],
// // //     });
// // //   };

// // //   const goReuseIdeas = () => {
// // //     const itemKeys = Object.keys(categories || {});
// // //     navigation.navigate('ChatbotScreen', { items: itemKeys, city, district });
// // //   };

// // //   const handleFindCenters = async () => {
// // //     try {
// // //       setLoadingCenters(true);
// // //       const formKeys = Object.keys(categories);
// // //       const centers = await findNearbyCentersByCityDistrict({
// // //         city,
// // //         district,
// // //         formCategoriesKeys: formKeys,
// // //       });
// // //       navigation.navigate('CentersListScreen', { centers, city, district, formKeys });
// // //     } catch (e) {
// // //       Alert.alert('Error', e.message);
// // //     } finally {
// // //       setLoadingCenters(false);
// // //     }
// // //   };

// // //   return (
// // //     <View style={styles.root}>
// // //       <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

// // //       {/* Header */}
// // //       <View style={styles.headerRow}>
// // //         <TouchableOpacity onPress={goHome} style={styles.headerBtn}>
// // //           <Text style={styles.headerBtnText}>‹</Text>
// // //         </TouchableOpacity>
// // //         <Text style={styles.headerTitle}>GreenLoop</Text>
// // //         <View style={{ width: 40 }} />
// // //       </View>

// // //       <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
// // //         <View style={styles.panel}>
// // //           <View style={styles.badge}>
// // //             <Text style={{ fontSize: 24 }}>✅</Text>
// // //           </View>
// // //           <Text style={styles.title}>
// // //             Form Submitted{'\n'}Successfully!
// // //           </Text>
// // //           <Text style={styles.sub}>
// // //             Thank you for contributing to a sustainable{'\n'}future.
// // //           </Text>

// // //           {/* Details */}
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
// // //                 {formId ? `   •   #${formId.slice(0, 6).toUpperCase()}` : ''}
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

// // //           <TouchableOpacity
// // //             style={[styles.cta, { marginTop: 12, opacity: loadingCenters ? 0.7 : 1 }]}
// // //             onPress={handleFindCenters}
// // //             disabled={loadingCenters}
// // //           >
// // //             <Text style={styles.ctaIcon}>📍</Text>
// // //             <View style={{ flex: 1 }}>
// // //               <Text style={styles.ctaTitle}>Find Recycle Centers</Text>
// // //               <Text style={styles.ctaSub}>Locate nearby recycling facilities</Text>
// // //             </View>
// // //             {loadingCenters ? <ActivityIndicator /> : null}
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
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     paddingTop: 14,
// // //     paddingHorizontal: 12,
// // //     paddingBottom: 8,
// // //   },
// // //   headerBtn: {
// // //     width: 40,
// // //     height: 40,
// // //     borderRadius: 20,
// // //     backgroundColor: 'rgba(255,255,255,0.08)',
// // //     alignItems: 'center',
// // //     justifyContent: 'center',
// // //   },
// // //   headerBtnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
// // //   headerTitle: {
// // //     flex: 1,
// // //     textAlign: 'center',
// // //     color: '#e6f3d6',
// // //     fontSize: 20,
// // //     fontWeight: '800',
// // //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// // //   },

// // //   panel: {
// // //     backgroundColor: GREEN_CARD,
// // //     borderRadius: 18,
// // //     padding: 16,
// // //     shadowColor: '#000',
// // //     shadowOpacity: 0.25,
// // //     shadowRadius: 12,
// // //     shadowOffset: { width: 0, height: 10 },
// // //   },
// // //   badge: {
// // //     width: 56,
// // //     height: 56,
// // //     borderRadius: 28,
// // //     backgroundColor: 'rgba(255,255,255,0.1)',
// // //     alignSelf: 'center',
// // //     alignItems: 'center',
// // //     justifyContent: 'center',
// // //     marginTop: 4,
// // //     marginBottom: 8,
// // //   },
// // //   title: { color: '#a7d34d', fontWeight: '800', fontSize: 18, textAlign: 'center', lineHeight: 24 },
// // //   sub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 10 },

// // //   detailsBox: {
// // //     marginTop: 10,
// // //     borderRadius: 14,
// // //     borderWidth: 1,
// // //     borderColor: 'rgba(255,255,255,0.12)',
// // //     padding: 12,
// // //   },
// // //   detailsTitle: { color: '#cfe6b2', fontWeight: '800', textAlign: 'center', marginBottom: 8 },

// // //   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
// // //   itemCard: {
// // //     width: (width - 16 * 2 - 12 * 2 - 8) / 2,
// // //     borderRadius: 12,
// // //     borderWidth: 1,
// // //     borderColor: 'rgba(255,255,255,0.1)',
// // //     paddingVertical: 10,
// // //     paddingHorizontal: 12,
// // //     marginBottom: 10,
// // //     backgroundColor: '#0f2010',
// // //   },
// // //   itemEmoji: { fontSize: 22, textAlign: 'center' },
// // //   itemName: { color: '#e2e8f0', textAlign: 'center', marginTop: 4, fontWeight: '700' },
// // //   itemQty: { color: '#9fb180', textAlign: 'center', marginTop: 2, fontWeight: '700' },

// // //   pointsRow: {
// // //     marginTop: 8,
// // //     paddingVertical: 10,
// // //     borderRadius: 12,
// // //     backgroundColor: 'rgba(255,255,255,0.05)',
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     justifyContent: 'center',
// // //   },
// // //   star: { marginRight: 8, fontSize: 18 },
// // //   pointsLabel: { color: '#d8e7c3', fontWeight: '800', marginRight: 10 },
// // //   pointsVal: { color: '#fff', fontWeight: '900' },

// // //   locationNote: { color: '#b7caa0', marginTop: 8, textAlign: 'center' },
// // //   nextQ: { color: '#e7f2d9', textAlign: 'center', marginTop: 16, marginBottom: 8, fontWeight: '700' },

// // //   cta: {
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     paddingVertical: 14,
// // //     paddingHorizontal: 14,
// // //     borderRadius: 14,
// // //     borderWidth: 1,
// // //     borderColor: 'rgba(255,255,255,0.12)',
// // //     backgroundColor: '#0f2010',
// // //   },
// // //   ctaIcon: { fontSize: 18, marginRight: 12 },
// // //   ctaTitle: { color: '#e7f2d9', fontWeight: '800' },
// // //   ctaSub: { color: '#b7caa0', fontSize: 12 },

// // //   doneBtn: {
// // //     marginTop: 16,
// // //     height: 48,
// // //     borderRadius: 12,
// // //     alignItems: 'center',
// // //     justifyContent: 'center',
// // //     backgroundColor: GREEN_ACCENT,
// // //   },
// // //   doneTxt: { color: '#10270a', fontWeight: '900', letterSpacing: 0.7 },
// // // });

// // // components/screens/SubmissionSummaryScreen.js
// // import React, { useEffect, useMemo, useState } from 'react';
// // import {
// //   View, Text, StyleSheet, TouchableOpacity, ScrollView,
// //   Dimensions, StatusBar, Platform, ActivityIndicator, Alert
// // } from 'react-native';
// // import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// // import { findNearbyCentersByCityDistrict } from '../../services/centers';
// // import { auth, db } from '../../firebase';
// // import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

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
// //   const insets = useSafeAreaInsets();

// //   const params       = route?.params ?? {};
// //   const formId       = params.formId ?? '';
// //   const categories   = params.categories ?? {};
// //   const pointsEarned = Number(params.pointsEarned ?? 0);
// //   const district     = params.district ?? '';
// //   const city         = params.city ?? '';

// //   const [loadingCenters, setLoadingCenters] = useState(false);
// //   const [flash, setFlash] = useState(null);

// //   // Save a lightweight notification that matches your current Firestore rules
// //   const saveNotificationToFirebase = async (notificationData) => {
// //     try {
// //       const uid = auth.currentUser?.uid;
// //       if (!uid) return;

// //       await addDoc(collection(db, 'notifications'), {
// //         uid,
// //         title: notificationData.title || 'Form submitted',
// //         message: notificationData.message || '',
// //         isRead: false,
// //         createdAt: serverTimestamp(),
// //         // NOTE: If you later want to include more fields (like `type` or `payload`),
// //         // update your Firestore rules accordingly.
// //       });
// //     } catch (error) {
// //       console.log('[SubmissionSummary] notification write failed:', error?.code, error?.message);
// //       // Keep UX smooth even if notification fails silently
// //     }
// //   };

// //   useEffect(() => {
// //     if (route?.params?.flash) {
// //       setFlash(route.params.flash);
// //       saveNotificationToFirebase(route.params.flash);
// //       const t = setTimeout(() => setFlash(null), 10000);
// //       return () => clearTimeout(t);
// //     }
// //   }, [route?.params?.flash]);

// //   const items = useMemo(() => {
// //     return Object.entries(categories)
// //       .filter(([, v]) => Number(v) > 0)
// //       .map(([k, v]) => {
// //         const meta = CATEGORY_META[k] ?? { label: k, emoji: '♻️' };
// //         return { key: k, kg: Number(v), ...meta };
// //       });
// //   }, [categories]);

// //   const goHome = () => {
// //     // Restore your previous behavior: send optimistic points + flash to HomeScreen
// //     navigation.reset({
// //       index: 0,
// //       routes: [{
// //         name: 'HomeScreen',
// //         params: {
// //           addPoints: pointsEarned,
// //           flash: {
// //             title: 'Points added',
// //             message: `+${pointsEarned.toFixed(1)} pts for your latest submission`,
// //             type: 'success',
// //           },
// //         },
// //       }],
// //     });
// //   };

// //   const goReuseIdeas = () => {
// //     const itemKeys = Object.keys(categories || {});
// //     navigation.navigate('ChatbotScreen', { items: itemKeys, city, district });
// //   };

// //   const handleFindCenters = async () => {
// //     try {
// //       setLoadingCenters(true);
// //       const formKeys = Object.keys(categories);
// //       const centers = await findNearbyCentersByCityDistrict({
// //         city, district, formCategoriesKeys: formKeys,
// //       });

// //       console.log('[SubmissionSummary] centers fetched:', centers?.length ?? 0);
// //       // Navigate even if 0 results so the user sees the list screen's empty state
// //       navigation.navigate('CentersListScreen', { centers: centers || [], city, district, formKeys });
// //     } catch (e) {
// //       console.log('[SubmissionSummary] find centers error:', e);
// //       Alert.alert('Error', e?.message || 'Failed to load centers.');
// //     } finally {
// //       setLoadingCenters(false);
// //     }
// //   };

// //   return (
// //     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
// //       <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

// //       {/* Notch-safe header */}
// //       <View style={[styles.headerRow, { paddingTop: insets.top + 2 }]}>
// //         <TouchableOpacity onPress={goHome} style={styles.headerBtn}>
// //           <Text style={styles.headerBtnText}>‹</Text>
// //         </TouchableOpacity>
// //         <Text style={styles.headerTitle}>GreenLoop</Text>
// //         <View style={{ width: 40 }} />
// //       </View>

// //       {flash && (
// //         <View style={styles.flashWrap}>
// //           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
// //           <View style={{ flex: 1 }}>
// //             <Text style={styles.flashTitle}>{flash.title}</Text>
// //             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
// //           </View>
// //           <TouchableOpacity onPress={() => setFlash(null)}>
// //             <Text style={styles.flashClose}>✕</Text>
// //           </TouchableOpacity>
// //         </View>
// //       )}

// //       <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 28 }}>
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
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   safeRoot: { flex: 1, backgroundColor: GREEN_BG },

// //   headerRow: {
// //     flexDirection: 'row', alignItems: 'center',
// //     paddingHorizontal: 12, paddingBottom: 8,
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

// //   // flash styles (match Home)
// //   flashWrap: {
// //     marginHorizontal: 16, marginTop: 8, marginBottom: 8,
// //     padding: 12, borderRadius: 14, backgroundColor: '#113018',
// //     borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
// //     flexDirection: 'row', alignItems: 'center',
// //   },
// //   flashBadge: {
// //     width: 32, height: 32, borderRadius: 16, backgroundColor: '#0f2010',
// //     alignItems: 'center', justifyContent: 'center', marginRight: 10,
// //   },
// //   flashTitle: { color: '#eaf7de', fontWeight: '900' },
// //   flashMsg: { color: '#cfe6b2', marginTop: 2 },
// //   flashClose: { color: '#cfe6b2', fontWeight: '900', fontSize: 16, paddingHorizontal: 6 },
// // });

// // components/screens/SubmissionSummaryScreen.js
// import React, { useEffect, useMemo, useState } from 'react';
// import {
//   View, Text, StyleSheet, TouchableOpacity, ScrollView,
//   Dimensions, StatusBar, Platform, ActivityIndicator, Alert
// } from 'react-native';
// import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// import { findNearbyCentersByCityDistrict } from '../../services/centers';
// import { auth, db } from '../../firebase';
// import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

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
//   const insets = useSafeAreaInsets();

//   const params       = route?.params ?? {};
//   const formId       = params.formId ?? '';
//   const categories   = params.categories ?? {};
//   const pointsEarned = Number(params.pointsEarned ?? 0);
//   const district     = params.district ?? '';
//   const city         = params.city ?? '';

//   const [loadingCenters, setLoadingCenters] = useState(false);
//   const [flash, setFlash] = useState(null);

//   const saveNotificationToFirebase = async (notificationData) => {
//     try {
//       const uid = auth.currentUser?.uid;
//       if (!uid) return;

//       await addDoc(collection(db, 'notifications'), {
//         uid,
//         title: notificationData.title || 'Form submitted',
//         message: notificationData.message || '',
//         isRead: false,
//         createdAt: serverTimestamp(),
//       });
//     } catch (error) {
//       console.log('[SubmissionSummary] notification write failed:', error?.code, error?.message);
//     }
//   };

//   useEffect(() => {
//     if (route?.params?.flash) {
//       setFlash(route.params.flash);
//       saveNotificationToFirebase(route.params.flash);
//       const t = setTimeout(() => setFlash(null), 10000);
//       return () => clearTimeout(t);
//     }
//   }, [route?.params?.flash]);

//   const items = useMemo(() => {
//     return Object.entries(categories)
//       .filter(([, v]) => Number(v) > 0)
//       .map(([k, v]) => {
//         const meta = CATEGORY_META[k] ?? { label: k, emoji: '♻️' };
//         return { key: k, kg: Number(v), ...meta };
//       });
//   }, [categories]);

//   const goHome = () => {
//     // NOTE: We DO NOT pass addPoints anymore to avoid a second Firestore increment.
//     navigation.reset({
//       index: 0,
//       routes: [{
//         name: 'HomeScreen',
//         params: {
//           // purely visual flash; HomeScreen will not persist any points
//           flash: {
//             title: 'Points added',
//             message: `+${pointsEarned.toFixed(1)} pts for your latest submission`,
//             type: 'success',
//           },
//           // Optional: if you still want a brief optimistic UI bump without any writes:
//           addPoints: pointsEarned, // HomeScreen now treats this as UI-only and never writes.
//         },
//       }],
//     });
//   };

//   const goReuseIdeas = () => {
//     const itemKeys = Object.keys(categories || {});
//     navigation.navigate('ChatbotScreen', { items: itemKeys, city, district });
//   };

//   const handleFindCenters = async () => {
//     try {
//       setLoadingCenters(true);
//       const formKeys = Object.keys(categories);
//       const centers = await findNearbyCentersByCityDistrict({
//         city, district, formCategoriesKeys: formKeys,
//       });

//       navigation.navigate('CentersListScreen', { centers: centers || [], city, district, formKeys });
//     } catch (e) {
//       console.log('[SubmissionSummary] find centers error:', e);
//       Alert.alert('Error', e?.message || 'Failed to load centers.');
//     } finally {
//       setLoadingCenters(false);
//     }
//   };

//   return (
//     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
//       <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

//       {/* Notch-safe header */}
//       <View style={[styles.headerRow, { paddingTop: insets.top + 2 }]}>
//         <TouchableOpacity onPress={goHome} style={styles.headerBtn}>
//           <Text style={styles.headerBtnText}>‹</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>GreenLoop</Text>
//         <View style={{ width: 40 }} />
//       </View>

//       {flash && (
//         <View style={styles.flashWrap}>
//           <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>✅</Text></View>
//           <View style={{ flex: 1 }}>
//             <Text style={styles.flashTitle}>{flash.title}</Text>
//             {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
//           </View>
//           <TouchableOpacity onPress={() => setFlash(null)}>
//             <Text style={styles.flashClose}>✕</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 28 }}>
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
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeRoot: { flex: 1, backgroundColor: GREEN_BG },

//   headerRow: {
//     flexDirection: 'row', alignItems: 'center',
//     paddingHorizontal: 12, paddingBottom: 8,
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

//   // flash styles (match Home)
//   flashWrap: {
//     marginHorizontal: 16, marginTop: 8, marginBottom: 8,
//     padding: 12, borderRadius: 14, backgroundColor: '#113018',
//     borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
//     flexDirection: 'row', alignItems: 'center',
//   },
//   flashBadge: {
//     width: 32, height: 32, borderRadius: 16, backgroundColor: '#0f2010',
//     alignItems: 'center', justifyContent: 'center', marginRight: 10,
//   },
//   flashTitle: { color: '#eaf7de', fontWeight: '900' },
//   flashMsg: { color: '#cfe6b2', marginTop: 2 },
//   flashClose: { color: '#cfe6b2', fontWeight: '900', fontSize: 16, paddingHorizontal: 6 },
// });

// components/screens/SubmissionSummaryScreen.js
import React, { useEffect, useMemo, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Dimensions, StatusBar, Platform, ActivityIndicator, Alert
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { findNearbyCentersByCityDistrict } from '../../services/centers';
import { auth, db } from '../../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const { width } = Dimensions.get('window');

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

  const params       = route?.params ?? {};
  const formId       = params.formId ?? '';
  const categories   = params.categories ?? {};
  const pointsEarned = Number(params.pointsEarned ?? 0);
  const district     = params.district ?? '';
  const city         = params.city ?? '';

  const [loadingCenters, setLoadingCenters] = useState(false);
  const [flash, setFlash] = useState({ title: 'Points added', message: `+${pointsEarned.toFixed(1)} pts for your latest submission` });

  // Optional: store a notification; failure is silent
  const saveNotificationToFirebase = async (notificationData) => {
    try {
      const uid = auth.currentUser?.uid;
      if (!uid) return;
      await addDoc(collection(db, 'notifications'), {
        uid,
        title: notificationData.title || 'Form submitted',
        message: notificationData.message || '',
        isRead: false,
        createdAt: serverTimestamp(),
      });
    } catch {}
  };

  useEffect(() => {
    flash && saveNotificationToFirebase(flash);
    const t = setTimeout(() => setFlash(null), 8000);
    return () => clearTimeout(t);
  }, []);

  const items = useMemo(() => {
    return Object.entries(categories)
      .filter(([, v]) => Number(v) > 0)
      .map(([k, v]) => {
        const meta = CATEGORY_META[k] ?? { label: k, emoji: '♻️' };
        return { key: k, kg: Number(v), ...meta };
      });
  }, [categories]);

  const goHome = () => {
    // IMPORTANT: do NOT send addPoints, to avoid any client-side bumps.
    navigation.reset({ index: 0, routes: [{ name: 'HomeScreen' }] });
  };

  const goReuseIdeas = () => {
    const itemKeys = Object.keys(categories || {});
    navigation.navigate('ChatbotScreen', { items: itemKeys, city, district });
  };

  const handleFindCenters = async () => {
    try {
      setLoadingCenters(true);
      const formKeys = Object.keys(categories);
      const centers = await findNearbyCentersByCityDistrict({
        city, district, formCategoriesKeys: formKeys,
      });
      navigation.navigate('CentersListScreen', { centers: centers || [], city, district, formKeys });
    } catch (e) {
      Alert.alert('Error', e?.message || 'Failed to load centers.');
    } finally {
      setLoadingCenters(false);
    }
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
      <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />
      <View style={[styles.headerRow, { paddingTop: insets.top + 2 }]}>
        <TouchableOpacity onPress={goHome} style={styles.headerBtn}>
          <Text style={styles.headerBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>GreenLoop</Text>
        <View style={{ width: 40 }} />
      </View>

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

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 28 }}>
        <View style={styles.panel}>
          <View style={styles.badge}><Text style={{ fontSize: 24 }}>✅</Text></View>
          <Text style={styles.title}>Form Submitted{'\n'}Successfully!</Text>
          <Text style={styles.sub}>Thank you for contributing to a sustainable{'\n'}future.</Text>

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
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingBottom: 8 },
  headerBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' },
  headerBtnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  headerTitle: { flex: 1, textAlign: 'center', color: '#e6f3d6', fontSize: 20, fontWeight: '800', fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }) },

  panel: { backgroundColor: GREEN_CARD, borderRadius: 18, padding: 16, shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 12, shadowOffset: { width: 0, height: 10 } },
  badge: { width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.1)', alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginTop: 4, marginBottom: 8 },
  title: { color: '#a7d34d', fontWeight: '800', fontSize: 18, textAlign: 'center', lineHeight: 24 },
  sub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 10 },

  detailsBox: { marginTop: 10, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', padding: 12 },
  detailsTitle: { color: '#cfe6b2', fontWeight: '800', textAlign: 'center', marginBottom: 8 },
  itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  itemCard: { width: (width - 16 * 2 - 12 * 2 - 8) / 2, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', paddingVertical: 10, paddingHorizontal: 12, marginBottom: 10, backgroundColor: '#0f2010' },
  itemEmoji: { fontSize: 22, textAlign: 'center' },
  itemName: { color: '#e2e8f0', textAlign: 'center', marginTop: 4, fontWeight: '700' },
  itemQty: { color: '#9fb180', textAlign: 'center', marginTop: 2, fontWeight: '700' },

  pointsRow: { marginTop: 8, paddingVertical: 10, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.05)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  star: { marginRight: 8, fontSize: 18 },
  pointsLabel: { color: '#d8e7c3', fontWeight: '800', marginRight: 10 },
  pointsVal: { color: '#fff', fontWeight: '900' },

  locationNote: { color: '#b7caa0', marginTop: 8, textAlign: 'center' },
  nextQ: { color: '#e7f2d9', textAlign: 'center', marginTop: 16, marginBottom: 8, fontWeight: '700' },

  cta: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', backgroundColor: '#0f2010' },
  ctaIcon: { fontSize: 18, marginRight: 12 },
  ctaTitle: { color: '#e7f2d9', fontWeight: '800' },
  ctaSub: { color: '#b7caa0', fontSize: 12 },

  doneBtn: { marginTop: 16, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: GREEN_ACCENT },
  doneTxt: { color: '#10270a', fontWeight: '900', letterSpacing: 0.7 },

  flashWrap: { marginHorizontal: 16, marginTop: 8, marginBottom: 8, padding: 12, borderRadius: 14, backgroundColor: '#113018', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', flexDirection: 'row', alignItems: 'center' },
  flashBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#0f2010', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  flashTitle: { color: '#eaf7de', fontWeight: '900' },
  flashMsg: { color: '#cfe6b2', marginTop: 2 },
  flashClose: { color: '#cfe6b2', fontWeight: '900', fontSize: 16, paddingHorizontal: 6 },
});
