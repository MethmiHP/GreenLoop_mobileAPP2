
// components/screens/ProfileScreen.js
import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ActivityIndicator, Alert, ScrollView, StatusBar,
  KeyboardAvoidingView, Platform, SafeAreaView, ImageBackground
} from 'react-native';
import { auth, db } from '../../firebase';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';

export default function ProfileScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const uid = auth.currentUser?.uid;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [role, setRole] = useState('customer'); // or 'center'
  const homeRoute = role === 'center' ? 'CenterHome' : 'HomeScreen';
  const [form, setForm] = useState({
    displayName: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    photoURL: '',
    // center fields
    centerName: '',
    centerPhone: '',
    centerAddress: '',
    centerCity: '',
    centerDistrict: '',
  });

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (!uid) {
        Alert.alert('Error', 'No authenticated user found.');
        navigation.goBack();
        return;
      }
      try {
        const userRef = doc(db, 'users', uid);
        const centerRef = doc(db, 'recycleCenters', uid);
        const [userSnap, centerSnap] = await Promise.all([getDoc(userRef), getDoc(centerRef)]);
        if (centerSnap.exists()) {
          const d = centerSnap.data();
          setRole('center');
          setForm((p) => ({
            ...p,
            displayName: d.name || '',
            centerName: d.name || '',
            centerPhone: d.contactNumber || '',
            centerAddress: d.address || '',
            centerCity: d.location?.city || '',
            centerDistrict: d.location?.district || '',
            photoURL: d.photoURL || '',
          }));
        } else if (userSnap.exists()) {
          const d = userSnap.data();
          setRole('customer');
          setForm((p) => ({
            ...p,
            displayName: d.displayName || '',
            firstName: d.firstName || '',
            lastName: d.lastName || '',
            phone: d.phone || '',
            address: d.address || '',
            photoURL: d.photoURL || '',
          }));
        } else {
          // fallback to auth profile
          const a = auth.currentUser;
          setForm((p) => ({ ...p, displayName: a?.displayName || '', photoURL: a?.photoURL || '' }));
        }
      } catch (e) {
        Alert.alert('Error', e?.message || 'Could not load profile.');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => (mounted = false);
  }, [uid]);

  const setField = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const handleSave = async () => {
    setSaving(true);
    try {
      if (!uid) throw new Error('No user');
      if (role === 'center') {
        const centerRef = doc(db, 'recycleCenters', uid);
        await updateDoc(centerRef, {
          name: form.centerName,
          contactNumber: form.centerPhone,
          address: form.centerAddress,
          location: { city: form.centerCity || '', district: form.centerDistrict || '' },
          photoURL: form.photoURL || '',
        });
        await updateProfile(auth.currentUser, { displayName: form.centerName, photoURL: form.photoURL || null });
      } else {
        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, {
          displayName: form.displayName,
          firstName: form.firstName,
          lastName: form.lastName,
          phone: form.phone,
          address: form.address,
          photoURL: form.photoURL || '',
        });
        await updateProfile(auth.currentUser, { displayName: form.displayName, photoURL: form.photoURL || null });
      }
      Alert.alert('Saved', 'Profile updated successfully.');
      // navigation.goBack();
      navigation.reset({
               index: 0,
           routes: [{ name: homeRoute }],
          });
    } catch (e) {
      Alert.alert('Error', e?.message || 'Could not save profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <View style={styles.loading}><ActivityIndicator /></View>;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

       {/* profile background image */}
       <ImageBackground
        source={require('../../assets/background_final.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />

<ImageBackground
        source={require('../../assets/background_final.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />

      <SafeAreaView style={{ flex: 1, backgroundColor: 'transparent' }}>
        <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
          
          {/* <TouchableOpacity onPress={() => navigation.navigate('HomeScreen')} style={styles.headerBtn}> */}
          <TouchableOpacity onPress={() => navigation.navigate(homeRoute)} style={styles.headerBtn}>
            <Text style={styles.headerBtnTxt}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={{ width: 42 }} />
        </View>
        <ScrollView
          style={styles.root}
          contentContainerStyle={{ padding: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <StatusBar barStyle="light-content" backgroundColor="#1E2500" />
          <View style={styles.card}>
            <Text style={styles.title}>Edit Profile</Text>

            {role === 'center' ? (
              <>
                <TextInput style={styles.input} placeholder="Center name" value={form.centerName} onChangeText={(t) => setField('centerName', t)} placeholderTextColor="rgba(255,255,255,0.5)" />
                <TextInput style={styles.input} placeholder="Phone" value={form.centerPhone} onChangeText={(t) => setField('centerPhone', t)} keyboardType="phone-pad" placeholderTextColor="rgba(255,255,255,0.5)" />
                <TextInput style={styles.input} placeholder="City" value={form.centerCity} onChangeText={(t) => setField('centerCity', t)} placeholderTextColor="rgba(255,255,255,0.5)" />
                <TextInput style={styles.input} placeholder="District" value={form.centerDistrict} onChangeText={(t) => setField('centerDistrict', t)} placeholderTextColor="rgba(255,255,255,0.5)" />
                <TextInput style={styles.input} placeholder="Address" value={form.centerAddress} onChangeText={(t) => setField('centerAddress', t)} placeholderTextColor="rgba(255,255,255,0.5)" />
              </>
            ) : (
              <>
                <TextInput style={styles.input} placeholder="Display name" value={form.displayName} onChangeText={(t) => setField('displayName', t)} placeholderTextColor="rgba(255,255,255,0.5)" />
                <TextInput style={styles.input} placeholder="First name" value={form.firstName} onChangeText={(t) => setField('firstName', t)} placeholderTextColor="rgba(255,255,255,0.5)" />
                <TextInput style={styles.input} placeholder="Last name" value={form.lastName} onChangeText={(t) => setField('lastName', t)} placeholderTextColor="rgba(255,255,255,0.5)" />
                <TextInput style={styles.input} placeholder="Phone" value={form.phone} onChangeText={(t) => setField('phone', t)} keyboardType="phone-pad" placeholderTextColor="rgba(255,255,255,0.5)" />
                <TextInput style={styles.input} placeholder="Address" value={form.address} onChangeText={(t) => setField('address', t)} placeholderTextColor="rgba(255,255,255,0.5)" />
              </>
            )}

            <TextInput style={styles.input} placeholder="Photo URL (optional)" value={form.photoURL} onChangeText={(t) => setField('photoURL', t)} autoCapitalize="none" placeholderTextColor="rgba(255,255,255,0.5)" />

            <TouchableOpacity style={styles.btn} onPress={handleSave} disabled={saving}>
              {saving ? <ActivityIndicator color="#0b1d12" /> : <Text style={styles.btnText}>Save</Text>}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: 'transparent' },
  header: {
    paddingBottom: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#809C13',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerBtn: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.12)' },
  headerBtnTxt: { color: '#fff', fontSize: 18, fontWeight: '900' },
  headerTitle: { color: '#ffffff', fontWeight: '800', fontSize: 18 },
  card: {
    backgroundColor: '#1E2500',
    borderRadius: 14,
    padding: 18,
    
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  title: { color: '#eaf7de', fontWeight: '900', fontSize: 18, marginBottom: 10 },
  input: {
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 10,
    paddingHorizontal: 12,
    color: '#eef7e8',
    marginTop: 8,
  },
  btn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#809C13',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  btnText: { color: '#0b1d12', fontWeight: '900' },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});

