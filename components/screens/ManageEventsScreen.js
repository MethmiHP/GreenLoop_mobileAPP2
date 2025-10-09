// // ManageEventsScreen.js
// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   FlatList,
//   Alert,
//   ActivityIndicator,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Ionicons } from '@expo/vector-icons';
// import {
//   collection,
//   query,
//   orderBy,
//   onSnapshot,
//   doc,
//   deleteDoc,
// } from 'firebase/firestore';
// import { db } from '../../firebase';
// import { onAuthStateChanged } from 'firebase/auth';
// import { auth } from '../../firebase';

// export default function ManageEventsScreen({ navigation }) {
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [userRole, setUserRole] = useState(null);

//   useEffect(() => {
//     const unsubAuth = onAuthStateChanged(auth, (u) => {
//       if (!u) {
//         setUserRole(null);
//         return;
//       }
//       setUserRole('center'); 
//     });

//     return () => unsubAuth();
//   }, []);

//   useEffect(() => {
//     const q = query(collection(db, 'events'), orderBy('createdAt', 'desc'));
//     const unsub = onSnapshot(q, (snap) => {
//       const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
//       setEvents(items);
//       setLoading(false);
//     }, (err) => {
//       console.warn('events onSnapshot error', err);
//       setLoading(false);
//     });

//     return () => unsub();
//   }, []);

//   const handleEdit = (item) => {
//     navigation.navigate('AddEventScreen', { event: item }); // ✅ fixed
//   };

//   const handleDelete = (item) => {
//     Alert.alert(
//       'Delete Event',
//       `Are you sure you want to delete "${item.title}"? This action cannot be undone.`,
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               await deleteDoc(doc(db, 'events', item.id));
//               Alert.alert('Deleted', 'Event removed.');
//             } catch (e) {
//               Alert.alert('Error', e.message || 'Could not delete event.');
//             }
//           },
//         },
//       ]
//     );
//   };

//   if (loading) {
//     return (
//       <SafeAreaView style={styles.root}>
//         <ActivityIndicator style={{ marginTop: 40 }} color="#92c21a" size="large" />
//       </SafeAreaView>
//     );
//   }

//   if (userRole !== 'center') {
//     return (
//       <SafeAreaView style={styles.root}>
//         <View style={styles.card}>
//           <Text style={styles.title}>Access denied</Text>
//           <Text style={styles.sub}>You need a recycle center account to manage events.</Text>
//         </View>
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.root}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Ionicons name="arrow-back" size={22} color="#fff" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Manage Events</Text>
//         <TouchableOpacity onPress={() => navigation.navigate('AddEventScreen')}>
//           <Ionicons name="add-circle-outline" size={26} color="#fff" />
//         </TouchableOpacity>
//       </View>

//       <FlatList
//         data={events}
//         keyExtractor={(i) => i.id}
//         contentContainerStyle={{ padding: 16 }}
//         renderItem={({ item }) => (
//           <View style={styles.row}>
//             <View style={{ flex: 1 }}>
//               <Text style={styles.eventTitle}>{item.title}</Text>
//               <Text style={styles.eventSub} numberOfLines={2}>
//                 {item.description ?? 'No description'}
//               </Text>
//               <Text style={styles.meta}>
//                 {item.dateStr} • {item.locationName ?? '—'} • {item.time ?? '—'}
//               </Text>
//             </View>

//             <View style={styles.actions}>
//               <TouchableOpacity style={styles.iconBtn} onPress={() => handleEdit(item)}>
//                 <Ionicons name="pencil-outline" size={20} color="#fff" />
//               </TouchableOpacity>

//               <TouchableOpacity style={[styles.iconBtn, { marginTop: 8 }]} onPress={() => handleDelete(item)}>
//                 <Ionicons name="trash-outline" size={20} color="#fff" />
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//         ListEmptyComponent={
//           <Text style={{ color: '#fff', textAlign: 'center', marginTop: 20 }}>
//             No events yet.
//           </Text>
//         }
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   root: { flex: 1, backgroundColor: '#1E2500' },
//   header: {
//     height: 56,
//     backgroundColor: '#23491633',
//     paddingHorizontal: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
//   card: {
//     margin: 16,
//     padding: 16,
//     borderRadius: 14,
//     backgroundColor: '#1E2500',
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.06)',
//   },
//   title: { color: '#eaf7de', fontWeight: '900', fontSize: 18 },
//   sub: { color: '#cfe6b2', marginTop: 6 },
//   row: {
//     flexDirection: 'row',
//     backgroundColor: '#163417',
//     padding: 12,
//     borderRadius: 12,
//     marginBottom: 12,
//     alignItems: 'center',
//   },
//   eventTitle: { color: '#fff', fontWeight: '800', fontSize: 16 },
//   eventSub: { color: '#d4e6d0', marginTop: 4 },
//   meta: { color: '#a7bfae', marginTop: 6, fontSize: 12 },
//   actions: { marginLeft: 12, alignItems: 'center' },
//   iconBtn: {
//     backgroundColor: '#92c21a',
//     padding: 8,
//     borderRadius: 8,
//     width: 40,
//     height: 40,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });



// components/screens/ManageEventsScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  deleteDoc,
} from 'firebase/firestore';
import { db } from '../../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../firebase';

export default function ManageEventsScreen({ navigation }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      if (!u) {
        setUserRole(null);
        return;
      }
      setUserRole('center'); 
    });

    return () => unsubAuth();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'events'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setEvents(items);
        setLoading(false);
      },
      (err) => {
        console.warn('events onSnapshot error', err);
        setLoading(false);
      }
    );

    return () => unsub();
  }, []);

  const handleEdit = (item) => {
    navigation.navigate('AddEventScreen', { event: item });
  };

  const handleDelete = (item) => {
    Alert.alert(
      'Delete Event',
      `Are you sure you want to delete "${item.title}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, 'events', item.id));
              Alert.alert('Deleted', 'Event removed.');
            } catch (e) {
              Alert.alert('Error', e.message || 'Could not delete event.');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.root}>
        <ActivityIndicator style={{ marginTop: 40 }} color="#92c21a" size="large" />
      </SafeAreaView>
    );
  }

  if (userRole !== 'center') {
    return (
      <SafeAreaView style={styles.root}>
        <View style={styles.card}>
          <Text style={styles.title}>Access denied</Text>
          <Text style={styles.sub}>
            You need a recycle center account to manage events.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <ImageBackground
      source={require('../../assets/background_final.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={{ flex: 1 }}>
        {/* Top header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Manage Events</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddEventScreen')}>
            <Ionicons name="add-circle-outline" size={26} color="#fff" />
          </TouchableOpacity>
        </View>

        <FlatList
          data={events}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.eventTitle}>{item.title}</Text>
                <Text style={styles.eventSub} numberOfLines={2}>
                  {item.description ?? 'No description'}
                </Text>
                <Text style={styles.meta}>
                  {item.dateStr} • {item.locationName ?? '—'} • {item.time ?? '—'}
                </Text>
              </View>

              <View style={styles.actions}>
                <TouchableOpacity
                  style={[styles.iconBtn, { backgroundColor: '#809C13' }]}
                  onPress={() => handleEdit(item)}
                >
                  <Ionicons name="pencil-outline" size={20} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.iconBtn, { backgroundColor: '#809C13', marginTop: 8 }]}
                  onPress={() => handleDelete(item)}
                >
                  <Ionicons name="trash-outline" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <Text style={{ color: '#fff', textAlign: 'center', marginTop: 20 }}>
              No events yet.
            </Text>
          }
        />
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#1E2500' },
  background: { flex: 1, width: '100%', height: '100%' },

  header: {
    height: 56,
    backgroundColor: '#809C13',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },

  card: {
    margin: 16,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#1E2500',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  title: { color: '#eaf7de', fontWeight: '900', fontSize: 18 },
  sub: { color: '#cfe6b2', marginTop: 6 },

  row: {
    flexDirection: 'row',
    backgroundColor: '#1E2500',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  eventTitle: { color: '#fff', fontWeight: '800', fontSize: 16 },
  eventSub: { color: '#d4e6d0', marginTop: 4 },
  meta: { color: '#a7bfae', marginTop: 6, fontSize: 12 },

  actions: { marginLeft: 12, alignItems: 'center' },
  iconBtn: {
    padding: 8,
    borderRadius: 8,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
