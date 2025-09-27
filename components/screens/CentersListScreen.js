// // // // // // components/screens/CentersListScreen.js
// // // // // import React from 'react';
// // // // // import { View, Text, FlatList, StyleSheet, TouchableOpacity, Linking } from 'react-native';

// // // // // export default function CentersListScreen({ route, navigation }) {
// // // // //   const { centers = [], city, district } = route.params ?? {};

// // // // //   const openWebsite = (url) => {
// // // // //     if (!url) return;
// // // // //     const safe = url.startsWith('http') ? url : `https://${url}`;
// // // // //     Linking.openURL(safe).catch(() => {});
// // // // //   };

// // // // //   return (
// // // // //     <View style={styles.container}>
// // // // //       <View style={styles.headerRow}>
// // // // //         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}><Text style={styles.backTxt}>‹</Text></TouchableOpacity>
// // // // //         <Text style={styles.title}>Nearby Recycle Centers</Text>
// // // // //         <View style={{ width: 40 }} />
// // // // //       </View>

// // // // //       <Text style={styles.sub}>
// // // // //         {city && district ? `${city}, ${district}` : 'Based on your submission'}
// // // // //       </Text>

// // // // //       <FlatList
// // // // //         data={centers}
// // // // //         keyExtractor={(item) => item.id}
// // // // //         contentContainerStyle={{ padding: 16 }}
// // // // //         renderItem={({ item }) => (
// // // // //           <View style={styles.card}>
// // // // //             <Text style={styles.name}>{item.name}</Text>
// // // // //             <Text style={styles.line}>📍 {item.location?.city || '-'}, {item.location?.district || '-'}</Text>
// // // // //             {item.contactNumber ? <Text style={styles.line}>☎️ {item.contactNumber}</Text> : null}
// // // // //             {item.email ? <Text style={styles.line}>✉️ {item.email}</Text> : null}
// // // // //             {item.website ? (
// // // // //               <TouchableOpacity onPress={() => openWebsite(item.website)}><Text style={[styles.line, styles.link]}>
// // // // //                 🌐 {item.website}
// // // // //               </Text></TouchableOpacity>
// // // // //             ) : null}

// // // // //             <View style={styles.tagsRow}>
// // // // //               {(item.acceptedItems || []).map((x) => (
// // // // //                 <View key={x} style={styles.tag}><Text style={styles.tagTxt}>{x}</Text></View>
// // // // //               ))}
// // // // //             </View>
// // // // //           </View>
// // // // //         )}
// // // // //         ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 32 }}>No centers found.</Text>}
// // // // //       />
// // // // //     </View>
// // // // //   );
// // // // // }

// // // // // const styles = StyleSheet.create({
// // // // //   container: { flex: 1, backgroundColor: '#0f2010' },
// // // // //   headerRow: { flexDirection: 'row', alignItems: 'center', paddingTop: 14, paddingHorizontal: 12, paddingBottom: 8 },
// // // // //   backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' },
// // // // //   backTxt: { color: '#fff', fontSize: 20, fontWeight: '700' },
// // // // //   title: { flex: 1, textAlign: 'center', color: '#e6f3d6', fontSize: 18, fontWeight: '800' },
// // // // //   sub: { color: '#cbd5e1', textAlign: 'center', marginBottom: 6 },
// // // // //   card: { backgroundColor: '#172f10', padding: 14, borderRadius: 14, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
// // // // //   name: { color: '#e2e8f0', fontWeight: '800', marginBottom: 6 },
// // // // //   line: { color: '#d1d5db', marginTop: 2 },
// // // // //   link: { textDecorationLine: 'underline' },
// // // // //   tagsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
// // // // //   tag: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, backgroundColor: '#113517', marginRight: 8, marginBottom: 8 },
// // // // //   tagTxt: { color: '#a7f3d0', fontWeight: '700' },
// // // // // });

// // // // // components/screens/CentersListScreen.js
// // // // import React, { useEffect, useMemo, useState } from 'react';
// // // // import { View, Text, StyleSheet, FlatList, TouchableOpacity, Linking, ActivityIndicator } from 'react-native';
// // // // import { useRoute } from '@react-navigation/native';
// // // // import { findNearbyCentersByCityDistrict } from '../../services/centers';

// // // // const BG = '#0f2416';
// // // // const CARD = '#12301f';
// // // // const CHIP = '#133222';
// // // // const CHIP_ACTIVE = '#1b4d32';

// // // // export default function CentersListScreen() {
// // // //   const { params } = useRoute();
// // // //   const city = params?.city || '';
// // // //   const district = params?.district || '';
// // // //   const formKeys = params?.formKeys || [];
// // // //   const passedCenters = params?.centers || null;

// // // //   const [loading, setLoading] = useState(!passedCenters);
// // // //   const [centers, setCenters] = useState(passedCenters || []);
// // // //   const [mode, setMode] = useState('matches'); // 'matches' | 'all'

// // // //   // fetch if not provided
// // // //   useEffect(() => {
// // // //     let mounted = true;
// // // //     if (!passedCenters) {
// // // //       (async () => {
// // // //         try {
// // // //           setLoading(true);
// // // //           const list = await findNearbyCentersByCityDistrict({ city, district, formCategoriesKeys: formKeys });
// // // //           if (mounted) setCenters(list);
// // // //         } finally {
// // // //           if (mounted) setLoading(false);
// // // //         }
// // // //       })();
// // // //     }
// // // //     return () => { mounted = false; };
// // // //   }, [passedCenters, city, district, formKeys]);

// // // //   const shown = useMemo(() => {
// // // //     return mode === 'matches' ? centers.filter(c => c.overlap > 0) : centers;
// // // //   }, [centers, mode]);

// // // //   return (
// // // //     <View style={styles.root}>
// // // //       <Text style={styles.title}>Nearby Recycle Centers</Text>
// // // //       <Text style={styles.sub}>{city ? `${city}, ` : ''}{district}</Text>

// // // //       {/* filter chips */}
// // // //       <View style={styles.chipsRow}>
// // // //         <TouchableOpacity
// // // //           onPress={() => setMode('matches')}
// // // //           style={[styles.chip, mode === 'matches' && styles.chipActive]}
// // // //         >
// // // //           <Text style={[styles.chipText, mode === 'matches' && styles.chipTextActive]}>
// // // //             Matches your items
// // // //           </Text>
// // // //         </TouchableOpacity>

// // // //         <TouchableOpacity
// // // //           onPress={() => setMode('all')}
// // // //           style={[styles.chip, mode === 'all' && styles.chipActive]}
// // // //         >
// // // //           <Text style={[styles.chipText, mode === 'all' && styles.chipTextActive]}>
// // // //             All in district
// // // //           </Text>
// // // //         </TouchableOpacity>
// // // //       </View>

// // // //       {loading ? (
// // // //         <ActivityIndicator style={{ marginTop: 16 }} />
// // // //       ) : shown.length === 0 ? (
// // // //         <Text style={styles.empty}>No centers found.</Text>
// // // //       ) : (
// // // //         <FlatList
// // // //           contentContainerStyle={{ padding: 16 }}
// // // //           data={shown}
// // // //           keyExtractor={(item) => item.id}
// // // //           renderItem={({ item }) => <CenterCard c={item} />}
// // // //           ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
// // // //         />
// // // //       )}
// // // //     </View>
// // // //   );
// // // // }

// // // // function CenterCard({ c }) {
// // // //   const open = (url) => url && Linking.openURL(url).catch(() => {});
// // // //   return (
// // // //     <View style={styles.card}>
// // // //       <Text style={styles.cardTitle}>{c.name}</Text>
// // // //       {c.location?.city || c.location?.district ? (
// // // //         <Text style={styles.line}>📍 {c.address || ''}{c.address ? ', ' : ''}{c.location?.city}{c.location?.district ? `, ${c.location.district}` : ''}</Text>
// // // //       ) : null}
// // // //       {c.contactNumber ? <Text style={styles.line}>☎️ {c.contactNumber}</Text> : null}
// // // //       {c.email ? <Text style={styles.line}>✉️ {c.email}</Text> : null}
// // // //       {c.website ? (
// // // //         <Text style={[styles.line, styles.link]} onPress={() => open(c.website)}>
// // // //           🔗 {c.website}
// // // //         </Text>
// // // //       ) : null}

// // // //       {/* accepted items */}
// // // //       <View style={styles.itemsWrap}>
// // // //         {(c.acceptedItems || []).map((it) => (
// // // //           <View key={it} style={styles.itemChip}>
// // // //             <Text style={styles.itemText}>{it}</Text>
// // // //           </View>
// // // //         ))}
// // // //       </View>
// // // //     </View>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   root: { flex: 1, backgroundColor: BG, paddingTop: 16 },
// // // //   title: { color: '#e7f2d9', fontSize: 20, fontWeight: '800', textAlign: 'center' },
// // // //   sub: { color: '#b6c9b8', textAlign: 'center', marginTop: 4 },
// // // //   chipsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 8 },
// // // //   chip: { backgroundColor: CHIP, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16 },
// // // //   chipActive: { backgroundColor: CHIP_ACTIVE },
// // // //   chipText: { color: '#cde4d2', fontWeight: '700' },
// // // //   chipTextActive: { color: '#fff' },
// // // //   empty: { color: '#cde4d2', textAlign: 'center', marginTop: 24 },

// // // //   card: { backgroundColor: CARD, borderRadius: 16, padding: 14 },
// // // //   cardTitle: { color: '#e7f2d9', fontSize: 16, fontWeight: '800', marginBottom: 8 },
// // // //   line: { color: '#cde4d2', marginTop: 2 },
// // // //   link: { textDecorationLine: 'underline' },

// // // //   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
// // // //   itemChip: { backgroundColor: CHIP_ACTIVE, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14 },
// // // //   itemText: { color: '#e7f2d9', fontWeight: '700' },
// // // // });

// // // // components/screens/CentersListScreen.js
// // // import React, { useEffect, useMemo, useState } from 'react';
// // // import { View, Text, StyleSheet, FlatList, TouchableOpacity, Linking, ActivityIndicator } from 'react-native';
// // // import { useRoute } from '@react-navigation/native';
// // // import { findNearbyCentersByCityDistrict } from '../../services/centers';

// // // const BG = '#0f2416';
// // // const CARD = '#12301f';
// // // const CHIP = '#133222';
// // // const CHIP_ACTIVE = '#1b4d32';

// // // // helpers to safely compute overlap if it's missing
// // // const norm  = s => (s || '').toString().toLowerCase().trim();
// // // const canon = s => norm(s).replace(/[^a-z0-9]/g, '');
// // // const overlapCount = (a = [], b = []) => {
// // //   const setB = new Set(b);
// // //   let n = 0; for (const x of a) if (setB.has(x)) n++; return n;
// // // };

// // // export default function CentersListScreen() {
// // //   const { params } = useRoute();
// // //   const city = params?.city || '';
// // //   const district = params?.district || '';
// // //   const formKeys = params?.formKeys || [];           // e.g. ['metal','plastic','ewaste']
// // //   const passedCenters = params?.centers || null;

// // //   const [loading, setLoading] = useState(!passedCenters);
// // //   const [centers, setCenters] = useState(passedCenters || []);
// // //   const [mode, setMode] = useState('matches');       // 'matches' | 'all'
// // //   // If you prefer to default to all, use: useState('all')

// // //   // fetch if not provided
// // //   useEffect(() => {
// // //     let mounted = true;
// // //     if (!passedCenters) {
// // //       (async () => {
// // //         try {
// // //           setLoading(true);
// // //           const list = await findNearbyCentersByCityDistrict({
// // //             city, district, formCategoriesKeys: formKeys
// // //           });
// // //           if (mounted) setCenters(list);
// // //         } finally {
// // //           if (mounted) setLoading(false);
// // //         }
// // //       })();
// // //     }
// // //     return () => { mounted = false; };
// // //   }, [passedCenters, city, district, formKeys]);

// // //   // ensure each center has an overlap value (compute if missing)
// // //   const keysCanon = useMemo(() => formKeys.map(canon), [formKeys]);
// // //   const centersWithOverlap = useMemo(() => {
// // //     return centers.map(c => {
// // //       if (typeof c.overlap === 'number') return c;
// // //       const accCanon = (c.acceptedItems || []).map(canon);
// // //       const overlap = overlapCount(accCanon, keysCanon);
// // //       return { ...c, overlap };
// // //     });
// // //   }, [centers, keysCanon]);

// // //   // chips data (counts)
// // //   const matches = useMemo(
// // //     () => centersWithOverlap.filter(c => (c.overlap || 0) > 0),
// // //     [centersWithOverlap]
// // //   );
// // //   const shown = mode === 'all' ? centersWithOverlap : matches;

// // //   return (
// // //     <View style={styles.root}>
// // //       <Text style={styles.title}>Nearby Recycle Centers</Text>
// // //       <Text style={styles.sub}>{city ? `${city}, ` : ''}{district}</Text>

// // //       {/* filter chips */}
// // //       <View style={styles.chipsRow}>
// // //         <TouchableOpacity
// // //           onPress={() => setMode('matches')}
// // //           style={[styles.chip, mode === 'matches' && styles.chipActive]}
// // //         >
// // //           <Text style={[styles.chipText, mode === 'matches' && styles.chipTextActive]}>
// // //             Matches your items ({matches.length})
// // //           </Text>
// // //         </TouchableOpacity>

// // //         <TouchableOpacity
// // //           onPress={() => setMode('all')}
// // //           style={[styles.chip, mode === 'all' && styles.chipActive]}
// // //         >
// // //           <Text style={[styles.chipText, mode === 'all' && styles.chipTextActive]}>
// // //             All in district ({centersWithOverlap.length})
// // //           </Text>
// // //         </TouchableOpacity>
// // //       </View>

// // //       {loading ? (
// // //         <ActivityIndicator style={{ marginTop: 16 }} />
// // //       ) : shown.length === 0 ? (
// // //         <Text style={styles.empty}>No centers found.</Text>
// // //       ) : (
// // //         <FlatList
// // //           contentContainerStyle={{ padding: 16 }}
// // //           data={shown}
// // //           keyExtractor={(item) => item.id}
// // //           renderItem={({ item }) => <CenterCard c={item} />}
// // //           ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
// // //         />
// // //       )}
// // //     </View>
// // //   );
// // // }

// // // function CenterCard({ c }) {
// // //   const open = (url) => url && Linking.openURL(url).catch(() => {});
// // //   return (
// // //     <View style={styles.card}>
// // //       <Text style={styles.cardTitle}>{c.name}</Text>
// // //       {c.location?.city || c.location?.district ? (
// // //         <Text style={styles.line}>
// // //           📍 {c.address || ''}{c.address ? ', ' : ''}{c.location?.city}{c.location?.district ? `, ${c.location.district}` : ''}
// // //         </Text>
// // //       ) : null}
// // //       {c.contactNumber ? <Text style={styles.line}>☎️ {c.contactNumber}</Text> : null}
// // //       {c.email ? <Text style={styles.line}>✉️ {c.email}</Text> : null}
// // //       {c.website ? (
// // //         <Text style={[styles.line, styles.link]} onPress={() => open(c.website)}>
// // //           🔗 {c.website}
// // //         </Text>
// // //       ) : null}

// // //       {/* accepted items */}
// // //       <View style={styles.itemsWrap}>
// // //         {(c.acceptedItems || []).map((it) => (
// // //           <View key={it} style={styles.itemChip}>
// // //             <Text style={styles.itemText}>{it}</Text>
// // //           </View>
// // //         ))}
// // //       </View>
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   root: { flex: 1, backgroundColor: BG, paddingTop: 16 },
// // //   title: { color: '#e7f2d9', fontSize: 20, fontWeight: '800', textAlign: 'center' },
// // //   sub: { color: '#b6c9b8', textAlign: 'center', marginTop: 4 },
// // //   chipsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 8 },
// // //   chip: { backgroundColor: CHIP, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16 },
// // //   chipActive: { backgroundColor: CHIP_ACTIVE },
// // //   chipText: { color: '#cde4d2', fontWeight: '700' },
// // //   chipTextActive: { color: '#fff' },
// // //   empty: { color: '#cde4d2', textAlign: 'center', marginTop: 24 },

// // //   card: { backgroundColor: CARD, borderRadius: 16, padding: 14 },
// // //   cardTitle: { color: '#e7f2d9', fontSize: 16, fontWeight: '800', marginBottom: 8 },
// // //   line: { color: '#cde4d2', marginTop: 2 },
// // //   link: { textDecorationLine: 'underline' },

// // //   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
// // //   itemChip: { backgroundColor: CHIP_ACTIVE, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14 },
// // //   itemText: { color: '#e7f2d9', fontWeight: '700' },
// // // });

// // // components/screens/CentersListScreen.js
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
// //   ImageBackground,
// //   Platform,
// //   StatusBar,  
// // } from 'react-native';
// // import { useRoute, useNavigation } from '@react-navigation/native';
// // import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// // import { collection, getDocs, orderBy, query } from 'firebase/firestore';
// // import { db } from '../../firebase';
// // import { findNearbyCentersByCityDistrict } from '../../services/centers';

// // const BG = '#0f2416';
// // const CARD = '#12301f';
// // const CHIP = '#133222';
// // const CHIP_ACTIVE = '#1b4d32';
// // const SOFT = 'rgba(255,255,255,0.08)';

// // const norm  = s => (s || '').toString().toLowerCase().trim();
// // const canon = s => norm(s).replace(/[^a-z0-9]/g, '');
// // const overlapCount = (a = [], b = []) => {
// //   const setB = new Set(b);
// //   let n = 0; for (const x of a) if (setB.has(x)) n++; return n;
// // };

// // export default function CentersListScreen() {
// //   const navigation = useNavigation();
// //   const insets = useSafeAreaInsets();
// //   const { params } = useRoute();

// //   const city = params?.city || '';
// //   const district = params?.district || '';
// //   const formKeys = params?.formKeys || [];            // e.g. ['metal','plastic','ewaste']
// //   const passedCenters = params?.centers || null;      // preloaded list from summary

// //   // lists
// //   const [matchesList, setMatchesList] = useState(passedCenters || []);
// //   const [allList, setAllList] = useState([]);
// //   const [loadingMatches, setLoadingMatches] = useState(!passedCenters);
// //   const [loadingAll, setLoadingAll] = useState(true);

// //   // UI state
// //   const [mode, setMode] = useState('matches');        // 'matches' | 'all'
// //   const [search, setSearch] = useState('');

// //   // fetch matches (by city/district) if not provided
// //   useEffect(() => {
// //     let mounted = true;
// //     if (!passedCenters) {
// //       (async () => {
// //         try {
// //           setLoadingMatches(true);
// //           const list = await findNearbyCentersByCityDistrict({
// //             city, district, formCategoriesKeys: formKeys
// //           });
// //           if (mounted) setMatchesList(list);
// //         } finally {
// //           if (mounted) setLoadingMatches(false);
// //         }
// //       })();
// //     }
// //     return () => { mounted = false; };
// //   }, [passedCenters, city, district, formKeys]);

// //   // fetch ALL centers (for "All centers" mode)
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

// //   // ensure each center has an overlap value (compute if missing)
// //   const keysCanon = useMemo(() => formKeys.map(canon), [formKeys]);

// //   const ensureOverlap = (list) => {
// //     return list.map(c => {
// //       if (typeof c.overlap === 'number') return c;
// //       const accCanon = (c.acceptedItems || []).map(canon);
// //       const overlap = overlapCount(accCanon, keysCanon);
// //       return { ...c, overlap };
// //     });
// //   };

// //   const matchesWithOverlap = useMemo(
// //     () => ensureOverlap(matchesList),
// //     [matchesList, keysCanon]
// //   );
// //   const allWithOverlap = useMemo(
// //     () => ensureOverlap(allList),
// //     [allList, keysCanon]
// //   );

// //   // chips data (counts)
// //   const matchesOnly = useMemo(
// //     () => matchesWithOverlap.filter(c => (c.overlap || 0) > 0),
// //     [matchesWithOverlap]
// //   );

// //   // pick base list per mode
// //   const base = mode === 'all' ? allWithOverlap : matchesWithOverlap;

// //   // search filter
// //   const shown = useMemo(() => {
// //     const q = norm(search);
// //     if (!q) return mode === 'matches' ? matchesOnly : base;
// //     const has = (s) => norm(s).includes(q);
// //     const list = mode === 'matches' ? matchesOnly : base;
// //     return list.filter((c) => {
// //       const name = c.name || '';
// //       const city = c.location?.city || '';
// //       const district = c.location?.district || '';
// //       const items = (c.acceptedItems || []).join(' ');
// //       return has(name) || has(city) || has(district) || has(items);
// //     });
// //   }, [search, base, mode, matchesOnly]);

// //   const loading = mode === 'all' ? loadingAll : loadingMatches;

// //   return (
// //     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
// //       <StatusBar barStyle="light-content" backgroundColor={BG} />
// //       <ImageBackground
// //         source={require('../../assets/background.png')}
// //         resizeMode="cover"
// //         style={styles.bg}
// //         imageStyle={styles.bgImg}
// //       >
// //         {/* Header (safe for notch) */}
// //         <View style={[styles.header, { paddingTop: insets.top + 2 }]}>
// //           <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
// //             <Text style={styles.iconTxt}>‹</Text>
// //           </TouchableOpacity>

// //           <Text style={styles.title}>Recycle Centers</Text>

// //           <View style={styles.circleBtn}><Text style={styles.iconTxt}>🔍</Text></View>
// //         </View>

// //         {/* subline */}
// //         <Text style={styles.sub}>
// //           {mode === 'matches'
// //             ? `${city ? `${city}, ` : ''}${district || ''}`
// //             : 'All centers in database'}
// //         </Text>

// //         {/* filter chips */}
// //         <View style={styles.chipsRow}>
// //           <TouchableOpacity
// //             onPress={() => setMode('matches')}
// //             style={[styles.chip, mode === 'matches' && styles.chipActive]}
// //           >
// //             <Text style={[styles.chipText, mode === 'matches' && styles.chipTextActive]}>
// //               Matches your items ({matchesOnly.length})
// //             </Text>
// //           </TouchableOpacity>

// //           <TouchableOpacity
// //             onPress={() => setMode('all')}
// //             style={[styles.chip, mode === 'all' && styles.chipActive]}
// //           >
// //             <Text style={[styles.chipText, mode === 'all' && styles.chipTextActive]}>
// //               All centers ({allWithOverlap.length})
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
// //   bgImg: { opacity: 0.28 },

// //   header: {
// //     paddingBottom: 8,
// //     paddingHorizontal: 16,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: '#23491633',
// //   },
// //   circleBtn: {
// //     width: 38, height: 38, borderRadius: 19,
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

// import React, { useEffect, useMemo, useState } from 'react';
// import {
//   View, Text, StyleSheet, FlatList, TouchableOpacity, Linking,
//   ActivityIndicator, TextInput, ImageBackground, Platform, StatusBar,
// } from 'react-native';
// import { useRoute, useNavigation } from '@react-navigation/native';
// import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// import { collection, getDocs, orderBy, query } from 'firebase/firestore';
// import { db } from '../../firebase';
// import { findNearbyCentersByCityDistrict } from '../../services/centers';

// const BG = '#0f2416';
// const CARD = '#12301f';
// const CHIP = '#133222';
// const CHIP_ACTIVE = '#1b4d32';
// const SOFT = 'rgba(255,255,255,0.08)';

// const norm  = s => (s || '').toString().toLowerCase().trim();
// const canon = s => norm(s).replace(/[^a-z0-9]/g, '');
// const overlapCount = (a = [], b = []) => { const setB = new Set(b); let n = 0; for (const x of a) if (setB.has(x)) n++; return n; };

// export default function CentersListScreen() {
//   const navigation = useNavigation();
//   const insets = useSafeAreaInsets();
//   const { params } = useRoute();

//   const city = params?.city || '';
//   const district = params?.district || '';
//   const formKeys = params?.formKeys || [];          // e.g. ['metal','plastic','ewaste']
//   const passedCenters = params?.centers || null;

//   const [matchesList, setMatchesList] = useState(passedCenters || []);
//   const [allList, setAllList] = useState([]);
//   const [loadingMatches, setLoadingMatches] = useState(!passedCenters);
//   const [loadingAll, setLoadingAll] = useState(true);

//   // Default to ALL if you have no items to match
//   const [mode, setMode] = useState(formKeys.length ? 'matches' : 'all');
//   const [search, setSearch] = useState('');

//   // fetch matches (by city/district)
//   useEffect(() => {
//     let mounted = true;
//     if (!passedCenters) {
//       (async () => {
//         try {
//           setLoadingMatches(true);
//           const list = await findNearbyCentersByCityDistrict({
//             city, district, formCategoriesKeys: formKeys
//           });
//           if (mounted) setMatchesList(list);
//         } finally {
//           if (mounted) setLoadingMatches(false);
//         }
//       })();
//     }
//     return () => { mounted = false; };
//   }, [passedCenters, city, district, formKeys]);

//   // fetch ALL centers
//   useEffect(() => {
//     let mounted = true;
//     (async () => {
//       try {
//         setLoadingAll(true);
//         const q = query(collection(db, 'recycleCenters'), orderBy('name'));
//         const snap = await getDocs(q);
//         const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
//         if (mounted) setAllList(list);
//       } finally {
//         if (mounted) setLoadingAll(false);
//       }
//     })();
//     return () => { mounted = false; };
//   }, []);

//   // compute overlap where missing
//   const keysCanon = useMemo(() => formKeys.map(canon), [formKeys]);
//   const ensureOverlap = (list) => list.map(c => {
//     if (typeof c.overlap === 'number') return c;
//     const accCanon = (c.acceptedItems || []).map(canon);
//     const overlap = overlapCount(accCanon, keysCanon);
//     return { ...c, overlap };
//   });

//   const matchesWithOverlap = useMemo(() => ensureOverlap(matchesList), [matchesList, keysCanon]);
//   const allWithOverlap     = useMemo(() => ensureOverlap(allList),     [allList, keysCanon]);

//   // only centers that actually match items
//   const matchesOnly = useMemo(
//     () => matchesWithOverlap.filter(c => (c.overlap || 0) > 0),
//     [matchesWithOverlap]
//   );

//   // Auto-switch to "All centers" if Matches is empty after loading
//   useEffect(() => {
//     if (mode === 'matches' && !loadingMatches && matchesOnly.length === 0) {
//       setMode('all');
//     }
//   }, [mode, loadingMatches, matchesOnly.length]);

//   // choose list base
//   const base = mode === 'all' ? allWithOverlap : matchesOnly;

//   // search filter
//   const shown = useMemo(() => {
//     const q = norm(search);
//     if (!q) return base;
//     const has = (s) => norm(s).includes(q);
//     return base.filter(c => {
//       const name = c.name || '';
//       const ci = c.location?.city || '';
//       const di = c.location?.district || '';
//       const items = (c.acceptedItems || []).join(' ');
//       return has(name) || has(ci) || has(di) || has(items);
//     });
//   }, [search, base]);

//   const loading = mode === 'all' ? loadingAll : loadingMatches;

//   return (
//     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
//       <StatusBar barStyle="light-content" backgroundColor={BG} />
//       <ImageBackground
//         source={require('../../assets/background.png')}
//         resizeMode="cover"
//         style={styles.bg}
//         imageStyle={styles.bgImg}
//       >
//         {/* Header */}
//         <View style={[styles.header, { paddingTop: insets.top + 2 }]}>
//           <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
//             <Text style={styles.iconTxt}>‹</Text>
//           </TouchableOpacity>
//           <Text style={styles.title}>Recycle Centers</Text>
//           <View style={styles.circleBtn}><Text style={styles.iconTxt}>🔍</Text></View>
//         </View>

//         <Text style={styles.sub}>
//           {mode === 'matches' ? `${city ? `${city}, ` : ''}${district || ''}` : 'All centers'}
//         </Text>

//         {/* Chips */}
//         <View style={styles.chipsRow}>
//           <TouchableOpacity
//             onPress={() => setMode('matches')}
//             style={[styles.chip, mode === 'matches' && styles.chipActive]}
//           >
//             <Text style={[styles.chipText, mode === 'matches' && styles.chipTextActive]}>
//               Matches your items ({matchesOnly.length})
//             </Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             onPress={() => setMode('all')}
//             style={[styles.chip, mode === 'all' && styles.chipActive]}
//           >
//             <Text style={[styles.chipText, mode === 'all' && styles.chipTextActive]}>
//               All centers ({allWithOverlap.length})
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Search */}
//         <View style={styles.searchBar}>
//           <TextInput
//             placeholder="Search by name, city, district, or item..."
//             placeholderTextColor="#9fb5a4"
//             style={styles.searchInput}
//             value={search}
//             onChangeText={setSearch}
//           />
//         </View>

//         {loading ? (
//           <ActivityIndicator style={{ marginTop: 16 }} color="#e7f2d9" />
//         ) : shown.length === 0 ? (
//           <Text style={styles.empty}>
//             {mode === 'matches'
//               ? 'No item matches in this area. Showing the All centers tab instead.'
//               : 'No centers found.'}
//           </Text>
//         ) : (
//           <FlatList
//             contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 24 }}
//             data={shown}
//             keyExtractor={(item) => item.id}
//             renderItem={({ item }) => <CenterCard c={item} />}
//             ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
//           />
//         )}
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
//           📍 {c.address || ''}{c.address ? ', ' : ''}{c.location?.city}{c.location?.district ? `, ${c.location.district}` : ''}
//         </Text>
//       ) : null}

//       {c.contactNumber ? (
//         <Text style={styles.line} onPress={() => open(`tel:${phone}`)}>☎️ {c.contactNumber}</Text>
//       ) : null}
//       {c.email ? (
//         <Text style={styles.line} onPress={() => open(`mailto:${email}`)}>✉️ {c.email}</Text>
//       ) : null}
//       {c.website ? (
//         <Text style={[styles.line, styles.link]} onPress={web}>🔗 {c.website}</Text>
//       ) : null}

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
//   bgImg: { opacity: 0.28 },

//   header: {
//     paddingBottom: 8,
//     paddingHorizontal: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#23491633',
//   },
//   circleBtn: {
//     width: 38, height: 38, borderRadius: 19,
//     backgroundColor: SOFT, alignItems: 'center', justifyContent: 'center',
//   },
//   iconTxt: { color: '#e7f2d9', fontSize: 18, fontWeight: '900' },
//   title: {
//     flex: 1, textAlign: 'center', color: '#e7f2d9',
//     fontSize: 20, fontWeight: '800',
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },
//   sub: { color: '#b6c9b8', textAlign: 'center', marginTop: 6 },

//   chipsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 8 },
//   chip: { backgroundColor: CHIP, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16 },
//   chipActive: { backgroundColor: CHIP_ACTIVE },
//   chipText: { color: '#cde4d2', fontWeight: '700' },
//   chipTextActive: { color: '#fff' },

//   searchBar: {
//     marginHorizontal: 16, marginTop: 10,
//     borderRadius: 12, borderWidth: 1, borderColor: SOFT,
//     backgroundColor: 'rgba(255,255,255,0.08)',
//   },
//   searchInput: {
//     paddingHorizontal: 12, paddingVertical: 10,
//     color: '#e7f2d9', fontSize: 14,
//   },

//   empty: { color: '#cde4d2', textAlign: 'center', marginTop: 24 },

//   card: {
//     backgroundColor: CARD, borderRadius: 16, padding: 14,
//     borderWidth: 1, borderColor: SOFT,
//   },
//   cardTitle: { color: '#e7f2d9', fontSize: 16, fontWeight: '800', marginBottom: 8 },
//   line: { color: '#cde4d2', marginTop: 2 },
//   link: { textDecorationLine: 'underline' },

//   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
//   itemChip: { backgroundColor: CHIP_ACTIVE, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14 },
//   itemText: { color: '#e7f2d9', fontWeight: '700' },
// });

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
  ImageBackground,
  Platform,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../../firebase';

const BG = '#0f2416';
const CARD = '#12301f';
const CHIP = '#133222';
const CHIP_ACTIVE = '#1b4d32';
const SOFT = 'rgba(255,255,255,0.08)';

const norm = (s) => (s || '').toString().trim().toLowerCase();

export default function CentersListScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { params } = useRoute();

  // From the recycle form / summary screen
  const city = params?.city || '';
  const district = params?.district || '';

  // UI state
  const [mode, setMode] = useState('nearby'); // 'nearby' | 'all'
  const [search, setSearch] = useState('');

  // Data
  const [allList, setAllList] = useState([]);
  const [loadingAll, setLoadingAll] = useState(true);

  // Load ALL centers once (we'll filter locally for "nearby")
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
    return () => { mounted = false; };
  }, []);

  // Nearby list: every center whose district (or city) equals the user's district/city
  const nd = norm(district);
  const nc = norm(city);

  const nearbyList = useMemo(() => {
    if (!allList.length) return [];
    return allList.filter((c) => {
      const cd = norm(c.location?.district);
      const cc = norm(c.location?.city);
      // district match preferred; fall back to city match if user gave a city
      return (nd && cd === nd) || (nc && cc === nc);
    });
  }, [allList, nd, nc]);

  // Pick base list based on mode
  const base = mode === 'nearby' ? nearbyList : allList;

  // Search filter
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
        source={require('../../assets/background.png')}
        resizeMode="cover"
        style={styles.bg}
        imageStyle={styles.bgImg}
      >
        {/* Header (safe for notch) */}
        <View style={[styles.header, { paddingTop: insets.top + 2 }]}>
          <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.iconTxt}>‹</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Recycle Centers</Text>

          <View style={styles.circleBtn}><Text style={styles.iconTxt}>🔍</Text></View>
        </View>

        {/* subline */}
        <Text style={styles.sub}>
          {mode === 'nearby'
            ? `${city ? `${city}, ` : ''}${district || ''}`
            : 'All centers in database'}
        </Text>

        {/* filter chips */}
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

        {/* search */}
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
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <CenterCard c={item} />}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          />
        )}
      </ImageBackground>
    </SafeAreaView>
  );
}

function CenterCard({ c }) {
  const open = (url) => url && Linking.openURL(url).catch(() => {});
  const phone = String(c.contactNumber || '').replace(/\s+/g, '');
  const email = c.email || '';
  const website = c.website || '';
  const web = () => {
    if (!website) return;
    const url = /^(http|https):\/\//i.test(website) ? website : `https://${website}`;
    open(url);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{c.name || 'Recycling Center'}</Text>

      {c.location?.city || c.location?.district ? (
        <Text style={styles.line}>
          📍 {c.address || ''}{c.address ? ', ' : ''}
          {c.location?.city}{c.location?.district ? `, ${c.location.district}` : ''}
        </Text>
      ) : null}

      {c.contactNumber ? (
        <Text style={styles.line} onPress={() => open(`tel:${phone}`)}>☎️ {c.contactNumber}</Text>
      ) : null}
      {c.email ? (
        <Text style={styles.line} onPress={() => open(`mailto:${email}`)}>✉️ {c.email}</Text>
      ) : null}
      {c.website ? (
        <Text style={[styles.line, styles.link]} onPress={web}>
          🔗 {c.website}
        </Text>
      ) : null}

      {/* accepted items */}
      <View style={styles.itemsWrap}>
        {(c.acceptedItems || []).map((it) => (
          <View key={it} style={styles.itemChip}>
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
  bgImg: { opacity: 0.28 },

  header: {
    paddingBottom: 8,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#23491633',
  },
  circleBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: SOFT, alignItems: 'center', justifyContent: 'center',
  },
  iconTxt: { color: '#e7f2d9', fontSize: 18, fontWeight: '900' },
  title: {
    flex: 1, textAlign: 'center', color: '#e7f2d9',
    fontSize: 20, fontWeight: '800',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  sub: { color: '#b6c9b8', textAlign: 'center', marginTop: 6 },

  chipsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 8 },
  chip: { backgroundColor: CHIP, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16 },
  chipActive: { backgroundColor: CHIP_ACTIVE },
  chipText: { color: '#cde4d2', fontWeight: '700' },
  chipTextActive: { color: '#fff' },

  searchBar: {
    marginHorizontal: 16, marginTop: 10,
    borderRadius: 12, borderWidth: 1, borderColor: SOFT,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  searchInput: {
    paddingHorizontal: 12, paddingVertical: 10,
    color: '#e7f2d9', fontSize: 14,
  },

  empty: { color: '#cde4d2', textAlign: 'center', marginTop: 24 },

  card: {
    backgroundColor: CARD, borderRadius: 16, padding: 14,
    borderWidth: 1, borderColor: SOFT,
  },
  cardTitle: { color: '#e7f2d9', fontSize: 16, fontWeight: '800', marginBottom: 8 },
  line: { color: '#cde4d2', marginTop: 2 },
  link: { textDecorationLine: 'underline' },

  itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  itemChip: { backgroundColor: CHIP_ACTIVE, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14 },
  itemText: { color: '#e7f2d9', fontWeight: '700' },
});

