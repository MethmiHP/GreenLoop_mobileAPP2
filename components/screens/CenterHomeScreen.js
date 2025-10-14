
// components/screens/CenterHomeScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ImageBackground,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width: SCREEN_W } = Dimensions.get('window');

const ACCENT = '#809C13';
const CARD   = '#1E2500';
const SOFT   = 'rgba(255,255,255,0.08)';
const TEXT_L = '#eaf7de';
const TEXT_S = '#cfe6b2';

// Base “square” size we used before:
const BASE_SIZE = Math.min(SCREEN_W - 48, 250);
// New request: keep height, make width slightly narrower (85% of height)
const CARD_H = BASE_SIZE;
const CARD_W = Math.round(BASE_SIZE * 1.25);

export default function CenterHomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [center, setCenter] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) return setCenter(null);
      const snap = await getDoc(doc(db, 'recycleCenters', u.uid));
      setCenter(snap.exists() ? { id: u.uid, ...snap.data() } : null);
    });
    return unsub;
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.reset({ index: 0, routes: [{ name: 'LoginScreen' }] });
    } catch (e) {
      Alert.alert('Error', e?.message || 'Failed to log out. Please try again.');
    }
  };

  const goProfile = () => {
    setMenuOpen(false);
    navigation.navigate('CenterProfile');
  };
  const goEvents = () => {
    setMenuOpen(false);
    navigation.navigate('ManageEvents');
  };

  return (
    <ImageBackground
      source={require('../../assets/background_final.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={ACCENT} />
      <View style={{ height: insets.top, backgroundColor: ACCENT }} />

      <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
        {/* HEADER */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            accessibilityLabel="Menu"
            onPress={() => setMenuOpen(v => !v)}
            style={styles.headerBtn}
          >
            <Text style={styles.headerBtnTxt}>≡</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>GreenLoop</Text>
          <View style={{ width: 42 }} />
        </View>

        {/* PROFESSIONAL DROPDOWN MENU */}
        {menuOpen && (
          <>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => setMenuOpen(false)}
              style={styles.backdrop}
            />
            <View style={styles.menuSheet}>
              <TouchableOpacity style={styles.menuItem} onPress={goProfile}>
                <MaterialCommunityIcons name="account-circle-outline" size={22} color={TEXT_L} />
                <Text style={styles.menuItemTxt}>Profile Settings</Text>
                <MaterialCommunityIcons name="chevron-right" size={22} color={TEXT_L} />
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem} onPress={goEvents}>
                <MaterialCommunityIcons name="calendar-cog-outline" size={22} color={TEXT_L} />
                <Text style={styles.menuItemTxt}>Event Management</Text>
                <MaterialCommunityIcons name="chevron-right" size={22} color={TEXT_L} />
              </TouchableOpacity>

              <View style={styles.menuDivider} />

              <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
                <MaterialCommunityIcons name="logout-variant" size={22} color="#ffdfd7" />
                <Text style={[styles.menuItemTxt, { color: '#ffdfd7' }]}>Log out</Text>
                <MaterialCommunityIcons name="chevron-right" size={22} color="#ffdfd7" />
              </TouchableOpacity>
            </View>
          </>
        )}

        <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
          {/* WELCOME BANNER */}
          <View style={styles.welcomeCard}>
            <Text style={styles.welcomeTitle}>
              Welcome {center?.name ? center.name : 'Eco Recycle center'} ！
            </Text>
            <Text style={styles.welcomeSub}>Collect, Record, and Make Every Item Count</Text>
          </View>

          {/* ACTION CARDS (height unchanged; width slightly narrower) */}
          <View style={styles.grid}>
            <TouchableOpacity style={styles.actionCard} onPress={goProfile} activeOpacity={0.92}>
              <View style={styles.actionIcon}>
                <MaterialCommunityIcons name="account-circle-outline" size={44} color={TEXT_L} />
              </View>
              <Text style={styles.actionLabel}>Profile Settings</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} onPress={goEvents} activeOpacity={0.92}>
              <View style={styles.actionIcon}>
                <MaterialCommunityIcons name="tune-variant" size={44} color={TEXT_L} />
              </View>
              <Text style={styles.actionLabel}>Event Management</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  safeRoot:   { flex: 1, backgroundColor: 'transparent' },

  headerRow: {
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: ACCENT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerBtn: {
    width: 42, height: 42, borderRadius: 21,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  headerBtnTxt: { color: '#fff', fontSize: 18, fontWeight: '900' },
  headerTitle: {
    color: '#ffffff', fontSize: 18, fontWeight: '800',
    textAlign: 'center', flex: 1,
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },

  // Backdrop + improved menu
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    top: 56,
    backgroundColor: 'rgba(0,0,0,0.35)',
    zIndex: 9,
  },
  menuSheet: {
    position: 'absolute',
    top: 56,
    left: 12,
    right: 12,
    borderRadius: 16,
    backgroundColor: CARD,
    borderWidth: 1.5,
    borderColor: ACCENT,
    zIndex: 10,
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 14,
    overflow: 'hidden',
  },
  menuItem: {
    height: 52,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'space-between',
  },
  menuItemTxt: { color: TEXT_L, fontWeight: '900', flex: 1, textAlign: 'left' },
  menuDivider: { height: 1, backgroundColor: SOFT },

  // Welcome
  welcomeCard: {
    margin: 16,
    padding: 14,
    borderRadius: 14,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: SOFT,
  },
  welcomeTitle: { color: TEXT_L, fontWeight: '900', fontSize: 16 },
  welcomeSub:   { color: TEXT_S, marginTop: 6 },

  // Grid + action cards (height fixed, width slightly narrower)
  grid: {
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 16,
  },
  actionCard: {
    width: CARD_W,
    height: CARD_H,            // height unchanged from the old square
    borderRadius: 20,
    backgroundColor: CARD,
    borderWidth: 1.5,
    borderColor: SOFT,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
  },
  actionIcon: {
    width: 84, height: 84, borderRadius: 18,
    backgroundColor: '#192a12',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: SOFT,
    marginBottom: 14,
  },
  actionLabel: {
    color: TEXT_L,
    fontWeight: '900',
    fontSize: 18,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
});
