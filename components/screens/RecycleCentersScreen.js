// // // components/screens/RecycleCentersScreen.js
// // import React, { useCallback, useEffect, useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   FlatList,
// //   TouchableOpacity,
// //   Dimensions,
// //   StatusBar,
// //   ActivityIndicator,
// //   Linking,
// //   RefreshControl,
// //   Platform,
// //   ImageBackground,
// // } from 'react-native';
// // import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// // import { collection, getDocs, orderBy, query } from 'firebase/firestore';
// // import { db } from '../../firebase';

// // const { width } = Dimensions.get('window');

// // const BG = '#1E2500';
// // const CARD = '#1E2500';
// // const SOFT = 'rgba(255,255,255,0.08)';
// // const ACCENT = '#809C13';
// // const CHIP_ACTIVE = '#1E2500';
// // const SUB = '#a7bfae';

// // export default function RecycleCentersScreen({ navigation }) {
// //   const insets = useSafeAreaInsets();

// //   const [centers, setCenters] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [refreshing, setRefreshing] = useState(false);

// //   const load = useCallback(async () => {
// //     setLoading(true);
// //     try {
// //       const q = query(collection(db, 'recycleCenters'), orderBy('name'));
// //       const snap = await getDocs(q);
// //       const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// //       setCenters(list);
// //     } finally {
// //       setLoading(false);
// //     }
// //   }, []);

// //   useEffect(() => {
// //     load();
// //   }, [load]);

// //   const onRefresh = async () => {
// //     setRefreshing(true);
// //     await load();
// //     setRefreshing(false);
// //   };

// //   return (
// //     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
// //       <StatusBar barStyle="light-content" backgroundColor="#809C13" />
// //       <ImageBackground
// //         source={require('../../assets/background_final.png')}
// //         style={StyleSheet.absoluteFillObject}
// //         resizeMode="cover"
// //       >
// //         <View style={styles.bg}>
// //         {/* Header - padded for notch/Dynamic Island */}
// //         <View style={[styles.header, { paddingTop: insets.top + 8 }]}> 
// //           <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
// //             <Text style={styles.iconTxt}>‹</Text>
// //           </TouchableOpacity>

// //           <Text style={styles.headerTitle}>Recycle Centers</Text>

// //           <TouchableOpacity style={styles.circleBtn} onPress={() => {}}>
// //             <Text style={styles.iconTxt}>🔔</Text>
// //           </TouchableOpacity>
// //         </View>

// //         {loading ? (
// //           <ActivityIndicator style={{ marginTop: 24 }} color="#eaf7de" />
// //         ) : centers.length === 0 ? (
// //           <View style={{ padding: 18 }}>
// //             <View style={styles.card}>
// //               <Text style={{ color: '#eaf7de', fontWeight: '800', marginBottom: 6 }}>
// //                 No centers found
// //               </Text>
// //               <Text style={{ color: SUB }}>
// //                 There aren’t any recycling centers in the database yet.
// //               </Text>
// //             </View>
// //           </View>
// //         ) : (
// //           <FlatList
// //             contentContainerStyle={{ padding: 14, paddingBottom: insets.bottom + 24 }}
// //             data={centers}
// //             keyExtractor={(item) => item.id}
// //             refreshControl={
// //               <RefreshControl tintColor="#fff" refreshing={refreshing} onRefresh={onRefresh} />
// //             }
// //             renderItem={({ item }) => <CenterCard c={item} />}
// //             ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
// //           />
// //         )}
// //         </View>
// //       </ImageBackground>
// //     </SafeAreaView>
// //   );
// // }

// // function CenterCard({ c }) {
// //   const phone = String(c.contactNumber || '').replace(/\s+/g, '');
// //   const email = c.email || '';
// //   const website = c.website || '';

// //   const open = (url) => url && Linking.openURL(url).catch(() => {});
// //   const mail = () => email && open(`mailto:${email}`);
// //   const call = () => phone && open(`tel:${phone}`);
// //   const web = () => {
// //     if (!website) return;
// //     const url = /^(http|https):\/\//i.test(website) ? website : `https://${website}`;
// //     open(url);
// //   };

// //   const city = c.location?.city || '';
// //   const district = c.location?.district || '';
// //   const place = [city, district].filter(Boolean).join(', ');

// //   const items = Array.isArray(c.acceptedItems) ? c.acceptedItems : [];

// //   return (
// //     <View style={styles.card}>
// //       {/* Title + place */}
// //       <View style={{ marginBottom: 8 }}>
// //         <Text style={styles.cardTitle}>{c.name || 'Recycling Center'}</Text>
// //         {place ? <Text style={styles.place}>📍 {place}</Text> : null}
// //       </View>

// //       {/* Row: emoji/thumbnail + contacts */}
// //       <View style={styles.row}>
// //         <View style={styles.thumb}>
// //           <Text style={{ fontSize: 22 }}>🏭</Text>
// //         </View>

// //         <View style={{ flex: 1 }}>
// //           {phone ? (
// //             <TouchableOpacity onPress={call}>
// //               <Text style={styles.line}>📞  {phone}</Text>
// //             </TouchableOpacity>
// //           ) : null}
// //           {email ? (
// //             <TouchableOpacity onPress={mail}>
// //               <Text style={styles.line}>✉️  {email}</Text>
// //             </TouchableOpacity>
// //           ) : null}
// //           {website ? (
// //             <TouchableOpacity onPress={web}>
// //               <Text style={[styles.line, styles.link]}>🔗  {website}</Text>
// //             </TouchableOpacity>
// //           ) : null}
// //         </View>
// //       </View>

// //       {/* Accepted items */}
// //       <View style={{ marginTop: 10 }}>
// //         <Text style={styles.itemsTitle}>Accepted Items</Text>
// //         <View style={styles.itemsWrap}>
// //           {items.length === 0 ? (
// //             <Text style={styles.noneTxt}>No info</Text>
// //           ) : (
// //             items.map((it) => (
// //               <View key={it} style={styles.chip}>
// //                 <Text style={styles.chipTxt}>{pretty(it)}</Text>
// //               </View>
// //             ))
// //           )}
// //         </View>
// //       </View>
// //     </View>
// //   );
// // }

// // const pretty = (s) =>
// //   String(s || '')
// //     .replace(/[-_]/g, ' ')
// //     .replace(/\b\w/g, (m) => m.toUpperCase());

// // const styles = StyleSheet.create({
// //   safeRoot: { flex: 1, backgroundColor: BG },
// //   bg: { flex: 1, backgroundColor: 'transparent' },

// //   header: {
// //     paddingBottom: 10,
// //     paddingHorizontal: 16,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: '#809C13',
// //   },
// //   headerTitle: {
// //     flex: 1,
// //     textAlign: 'center',
// //     color: '#eaf7de',
// //     fontSize: 20,
// //     fontWeight: '800',
// //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// //   },
// //   circleBtn: {
// //     width: 42,
// //     height: 42,
// //     borderRadius: 21,
// //     backgroundColor: SOFT,
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //   },
// //   iconTxt: { color: '#eaf7de', fontSize: 18, fontWeight: '900' },

// //   card: {
// //     backgroundColor: CARD,
// //     borderRadius: 18,
// //     padding: 14,
// //     borderWidth: 1,
// //     borderColor: SOFT,
// //     shadowColor: '#000',
// //     shadowOpacity: 0.3,
// //     shadowRadius: 12,
// //     shadowOffset: { width: 0, height: 6 },
// //     elevation: 10,
// //   },
// //   cardTitle: { color: ACCENT, fontSize: 16, fontWeight: '900' },
// //   place: { color: SUB, marginTop: 2 },

// //   row: { flexDirection: 'row', alignItems: 'center' },
// //   thumb: {
// //     width: 86,
// //     height: 64,
// //     borderRadius: 10,
// //     marginRight: 12,
// //     backgroundColor: '#1E2500',
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //     borderWidth: 1,
// //     borderColor: SOFT,
// //   },

// //   line: { color: '#d6ead7', marginVertical: 2 },
// //   link: { textDecorationLine: 'underline' },

// //   itemsTitle: { color: '#cfe6b2', fontWeight: '800', marginBottom: 6 },
// //   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
// //   chip: { 
// //     backgroundColor: CHIP_ACTIVE, 
// //     paddingHorizontal: 12, 
// //     paddingVertical: 6, 
// //     borderRadius: 16,
// //     borderWidth: 1,
// //     borderColor: ACCENT,
// //     shadowColor: '#000',
// //     shadowOpacity: 0.2,
// //     shadowRadius: 4,
// //     shadowOffset: { width: 0, height: 2 },
// //     elevation: 4,
// //   },
// //   chipTxt: { color: '#eaf7de', fontWeight: '700' },
// //   noneTxt: { color: '#cfe6b2' },
// // });

// // components/screens/RecycleCentersScreen.js
// import React, { useCallback, useEffect, useState, useMemo } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   TouchableOpacity,
//   Dimensions,
//   StatusBar,
//   ActivityIndicator,
//   Linking,
//   RefreshControl,
//   Platform,
//   ImageBackground,
//   Image,
// } from 'react-native';
// import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// import { collection, getDocs, orderBy, query } from 'firebase/firestore';
// import { db } from '../../firebase';

// const { width } = Dimensions.get('window');

// const BG = '#1E2500';
// const CARD = '#1E2500';
// const SOFT = 'rgba(255,255,255,0.08)';
// const ACCENT = '#809C13';
// const CHIP_ACTIVE = '#1E2500';
// const SUB = '#a7bfae';

// // simple url validator – keeps us from handing RN an invalid uri
// const isHttpUrl = (s) => typeof s === 'string' && /^(https?:)?\/\//i.test(s || '');

// export default function RecycleCentersScreen({ navigation }) {
//   const insets = useSafeAreaInsets();

//   const [centers, setCenters] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   const load = useCallback(async () => {
//     setLoading(true);
//     try {
//       const q = query(collection(db, 'recycleCenters'), orderBy('name'));
//       const snap = await getDocs(q);
//       const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
//       setCenters(list);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     load();
//   }, [load]);

//   const onRefresh = async () => {
//     setRefreshing(true);
//     await load();
//     setRefreshing(false);
//   };

//   return (
//     <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
//       <StatusBar barStyle="light-content" backgroundColor="#809C13" />
//       <ImageBackground
//         source={require('../../assets/background_final.png')}
//         style={StyleSheet.absoluteFillObject}
//         resizeMode="cover"
//       >
//         <View style={styles.bg}>
//           {/* Header - padded for notch/Dynamic Island */}
//           <View style={[styles.header, { paddingTop: useSafeAreaInsets().top + 8 }]}>
//             <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
//               <Text style={styles.iconTxt}>‹</Text>
//             </TouchableOpacity>

//             <Text style={styles.headerTitle}>Recycle Centers</Text>

//             <TouchableOpacity style={styles.circleBtn} onPress={() => {}}>
//               <Text style={styles.iconTxt}>🔔</Text>
//             </TouchableOpacity>
//           </View>

//           {loading ? (
//             <ActivityIndicator style={{ marginTop: 24 }} color="#eaf7de" />
//           ) : centers.length === 0 ? (
//             <View style={{ padding: 18 }}>
//               <View style={styles.card}>
//                 <Text style={{ color: '#eaf7de', fontWeight: '800', marginBottom: 6 }}>
//                   No centers found
//                 </Text>
//                 <Text style={{ color: SUB }}>
//                   There aren’t any recycling centers in the database yet.
//                 </Text>
//               </View>
//             </View>
//           ) : (
//             <FlatList
//               contentContainerStyle={{ padding: 14, paddingBottom: useSafeAreaInsets().bottom + 24 }}
//               data={centers}
//               keyExtractor={(item) => String(item.id)}
//               refreshControl={
//                 <RefreshControl tintColor="#fff" refreshing={refreshing} onRefresh={onRefresh} />
//               }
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
//   // sanitize fields so we never inject bare strings into non-Text parents
//   const phone = String(c?.contactNumber ?? '').trim();
//   const email = String(c?.email ?? '').trim();
//   const website = String(c?.website ?? '').trim();
//   const logoUrl = String(c?.logoUrl ?? '').trim();

//   const open = (url) => url && Linking.openURL(url).catch(() => {});
//   const mail = () => email && open(`mailto:${email}`);
//   const call = () => phone && open(`tel:${phone}`);
//   const web = () => {
//     if (!website) return;
//     open(isHttpUrl(website) ? website : `https://${website}`);
//   };

//   const city = c?.location?.city || '';
//   const district = c?.location?.district || '';
//   const place = [city, district].filter(Boolean).join(', ');

//   const items = Array.isArray(c?.acceptedItems) ? c.acceptedItems : [];

//   // memoize whether we can/should show an image
//   const showImage = useMemo(() => isHttpUrl(logoUrl), [logoUrl]);

//   return (
//     <View style={styles.card}>
//       {/* Title + place */}
//       <View style={{ marginBottom: 8 }}>
//         <Text style={styles.cardTitle}>{c?.name || 'Recycling Center'}</Text>
//         {place ? <Text style={styles.place}>📍 {place}</Text> : null}
//       </View>

//       {/* Row: logo/emoji + contacts */}
//       <View style={styles.row}>
//         <View style={styles.thumb}>
//           {showImage ? (
//             <Image
//               source={{ uri: logoUrl }}
//               style={styles.thumbImg}
//               resizeMode="cover"
//               onError={() => {}}
//             />
//           ) : (
//             <Text style={{ fontSize: 22 }}>🏭</Text>
//           )}
//         </View>

//         <View style={{ flex: 1 }}>
//           {!!phone && (
//             <TouchableOpacity onPress={call}>
//               <Text style={styles.line}>📞  {phone}</Text>
//             </TouchableOpacity>
//           )}
//           {!!email && (
//             <TouchableOpacity onPress={mail}>
//               <Text style={styles.line}>✉️  {email}</Text>
//             </TouchableOpacity>
//           )}
//           {!!website && (
//             <TouchableOpacity onPress={web}>
//               <Text style={[styles.line, styles.link]}>🔗  {website}</Text>
//             </TouchableOpacity>
//           )}
//         </View>
//       </View>

//       {/* Accepted items */}
//       <View style={{ marginTop: 10 }}>
//         <Text style={styles.itemsTitle}>Accepted Items</Text>
//         <View style={styles.itemsWrap}>
//           {items.length === 0 ? (
//             <Text style={styles.noneTxt}>No info</Text>
//           ) : (
//             items.map((it, idx) => (
//               <View key={`${String(it)}-${idx}`} style={styles.chip}>
//                 <Text style={styles.chipTxt}>{pretty(it)}</Text>
//               </View>
//             ))
//           )}
//         </View>
//       </View>
//     </View>
//   );
// }

// const pretty = (s) =>
//   String(s || '')
//     .replace(/[-_]/g, ' ')
//     .replace(/\b\w/g, (m) => m.toUpperCase());

// const styles = StyleSheet.create({
//   safeRoot: { flex: 1, backgroundColor: BG },
//   bg: { flex: 1, backgroundColor: 'transparent' },

//   header: {
//     paddingBottom: 10,
//     paddingHorizontal: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#809C13',
//   },
//   headerTitle: {
//     flex: 1,
//     textAlign: 'center',
//     color: '#eaf7de',
//     fontSize: 20,
//     fontWeight: '800',
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },
//   circleBtn: {
//     width: 42,
//     height: 42,
//     borderRadius: 21,
//     backgroundColor: SOFT,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   iconTxt: { color: '#eaf7de', fontSize: 18, fontWeight: '900' },

//   card: {
//     backgroundColor: CARD,
//     borderRadius: 18,
//     padding: 14,
//     borderWidth: 1,
//     borderColor: SOFT,
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowRadius: 12,
//     shadowOffset: { width: 0, height: 6 },
//     elevation: 10,
//   },
//   cardTitle: { color: ACCENT, fontSize: 16, fontWeight: '900' },
//   place: { color: SUB, marginTop: 2 },

//   row: { flexDirection: 'row', alignItems: 'center' },
//   thumb: {
//     width: 86,
//     height: 64,
//     borderRadius: 10,
//     marginRight: 12,
//     backgroundColor: '#1E2500',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 1,
//     borderColor: SOFT,
//     overflow: 'hidden',
//   },
//   thumbImg: { width: '100%', height: '100%' },

//   line: { color: '#d6ead7', marginVertical: 2 },
//   link: { textDecorationLine: 'underline' },

//   itemsTitle: { color: '#cfe6b2', fontWeight: '800', marginBottom: 6 },
//   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
//   chip: {
//     backgroundColor: CHIP_ACTIVE,
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 16,
//     borderWidth: 1,
//     borderColor: ACCENT,
//     shadowColor: '#000',
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 4,
//   },
//   chipTxt: { color: '#eaf7de', fontWeight: '700' },
//   noneTxt: { color: '#cfe6b2' },
// });

// components/screens/RecycleCentersScreen.js
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  ActivityIndicator,
  Linking,
  RefreshControl,
  Platform,
  ImageBackground,
  Image,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../../firebase';

const { width } = Dimensions.get('window');

const BG = '#1E2500';
const CARD = '#1E2500';
const SOFT = 'rgba(255,255,255,0.08)';
const ACCENT = '#809C13';
const CHIP_ACTIVE = '#1E2500';
const SUB = '#a7bfae';

// simple url validator – keeps us from handing RN an invalid uri
const isHttpUrl = (s) => typeof s === 'string' && /^(https?:)?\/\//i.test(s || '');

export default function RecycleCentersScreen({ navigation }) {
  const insets = useSafeAreaInsets(); // ← call ONCE and reuse

  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'recycleCenters'), orderBy('name'));
      const snap = await getDocs(q);
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setCenters(list);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
      <StatusBar barStyle="light-content" backgroundColor="#809C13" />
      <ImageBackground
        source={require('../../assets/background_final.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      >
        <View style={styles.bg}>
          {/* Header - padded for notch/Dynamic Island */}
          <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
              <Text style={styles.iconTxt}>‹</Text>
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Recycle Centers</Text>
{/* 
            <TouchableOpacity style={styles.circleBtn} onPress={() => {}}>
              <Text style={styles.iconTxt}>🔔</Text>
            </TouchableOpacity> */}
          </View>

          {loading ? (
            <ActivityIndicator style={{ marginTop: 24 }} color="#eaf7de" />
          ) : centers.length === 0 ? (
            <View style={{ padding: 18 }}>
              <View style={styles.card}>
                <Text style={{ color: '#eaf7de', fontWeight: '800', marginBottom: 6 }}>
                  No centers found
                </Text>
                <Text style={{ color: SUB }}>
                  There aren’t any recycling centers in the database yet.
                </Text>
              </View>
            </View>
          ) : (
            <FlatList
              contentContainerStyle={{ padding: 14, paddingBottom: insets.bottom + 24 }}
              data={centers}
              keyExtractor={(item) => String(item.id)}
              refreshControl={
                <RefreshControl tintColor="#fff" refreshing={refreshing} onRefresh={onRefresh} />
              }
              renderItem={({ item }) => <CenterCard c={item} />}
              ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            />
          )}
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

function CenterCard({ c }) {
  // sanitize fields so we never inject bare strings into non-Text parents
  const phone = String(c?.contactNumber ?? '').trim();
  const email = String(c?.email ?? '').trim();
  const website = String(c?.website ?? '').trim();
  const logoUrl = String(c?.logoUrl ?? '').trim();

  const open = (url) => url && Linking.openURL(url).catch(() => {});
  const mail = () => email && open(`mailto:${email}`);
  const call = () => phone && open(`tel:${phone}`);
  const web = () => {
    if (!website) return;
    open(isHttpUrl(website) ? website : `https://${website}`);
  };

  const city = c?.location?.city || '';
  const district = c?.location?.district || '';
  const place = [city, district].filter(Boolean).join(', ');

  const items = Array.isArray(c?.acceptedItems) ? c.acceptedItems : [];

  // memoize whether we can/should show an image
  const showImage = useMemo(() => isHttpUrl(logoUrl), [logoUrl]);

  return (
    <View style={styles.card}>
      {/* Title + place */}
      <View style={{ marginBottom: 8 }}>
        <Text style={styles.cardTitle}>{c?.name || 'Recycling Center'}</Text>
        {place ? <Text style={styles.place}>📍 {place}</Text> : null}
      </View>

      {/* Row: logo/emoji + contacts */}
      <View style={styles.row}>
        <View style={styles.thumb}>
          {showImage ? (
            <Image source={{ uri: logoUrl }} style={styles.thumbImg} resizeMode="cover" />
          ) : (
            <Text style={{ fontSize: 22 }}>🏭</Text>
          )}
        </View>

        <View style={{ flex: 1 }}>
          {!!phone && (
            <TouchableOpacity onPress={call}>
              <Text style={styles.line}>📞  {phone}</Text>
            </TouchableOpacity>
          )}
          {!!email && (
            <TouchableOpacity onPress={mail}>
              <Text style={styles.line}>✉️  {email}</Text>
            </TouchableOpacity>
          )}
          {!!website && (
            <TouchableOpacity onPress={web}>
              <Text style={[styles.line, styles.link]}>🔗  {website}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Accepted items */}
      <View style={{ marginTop: 10 }}>
        <Text style={styles.itemsTitle}>Accepted Items</Text>
        <View style={styles.itemsWrap}>
          {items.length === 0 ? (
            <Text style={styles.noneTxt}>No info</Text>
          ) : (
            items.map((it, idx) => (
              <View key={`${String(it)}-${idx}`} style={styles.chip}>
                <Text style={styles.chipTxt}>{pretty(it)}</Text>
              </View>
            ))
          )}
        </View>
      </View>
    </View>
  );
}

const pretty = (s) =>
  String(s || '')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (m) => m.toUpperCase());

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: BG },
  bg: { flex: 1, backgroundColor: 'transparent' },

  header: {
    paddingBottom: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#809C13',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#eaf7de',
    fontSize: 20,
    fontWeight: '800',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  circleBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: SOFT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconTxt: { color: '#eaf7de', fontSize: 18, fontWeight: '900' },

  card: {
    backgroundColor: CARD,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: SOFT,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
  cardTitle: { color: ACCENT, fontSize: 16, fontWeight: '900' },
  place: { color: SUB, marginTop: 2 },

  row: { flexDirection: 'row', alignItems: 'center' },
  thumb: {
    width: 86,
    height: 64,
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

  line: { color: '#d6ead7', marginVertical: 2 },
  link: { textDecorationLine: 'underline' },

  itemsTitle: { color: '#cfe6b2', fontWeight: '800', marginBottom: 6 },
  itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    backgroundColor: CHIP_ACTIVE,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: ACCENT,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  chipTxt: { color: '#eaf7de', fontWeight: '700' },
  noneTxt: { color: '#cfe6b2' },
});
