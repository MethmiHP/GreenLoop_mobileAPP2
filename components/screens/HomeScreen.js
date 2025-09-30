// components/screens/HomeScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../../firebase';

const { width } = Dimensions.get('window');

const BG = '#0b1d12';
const CARD = '#102a19';
const SOFT = 'rgba(255,255,255,0.08)';
const ACCENT = '#92c21a';
const TEXT_SUB = '#a7bfae';
const HIT = { top: 12, bottom: 12, left: 12, right: 12 }; // larger touch targets

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const [userInfo, setUserInfo] = useState(null);
  const [role, setRole] = useState(null);      // 'customer' | 'center' | 'unknown' | null
  const [profile, setProfile] = useState(null); // profile doc
  const [menuOpen, setMenuOpen] = useState(false);

  // events preview
  const [eventsPreview, setEventsPreview] = useState([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) {
        setUserInfo(null);
        setRole(null);
        setProfile(null);
        return;
      }

      setUserInfo({ uid: u.uid, email: u.email, displayName: u.displayName || '' });

      const userRef   = doc(db, 'users', u.uid);
      const centerRef = doc(db, 'recycleCenters', u.uid);

      const [userSnap, centerSnap] = await Promise.all([getDoc(userRef), getDoc(centerRef)]);

      if (userSnap.exists()) {
        const user = userSnap.data();
        const r = user?.role ?? 'customer';
        setRole(r);
        if (r === 'center') {
          setProfile(centerSnap.exists() ? centerSnap.data() : user);
        } else {
          setProfile(user);
        }
        return;
      }

      if (centerSnap.exists()) {
        setRole('center');
        setProfile(centerSnap.data());
        return;
      }

      setRole('unknown');
      setProfile(null);
    });

    return unsub;
  }, []);

  // ===== EVENTS PREVIEW =====
  useEffect(() => {
    const q = query(collection(db, 'events'), orderBy('createdAt', 'desc'), limit(4));
    const unsub = onSnapshot(q, (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setEventsPreview(items);
    });
    return () => unsub();
  }, []);

  // ===== LOG OUT HANDLER =====
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMenuOpen(false);
      navigation.reset({ index: 0, routes: [{ name: 'LaunchScreen' }] });
    } catch (e) {
      Alert.alert('Error', e?.message || 'Failed to log out. Please try again.');
    }
  };

  // Derived display fields
  const displayName =
    profile?.firstName?.trim()
      ? `${profile.firstName} ${profile?.lastName || ''}`.trim()
      : userInfo?.displayName || 'there';

  const userLevel = profile?.userLevel || 'Beginner Recycler';
  const points = Number(profile?.points ?? 0);

  // Navigation helpers
  const openRecycleForm = () => navigation.navigate('RecycleFormScreen');
  const goCenters = () => navigation.navigate('RecycleCentersScreen');
  const goChatbot = () => navigation.navigate('ChatbotScreen');
  const goProfile = () => navigation.navigate('ProfileScreen');
  const goEventsList = () => navigation.navigate('EventsListScreen');
  const notReady  = (label) => Alert.alert('Coming soon', `${label} isn’t wired yet.`);

  const MenuItem = ({ label, icon, onPress }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} hitSlop={HIT}>
      <Text style={styles.menuIcon}>{icon}</Text>
      <Text style={styles.menuText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safeRoot, { paddingTop: 0 }]} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: 8 }]}>
        <TouchableOpacity style={styles.circleBtn} onPress={() => setMenuOpen(true)} hitSlop={HIT}>
          <Text style={styles.iconTxt}>≡</Text>
        </TouchableOpacity>

        <Text style={styles.brand}>GreenLoop</Text>

        <TouchableOpacity style={styles.circleBtn} onPress={() => notReady('Notifications')} hitSlop={HIT}>
          <Text style={styles.iconTxt}>🔔</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
        {/* Welcome Card */}
        <View style={[styles.card, { marginTop: 6 }]}>
          <Text style={styles.welcomeLine}>
            Welcome <Text style={{ color: '#eaf7de', fontWeight: '900' }}>{displayName}</Text>
          </Text>
          <Text style={styles.tagline}>
            Recycle your <Text style={{ color: '#eaf7de', fontWeight: '800' }}>Eco Waste</Text> & Earn Coins
          </Text>

          <View style={styles.ctaBanner}>
            <Text style={styles.ctaText}>Turn Waste In To Wonder — Recycle Today!</Text>
            <TouchableOpacity style={styles.ctaBtn} onPress={openRecycleForm}>
              <Text style={styles.ctaBtnTxt}>Recycle Form</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Card */}
        <View style={[styles.card, { marginTop: 12 }]}>
          <View style={styles.statsHeader}>
            <View style={styles.sproutBadge}><Text style={{ fontSize: 18 }}>🌱</Text></View>
            <View style={{ marginLeft: 8 }}>
              <Text style={styles.statsTitle}>Eco level</Text>
              <Text style={styles.statsLevel}>{userLevel}</Text>
            </View>
            <View style={{ flex: 1 }} />
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.statsTitle}>Total Points</Text>
              <Text style={styles.pointsVal}>{points}</Text>
            </View>
          </View>

          <View style={styles.weekRow}>
            {['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'].map((d, i) => (
              <View key={d} style={styles.weekCol}>
                <View style={[styles.dot, { opacity: 0.5 + ((i % 3) * 0.15) }]} />
                <Text style={styles.weekTxt}>{d}</Text>
              </View>
            ))}
            <TouchableOpacity onPress={() => notReady('History')} hitSlop={HIT}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Events */}
        <View style={[styles.sectionRow, { marginTop: 12 }]}>
          <Text style={styles.sectionTitle}>Events</Text>
          <TouchableOpacity onPress={goEventsList} hitSlop={HIT}>
            <Text style={styles.sectionLink}>View all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {eventsPreview.length === 0 ? (
            <>
              <EventCard title="Recycle Day" onPress={goEventsList} />
              <View style={{ width: 12 }} />
              <EventCard title="Zero-waste" onPress={goEventsList} />
            </>
          ) : (
            eventsPreview.map((ev) => (
              <View key={ev.id} style={{ marginRight: 12 }}>
                <EventCard
                  title={ev.title}
                  onPress={() => navigation.navigate('EventDetailScreen', { event: ev })}
                />
              </View>
            ))
          )}
        </ScrollView>

        {/* Debug */}
        <View style={[styles.card, { marginTop: 14 }]}>
          <Text style={styles.debugTitle}>DEBUG · Session</Text>
          <Text style={styles.debugLine}>
            Auth user:{' '}
            <Text style={{ color: '#eaf7de' }}>
              {userInfo ? `${userInfo.email} (${userInfo.uid.slice(0,6)}…)` : 'not signed in'}
            </Text>
          </Text>
          <Text style={styles.debugLine}>
            Detected role: <Text style={{ color: '#eaf7de' }}>{role ?? '—'}</Text>
          </Text>
        </View>
      </ScrollView>

      {/* Side Menu */}
      {menuOpen && (
        <View style={styles.menuOverlay}>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
          <View style={[styles.menu, { paddingTop: insets.top + 12 }]}>
            <View style={styles.menuHeader}>
              <Text style={styles.brandSmall}>GreenLoop</Text>
            </View>

            <MenuItem label="Home"            icon="🏠" onPress={() => setMenuOpen(false)} />
            <MenuItem label="Profile"         icon="👤" onPress={goProfile} />
            <MenuItem label="Recycle Form"    icon="🧾" onPress={openRecycleForm} />
            <MenuItem label="Recycle Centers" icon="🏢" onPress={goCenters} />
            <MenuItem label="AI Reuse Ideas"  icon="🤖" onPress={goChatbot} />
            <MenuItem label="Events"          icon="📅" onPress={goEventsList} />

            {role === 'center' && (
              <MenuItem
                label="Manage Events"
                icon="🛠️"
                onPress={() => {
                  setMenuOpen(false);
                  navigation.navigate('ManageEventsScreen');
                }}
              />
            )}

            <View style={{ height: 12 }} />
            <MenuItem label="Log Out" icon="↩️" onPress={handleLogout} />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

function EventCard({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.eventCard} onPress={onPress} hitSlop={HIT}>
      <View style={styles.eventImage}>
        <Text style={{ fontSize: 18 }}>🌿</Text>
      </View>
      <Text style={styles.eventTitle}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: BG },

  header: {
    paddingBottom: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#23491633',
  },
  brand: {
    flex: 1, textAlign: 'center', color: '#eaf7de',
    fontSize: 20, fontWeight: '800',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  circleBtn: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: SOFT, alignItems: 'center', justifyContent: 'center',
  },
  iconTxt: { color: '#eaf7de', fontSize: 18, fontWeight: '900' },

  card: {
    marginHorizontal: 16, padding: 14, borderRadius: 18, backgroundColor: CARD,
    borderWidth: 1, borderColor: SOFT, shadowColor: '#000', shadowOpacity: 0.22,
    shadowRadius: 10, shadowOffset: { width: 0, height: 8 }, elevation: 8,
  },

  welcomeLine: { color: '#cfe6b2', fontWeight: '700' },
  tagline: { color: '#cfe6b2', marginTop: 2 },

  ctaBanner: {
    marginTop: 10, borderRadius: 14, padding: 12,
    backgroundColor: '#0f2010', borderWidth: 1, borderColor: SOFT,
  },
  ctaText: { color: '#cfe6b2', marginBottom: 10 },
  ctaBtn: {
    alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 10,
    backgroundColor: ACCENT, borderRadius: 12,
  },
  ctaBtnTxt: { color: '#0b1d12', fontWeight: '900', letterSpacing: 0.4 },

  statsHeader: { flexDirection: 'row', alignItems: 'center' },
  sproutBadge: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: SOFT,
    alignItems: 'center', justifyContent: 'center',
  },
  statsTitle: { color: TEXT_SUB, fontSize: 12, fontWeight: '700' },
  statsLevel: { color: '#eaf7de', fontWeight: '900' },
  pointsVal: { color: '#eaf7de', fontWeight: '900', fontSize: 16 },

  weekRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  weekCol: { alignItems: 'center', marginRight: 10 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: ACCENT },
  weekTxt: { color: TEXT_SUB, fontSize: 10, marginTop: 4 },
  viewAll: { color: '#eaf7de', marginLeft: 8, fontWeight: '800' },

  sectionRow: { marginTop: 6, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: '#eaf7de', fontWeight: '900' },
  sectionLink: { color: TEXT_SUB, fontWeight: '700' },

  eventCard: {
    width: width * 0.52, backgroundColor: CARD, borderRadius: 16,
    padding: 12, borderWidth: 1, borderColor: SOFT, marginTop: 8,
  },
  eventImage: {
    height: 96, borderRadius: 12, backgroundColor: '#0f2010',
    alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  eventTitle: { color: '#eaf7de', fontWeight: '800' },

  // Menu
  menuOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
    flexDirection: 'row',
  },
  menu: {
    width: Math.min(300, width * 0.78),
    backgroundColor: '#0e1f14',
    paddingBottom: 24,
    borderTopRightRadius: 12, borderBottomRightRadius: 12,
    borderRightWidth: 1, borderColor: SOFT,
  },
  menuHeader: { paddingHorizontal: 18, paddingBottom: 8 },
  brandSmall: {
    color: '#eaf7de', fontSize: 18, fontWeight: '900',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 18 },
  menuIcon: { width: 26, fontSize: 16, color: '#eaf7de' },
  menuText: { color: '#eaf7de', fontWeight: '700' },

  // Debug card text
  debugTitle: { color: TEXT_SUB, marginBottom: 6, fontWeight: '800' },
  debugLine: { color: '#cfe6b2', marginTop: 4 },
});
