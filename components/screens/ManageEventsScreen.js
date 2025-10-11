// components/screens/ManageEventsScreen.js
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
  ImageBackground,
  Platform,
  StatusBar,
  RefreshControl,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  deleteDoc,
} from 'firebase/firestore';
import { db, auth } from '../../firebase';
import { onAuthStateChanged } from 'firebase/auth';

// Theme constants (same as EventsListScreen)
const BG = '#1E2500';
const CARD = 'rgba(15,36,22,0.9)';
const SOFT = 'rgba(255,255,255,0.08)';
const ACCENT = '#809C13';
const SUB = '#a7bfae';

export default function ManageEventsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [userRole, setUserRole] = useState(null);

  // Simulate role check
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      if (!u) {
        setUserRole(null);
        return;
      }
      setUserRole('center'); // Simulated role for recycle center
    });
    return () => unsubAuth();
  }, []);

  // Load events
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

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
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
      <SafeAreaView style={styles.safeRoot}>
        <ActivityIndicator style={{ marginTop: 40 }} color={ACCENT} size="large" />
      </SafeAreaView>
    );
  }

  if (userRole !== 'center') {
    return (
      <SafeAreaView style={styles.safeRoot}>
        <View style={styles.card}>
          <Text style={styles.title}>Access Denied</Text>
          <Text style={styles.sub}>
            You need a recycle center account to manage events.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
      <StatusBar barStyle="light-content" backgroundColor={ACCENT} />
      <ImageBackground
        source={require('../../assets/background_final.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      >
        <View style={styles.bg}>
          {/* Header (matched with EventsListScreen) */}
          <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.iconTxt}>‹</Text>
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Manage Events</Text>

            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => navigation.navigate('AddEventScreen')}
            >
              <Ionicons name="add" size={22} color="#eaf7de" />
            </TouchableOpacity>
          </View>

          {/* Events List */}
          {events.length === 0 ? (
            <View style={{ padding: 18 }}>
              <View style={styles.card}>
                <Text style={{ color: '#eaf7de', fontWeight: '800', marginBottom: 6 }}>
                  No events found
                </Text>
                <Text style={{ color: SUB }}>
                  You haven’t added any events yet.
                </Text>
              </View>
            </View>
          ) : (
            <FlatList
              contentContainerStyle={{ padding: 14, paddingBottom: insets.bottom + 24 }}
              data={events}
              keyExtractor={(i) => i.id}
              refreshControl={
                <RefreshControl
                  tintColor="#fff"
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                />
              }
              renderItem={({ item }) => (
                <View style={styles.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.eventTitle}>{item.title}</Text>
                    <Text style={styles.eventSub} numberOfLines={2}>
                      {item.description ?? 'No description'}
                    </Text>
                    <Text style={styles.meta}>
                      {item.dateStr || item.date || '—'} •{' '}
                      {item.locationName || item.location || '—'} •{' '}
                      {item.time || '—'}
                    </Text>
                  </View>

                  <View style={styles.actions}>
                    <TouchableOpacity
                      style={[styles.iconBtn, { backgroundColor: ACCENT }]}
                      onPress={() => handleEdit(item)}
                    >
                      <Ionicons name="pencil-outline" size={18} color="#fff" />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.iconBtn,
                        { backgroundColor: ACCENT, marginTop: 8 },
                      ]}
                      onPress={() => handleDelete(item)}
                    >
                      <Ionicons name="trash-outline" size={18} color="#fff" />
                    </TouchableOpacity>
                  </View>
                </View>
              )}
              ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            />
          )}
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: BG },
  bg: { flex: 1, backgroundColor: 'transparent' },

  // Header same as EventsListScreen
  header: {
    paddingBottom: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ACCENT,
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

  // Access denied card
  card: {
    backgroundColor: CARD,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: SOFT,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
  title: { color: '#eaf7de', fontWeight: '900', fontSize: 18 },
  sub: { color: SUB, marginTop: 6 },

  // Event list styling
  row: {
    flexDirection: 'row',
    backgroundColor: CARD,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: SOFT,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  eventTitle: { color: '#fff', fontWeight: '800', fontSize: 16 },
  eventSub: { color: '#d4e6d0', marginTop: 4 },
  meta: { color: SUB, marginTop: 6, fontSize: 12 },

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
