// // import React, { useEffect, useMemo, useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   FlatList,
// //   TouchableOpacity,
// //   Linking,
// //   ActivityIndicator,
// //   TextInput,
  
// //   Platform,
// // } from 'react-native';
// // import { useRoute, useNavigation } from '@react-navigation/native';
// // import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// // import { collection, getDocs, orderBy, query } from 'firebase/firestore';
// // import { db } from '../../firebase';

// // const BG = '#1E2500';
// // const CARD = '#12301f';
// // const CHIP = '#133222';
// // const CHIP_ACTIVE = '#1b4d32';
// // const SOFT = 'rgba(255,255,255,0.08)';

// // const norm = (s) => (s || '').toString().trim().toLowerCase();

// // export default function CentersListScreen() {
// //   const navigation = useNavigation();
// //   const insets = useSafeAreaInsets();
// //   const { params } = useRoute();

// //   // From the recycle form / summary screen
// //   const city = params?.city || '';
// //   const district = params?.district || '';

// //   // UI state
// //   const [mode, setMode] = useState('nearby'); // 'nearby' | 'all'
// //   const [search, setSearch] = useState('');

// //   // Data
// //   const [allList, setAllList] = useState([]);
// //   const [loadingAll, setLoadingAll] = useState(true);

// //   // Load ALL centers once (we'll filter locally for "nearby")
// //   useEffect(() => {
// //     let mounted = true;
// //     (async () => {
// //       try {
// //         setLoadingAll(true);
// //         const q = query(collection(db, 'recycleCenters'), orderBy('name'));
// //         const snap = await getDocs(q);
// //         const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// //         if (mounted) setAllList(list);
// //       } finally {
// //         if (mounted) setLoadingAll(false);
// //       }
// //     })();
// //     return () => { mounted = false; };
// //   }, []);

// //   // Nearby list: every center whose district (or city) equals the user's district/city
// //   const nd = norm(district);
// //   const nc = norm(city);

// //   const nearbyList = useMemo(() => {
// //     if (!allList.length) return [];
// //     return allList.filter((c) => {
// //       const cd = norm(c.location?.district);
// //       const cc = norm(c.location?.city);
// //       // district match preferred; fall back to city match if user gave a city
// //       return (nd && cd === nd) || (nc && cc === nc);
// //     });
// //   }, [allList, nd, nc]);

// //   // Pick base list based on mode
// //   const base = mode === 'nearby' ? nearbyList : allList;

// //   // Search filter
// //   const shown = useMemo(() => {
// //     const q = norm(search);
// //     if (!q) return base;
// //     const has = (s) => norm(s).includes(q);
// //     return base.filter((c) => {
// //       const name = c.name || '';
// //       const city = c.location?.city || '';
// //       const district = c.location?.district || '';
// //       const items = (c.acceptedItems || []).join(' ');
// //       return has(name) || has(city) || has(district) || has(items);
// //     });
// //   }, [base, search]);

// //   const loading = loadingAll;

// //   return (
// //     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
// //       <View style={styles.bg}>
// //         {/* Header (safe for notch) */}
// //         <View style={[styles.header, { paddingTop: insets.top + 8 }]}> 
// //           <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
// //             <Text style={styles.iconTxt}>‹</Text>
// //           </TouchableOpacity>

// //           <Text style={styles.title}>Recycle Centers</Text>

// //           <View style={styles.circleBtn}><Text style={styles.iconTxt}>🔍</Text></View>
// //         </View>

// //         {/* subline */}
// //         <Text style={styles.sub}>
// //           {mode === 'nearby'
// //             ? `${city ? `${city}, ` : ''}${district || ''}`
// //             : 'All centers in database'}
// //         </Text>

// //         {/* filter chips */}
// //         <View style={styles.chipsRow}>
// //           <TouchableOpacity
// //             onPress={() => setMode('nearby')}
// //             style={[styles.chip, mode === 'nearby' && styles.chipActive]}
// //           >
// //             <Text style={[styles.chipText, mode === 'nearby' && styles.chipTextActive]}>
// //               Nearby ({nearbyList.length})
// //             </Text>
// //           </TouchableOpacity>

// //           <TouchableOpacity
// //             onPress={() => setMode('all')}
// //             style={[styles.chip, mode === 'all' && styles.chipActive]}
// //           >
// //             <Text style={[styles.chipText, mode === 'all' && styles.chipTextActive]}>
// //               All centers ({allList.length})
// //             </Text>
// //           </TouchableOpacity>
// //         </View>

// //         {/* search */}
// //         <View style={styles.searchBar}>
// //           <TextInput
// //             placeholder="Search by name, city, district, or item..."
// //             placeholderTextColor="#9fb5a4"
// //             style={styles.searchInput}
// //             value={search}
// //             onChangeText={setSearch}
// //           />
// //         </View>

// //         {loading ? (
// //           <ActivityIndicator style={{ marginTop: 16 }} color="#e7f2d9" />
// //         ) : shown.length === 0 ? (
// //           <Text style={styles.empty}>No centers found.</Text>
// //         ) : (
// //           <FlatList
// //             contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 24 }}
// //             data={shown}
// //             keyExtractor={(item) => item.id}
// //             renderItem={({ item }) => <CenterCard c={item} />}
// //             ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
// //           />
// //         )}
// //       </View>
// //     </SafeAreaView>
// //   );
// // }

// // function CenterCard({ c }) {
// //   const open = (url) => url && Linking.openURL(url).catch(() => {});
// //   const phone = String(c.contactNumber || '').replace(/\s+/g, '');
// //   const email = c.email || '';
// //   const website = c.website || '';
// //   const web = () => {
// //     if (!website) return;
// //     const url = /^(http|https):\/\//i.test(website) ? website : `https://${website}`;
// //     open(url);
// //   };

// //   return (
// //     <View style={styles.card}>
// //       <Text style={styles.cardTitle}>{c.name || 'Recycling Center'}</Text>

// //       {c.location?.city || c.location?.district ? (
// //         <Text style={styles.line}>
// //           📍 {c.address || ''}{c.address ? ', ' : ''}
// //           {c.location?.city}{c.location?.district ? `, ${c.location.district}` : ''}
// //         </Text>
// //       ) : null}

// //       {c.contactNumber ? (
// //         <Text style={styles.line} onPress={() => open(`tel:${phone}`)}>☎️ {c.contactNumber}</Text>
// //       ) : null}
// //       {c.email ? (
// //         <Text style={styles.line} onPress={() => open(`mailto:${email}`)}>✉️ {c.email}</Text>
// //       ) : null}
// //       {c.website ? (
// //         <Text style={[styles.line, styles.link]} onPress={web}>
// //           🔗 {c.website}
// //         </Text>
// //       ) : null}

// //       {/* accepted items */}
// //       <View style={styles.itemsWrap}>
// //         {(c.acceptedItems || []).map((it) => (
// //           <View key={it} style={styles.itemChip}>
// //             <Text style={styles.itemText}>{it}</Text>
// //           </View>
// //         ))}
// //       </View>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   safeRoot: { flex: 1, backgroundColor: BG },
// //   bg: { flex: 1 },
// //   bgImg: { opacity: 0.28 },

// //   header: {
// //     paddingBottom: 10,
// //     paddingHorizontal: 16,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: '#809C13',
// //   },
// //   circleBtn: {
// //     width: 42, height: 42, borderRadius: 21,
// //     backgroundColor: SOFT, alignItems: 'center', justifyContent: 'center',
// //   },
// //   iconTxt: { color: '#e7f2d9', fontSize: 18, fontWeight: '900' },
// //   title: {
// //     flex: 1, textAlign: 'center', color: '#e7f2d9',
// //     fontSize: 20, fontWeight: '800',
// //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// //   },
// //   sub: { color: '#b6c9b8', textAlign: 'center', marginTop: 6 },

// //   chipsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 8 },
// //   chip: { backgroundColor: CHIP, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16 },
// //   chipActive: { backgroundColor: CHIP_ACTIVE },
// //   chipText: { color: '#cde4d2', fontWeight: '700' },
// //   chipTextActive: { color: '#fff' },

// //   searchBar: {
// //     marginHorizontal: 16, marginTop: 10,
// //     borderRadius: 12, borderWidth: 1, borderColor: SOFT,
// //     backgroundColor: 'rgba(255,255,255,0.08)',
// //   },
// //   searchInput: {
// //     paddingHorizontal: 12, paddingVertical: 10,
// //     color: '#e7f2d9', fontSize: 14,
// //   },

// //   empty: { color: '#cde4d2', textAlign: 'center', marginTop: 24 },

// //   card: {
// //     backgroundColor: CARD, borderRadius: 16, padding: 14,
// //     borderWidth: 1, borderColor: SOFT,
// //   },
// //   cardTitle: { color: '#e7f2d9', fontSize: 16, fontWeight: '800', marginBottom: 8 },
// //   line: { color: '#cde4d2', marginTop: 2 },
// //   link: { textDecorationLine: 'underline' },

// //   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
// //   itemChip: { backgroundColor: CHIP_ACTIVE, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14 },
// //   itemText: { color: '#e7f2d9', fontWeight: '700' },
// // });




// // import React, { useEffect, useMemo, useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   FlatList,
// //   TouchableOpacity,
// //   Linking,
// //   ActivityIndicator,
// //   TextInput,
// //   Platform,
// //   ImageBackground,
// // } from 'react-native';
// // import { useRoute, useNavigation } from '@react-navigation/native';
// // import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// // import { collection, getDocs, orderBy, query } from 'firebase/firestore';
// // import { db } from '../../firebase';

// // const BG = '#1E2500';
// // const CARD = '#1E2500';
// // const CHIP = '#1E2500';
// // const CHIP_ACTIVE = '#1E2500';
// // const ACCENT = '#809C13';
// // const SOFT = 'rgba(255,255,255,0.08)';

// // const norm = (s) => (s || '').toString().trim().toLowerCase();

// // export default function CentersListScreen() {
// //   const navigation = useNavigation();
// //   const insets = useSafeAreaInsets();
// //   const { params } = useRoute();

// //   const city = params?.city || '';
// //   const district = params?.district || '';

// //   const [mode, setMode] = useState('nearby');
// //   const [search, setSearch] = useState('');
// //   const [allList, setAllList] = useState([]);
// //   const [loadingAll, setLoadingAll] = useState(true);

// //   useEffect(() => {
// //     let mounted = true;
// //     (async () => {
// //       try {
// //         setLoadingAll(true);
// //         const q = query(collection(db, 'recycleCenters'), orderBy('name'));
// //         const snap = await getDocs(q);
// //         const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// //         if (mounted) setAllList(list);
// //       } finally {
// //         if (mounted) setLoadingAll(false);
// //       }
// //     })();
// //     return () => { mounted = false; };
// //   }, []);

// //   const nd = norm(district);
// //   const nc = norm(city);

// //   const nearbyList = useMemo(() => {
// //     if (!allList.length) return [];
// //     return allList.filter((c) => {
// //       const cd = norm(c.location?.district);
// //       const cc = norm(c.location?.city);
// //       return (nd && cd === nd) || (nc && cc === nc);
// //     });
// //   }, [allList, nd, nc]);

// //   const base = mode === 'nearby' ? nearbyList : allList;

// //   const shown = useMemo(() => {
// //     const q = norm(search);
// //     if (!q) return base;
// //     const has = (s) => norm(s).includes(q);
// //     return base.filter((c) => {
// //       const name = c.name || '';
// //       const city = c.location?.city || '';
// //       const district = c.location?.district || '';
// //       const items = (c.acceptedItems || []).join(' ');
// //       return has(name) || has(city) || has(district) || has(items);
// //     });
// //   }, [base, search]);

// //   const loading = loadingAll;

// //   return (
// //     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
// //       <ImageBackground
// //         source={require('../../assets/background_final.png')}
// //         style={StyleSheet.absoluteFill}
// //         resizeMode="cover"
// //       >
// //         <View style={styles.bg}>
// //           {/* Header */}
// //           <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
// //             <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
// //               <Text style={styles.iconTxt}>‹</Text>
// //             </TouchableOpacity>

// //             <Text style={styles.title}>Recycle Centers</Text>

// //             <View style={styles.circleBtn}><Text style={styles.iconTxt}>🔍</Text></View>
// //           </View>

// //           <Text style={styles.sub}>
// //             {mode === 'nearby'
// //               ? `${city ? `${city}, ` : ''}${district || ''}`
// //               : 'All centers in database'}
// //           </Text>

// //           {/* filter chips */}
// //           <View style={styles.chipsRow}>
// //             <TouchableOpacity
// //               onPress={() => setMode('nearby')}
// //               style={[styles.chip, mode === 'nearby' && styles.chipActive]}
// //             >
// //               <Text style={[styles.chipText, mode === 'nearby' && styles.chipTextActive]}>
// //                 Nearby ({nearbyList.length})
// //               </Text>
// //             </TouchableOpacity>

// //             <TouchableOpacity
// //               onPress={() => setMode('all')}
// //               style={[styles.chip, mode === 'all' && styles.chipActive]}
// //             >
// //               <Text style={[styles.chipText, mode === 'all' && styles.chipTextActive]}>
// //                 All centers ({allList.length})
// //               </Text>
// //             </TouchableOpacity>
// //           </View>

// //           {/* search */}
// //           <View style={styles.searchBar}>
// //             <TextInput
// //               placeholder="Search by name, city, district, or item..."
// //               placeholderTextColor="#9fb5a4"
// //               style={styles.searchInput}
// //               value={search}
// //               onChangeText={setSearch}
// //             />
// //           </View>

// //           {loading ? (
// //             <ActivityIndicator style={{ marginTop: 16 }} color="#e7f2d9" />
// //           ) : shown.length === 0 ? (
// //             <Text style={styles.empty}>No centers found.</Text>
// //           ) : (
// //             <FlatList
// //               contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 24 }}
// //               data={shown}
// //               keyExtractor={(item) => item.id}
// //               renderItem={({ item }) => <CenterCard c={item} />}
// //               ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
// //             />
// //           )}
// //         </View>
// //       </ImageBackground>
// //     </SafeAreaView>
// //   );
// // }

// // function CenterCard({ c }) {
// //   const open = (url) => url && Linking.openURL(url).catch(() => {});
// //   const phone = String(c.contactNumber || '').replace(/\s+/g, '');
// //   const email = c.email || '';
// //   const website = c.website || '';
// //   const web = () => {
// //     if (!website) return;
// //     const url = /^(http|https):\/\//i.test(website) ? website : `https://${website}`;
// //     open(url);
// //   };

// //   return (
// //     <View style={styles.card}>
// //       <Text style={styles.cardTitle}>{c.name || 'Recycling Center'}</Text>

// //       {c.location?.city || c.location?.district ? (
// //         <Text style={styles.line}>
// //           📍 {c.address || ''}{c.address ? ', ' : ''}
// //           {c.location?.city}{c.location?.district ? `, ${c.location.district}` : ''}
// //         </Text>
// //       ) : null}

// //       {c.contactNumber ? (
// //         <Text style={styles.line} onPress={() => open(`tel:${phone}`)}>☎️ {c.contactNumber}</Text>
// //       ) : null}
// //       {c.email ? (
// //         <Text style={styles.line} onPress={() => open(`mailto:${email}`)}>✉️ {c.email}</Text>
// //       ) : null}
// //       {c.website ? (
// //         <Text style={[styles.line, styles.link]} onPress={web}>
// //           🔗 {c.website}
// //         </Text>
// //       ) : null}

// //       {/* accepted items */}
// //       <View style={styles.itemsWrap}>
// //         {(c.acceptedItems || []).map((it) => (
// //           <View key={it} style={styles.itemChip}>
// //             <Text style={styles.itemText}>{it}</Text>
// //           </View>
// //         ))}
// //       </View>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   safeRoot: { flex: 1, backgroundColor: BG },
// //   bg: { flex: 1 },

// //   header: {
// //     paddingBottom: 10,
// //     paddingHorizontal: 16,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: ACCENT,
// //   },
// //   circleBtn: {
// //     width: 42, height: 42, borderRadius: 21,
// //     backgroundColor: SOFT, alignItems: 'center', justifyContent: 'center',
// //   },
// //   iconTxt: { color: '#e7f2d9', fontSize: 18, fontWeight: '900' },
// //   title: {
// //     flex: 1, textAlign: 'center', color: '#e7f2d9',
// //     fontSize: 20, fontWeight: '800',
// //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// //   },
// //   sub: { color: '#b6c9b8', textAlign: 'center', marginTop: 6 },

// //   chipsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 8 },
// //   chip: {
// //     backgroundColor: CHIP,
// //     paddingHorizontal: 12,
// //     paddingVertical: 8,
// //     borderRadius: 16,
// //     borderWidth: 1,
// //     borderColor: ACCENT,
// //   },
// //   chipActive: { backgroundColor: CHIP_ACTIVE },
// //   chipText: { color: '#cde4d2', fontWeight: '700' },
// //   chipTextActive: { color: '#fff' },

// //   searchBar: {
// //     marginHorizontal: 16, marginTop: 10,
// //     borderRadius: 12, borderWidth: 1, borderColor: SOFT,
// //     backgroundColor: 'rgba(255,255,255,0.08)',
// //   },
// //   searchInput: {
// //     paddingHorizontal: 12, paddingVertical: 10,
// //     color: '#e7f2d9', fontSize: 14,
// //   },

// //   empty: { color: '#cde4d2', textAlign: 'center', marginTop: 24 },

// //   card: {
// //     backgroundColor: CARD,
// //     borderRadius: 16,
// //     padding: 14,
// //     borderWidth: 1,
// //     borderColor: ACCENT,
// //   },
// //   cardTitle: { color: '#e7f2d9', fontSize: 16, fontWeight: '800', marginBottom: 8 },
// //   line: { color: '#cde4d2', marginTop: 2 },
// //   link: { textDecorationLine: 'underline' },

// //   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
// //   itemChip: {
// //     backgroundColor: CHIP_ACTIVE,
// //     paddingHorizontal: 10,
// //     paddingVertical: 6,
// //     borderRadius: 14,
// //     borderWidth: 1,
// //     borderColor: ACCENT,
// //   },
// //   itemText: { color: '#e7f2d9', fontWeight: '700' },
// // });
// // import React, { useEffect, useMemo, useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   FlatList,
// //   TouchableOpacity,
// //   Linking,
// //   ActivityIndicator,
// //   TextInput,
// //   Platform,
// //   ImageBackground,
// // } from 'react-native';
// // import { useRoute, useNavigation } from '@react-navigation/native';
// // import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// // import { collection, getDocs, orderBy, query } from 'firebase/firestore';
// // import { db } from '../../firebase';

// // const BG = '#1E2500';
// // const CARD = '#1E2500';
// // const CHIP = '#1E2500';
// // const CHIP_ACTIVE = '#1E2500';
// // const ACCENT = '#809C13';
// // const SOFT = 'rgba(255,255,255,0.08)';

// // const norm = (s) => (s || '').toString().trim().toLowerCase();

// // export default function CentersListScreen() {
// //   const navigation = useNavigation();
// //   const insets = useSafeAreaInsets();
// //   const { params } = useRoute();

// //   const city = params?.city || '';
// //   const district = params?.district || '';

// //   const [mode, setMode] = useState('nearby');
// //   const [search, setSearch] = useState('');
// //   const [allList, setAllList] = useState([]);
// //   const [loadingAll, setLoadingAll] = useState(true);

// //   useEffect(() => {
// //     let mounted = true;
// //     (async () => {
// //       try {
// //         setLoadingAll(true);
// //         const q = query(collection(db, 'recycleCenters'), orderBy('name'));
// //         const snap = await getDocs(q);
// //         const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// //         if (mounted) setAllList(list);
// //       } finally {
// //         if (mounted) setLoadingAll(false);
// //       }
// //     })();
// //     return () => { mounted = false; };
// //   }, []);

// //   const nd = norm(district);
// //   const nc = norm(city);

// //   const nearbyList = useMemo(() => {
// //     if (!allList.length) return [];
// //     return allList.filter((c) => {
// //       const cd = norm(c.location?.district);
// //       const cc = norm(c.location?.city);
// //       return (nd && cd === nd) || (nc && cc === nc);
// //     });
// //   }, [allList, nd, nc]);

// //   const base = mode === 'nearby' ? nearbyList : allList;

// //   const shown = useMemo(() => {
// //     const q = norm(search);
// //     if (!q) return base;
// //     const has = (s) => norm(s).includes(q);
// //     return base.filter((c) => {
// //       const name = c.name || '';
// //       const city = c.location?.city || '';
// //       const district = c.location?.district || '';
// //       const items = (c.acceptedItems || []).join(' ');
// //       return has(name) || has(city) || has(district) || has(items);
// //     });
// //   }, [base, search]);

// //   const loading = loadingAll;

// //   return (
// //     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
// //       <ImageBackground
// //         source={require('../../assets/background_final.png')}
// //         style={StyleSheet.absoluteFill}
// //         resizeMode="cover"
// //       >
// //         <View style={styles.bg}>
// //           {/* Header */}
// //           <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
// //             <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
// //               <Text style={styles.iconTxt}>‹</Text>
// //             </TouchableOpacity>

// //             <Text style={styles.title}>Recycle Centers</Text>

// //             <View style={styles.circleBtn}><Text style={styles.iconTxt}>🔍</Text></View>
// //           </View>

// //           <Text style={styles.sub}>
// //             {mode === 'nearby'
// //               ? `${city ? `${city}, ` : ''}${district || ''}`
// //               : 'All centers in database'}
// //           </Text>

// //           {/* filter chips */}
// //           <View style={styles.chipsRow}>
// //             <TouchableOpacity
// //               onPress={() => setMode('nearby')}
// //               style={[styles.chip, mode === 'nearby' && styles.chipActive]}
// //             >
// //               <Text style={[styles.chipText, mode === 'nearby' && styles.chipTextActive]}>
// //                 Nearby ({nearbyList.length})
// //               </Text>
// //             </TouchableOpacity>

// //             <TouchableOpacity
// //               onPress={() => setMode('all')}
// //               style={[styles.chip, mode === 'all' && styles.chipActive]}
// //             >
// //               <Text style={[styles.chipText, mode === 'all' && styles.chipTextActive]}>
// //                 All centers ({allList.length})
// //               </Text>
// //             </TouchableOpacity>
// //           </View>

// //           {/* search */}
// //           <View style={styles.searchBar}>
// //             <TextInput
// //               placeholder="Search by name, city, district, or item..."
// //               placeholderTextColor="#9fb5a4"
// //               style={styles.searchInput}
// //               value={search}
// //               onChangeText={setSearch}
// //             />
// //           </View>

// //           {loading ? (
// //             <ActivityIndicator style={{ marginTop: 16 }} color="#e7f2d9" />
// //           ) : shown.length === 0 ? (
// //             <Text style={styles.empty}>No centers found.</Text>
// //           ) : (
// //             <FlatList
// //               contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 24 }}
// //               data={shown}
// //               keyExtractor={(item) => item.id}
// //               renderItem={({ item }) => <CenterCard c={item} />}
// //               ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
// //             />
// //           )}
// //         </View>
// //       </ImageBackground>
// //     </SafeAreaView>
// //   );
// // }

// // function CenterCard({ c }) {
// //   const open = (url) => url && Linking.openURL(url).catch(() => {});
// //   const phone = String(c.contactNumber || '').replace(/\s+/g, '');
// //   const email = c.email || '';
// //   const website = c.website || '';
// //   const web = () => {
// //     if (!website) return;
// //     const url = /^(http|https):\/\//i.test(website) ? website : `https://${website}`;
// //     open(url);
// //   };

// //   return (
// //     <View style={styles.card}>
// //       <Text style={styles.cardTitle}>{c.name || 'Recycling Center'}</Text>

// //       {c.location?.city || c.location?.district ? (
// //         <Text style={styles.line}>
// //           📍 {c.address || ''}{c.address ? ', ' : ''}
// //           {c.location?.city}{c.location?.district ? `, ${c.location.district}` : ''}
// //         </Text>
// //       ) : null}

// //       {c.contactNumber ? (
// //         <Text style={styles.line} onPress={() => open(`tel:${phone}`)}>☎️ {c.contactNumber}</Text>
// //       ) : null}
// //       {c.email ? (
// //         <Text style={styles.line} onPress={() => open(`mailto:${email}`)}>✉️ {c.email}</Text>
// //       ) : null}
// //       {c.website ? (
// //         <Text style={[styles.line, styles.link]} onPress={web}>
// //           🔗 {c.website}
// //         </Text>
// //       ) : null}

// //       {/* accepted items */}
// //       <View style={styles.itemsWrap}>
// //         {(c.acceptedItems || []).map((it) => (
// //           <View key={it} style={styles.itemChip}>
// //             <Text style={styles.itemText}>{it}</Text>
// //           </View>
// //         ))}
// //       </View>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   safeRoot: { flex: 1, backgroundColor: BG },
// //   bg: { flex: 1 },

// //   header: {
// //     paddingBottom: 10,
// //     paddingHorizontal: 16,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: ACCENT,
// //   },
// //   circleBtn: {
// //     width: 42, height: 42, borderRadius: 21,
// //     backgroundColor: SOFT, alignItems: 'center', justifyContent: 'center',
// //   },
// //   iconTxt: { color: '#e7f2d9', fontSize: 18, fontWeight: '900' },
// //   title: {
// //     flex: 1, textAlign: 'center', color: '#e7f2d9',
// //     fontSize: 20, fontWeight: '800',
// //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// //   },
// //   sub: { color: '#b6c9b8', textAlign: 'center', marginTop: 6 },

// //   chipsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 8 },
// //   chip: {
// //     backgroundColor: CHIP,
// //     paddingHorizontal: 12,
// //     paddingVertical: 8,
// //     borderRadius: 16,
// //   },
// //   chipActive: { backgroundColor: CHIP_ACTIVE },
// //   chipText: { color: '#cde4d2', fontWeight: '700' },
// //   chipTextActive: { color: '#fff' },

// //   searchBar: {
// //     marginHorizontal: 16, marginTop: 10,
// //     borderRadius: 12, borderWidth: 1, borderColor: SOFT,
// //     backgroundColor: 'rgba(255,255,255,0.08)',
// //   },
// //   searchInput: {
// //     paddingHorizontal: 12, paddingVertical: 10,
// //     color: '#e7f2d9', fontSize: 14,
// //   },

// //   empty: { color: '#cde4d2', textAlign: 'center', marginTop: 24 },

// //   card: {
// //     backgroundColor: CARD,
// //     borderRadius: 16,
// //     padding: 14,
// //     // Shadow for iOS
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 4 },
// //     shadowOpacity: 0.3,
// //     shadowRadius: 5,
// //     // Shadow for Android
// //     elevation: 6,
// //   },
// //   cardTitle: { color: '#e7f2d9', fontSize: 16, fontWeight: '800', marginBottom: 8 },
// //   line: { color: '#cde4d2', marginTop: 2 },
// //   link: { textDecorationLine: 'underline' },

// //   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
// //   itemChip: {
// //     backgroundColor: CHIP_ACTIVE,
// //     paddingHorizontal: 10,
// //     paddingVertical: 6,
// //     borderRadius: 14,
// //   },
// //   itemText: { color: '#e7f2d9', fontWeight: '700' },
// // });


// // import React, { useEffect, useMemo, useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   FlatList,
// //   TouchableOpacity,
// //   Linking,
// //   ActivityIndicator,
// //   TextInput,
// //   Platform,
// //   ImageBackground,
// // } from 'react-native';
// // import { useRoute, useNavigation } from '@react-navigation/native';
// // import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// // import { collection, getDocs, orderBy, query } from 'firebase/firestore';
// // import { db } from '../../firebase';

// // const BG = '#1E2500';
// // const CARD = '#1E2500';
// // const CHIP = '#1E2500';
// // const CHIP_ACTIVE = '#1E2500';
// // const ACCENT = '#809C13';
// // const SOFT = 'rgba(255,255,255,0.08)';

// // const norm = (s) => (s || '').toString().trim().toLowerCase();

// // export default function CentersListScreen() {
// //   const navigation = useNavigation();
// //   const insets = useSafeAreaInsets();
// //   const { params } = useRoute();

// //   const city = params?.city || '';
// //   const district = params?.district || '';

// //   const [mode, setMode] = useState('nearby');
// //   const [search, setSearch] = useState('');
// //   const [allList, setAllList] = useState([]);
// //   const [loadingAll, setLoadingAll] = useState(true);

// //   useEffect(() => {
// //     let mounted = true;
// //     (async () => {
// //       try {
// //         setLoadingAll(true);
// //         const q = query(collection(db, 'recycleCenters'), orderBy('name'));
// //         const snap = await getDocs(q);
// //         const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// //         if (mounted) setAllList(list);
// //       } finally {
// //         if (mounted) setLoadingAll(false);
// //       }
// //     })();
// //     return () => { mounted = false; };
// //   }, []);

// //   const nd = norm(district);
// //   const nc = norm(city);

// //   const nearbyList = useMemo(() => {
// //     if (!allList.length) return [];
// //     return allList.filter((c) => {
// //       const cd = norm(c.location?.district);
// //       const cc = norm(c.location?.city);
// //       return (nd && cd === nd) || (nc && cc === nc);
// //     });
// //   }, [allList, nd, nc]);

// //   const base = mode === 'nearby' ? nearbyList : allList;

// //   const shown = useMemo(() => {
// //     const q = norm(search);
// //     if (!q) return base;
// //     const has = (s) => norm(s).includes(q);
// //     return base.filter((c) => {
// //       const name = c.name || '';
// //       const city = c.location?.city || '';
// //       const district = c.location?.district || '';
// //       const items = (c.acceptedItems || []).join(' ');
// //       return has(name) || has(city) || has(district) || has(items);
// //     });
// //   }, [base, search]);

// //   const loading = loadingAll;

// //   return (
// //     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
// //       <ImageBackground
// //         source={require('../../assets/background_final.png')}
// //         style={StyleSheet.absoluteFill}
// //         resizeMode="cover"
// //       >
// //         <View style={styles.bg}>
// //           {/* Header */}
// //           <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
// //             <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
// //               <Text style={styles.iconTxt}>‹</Text>
// //             </TouchableOpacity>

// //             <Text style={styles.title}>Recycle Centers</Text>

// //             <View style={styles.circleBtn}><Text style={styles.iconTxt}>🔍</Text></View>
// //           </View>

// //           <Text style={styles.sub}>
// //             {mode === 'nearby'
// //               ? `${city ? `${city}, ` : ''}${district || ''}`
// //               : 'All centers in database'}
// //           </Text>

// //           {/* filter chips */}
// //           <View style={styles.chipsRow}>
// //             <TouchableOpacity
// //               onPress={() => setMode('nearby')}
// //               style={[styles.chip, mode === 'nearby' && styles.chipActive]}
// //             >
// //               <Text style={[styles.chipText, mode === 'nearby' && styles.chipTextActive]}>
// //                 Nearby ({nearbyList.length})
// //               </Text>
// //             </TouchableOpacity>

// //             <TouchableOpacity
// //               onPress={() => setMode('all')}
// //               style={[styles.chip, mode === 'all' && styles.chipActive]}
// //             >
// //               <Text style={[styles.chipText, mode === 'all' && styles.chipTextActive]}>
// //                 All centers ({allList.length})
// //               </Text>
// //             </TouchableOpacity>
// //           </View>

// //           {/* search */}
// //           <View style={styles.searchBar}>
// //             <TextInput
// //               placeholder="Search by name, city, district, or item..."
// //               placeholderTextColor="#9fb5a4"
// //               style={styles.searchInput}
// //               value={search}
// //               onChangeText={setSearch}
// //             />
// //           </View>

// //           {loading ? (
// //             <ActivityIndicator style={{ marginTop: 16 }} color="#e7f2d9" />
// //           ) : shown.length === 0 ? (
// //             <Text style={styles.empty}>No centers found.</Text>
// //           ) : (
// //             <FlatList
// //               contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 24 }}
// //               data={shown}
// //               keyExtractor={(item) => item.id}
// //               renderItem={({ item }) => <CenterCard c={item} />}
// //               ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
// //             />
// //           )}
// //         </View>
// //       </ImageBackground>
// //     </SafeAreaView>
// //   );
// // }

// // function CenterCard({ c }) {
// //   const open = (url) => url && Linking.openURL(url).catch(() => {});
// //   const phone = String(c.contactNumber || '').replace(/\s+/g, '');
// //   const email = c.email || '';
// //   const website = c.website || '';
// //   const web = () => {
// //     if (!website) return;
// //     const url = /^(http|https):\/\//i.test(website) ? website : `https://${website}`;
// //     open(url);
// //   };

// //   return (
// //     <View style={styles.card}>
// //       <Text style={styles.cardTitle}>{c.name || 'Recycling Center'}</Text>

// //       {c.location?.city || c.location?.district ? (
// //         <Text style={styles.line}>
// //           📍 {c.address || ''}{c.address ? ', ' : ''}
// //           {c.location?.city}{c.location?.district ? `, ${c.location.district}` : ''}
// //         </Text>
// //       ) : null}

// //       {c.contactNumber ? (
// //         <Text style={styles.line} onPress={() => open(`tel:${phone}`)}>☎️ {c.contactNumber}</Text>
// //       ) : null}
// //       {c.email ? (
// //         <Text style={styles.line} onPress={() => open(`mailto:${email}`)}>✉️ {c.email}</Text>
// //       ) : null}
// //       {c.website ? (
// //         <Text style={[styles.line, styles.link]} onPress={web}>
// //           🔗 {c.website}
// //         </Text>
// //       ) : null}

// //       {/* accepted items */}
// //       <View style={styles.itemsWrap}>
// //         {(c.acceptedItems || []).map((it) => (
// //           <View key={it} style={styles.itemChip}>
// //             <Text style={styles.itemText}>{it}</Text>
// //           </View>
// //         ))}
// //       </View>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   safeRoot: { flex: 1, backgroundColor: BG },
// //   bg: { flex: 1 },

// //   header: {
// //     paddingBottom: 10,
// //     paddingHorizontal: 16,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: ACCENT,
// //   },
// //   circleBtn: {
// //     width: 42, height: 42, borderRadius: 21,
// //     backgroundColor: SOFT, alignItems: 'center', justifyContent: 'center',
// //   },
// //   iconTxt: { color: '#e7f2d9', fontSize: 18, fontWeight: '900' },
// //   title: {
// //     flex: 1, textAlign: 'center', color: '#e7f2d9',
// //     fontSize: 20, fontWeight: '800',
// //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// //   },
// //   sub: { color: '#b6c9b8', textAlign: 'center', marginTop: 6 },

// //   chipsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 8 },
// //   chip: {
// //     backgroundColor: CHIP,
// //     paddingHorizontal: 12,
// //     paddingVertical: 8,
// //     borderRadius: 16,
// //     borderWidth: 2,
// //     borderColor: '#A8C253', // visible green stroke
// //   },
// //   chipActive: {
// //     backgroundColor: CHIP_ACTIVE,
// //     borderWidth: 2,
// //     borderColor: '#D0ED7B', // brighter green when active
// //   },
// //   chipText: { color: '#cde4d2', fontWeight: '700' },
// //   chipTextActive: { color: '#fff' },

// //   searchBar: {
// //     marginHorizontal: 16, marginTop: 10,
// //     borderRadius: 12, borderWidth: 1, borderColor: SOFT,
// //     backgroundColor: 'rgba(255,255,255,0.08)',
// //   },
// //   searchInput: {
// //     paddingHorizontal: 12, paddingVertical: 10,
// //     color: '#e7f2d9', fontSize: 14,
// //   },

// //   empty: { color: '#cde4d2', textAlign: 'center', marginTop: 24 },

// //   card: {
// //     backgroundColor: CARD,
// //     borderRadius: 16,
// //     padding: 14,
// //     // Shadow for iOS
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 4 },
// //     shadowOpacity: 0.3,
// //     shadowRadius: 5,
// //     // Shadow for Android
// //     elevation: 6,
// //   },
// //   cardTitle: { color: '#e7f2d9', fontSize: 16, fontWeight: '800', marginBottom: 8 },
// //   line: { color: '#cde4d2', marginTop: 2 },
// //   link: { textDecorationLine: 'underline' },

// //   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
// //   itemChip: {
// //     backgroundColor: CHIP_ACTIVE,
// //     paddingHorizontal: 10,
// //     paddingVertical: 6,
// //     borderRadius: 14,
// //   },
// //   itemText: { color: '#e7f2d9', fontWeight: '700' },
// // });
// import React, { useEffect, useMemo, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   TouchableOpacity,
//   Linking,
//   ActivityIndicator,
//   TextInput,
//   Platform,
//   ImageBackground,
// } from 'react-native';
// import { useRoute, useNavigation } from '@react-navigation/native';
// import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// import { collection, getDocs, orderBy, query } from 'firebase/firestore';
// import { db } from '../../firebase';

// const BG = '#1E2500';
// const CARD = '#1E2500';
// const CHIP = '#1E2500';
// const CHIP_ACTIVE = '#1E2500';
// const ACCENT = '#809C13';
// const SOFT = 'rgba(255,255,255,0.08)';

// const norm = (s) => (s || '').toString().trim().toLowerCase();

// export default function CentersListScreen() {
//   const navigation = useNavigation();
//   const insets = useSafeAreaInsets();
//   const { params } = useRoute();

//   const city = params?.city || '';
//   const district = params?.district || '';

//   const [mode, setMode] = useState('nearby');
//   const [search, setSearch] = useState('');
//   const [allList, setAllList] = useState([]);
//   const [loadingAll, setLoadingAll] = useState(true);

//   useEffect(() => {
//     let mounted = true;
//     (async () => {
//       try {
//         setLoadingAll(true);
//         const q = query(collection(db, 'recycleCenters'), orderBy('name'));
//         const snap = await getDocs(q);
//         const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
//         if (mounted) setAllList(list);
//       } finally {
//         if (mounted) setLoadingAll(false);
//       }
//     })();
//     return () => {
//       mounted = false;
//     };
//   }, []);

//   const nd = norm(district);
//   const nc = norm(city);

//   const nearbyList = useMemo(() => {
//     if (!allList.length) return [];
//     return allList.filter((c) => {
//       const cd = norm(c.location?.district);
//       const cc = norm(c.location?.city);
//       return (nd && cd === nd) || (nc && cc === nc);
//     });
//   }, [allList, nd, nc]);

//   const base = mode === 'nearby' ? nearbyList : allList;

//   const shown = useMemo(() => {
//     const q = norm(search);
//     if (!q) return base;
//     const has = (s) => norm(s).includes(q);
//     return base.filter((c) => {
//       const name = c.name || '';
//       const city = c.location?.city || '';
//       const district = c.location?.district || '';
//       const items = (c.acceptedItems || []).join(' ');
//       return has(name) || has(city) || has(district) || has(items);
//     });
//   }, [base, search]);

//   const loading = loadingAll;

//   return (
//     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
//       <ImageBackground
//         source={require('../../assets/background_final.png')}
//         style={StyleSheet.absoluteFill}
//         resizeMode="cover"
//       >
//         <View style={styles.bg}>
//           {/* Header */}
//           <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
//             <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
//               <Text style={styles.iconTxt}>‹</Text>
//             </TouchableOpacity>

//             <Text style={styles.title}>Recycle Centers</Text>

//             <View style={styles.circleBtn}>
//               <Text style={styles.iconTxt}>🔍</Text>
//             </View>
//           </View>

//           <Text style={styles.sub}>
//             {mode === 'nearby'
//               ? `${city ? `${city}, ` : ''}${district || ''}`
//               : 'All centers in database'}
//           </Text>

//           {/* Filter chips */}
//           <View style={styles.chipsRow}>
//             <TouchableOpacity
//               onPress={() => setMode('nearby')}
//               style={[styles.chip, mode === 'nearby' && styles.chipActive]}
//             >
//               <Text style={[styles.chipText, mode === 'nearby' && styles.chipTextActive]}>
//                 Nearby ({nearbyList.length})
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               onPress={() => setMode('all')}
//               style={[styles.chip, mode === 'all' && styles.chipActive]}
//             >
//               <Text style={[styles.chipText, mode === 'all' && styles.chipTextActive]}>
//                 All centers ({allList.length})
//               </Text>
//             </TouchableOpacity>
//           </View>

//           {/* Search bar */}
//           <View style={styles.searchBar}>
//             <TextInput
//               placeholder="Search by name, city, district, or item..."
//               placeholderTextColor="#9fb5a4"
//               style={styles.searchInput}
//               value={search}
//               onChangeText={setSearch}
//             />
//           </View>

//           {loading ? (
//             <ActivityIndicator style={{ marginTop: 16 }} color="#e7f2d9" />
//           ) : shown.length === 0 ? (
//             <Text style={styles.empty}>No centers found.</Text>
//           ) : (
//             <FlatList
//               contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 24 }}
//               data={shown}
//               keyExtractor={(item) => item.id}
//               renderItem={({ item }) => <CenterCard c={item} />}
//               ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
//             />
//           )}
//         </View>
//       </ImageBackground>
//     </SafeAreaView>
//   );
// }

// function CenterCard({ c }) {
//   const open = (url) => url && Linking.openURL(url).catch(() => {});
//   const phone = String(c.contactNumber || '').replace(/\s+/g, '');
//   const email = c.email || '';
//   const website = c.website || '';
//   const web = () => {
//     if (!website) return;
//     const url = /^(http|https):\/\//i.test(website) ? website : `https://${website}`;
//     open(url);
//   };

//   return (
//     <View style={styles.card}>
//       <Text style={styles.cardTitle}>{c.name || 'Recycling Center'}</Text>

//       {c.location?.city || c.location?.district ? (
//         <Text style={styles.line}>
//           📍 {c.address || ''}
//           {c.address ? ', ' : ''}
//           {c.location?.city}
//           {c.location?.district ? `, ${c.location.district}` : ''}
//         </Text>
//       ) : null}

//       {c.contactNumber ? (
//         <Text style={styles.line} onPress={() => open(`tel:${phone}`)}>
//           ☎️ {c.contactNumber}
//         </Text>
//       ) : null}
//       {c.email ? (
//         <Text style={styles.line} onPress={() => open(`mailto:${email}`)}>
//           ✉️ {c.email}
//         </Text>
//       ) : null}
//       {c.website ? (
//         <Text style={[styles.line, styles.link]} onPress={web}>
//           🔗 {c.website}
//         </Text>
//       ) : null}

//       {/* accepted items */}
//       <View style={styles.itemsWrap}>
//         {(c.acceptedItems || []).map((it) => (
//           <View key={it} style={styles.itemChip}>
//             <Text style={styles.itemText}>{it}</Text>
//           </View>
//         ))}
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   safeRoot: { flex: 1, backgroundColor: BG },
//   bg: { flex: 1 },

//   header: {
//     paddingBottom: 10,
//     paddingHorizontal: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: ACCENT,
//   },
//   circleBtn: {
//     width: 42,
//     height: 42,
//     borderRadius: 21,
//     backgroundColor: SOFT,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   iconTxt: { color: '#e7f2d9', fontSize: 18, fontWeight: '900' },
//   title: {
//     flex: 1,
//     textAlign: 'center',
//     color: '#e7f2d9',
//     fontSize: 20,
//     fontWeight: '800',
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },
//   sub: { color: '#b6c9b8', textAlign: 'center', marginTop: 6 },

//   chipsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 8 },
//   chip: {
//     backgroundColor: CHIP,
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     borderRadius: 16,
//     borderWidth: 2,
//     borderColor: '#A8C253', // visible green stroke
//   },
//   chipActive: {
//     backgroundColor: CHIP_ACTIVE,
//     borderWidth: 2,
//     borderColor: '#D0ED7B', // brighter green when active
//   },
//   chipText: { color: '#cde4d2', fontWeight: '700' },
//   chipTextActive: { color: '#fff' },

//   searchBar: {
//     marginHorizontal: 16,
//     marginTop: 10,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: SOFT,
//     backgroundColor: 'rgba(255,255,255,0.08)',
//   },
//   searchInput: {
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     color: '#e7f2d9',
//     fontSize: 14,
//   },

//   empty: { color: '#cde4d2', textAlign: 'center', marginTop: 24 },

//   card: {
//     backgroundColor: CARD,
//     borderRadius: 16,
//     padding: 14,
//     // Shadow for iOS
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 5,
//     // Shadow for Android
//     elevation: 6,
//   },
//   cardTitle: { color: '#e7f2d9', fontSize: 16, fontWeight: '800', marginBottom: 8 },
//   line: { color: '#cde4d2', marginTop: 2 },
//   link: { textDecorationLine: 'underline' },

//   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
//   itemChip: {
//     backgroundColor: CHIP_ACTIVE,
//     paddingHorizontal: 10,
//     paddingVertical: 6,
//     borderRadius: 14,
//     borderWidth: 1,
//     borderColor: ACCENT,
//     shadowColor: '#000',
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 4,
//   },
//   itemText: { color: '#e7f2d9', fontWeight: '700' },
// });

// components/screens/CentersListScreen.js
import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Linking,
  ActivityIndicator,
  TextInput,
  Platform,
  ImageBackground,
  Image,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../../firebase';

const BG = '#1E2500';
const CARD = '#1E2500';
const CHIP = '#1E2500';
const CHIP_ACTIVE = '#1E2500';
const ACCENT = '#809C13';
const SOFT = 'rgba(255,255,255,0.08)';
const SUB = '#a7bfae';

const norm = (s) => (s || '').toString().trim().toLowerCase();
const isHttpUrl = (s) => typeof s === 'string' && /^(https?:)?\/\//i.test(s || '');

export default function CentersListScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { params } = useRoute();

  const city = params?.city || '';
  const district = params?.district || '';

  const [mode, setMode] = useState('nearby');
  const [search, setSearch] = useState('');
  const [allList, setAllList] = useState([]);
  const [loadingAll, setLoadingAll] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoadingAll(true);
        const q = query(collection(db, 'recycleCenters'), orderBy('name'));
        const snap = await getDocs(q);
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        if (mounted) setAllList(list);
      } finally {
        if (mounted) setLoadingAll(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const nd = norm(district);
  const nc = norm(city);

  const nearbyList = useMemo(() => {
    if (!allList.length) return [];
    return allList.filter((c) => {
      const cd = norm(c.location?.district);
      const cc = norm(c.location?.city);
      return (nd && cd === nd) || (nc && cc === nc);
    });
  }, [allList, nd, nc]);

  const base = mode === 'nearby' ? nearbyList : allList;

  const shown = useMemo(() => {
    const q = norm(search);
    if (!q) return base;
    const has = (s) => norm(s).includes(q);
    return base.filter((c) => {
      const name = c.name || '';
      const city = c.location?.city || '';
      const district = c.location?.district || '';
      const items = (c.acceptedItems || []).join(' ');
      return has(name) || has(city) || has(district) || has(items);
    });
  }, [base, search]);

  const loading = loadingAll;

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
      <ImageBackground
        source={require('../../assets/background_final.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <View style={styles.bg}>
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
          <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.iconTxt}>‹</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Recycle Centers</Text>

          {/* <View style={styles.circleBtn}>
            <Text style={styles.iconTxt}>🔍</Text>
          </View> */}
        </View>

        <Text style={styles.sub}>
          {mode === 'nearby'
            ? `${city ? `${city}, ` : ''}${district || ''}`
            : 'All centers in database'}
        </Text>

        {/* Filter chips */}
        <View style={styles.chipsRow}>
          <TouchableOpacity
            onPress={() => setMode('nearby')}
            style={[styles.chip, mode === 'nearby' && styles.chipActive]}
          >
            <Text style={[styles.chipText, mode === 'nearby' && styles.chipTextActive]}>
              Nearby ({nearbyList.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setMode('all')}
            style={[styles.chip, mode === 'all' && styles.chipActive]}
          >
            <Text style={[styles.chipText, mode === 'all' && styles.chipTextActive]}>
              All centers ({allList.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search bar */}
        <View style={styles.searchBar}>
          <TextInput
            placeholder="Search by name, city, district, or item..."
            placeholderTextColor="#9fb5a4"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {loading ? (
          <ActivityIndicator style={{ marginTop: 16 }} color="#e7f2d9" />
        ) : shown.length === 0 ? (
          <Text style={styles.empty}>No centers found.</Text>
        ) : (
          <FlatList
            contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 24 }}
            data={shown}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => <CenterCard c={item} />}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

function CenterCard({ c }) {
  const open = (url) => url && Linking.openURL(url).catch(() => {});
  const phone = String(c.contactNumber || '').replace(/\s+/g, '');
  const email = c.email || '';
  const website = c.website || '';
  const logoUrl = String(c.logoUrl || '').trim();

  const web = () => {
    if (!website) return;
    const url = /^(http|https):\/\//i.test(website) ? website : `https://${website}`;
    open(url);
  };

  const placeParts = [
    c.address || '',
    c.location?.city || '',
    c.location?.district || '',
  ].filter(Boolean);

  const place = placeParts.join(', ');

  return (
    <View style={styles.card}>
      {/* Top row: thumbnail + title & place */}
      <View style={styles.rowTop}>
        <View style={styles.thumb}>
          {isHttpUrl(logoUrl) ? (
            <Image source={{ uri: logoUrl }} style={styles.thumbImg} resizeMode="cover" />
          ) : (
            <Text style={{ fontSize: 20 }}>🏭</Text>
          )}
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>{c.name || 'Recycling Center'}</Text>
          {!!place && <Text style={styles.place}>📍 {place}</Text>}
        </View>
      </View>

      {/* Contacts */}
      {!!c.contactNumber && (
        <Text style={styles.line} onPress={() => open(`tel:${phone}`)}>
          ☎️ {c.contactNumber}
        </Text>
      )}
      {!!c.email && (
        <Text style={styles.line} onPress={() => open(`mailto:${email}`)}>
          ✉️ {c.email}
        </Text>
      )}
      {!!c.website && (
        <Text style={[styles.line, styles.link]} onPress={web}>
          🔗 {c.website}
        </Text>
      )}

      {/* accepted items */}
      <View style={styles.itemsWrap}>
        {(c.acceptedItems || []).map((it, idx) => (
          <View key={`${it}-${idx}`} style={styles.itemChip}>
            <Text style={styles.itemText}>{it}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: BG },
  bg: { flex: 1 },

  header: {
    paddingBottom: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ACCENT,
  },
  circleBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: SOFT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconTxt: { color: '#e7f2d9', fontSize: 18, fontWeight: '900' },
  title: {
    flex: 1,
    textAlign: 'center',
    color: '#e7f2d9',
    fontSize: 20,
    fontWeight: '800',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  sub: { color: '#b6c9b8', textAlign: 'center', marginTop: 6 },

  chipsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 8 },
  chip: {
    backgroundColor: CHIP,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#A8C253',
  },
  chipActive: {
    backgroundColor: CHIP_ACTIVE,
    borderWidth: 2,
    borderColor: '#D0ED7B',
  },
  chipText: { color: '#cde4d2', fontWeight: '700' },
  chipTextActive: { color: '#fff' },

  searchBar: {
    marginHorizontal: 16,
    marginTop: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: SOFT,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  searchInput: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#e7f2d9',
    fontSize: 14,
  },

  empty: { color: '#cde4d2', textAlign: 'center', marginTop: 24 },

  card: {
    backgroundColor: CARD,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: SOFT,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    // Android
    elevation: 6,
  },

  rowTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  thumb: {
    width: 72,
    height: 54,
    borderRadius: 10,
    marginRight: 12,
    backgroundColor: '#1E2500',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: SOFT,
    overflow: 'hidden',
  },
  thumbImg: { width: '100%', height: '100%' },

  cardTitle: { color: '#e7f2d9', fontSize: 16, fontWeight: '800' },
  place: { color: SUB, marginTop: 2 },

  line: { color: '#cde4d2', marginTop: 2 },
  link: { textDecorationLine: 'underline' },

  itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  itemChip: {
    backgroundColor: CHIP_ACTIVE,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ACCENT,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  itemText: { color: '#e7f2d9', fontWeight: '700' },
});
