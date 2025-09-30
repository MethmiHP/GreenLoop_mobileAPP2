EventDetailScreen.js

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons'; // expo install @expo/vector-icons
import { useNavigation } from '@react-navigation/native';

export default function EventDetailScreen({ route }) {
  const { event } = route.params;
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.root}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.header}>Events</Text>
        <Ionicons name="notifications-outline" size={24} color="#fff" />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Title */}
        <Text style={styles.title}>{event.title}</Text>

        {/* Description */}
        <Text style={styles.description}>
          {event.description ||
            'No description available. Join us to create a cleaner, greener environment!'}
        </Text>

        {/* Details */}
        <View style={styles.detailRow}>
          <Ionicons name="calendar-outline" size={22} color="#fff" style={styles.icon} />
          <Text style={styles.detailText}>Date : {event.dateStr}</Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="location-outline" size={22} color="#fff" style={styles.icon} />
          <Text style={styles.detailText}>
            Location : {event.locationName || '—'}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="time-outline" size={22} color="#fff" style={styles.icon} />
          <Text style={styles.detailText}>Time : {event.time || '—'}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#486d1a', // deep green like screenshot
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  header: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 16,
  },
  description: {
    fontSize: 15,
    color: '#fff',
    lineHeight: 22,
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  icon: {
    marginRight: 10,
  },
  detailText: {
    fontSize: 16,
    color: '#fff',
  },
});
