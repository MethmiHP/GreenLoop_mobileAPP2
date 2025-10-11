// components/screens/AddEventScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
  ImageBackground,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  addDoc,
  collection,
  serverTimestamp,
  doc,
  updateDoc,
  getDoc,
} from 'firebase/firestore';
import { db } from '../../../firebase';

const BG = '#1E2500';
const CARD = 'rgba(15,36,22,0.9)';
const SOFT = 'rgba(255,255,255,0.08)';
const ACCENT = '#809C13';
const SUB = '#a7bfae';

export default function AddEventScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const existingEvent = route?.params?.event ?? null;
  const isEdit = Boolean(existingEvent?.id);

  const [title, setTitle] = useState(existingEvent?.title ?? '');
  const [description, setDescription] = useState(existingEvent?.description ?? '');
  const [dateStr, setDateStr] = useState(existingEvent?.dateStr ?? '');
  const [locationName, setLocationName] = useState(existingEvent?.locationName ?? '');
  const [time, setTime] = useState(existingEvent?.time ?? '');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    let mounted = true;
    const fetchIfNeeded = async () => {
      if (isEdit && existingEvent && !existingEvent.title) {
        try {
          const dref = doc(db, 'events', existingEvent.id);
          const snap = await getDoc(dref);
          if (snap.exists() && mounted) {
            const data = snap.data();
            setTitle(data.title ?? '');
            setDescription(data.description ?? '');
            setDateStr(data.dateStr ?? '');
            setLocationName(data.locationName ?? '');
            setTime(data.time ?? '');
          }
        } catch (e) {
          console.warn('Failed to fetch event:', e.message);
        } finally {
          if (mounted) setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchIfNeeded();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSave = async () => {
    if (!title.trim() || !dateStr.trim()) {
      return Alert.alert('Validation', 'Please enter at least a title and date.');
    }

    const docData = {
      title: title.trim(),
      description: description.trim(),
      dateStr: dateStr.trim(),
      locationName: locationName.trim(),
      time: time.trim(),
      updatedAt: serverTimestamp(),
    };

    try {
      setSaving(true);
      if (isEdit) {
        const ref = doc(db, 'events', existingEvent.id);
        await updateDoc(ref, docData);
        Alert.alert('Updated', 'Event updated successfully.');
      } else {
        const payload = { ...docData, createdAt: serverTimestamp() };
        await addDoc(collection(db, 'events'), payload);
        Alert.alert('Added', 'Event created successfully.');
      }
      setSaving(false);
      navigation.goBack();
    } catch (e) {
      setSaving(false);
      Alert.alert('Error', e.message || 'Failed to save event.');
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeRoot}>
        <ActivityIndicator style={{ marginTop: 40 }} size="large" color={ACCENT} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
      <StatusBar barStyle="light-content" backgroundColor={ACCENT} />
      <ImageBackground
        source={require('../../../assets/background_final.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      >
        <View style={styles.bg}>
          {/* Header (matches EventsListScreen) */}
          <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.iconTxt}>‹</Text>
            </TouchableOpacity>

            <Text style={styles.headerTitle}>
              {isEdit ? 'Edit Event' : 'Add Event'}
            </Text>

            <View style={styles.circleBtn}>
              <Ionicons name="calendar" size={20} color="#eaf7de" />
            </View>
          </View>

          {/* Scrollable Content */}
          <ScrollView contentContainerStyle={styles.scroll}>
            <View style={styles.card}>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Event Name"
                placeholderTextColor="#c0c0c0"
              />

              <TextInput
                style={[styles.input, { height: 120 }]}
                value={description}
                onChangeText={setDescription}
                placeholder="Event Description"
                placeholderTextColor="#c0c0c0"
                multiline
              />

              <TextInput
                style={styles.input}
                value={dateStr}
                onChangeText={setDateStr}
                placeholder="Date (e.g. 25th September)"
                placeholderTextColor="#c0c0c0"
              />

              <TextInput
                style={styles.input}
                value={locationName}
                onChangeText={setLocationName}
                placeholder="Location"
                placeholderTextColor="#c0c0c0"
              />

              <TextInput
                style={styles.input}
                value={time}
                onChangeText={setTime}
                placeholder="Time (e.g. 09:00 am)"
                placeholderTextColor="#c0c0c0"
              />

              <TouchableOpacity
                style={[styles.btn, saving ? { opacity: 0.7 } : null]}
                onPress={handleSave}
                disabled={saving}
              >
                <Text style={styles.btnTxt}>
                  {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Event'}
                </Text>
              </TouchableOpacity>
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

  // Header (same style as EventsListScreen)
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

  // Main form
  scroll: { padding: 20 },
  card: {
    backgroundColor: CARD,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: SOFT,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 10,
    padding: 14,
    marginTop: 16,
    fontSize: 16,
    color: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  btn: {
    backgroundColor: ACCENT,
    marginTop: 30,
    padding: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  btnTxt: {
    color: '#1E2500',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
