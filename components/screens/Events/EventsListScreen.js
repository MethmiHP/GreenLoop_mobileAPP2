// components/screens/EventsListScreen.js
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  ImageBackground,
  StatusBar,
  RefreshControl,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../../../firebase';

const BG = '#1E2500';
const CARD = '#1E2500';
const SOFT = 'rgba(255,255,255,0.08)';
const ACCENT = '#809C13';
const SUB = '#a7bfae';

export default function EventsListScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadEvents = useCallback(async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'events'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setEvents(list);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadEvents();
    setRefreshing(false);
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
      <StatusBar barStyle="light-content" backgroundColor={ACCENT} />
      <ImageBackground
        source={require('../../../assets/background_final.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      >
        <View style={styles.bg}>
          {/* Header */}
          <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
              <Text style={styles.iconTxt}>‹</Text>
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Events</Text>

            <View style={styles.circleBtn}>
              <Text style={styles.iconTxt}>📅</Text>
            </View>
          </View>

          {/* Content */}
          {loading ? (
            <ActivityIndicator style={{ marginTop: 24 }} color="#eaf7de" />
          ) : events.length === 0 ? (
            <View style={{ padding: 18 }}>
              <View style={styles.card}>
                <Text style={{ color: '#eaf7de', fontWeight: '800', marginBottom: 6 }}>
                  No events found
                </Text>
                <Text style={{ color: SUB }}>
                  There aren’t any events available yet.
                </Text>
              </View>
            </View>
          ) : (
            <FlatList
              contentContainerStyle={{ padding: 14, paddingBottom: insets.bottom + 24 }}
              data={events}
              keyExtractor={(item) => item.id}
              refreshControl={
                <RefreshControl tintColor="#fff" refreshing={refreshing} onRefresh={onRefresh} />
              }
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.card}
                  onPress={() =>
                    navigation.navigate('EventDetailScreen', { event: item })
                  }
                >
                  <View style={{ marginBottom: 6 }}>
                    <Text style={styles.cardTitle}>{item.title || 'Untitled Event'}</Text>
                    {item.date ? (
                      <Text style={styles.place}>📆 {item.date}</Text>
                    ) : null}
                  </View>

                  <Text style={styles.description}>
                    {item.description || 'No description provided.'}
                  </Text>

                  {item.location ? (
                    <Text style={styles.place}>📍 {item.location}</Text>
                  ) : null}
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            />
          )}
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

// Styles
const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: BG },
  bg: { flex: 1, backgroundColor: 'transparent' },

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
  description: { color: '#d6ead7', fontSize: 13, marginTop: 4, marginBottom: 4 },
  place: { color: SUB, marginTop: 2 },
});

