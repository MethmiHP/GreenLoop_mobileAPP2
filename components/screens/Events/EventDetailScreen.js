// components/screens/EventDetailScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const BG = '#1E2500';
const CARD = '#1E2500';
const SOFT = 'rgba(255,255,255,0.08)';
const ACCENT = '#809C13';
const SUB = '#a7bfae';

export default function EventDetailScreen({ route }) {
  const { event } = route.params;
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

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
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.iconTxt}>‹</Text>
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Event Details</Text>

            <View style={styles.circleBtn}>
              <Text style={styles.iconTxt}>📅</Text>
            </View>
          </View>

          {/* Scrollable content */}
          <ScrollView
            contentContainerStyle={{
              padding: 18,
              paddingBottom: insets.bottom + 24,
            }}
          >
            <View style={styles.card}>
              {/* Title */}
              <Text style={styles.title}>
                {event.title || 'Untitled Event'}
              </Text>

              {/* Description */}
              <Text style={styles.description}>
                {event.description ||
                  'No description available. Join us to create a cleaner, greener environment!'}
              </Text>

              {/* Event details */}
              <View style={styles.detailRow}>
                <Ionicons
                  name="calendar-outline"
                  size={20}
                  color="#eaf7de"
                  style={styles.icon}
                />
                <Text style={styles.detailText}>
                  Date: {event.dateStr || '—'}
                </Text>
              </View>

              <View style={styles.detailRow}>
                <Ionicons
                  name="time-outline"
                  size={20}
                  color="#eaf7de"
                  style={styles.icon}
                />
                <Text style={styles.detailText}>
                  Time: {event.time || '—'}
                </Text>
              </View>

              <View style={styles.detailRow}>
                <Ionicons
                  name="location-outline"
                  size={20}
                  color="#eaf7de"
                  style={styles.icon}
                />
                <Text style={styles.detailText}>
                  Location: {event.locationName || '—'}
                </Text>
              </View>

              {/* Optional field: organizer */}
              {event.organizer ? (
                <View style={styles.detailRow}>
                  <Ionicons
                    name="person-outline"
                    size={20}
                    color="#eaf7de"
                    style={styles.icon}
                  />
                  <Text style={styles.detailText}>
                    Organizer: {event.organizer}
                  </Text>
                </View>
              ) : null}
            </View>
          </ScrollView>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: BG },
  bg: { flex: 1, backgroundColor: 'transparent' },

  // Header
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

  // Card
  card: {
    backgroundColor: CARD,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: SOFT,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
  title: { color: ACCENT, fontSize: 20, fontWeight: '900', marginBottom: 10 },
  description: {
    color: '#d6ead7',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 18,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  icon: { marginRight: 10 },
  detailText: { color: '#eaf7de', fontSize: 15 },
});
