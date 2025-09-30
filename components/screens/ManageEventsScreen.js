// components/screens/ManageEventsScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BG = '#0b1d12';
const CARD = '#102a19';
const SOFT = 'rgba(255,255,255,0.08)';

export default function ManageEventsScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: BG }}>
      <View style={styles.card}>
        <Text style={styles.title}>Event Management</Text>
        <Text style={styles.sub}>Create, edit, and publish recycling events here.</Text>
        {/* TODO: list of events, add/edit forms, etc. */}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: { margin: 16, padding: 16, borderRadius: 18, backgroundColor: CARD, borderWidth: 1, borderColor: SOFT },
  title: { color: '#eaf7de', fontWeight: '900', fontSize: 18 },
  sub: { color: '#cfe6b2', marginTop: 6 },
});
