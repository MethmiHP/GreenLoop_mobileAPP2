
import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  ImageBackground,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { auth, db } from '../../firebase';
import { collection, onSnapshot, query, where, doc, updateDoc, deleteDoc } from 'firebase/firestore';

export default function NotificationsScreen2({ navigation }) {
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState([]);
  const unreadCount = useMemo(() => (items || []).filter((n) => !n.isRead).length, [items]);

  useEffect(() => {
    const uid = auth.currentUser?.uid || null;
    if (!uid) return;
    const q = query(collection(db, 'notifications'), where('uid', '==', uid));
    const unsub = onSnapshot(q, (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => {
          const ta = a.createdAt?.toMillis ? a.createdAt.toMillis() : a.createdAt || 0;
          const tb = b.createdAt?.toMillis ? b.createdAt.toMillis() : b.createdAt || 0;
          return tb - ta;
        });
      setItems(list);
    });
    return () => unsub();
  }, []);

  const now = Date.now();

  const rows = useMemo(() => {
    return (items || []).map((n) => ({
      id: n.id,
      title: n.title || 'Notification',
      message: n.message || '',
      createdAt: n.createdAt,
      isRead: !!n.isRead,
      type: n.type || 'generic',
      payload: n.payload || null,
    }));
  }, [items]);

  const formatRightTime = (createdAt) => {
    const ts = createdAt?.toMillis ? createdAt.toMillis() : createdAt;
    if (!ts) return '';
    const d = new Date(ts);
    const diffMs = now - ts;
    const oneDay = 24 * 60 * 60 * 1000;
    const twoDays = 2 * oneDay;
    if (diffMs < oneDay) {
      const h = d.getHours();
      const m = d.getMinutes();
      return `${h}.${m.toString().padStart(2, '0')}`;
    }
    if (diffMs < twoDays) {
      return d.toLocaleDateString(undefined, { weekday: 'short' });
    }
    return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short' });
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#809C13" />
      {/* Notifications background image */}
      <ImageBackground
        source={require('../../assets/background_final.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />

        {/* Home background image */}
        <ImageBackground
        source={require("../../assets/background_final.png")}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.hBtn}>
          <Text style={styles.hBtnTxt}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.hTitle}>Notifications</Text>
        <View style={styles.hRight}>
          <View style={styles.bellWrap}>
            <Text style={styles.hBell}>🔔</Text>
            {unreadCount > 0 && (
              <View style={styles.hBadge}>
                <Text style={styles.hBadgeTxt}>{unreadCount > 9 ? '9+' : String(unreadCount)}</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* List */}
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
        {rows.length === 0 ? (
          <Text style={styles.empty}>No notifications yet.</Text>
        ) : (
          rows.map((n) => (
            <View key={n.id} style={styles.card}>
              <TouchableOpacity
                style={{ flex: 1 }}
                activeOpacity={0.9}
                onPress={async () => {
                  try {
                    if (!n.isRead) {
                      await updateDoc(doc(db, 'notifications', n.id), { isRead: true });
                    }
                  } catch {}
                  const formId = n?.payload?.formId;
                  if (formId) {
                    navigation.navigate('SubmissionSummaryScreen', { formId, ...n.payload });
                  }
                }}
              >
                <Text style={styles.cardTitle} numberOfLines={2}>{n.title}</Text>
                {n.message ? (
                  <Text style={styles.cardMsg} numberOfLines={2}>{n.message}</Text>
                ) : null}
                <View style={styles.badgeRow}>
                  <View style={styles.badgeDot} />
                </View>
              </TouchableOpacity>

              {/* Stylish Delete Button */}
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => {
                  Alert.alert(
                    "Delete Notification",
                    "Are you sure you want to delete this notification?",
                    [
                      { text: "Cancel", style: "cancel" },
                      {
                        text: "Delete",
                        style: "destructive",
                        onPress: async () => {
                          try {
                            await deleteDoc(doc(db, 'notifications', n.id));
                          } catch (err) {
                            console.error("Delete failed:", err);
                          }
                        }
                      }
                    ]
                  );
                }}
              >
                <Ionicons name="trash-outline" size={20} color="#fff" />
              </TouchableOpacity>

              <View style={{ alignItems: 'flex-end', marginLeft: 8 }}>
                <Text style={styles.rightTime}>{formatRightTime(n.createdAt)}</Text>
                <View style={{ height: 6 }} />
                {!n.isRead ? (
                  <View style={styles.badgeSmall}>
                    <Text style={styles.badgeSmallTxt}>•</Text>
                  </View>
                ) : <View style={{ height: 20 }} />}
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const PANEL_BG = '#1E2500';
const CARD_BG = '#1E2500';
const TITLE = '#d7e9c4';
const TEXT = '#b9caa9';
const ACCENT = '#809C13';

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#1E2500' },

  header: {
    backgroundColor: '#809C13',
    paddingBottom: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  hBtn: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center',
  },
  hBtnTxt: { color: '#ecf7e4', fontSize: 18, fontWeight: '900' },
  hTitle: { flex: 1, textAlign: 'center', color: '#ecf7e4', fontSize: 20, fontWeight: '800', fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }) },
  hRight: { width: 42, alignItems: 'center' },
  hBell: { color: '#ecf7e4', fontSize: 16 },
  bellWrap: { flexDirection: 'row', alignItems: 'center' },
  hBadge: {
    position: 'absolute', top: -6, right: -10,
    minWidth: 18, height: 18, borderRadius: 9,
    backgroundColor: '#ffcc00', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4,
  },
  hBadgeTxt: { color: '#1f2a10', fontSize: 10, fontWeight: '900' },

  empty: { color: TEXT, textAlign: 'center', marginTop: 18 },

  card: {
    backgroundColor: CARD_BG,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 12, shadowOffset: { width: 0, height: 8 }, elevation: 8,
  },
  cardTitle: { color: TITLE, fontWeight: '800', marginBottom: 6 },
  cardMsg: { color: TEXT },

  badgeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  badgeDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: ACCENT },

  rightTime: { color: TITLE, fontWeight: '800' },
  badgeSmall: {
    width: 20, height: 20, borderRadius: 10,
    backgroundColor: ACCENT, alignItems: 'center', justifyContent: 'center',
  },
  badgeSmallTxt: { color: '#0b1606', fontSize: 10, fontWeight: '800' },

  // Stylish Delete button
  deleteBtn: {
    marginLeft: 12,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: PANEL_BG,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginRight:5,
  },
});

