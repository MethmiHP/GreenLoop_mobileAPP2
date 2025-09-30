// AddEventScreen.js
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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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

export default function AddEventScreen({ navigation, route }) { // ✅ fixed name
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
      <SafeAreaView style={styles.container}>
        <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#92c21a" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{isEdit ? 'Edit Event' : 'Add Event'}</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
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
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b1d12' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#0b1d12',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  scroll: { padding: 20 },
  input: {
    backgroundColor: '#0f2416',
    borderRadius: 10,
    padding: 14,
    marginTop: 18,
    fontSize: 16,
    color: '#eaf7de',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  btn: {
    backgroundColor: '#92c21a',
    marginTop: 30,
    padding: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  btnTxt: {
    color: '#0b1d12',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
