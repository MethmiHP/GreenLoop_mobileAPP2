

// components/screens/RecycleFormScreen.js
import React, { useMemo, useState, useEffect, useRef } from "react";
import {
  View, Text, StyleSheet, Dimensions, StatusBar, ScrollView,
  TouchableOpacity, TextInput, KeyboardAvoidingView, Platform,
  Modal, FlatList, Alert, ImageBackground
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import {
  addDoc, collection, serverTimestamp, doc, getDoc, updateDoc, setDoc, increment, query, where, getDocs
} from "firebase/firestore";
import { auth, db } from "../../firebase";

const { width, height } = Dimensions.get("window");

const DISTRICTS_LK = [
  "Colombo","Gampaha","Kalutara","Kandy","Matale","Nuwara Eliya",
  "Galle","Matara","Hambantota","Jaffna","Kilinochchi","Mannar","Vavuniya","Mullaitivu",
  "Batticaloa","Ampara","Trincomalee","Kurunegala","Puttalam",
  "Anuradhapura","Polonnaruwa","Badulla","Monaragala","Ratnapura","Kegalle",
];

const CATEGORY_META = [
  { key: "metal",     label: "Metal",     emoji: "🛠️" },
  { key: "plastic",   label: "Plastic",   emoji: "🧴" },
  { key: "polythene", label: "Polythene", emoji: "🛍️" },
  { key: "eWaste",    label: "E-waste",   emoji: "💻" },
  { key: "clothes",   label: "Clothes",   emoji: "👕" },
  { key: "paper",     label: "Paper",     emoji: "📄" },
  { key: "regiform",  label: "Regiform",  emoji: "📦" },
];

const GREEN_BG = "#1E2500";
const GREEN_ACCENT = "#809C13";
const SOFT = "rgba(255,255,255,0.08)";
const TEXT = "#e6f3d6";
const SUB = "#cbd5e1";

/** Layout tuning */
const CARD_SIDE_MARGIN   = 16;  // card's outer marginHorizontal
const GRID_SIDE_PADDING  = 12;  // inner horizontal padding of the card
const GRID_VGAP          = 28;  // row spacing
const MIDDLE_GAP         = 10;  // visible space between columns
const EXTRA_SHRINK       = 10;  // make tiles a bit narrower so right border is always visible

function getUserLevel(points) {
  if (points >= 100) return "Earth Champion";
  if (points >= 50)  return "Eco Star";
  if (points >= 20)  return "Eco Learner";
  return "Beginner Recycler";
}

export default function RecycleFormScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const [weights, setWeights] = useState({
    metal: 0, plastic: 0, polythene: 0,
    eWaste: 0, clothes: 0, paper: 0, regiform: 0,
  });

  const [district, setDistrict] = useState("");
  const [city, setCity] = useState("");
  const [districtOpen, setDistrictOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [flash, setFlash] = useState(null);

  const submittingRef = useRef(false);
  const lastClientSubmissionIdRef = useRef(null);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 10000);
    return () => clearTimeout(t);
  }, [flash]);

  const selectedCount = useMemo(
    () => Object.values(weights).filter(n => Number(n) > 0).length,
    [weights]
  );

  const setWeight = (key, value) => {
    let v = String(value).replace(",", ".");
    if (v === "") {
      setWeights(prev => ({ ...prev, [key]: "" }));
      return;
    }
    const n = Math.max(0, Math.min(999, parseFloat(v)));
    setWeights(prev => ({ ...prev, [key]: isNaN(n) ? 0 : parseFloat(n.toFixed(1)) }));
  };

  const nudge = (key, delta) => {
    const current = parseFloat(weights[key] || 0);
    const next = Math.max(0, parseFloat((current + delta).toFixed(1)));
    setWeights(prev => ({ ...prev, [key]: next }));
  };

  const computeTotalKg = (obj) =>
    Object.values(obj).reduce((sum, v) => sum + (Number(v) || 0), 0);

  const handleSubmit = async () => {
    if (submittingRef.current) return;
    submittingRef.current = true;

    const user = auth.currentUser;
    if (!user) {
      Alert.alert("Not signed in", "Please sign in first.");
      submittingRef.current = false;
      return;
    }

    const items = {};
    const keyMap = { eWaste: "ewaste" };
    CATEGORY_META.forEach(({ key }) => {
      const v = Number(weights[key]);
      if (v > 0) items[keyMap[key] || key] = v;
    });

    if (Object.keys(items).length === 0) {
      Alert.alert("Add items", "Please enter at least one category with a weight (kg).");
      submittingRef.current = false;
      return;
    }
    if (!district) {
      Alert.alert("District required", "Please select your district.");
      submittingRef.current = false;
      return;
    }
    if (!city.trim()) {
      Alert.alert("City required", "Please enter your city.");
      submittingRef.current = false;
      return;
    }

    const totalKg = Number(computeTotalKg(items).toFixed(1));
    const pointsEarned = totalKg;

    try {
      setSaving(true);
      const clientSubmissionId =
        lastClientSubmissionIdRef.current ||
        `${user.uid}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
      lastClientSubmissionIdRef.current = clientSubmissionId;

      const existingQ = query(
        collection(db, "recycleForms"),
        where("uid", "==", user.uid),
        where("clientSubmissionId", "==", clientSubmissionId)
      );
      const existing = await getDocs(existingQ);
      if (!existing.empty) {
        const docId = existing.docs[0].id;
        navigation.replace("SubmissionSummaryScreen", {
          formId: docId,
          categories: items,
          district,
          city: city.trim(),
          pointsEarned,
        });
        return;
      }

      const formRef = await addDoc(collection(db, "recycleForms"), {
        uid: user.uid,
        userId: user.uid,
        categories: items,
        district,
        city: city.trim(),
        totalKg,
        pointsEarned,
        status: "pending",
        pointsAwarded: false,
        clientSubmissionId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const userRef  = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDoc(userRef, {
          email: user.email || "",
          role: "customer",
          points: 0,
          userLevel: "Beginner Recycler",
          createdAt: serverTimestamp(),
        }, { merge: true });
      }

      await updateDoc(userRef, { points: increment(pointsEarned), updatedAt: serverTimestamp() });
      await updateDoc(formRef, { pointsAwarded: true, updatedAt: serverTimestamp() });

      const freshSnap = await getDoc(userRef);
      const freshPts = Number(freshSnap.data()?.points ?? 0);
      const newLevel = getUserLevel(freshPts);
      await updateDoc(userRef, { userLevel: newLevel, updatedAt: serverTimestamp() });

      navigation.replace("SubmissionSummaryScreen", {
        formId: formRef.id,
        categories: items,
        district,
        city: city.trim(),
        pointsEarned,
      });

    } catch (e) {
      Alert.alert("Submit failed", e?.message || "Something went wrong.");
      setFlash({
        title: "Submit failed",
        message: `${e?.code || "error"} — ${e?.message || "Something went wrong."}`,
      });
    } finally {
      setSaving(false);
      submittingRef.current = false;
    }
  };

  /** TRUE tile width with explicit middle gap (now slightly smaller) **/
  const BOX_W = Math.floor(
    (width
      - CARD_SIDE_MARGIN * 2
      - GRID_SIDE_PADDING * 2
      - MIDDLE_GAP
      - EXTRA_SHRINK) / 2
  );

  const renderCategory = ({ item }) => {
    const { key, label, emoji } = item;
    const value = weights[key];
    const active = Number(value) > 0;
    return (
      <View
        key={key}
        style={[
          styles.catBox,
          { width: BOX_W },
          active && { borderColor: GREEN_ACCENT }
        ]}
      >
        <Text style={styles.catEmoji}>{emoji}</Text>
        <Text style={styles.catLabel}>{label}</Text>

        <View style={styles.qtyRow}>
          <TouchableOpacity style={styles.stepBtn} onPress={() => nudge(key, -0.1)}>
            <Text style={styles.stepTxt}>−</Text>
          </TouchableOpacity>

          <TextInput
            value={String(value)}
            onChangeText={(t) => setWeight(key, t)}
            keyboardType="decimal-pad"
            placeholder="0.0"
            placeholderTextColor="#94a3b8"
            style={styles.qtyInput}
          />

          <TouchableOpacity style={styles.stepBtn} onPress={() => nudge(key, 0.1)}>
            <Text style={styles.stepTxt}>+</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.kg}>kg</Text>
      </View>
    );
  };

  return (
    <SafeAreaView edges={["bottom"]} style={styles.safeRoot}>
      <ImageBackground
        source={require("../../assets/background_final.png")}
        style={{ position: "absolute", inset: 0 }}
        resizeMode="cover"
      />
      <StatusBar barStyle="light-content" backgroundColor="#809C13" />

      <View style={styles.bg}>
        {flash && (
          <View style={styles.flashWrap}>
            <View style={styles.flashBadge}><Text style={{ fontSize: 14 }}>⚠️</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.flashTitle}>{flash.title}</Text>
              {!!flash.message && <Text style={styles.flashMsg}>{flash.message}</Text>}
            </View>
            <TouchableOpacity onPress={() => setFlash(null)}>
              <Text style={styles.flashClose}>✕</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={[styles.headerRow, { paddingTop: insets.top + 2, backgroundColor: '#809C13' }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
            <Text style={styles.headerBtnText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Recycle Form</Text>
          <View style={{ width: 40 }} />
        </View>

        <KeyboardAvoidingView behavior={Platform.select({ ios: "padding", android: undefined })} style={{ flex: 1 }}>
          <ScrollView
            contentContainerStyle={{ paddingBottom: insets.bottom + 24, alignItems: "center" }}
            showsVerticalScrollIndicator={false}
          >
            <View style={[styles.card, { paddingHorizontal: GRID_SIDE_PADDING }]}>
              <FlatList
                data={CATEGORY_META}
                renderItem={renderCategory}
                keyExtractor={(item) => item.key}
                numColumns={2}
                scrollEnabled={false}
                columnWrapperStyle={{
                  justifyContent: "space-between",
                  marginBottom: GRID_VGAP,
                  columnGap: MIDDLE_GAP,
                }}
              />

              <Text style={styles.fieldLabel}>District</Text>
              <TouchableOpacity onPress={() => setDistrictOpen(true)} activeOpacity={0.9} style={styles.dropdown}>
                <Text style={[styles.dropdownText, !district && { color: "#9CA3AF" }]}>{district || "Select district"}</Text>
                <Text style={styles.dropdownCaret}>▾</Text>
              </TouchableOpacity>

              <Text style={[styles.fieldLabel, { marginTop: 12 }]}>City</Text>
              <TextInput
                placeholder="City"
                placeholderTextColor="#9CA3AF"
                value={city}
                onChangeText={setCity}
                style={styles.input}
              />

              <TouchableOpacity
                style={[styles.submitBtn, saving && { opacity: 0.6 }]}
                onPress={handleSubmit}
                disabled={saving}
              >
                <Text style={styles.submitTxt}>
                  {saving ? "SAVING…" : selectedCount > 0 ? `SUBMIT (${selectedCount})` : "SUBMIT"}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        <Modal visible={districtOpen} animationType="slide" transparent>
          <View style={styles.modalBackdrop}>
            <View style={styles.modalSheet}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select District</Text>
                <TouchableOpacity onPress={() => setDistrictOpen(false)}>
                  <Text style={styles.modalClose}>Close</Text>
                </TouchableOpacity>
              </View>

              <FlatList
                data={DISTRICTS_LK}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.modalItem}
                    onPress={() => { setDistrict(item); setDistrictOpen(false); }}
                  >
                    <Text style={styles.modalItemTxt}>{item}</Text>
                    {district === item && <Text style={styles.modalTick}>✓</Text>}
                  </TouchableOpacity>
                )}
                ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: "#e5e7eb" }} />}
              />
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: "transparent" },
  bg: { flex: 1 },

  headerRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingBottom: 8 },
  headerBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" },
  headerBtnText: { color: "#fff", fontSize: 20, fontWeight: "700" },
  headerTitle: { flex: 1, textAlign: "center", color: TEXT, fontSize: 22, fontWeight: "800", fontFamily: Platform.select({ ios: "Georgia", android: "serif" }) },

  card: {
    marginHorizontal: CARD_SIDE_MARGIN,
    marginTop: 8,
    paddingVertical: 16,
    borderRadius: 18,
    backgroundColor: GREEN_BG,
    borderWidth: 1,
    borderColor: SOFT,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  catBox: {
    backgroundColor: GREEN_BG,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    paddingVertical: 8,   // smaller inner padding
    paddingHorizontal: 8,
  },
  catEmoji: { fontSize: 22, textAlign: "center", marginBottom: 6 },
  catLabel: { color: "#e2e8f0", fontWeight: "700", textAlign: "center", marginBottom: 8, fontSize: 14 },

  qtyRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  stepBtn: { width: 30, height: 30, borderRadius: 9, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(255,255,255,0.08)" },
  stepTxt: { color: "#e2e8f0", fontSize: 16, fontWeight: "900" },
  qtyInput: { width: 68, height: 30, borderRadius: 9, backgroundColor: "rgba(255,255,255,0.08)", color: "#e2e8f0", textAlign: "center", paddingHorizontal: 8, marginHorizontal: 8, fontSize: 14 },
  kg: { color: "#9fb180", fontSize: 12, textAlign: "center", marginTop: 4 },

  fieldLabel: { color: SUB, marginTop: 8, marginBottom: 8, fontWeight: "700" },
  dropdown: { height: 48, borderRadius: 12, paddingHorizontal: 14, backgroundColor: "rgba(255,255,255,0.08)", flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  dropdownText: { color: "#e2e8f0", fontSize: 16 },
  dropdownCaret: { color: "#e2e8f0", fontSize: 16 },

  input: { height: 48, borderRadius: 12, paddingHorizontal: 14, backgroundColor: "rgba(255,255,255,0.08)", color: "#e2e8f0", fontSize: 16 },

  submitBtn: { marginTop: 18, height: 52, borderRadius: 14, backgroundColor: GREEN_ACCENT, alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 6 }, elevation: 6 },
  submitTxt: { color: "#10270a", fontWeight: "900", letterSpacing: 0.8 },

  modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)", justifyContent: "flex-end" },
  modalSheet: { maxHeight: height * 0.65, backgroundColor: "#fff", borderTopLeftRadius: 20, borderTopRightRadius: 20, overflow: "hidden" },
  modalHeader: { paddingHorizontal: 16, paddingVertical: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#f3f4f6" },
  modalTitle: { fontSize: 18, fontWeight: "700" },
  modalClose: { fontSize: 16, color: "#ef4444" },
  modalItem: { flexDirection: "row", justifyContent: "space-between", padding: 16 },
  modalItemTxt: { fontSize: 16 },
  modalTick: { fontSize: 16, color: GREEN_ACCENT },

  flashWrap: { flexDirection: "row", padding: 12, backgroundColor: "#ef4444", borderRadius: 12, margin: 12, alignItems: "center" },
  flashBadge: { marginRight: 8 },
  flashTitle: { fontWeight: "bold", color: "#fff" },
  flashMsg: { color: "#fff", fontSize: 12 },
  flashClose: { fontWeight: "bold", color: "#fff", paddingHorizontal: 8 },
});
