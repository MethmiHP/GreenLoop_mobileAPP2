// // // components/screens/CentersListScreen.js
// // import React from 'react';
// // import { View, Text, FlatList, StyleSheet, TouchableOpacity, Linking } from 'react-native';

// // export default function CentersListScreen({ route, navigation }) {
// //   const { centers = [], city, district } = route.params ?? {};

// //   const openWebsite = (url) => {
// //     if (!url) return;
// //     const safe = url.startsWith('http') ? url : `https://${url}`;
// //     Linking.openURL(safe).catch(() => {});
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <View style={styles.headerRow}>
// //         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}><Text style={styles.backTxt}>‹</Text></TouchableOpacity>
// //         <Text style={styles.title}>Nearby Recycle Centers</Text>
// //         <View style={{ width: 40 }} />
// //       </View>

// //       <Text style={styles.sub}>
// //         {city && district ? `${city}, ${district}` : 'Based on your submission'}
// //       </Text>

// //       <FlatList
// //         data={centers}
// //         keyExtractor={(item) => item.id}
// //         contentContainerStyle={{ padding: 16 }}
// //         renderItem={({ item }) => (
// //           <View style={styles.card}>
// //             <Text style={styles.name}>{item.name}</Text>
// //             <Text style={styles.line}>📍 {item.location?.city || '-'}, {item.location?.district || '-'}</Text>
// //             {item.contactNumber ? <Text style={styles.line}>☎️ {item.contactNumber}</Text> : null}
// //             {item.email ? <Text style={styles.line}>✉️ {item.email}</Text> : null}
// //             {item.website ? (
// //               <TouchableOpacity onPress={() => openWebsite(item.website)}><Text style={[styles.line, styles.link]}>
// //                 🌐 {item.website}
// //               </Text></TouchableOpacity>
// //             ) : null}

// //             <View style={styles.tagsRow}>
// //               {(item.acceptedItems || []).map((x) => (
// //                 <View key={x} style={styles.tag}><Text style={styles.tagTxt}>{x}</Text></View>
// //               ))}
// //             </View>
// //           </View>
// //         )}
// //         ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 32 }}>No centers found.</Text>}
// //       />
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: '#0f2010' },
// //   headerRow: { flexDirection: 'row', alignItems: 'center', paddingTop: 14, paddingHorizontal: 12, paddingBottom: 8 },
// //   backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' },
// //   backTxt: { color: '#fff', fontSize: 20, fontWeight: '700' },
// //   title: { flex: 1, textAlign: 'center', color: '#e6f3d6', fontSize: 18, fontWeight: '800' },
// //   sub: { color: '#cbd5e1', textAlign: 'center', marginBottom: 6 },
// //   card: { backgroundColor: '#172f10', padding: 14, borderRadius: 14, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
// //   name: { color: '#e2e8f0', fontWeight: '800', marginBottom: 6 },
// //   line: { color: '#d1d5db', marginTop: 2 },
// //   link: { textDecorationLine: 'underline' },
// //   tagsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
// //   tag: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, backgroundColor: '#113517', marginRight: 8, marginBottom: 8 },
// //   tagTxt: { color: '#a7f3d0', fontWeight: '700' },
// // });

// // components/screens/CentersListScreen.js
// import React, { useEffect, useMemo, useState } from 'react';
// import { View, Text, StyleSheet, FlatList, TouchableOpacity, Linking, ActivityIndicator } from 'react-native';
// import { useRoute } from '@react-navigation/native';
// import { findNearbyCentersByCityDistrict } from '../../services/centers';

// const BG = '#0f2416';
// const CARD = '#12301f';
// const CHIP = '#133222';
// const CHIP_ACTIVE = '#1b4d32';

// export default function CentersListScreen() {
//   const { params } = useRoute();
//   const city = params?.city || '';
//   const district = params?.district || '';
//   const formKeys = params?.formKeys || [];
//   const passedCenters = params?.centers || null;

//   const [loading, setLoading] = useState(!passedCenters);
//   const [centers, setCenters] = useState(passedCenters || []);
//   const [mode, setMode] = useState('matches'); // 'matches' | 'all'

//   // fetch if not provided
//   useEffect(() => {
//     let mounted = true;
//     if (!passedCenters) {
//       (async () => {
//         try {
//           setLoading(true);
//           const list = await findNearbyCentersByCityDistrict({ city, district, formCategoriesKeys: formKeys });
//           if (mounted) setCenters(list);
//         } finally {
//           if (mounted) setLoading(false);
//         }
//       })();
//     }
//     return () => { mounted = false; };
//   }, [passedCenters, city, district, formKeys]);

//   const shown = useMemo(() => {
//     return mode === 'matches' ? centers.filter(c => c.overlap > 0) : centers;
//   }, [centers, mode]);

//   return (
//     <View style={styles.root}>
//       <Text style={styles.title}>Nearby Recycle Centers</Text>
//       <Text style={styles.sub}>{city ? `${city}, ` : ''}{district}</Text>

//       {/* filter chips */}
//       <View style={styles.chipsRow}>
//         <TouchableOpacity
//           onPress={() => setMode('matches')}
//           style={[styles.chip, mode === 'matches' && styles.chipActive]}
//         >
//           <Text style={[styles.chipText, mode === 'matches' && styles.chipTextActive]}>
//             Matches your items
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           onPress={() => setMode('all')}
//           style={[styles.chip, mode === 'all' && styles.chipActive]}
//         >
//           <Text style={[styles.chipText, mode === 'all' && styles.chipTextActive]}>
//             All in district
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {loading ? (
//         <ActivityIndicator style={{ marginTop: 16 }} />
//       ) : shown.length === 0 ? (
//         <Text style={styles.empty}>No centers found.</Text>
//       ) : (
//         <FlatList
//           contentContainerStyle={{ padding: 16 }}
//           data={shown}
//           keyExtractor={(item) => item.id}
//           renderItem={({ item }) => <CenterCard c={item} />}
//           ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
//         />
//       )}
//     </View>
//   );
// }

// function CenterCard({ c }) {
//   const open = (url) => url && Linking.openURL(url).catch(() => {});
//   return (
//     <View style={styles.card}>
//       <Text style={styles.cardTitle}>{c.name}</Text>
//       {c.location?.city || c.location?.district ? (
//         <Text style={styles.line}>📍 {c.address || ''}{c.address ? ', ' : ''}{c.location?.city}{c.location?.district ? `, ${c.location.district}` : ''}</Text>
//       ) : null}
//       {c.contactNumber ? <Text style={styles.line}>☎️ {c.contactNumber}</Text> : null}
//       {c.email ? <Text style={styles.line}>✉️ {c.email}</Text> : null}
//       {c.website ? (
//         <Text style={[styles.line, styles.link]} onPress={() => open(c.website)}>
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
//   root: { flex: 1, backgroundColor: BG, paddingTop: 16 },
//   title: { color: '#e7f2d9', fontSize: 20, fontWeight: '800', textAlign: 'center' },
//   sub: { color: '#b6c9b8', textAlign: 'center', marginTop: 4 },
//   chipsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 8 },
//   chip: { backgroundColor: CHIP, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16 },
//   chipActive: { backgroundColor: CHIP_ACTIVE },
//   chipText: { color: '#cde4d2', fontWeight: '700' },
//   chipTextActive: { color: '#fff' },
//   empty: { color: '#cde4d2', textAlign: 'center', marginTop: 24 },

//   card: { backgroundColor: CARD, borderRadius: 16, padding: 14 },
//   cardTitle: { color: '#e7f2d9', fontSize: 16, fontWeight: '800', marginBottom: 8 },
//   line: { color: '#cde4d2', marginTop: 2 },
//   link: { textDecorationLine: 'underline' },

//   itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
//   itemChip: { backgroundColor: CHIP_ACTIVE, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14 },
//   itemText: { color: '#e7f2d9', fontWeight: '700' },
// });

// components/screens/CentersListScreen.js
import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Linking, ActivityIndicator } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { findNearbyCentersByCityDistrict } from '../../services/centers';

const BG = '#0f2416';
const CARD = '#12301f';
const CHIP = '#133222';
const CHIP_ACTIVE = '#1b4d32';

// helpers to safely compute overlap if it's missing
const norm  = s => (s || '').toString().toLowerCase().trim();
const canon = s => norm(s).replace(/[^a-z0-9]/g, '');
const overlapCount = (a = [], b = []) => {
  const setB = new Set(b);
  let n = 0; for (const x of a) if (setB.has(x)) n++; return n;
};

export default function CentersListScreen() {
  const { params } = useRoute();
  const city = params?.city || '';
  const district = params?.district || '';
  const formKeys = params?.formKeys || [];           // e.g. ['metal','plastic','ewaste']
  const passedCenters = params?.centers || null;

  const [loading, setLoading] = useState(!passedCenters);
  const [centers, setCenters] = useState(passedCenters || []);
  const [mode, setMode] = useState('matches');       // 'matches' | 'all'
  // If you prefer to default to all, use: useState('all')

  // fetch if not provided
  useEffect(() => {
    let mounted = true;
    if (!passedCenters) {
      (async () => {
        try {
          setLoading(true);
          const list = await findNearbyCentersByCityDistrict({
            city, district, formCategoriesKeys: formKeys
          });
          if (mounted) setCenters(list);
        } finally {
          if (mounted) setLoading(false);
        }
      })();
    }
    return () => { mounted = false; };
  }, [passedCenters, city, district, formKeys]);

  // ensure each center has an overlap value (compute if missing)
  const keysCanon = useMemo(() => formKeys.map(canon), [formKeys]);
  const centersWithOverlap = useMemo(() => {
    return centers.map(c => {
      if (typeof c.overlap === 'number') return c;
      const accCanon = (c.acceptedItems || []).map(canon);
      const overlap = overlapCount(accCanon, keysCanon);
      return { ...c, overlap };
    });
  }, [centers, keysCanon]);

  // chips data (counts)
  const matches = useMemo(
    () => centersWithOverlap.filter(c => (c.overlap || 0) > 0),
    [centersWithOverlap]
  );
  const shown = mode === 'all' ? centersWithOverlap : matches;

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Nearby Recycle Centers</Text>
      <Text style={styles.sub}>{city ? `${city}, ` : ''}{district}</Text>

      {/* filter chips */}
      <View style={styles.chipsRow}>
        <TouchableOpacity
          onPress={() => setMode('matches')}
          style={[styles.chip, mode === 'matches' && styles.chipActive]}
        >
          <Text style={[styles.chipText, mode === 'matches' && styles.chipTextActive]}>
            Matches your items ({matches.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setMode('all')}
          style={[styles.chip, mode === 'all' && styles.chipActive]}
        >
          <Text style={[styles.chipText, mode === 'all' && styles.chipTextActive]}>
            All in district ({centersWithOverlap.length})
          </Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 16 }} />
      ) : shown.length === 0 ? (
        <Text style={styles.empty}>No centers found.</Text>
      ) : (
        <FlatList
          contentContainerStyle={{ padding: 16 }}
          data={shown}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CenterCard c={item} />}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        />
      )}
    </View>
  );
}

function CenterCard({ c }) {
  const open = (url) => url && Linking.openURL(url).catch(() => {});
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{c.name}</Text>
      {c.location?.city || c.location?.district ? (
        <Text style={styles.line}>
          📍 {c.address || ''}{c.address ? ', ' : ''}{c.location?.city}{c.location?.district ? `, ${c.location.district}` : ''}
        </Text>
      ) : null}
      {c.contactNumber ? <Text style={styles.line}>☎️ {c.contactNumber}</Text> : null}
      {c.email ? <Text style={styles.line}>✉️ {c.email}</Text> : null}
      {c.website ? (
        <Text style={[styles.line, styles.link]} onPress={() => open(c.website)}>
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
  root: { flex: 1, backgroundColor: BG, paddingTop: 16 },
  title: { color: '#e7f2d9', fontSize: 20, fontWeight: '800', textAlign: 'center' },
  sub: { color: '#b6c9b8', textAlign: 'center', marginTop: 4 },
  chipsRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 8 },
  chip: { backgroundColor: CHIP, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16 },
  chipActive: { backgroundColor: CHIP_ACTIVE },
  chipText: { color: '#cde4d2', fontWeight: '700' },
  chipTextActive: { color: '#fff' },
  empty: { color: '#cde4d2', textAlign: 'center', marginTop: 24 },

  card: { backgroundColor: CARD, borderRadius: 16, padding: 14 },
  cardTitle: { color: '#e7f2d9', fontSize: 16, fontWeight: '800', marginBottom: 8 },
  line: { color: '#cde4d2', marginTop: 2 },
  link: { textDecorationLine: 'underline' },

  itemsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  itemChip: { backgroundColor: CHIP_ACTIVE, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14 },
  itemText: { color: '#e7f2d9', fontWeight: '700' },
});

