import React, { useEffect, useMemo, useState } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, Dimensions,
  ScrollView, StatusBar, Platform, Alert, ImageBackground
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { auth, db } from "../../../firebase";

import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import * as Print from "expo-print";

const { width } = Dimensions.get("window");

const BG = "#1E2500";
const CARD = "#1E2500";
const SOFT = "rgba(255,255,255,0.08)";
const ACCENT = "#809C13";
const TEXT = "#eaf7de";
const SUB = "#cbd5e1";

const BADGE_ICONS = {
  "Beginner Recycler": "♻️",
  "Eco Learner": "🌱",
  "Eco Star": "⭐",
  "Earth Champion": "🏆",
};

function getUserLevel(points) {
  if (points >= 100) return "Earth Champion";
  if (points >= 50) return "Eco Star";
  if (points >= 20) return "Eco Learner";
  return "Beginner Recycler";
}

/* --------------------------
   Bucketing helpers
---------------------------*/
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
const yearKey = (d) => `${d.getFullYear()}`;

const dayLabel = (d) => ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()];
const monthLabel = (i) => ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i];

async function fetchFormsSince(uid, sinceDate) {
  const qy = query(
    collection(db, "recycleForms"),
    where("uid", "==", uid),
    where("createdAt", ">=", sinceDate),
    orderBy("createdAt", "asc")
  );
  const snap = await getDocs(qy);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/* --------------------------
   Simple BarChart (no deps)
---------------------------*/
function BarChart({ values = [], labels = [] }) {
  const max = Math.max(1, ...values);
  return (
    <View style={styles.chartBox}>
      <View style={{ flexDirection: "row", alignItems: "flex-end", height: 140 }}>
        {values.map((v, i) => (
          <View key={i} style={{ flex: 1, alignItems: "center" }}>
            <View style={[styles.bar, { height: (v / max) * 120 }]} />
            <Text style={styles.barVal}>{v}</Text>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: "row", marginTop: 6 }}>
        {labels.map((l, i) => (
          <Text key={i} style={[styles.barLabel, { flex: 1, textAlign: "center" }]} numberOfLines={1}>{l}</Text>
        ))}
      </View>
    </View>
  );
}

/* --------------------------
   Export helpers (CSV/PDF)
---------------------------*/
function toCSV(rows) {
  const header = ["Date","District","City","TotalKg","PointsEarned","Status","FormId","Categories"];
  const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [header.join(",")];
  rows.forEach(r => {
    lines.push([
      r.date, r.district, r.city, r.totalKg, r.pointsEarned, r.status, r.id, JSON.stringify(r.categories || {})
    ].map(escape).join(","));
  });
  return lines.join("\n");
}

// A single saver that works on iOS/Android, Expo Go & builds.
// 1) Android: try StorageAccessFramework (SAF) if available.
// 2) Otherwise: fall back to the Share sheet.
// 3) Final fallback: copy into app's documentDirectory and show the path.
async function saveFileSmart({ srcUri, filename, mimeType }) {
  try {
    if (Platform.OS === "android") {
      const SAF = FileSystem.StorageAccessFramework;
      if (SAF && SAF.requestDirectoryPermissionsAsync && SAF.createFileAsync) {
        const perm = await SAF.requestDirectoryPermissionsAsync();
        if (perm?.granted) {
          const base64 = await FileSystem.readAsStringAsync(srcUri, {
            encoding: FileSystem.EncodingType.Base64,
          });
          const destUri = await SAF.createFileAsync(
            perm.directoryUri,
            filename,
            mimeType
          );
          await FileSystem.writeAsStringAsync(destUri, base64, {
            encoding: FileSystem.EncodingType.Base64,
          });
          Alert.alert("Saved", `Exported to selected folder:\n${filename}`);
          return;
        }
      }
    }

    // Share sheet fallback (works in Expo Go both platforms)
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(srcUri, { mimeType, UTI: mimeType });
      return;
    }

    // Final fallback: copy inside app docs dir
    const dest = FileSystem.documentDirectory + filename;
    await FileSystem.copyAsync({ from: srcUri, to: dest });
    Alert.alert("Saved", `Saved to app documents:\n${dest}`);
  } catch (e) {
    console.log("[export] saveFileSmart error", e);
    Alert.alert("Export failed", e?.message || "Unable to save the file.");
  }
}

// Pretty PDF (works on iOS & Android)
function buildReportHTML({ mode, rows, summary }) {
  const dateNow = new Date().toLocaleString();
  const rowsHtml = rows.map((r, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${r.date}</td>
      <td>${r.district}</td>
      <td>${r.city}</td>
      <td style="text-align:right">${r.totalKg}</td>
      <td style="text-align:right">${r.pointsEarned}</td>
      <td>${r.status}</td>
    </tr>
  `).join("");

  return `
  <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: -apple-system, Roboto, Arial; padding: 18px; color: #0b1d12; }
        h1 { margin: 0 0 4px; }
        h2 { margin: 18px 0 6px; }
        .muted { color: #64748b; font-size: 12px; }
        .card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; }
        .kpis { display: flex; gap: 10px; }
        .kpi { flex: 1; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px; text-align: center; }
        .kpi .v { font-weight: 800; font-size: 18px; }
        table { border-collapse: collapse; width: 100%; }
        th, td { padding: 8px; border-bottom: 1px solid #e2e8f0; font-size: 12px; }
        th { background: #f8fafc; text-align: left; }
      </style>
    </head>
    <body>
      <h1>GreenLoop — Recycle Report</h1>
      <div class="muted">${dateNow} • Period: ${mode.toUpperCase()}</div>

      <h2>Summary</h2>
      <div class="kpis">
        <div class="kpi"><div class="v">${summary.totalRecycles}</div><div>Total Recycles</div></div>
        <div class="kpi"><div class="v">${summary.earnedPoints.toFixed(1)}</div><div>Earned Points</div></div>
        <div class="kpi"><div class="v">${getUserLevel(summary.earnedPoints)}</div><div>Badge</div></div>
      </div>

      <h2 style="margin-top:16px">Last 90 Days — Detailed Entries</h2>
      <div class="card">
        <table>
          <thead><tr>
            <th>#</th><th>Date</th><th>District</th><th>City</th>
            <th style="text-align:right">TotalKg</th>
            <th style="text-align:right">Points</th><th>Status</th>
          </tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </body>
  </html>
  `;
}

async function exportCSV(rows) {
  const csv = toCSV(rows);
  const tmp = FileSystem.cacheDirectory + `greenloop_history_${Date.now()}.csv`;
  await FileSystem.writeAsStringAsync(tmp, csv, { encoding: FileSystem.EncodingType.UTF8 });
  await saveFileSmart({ srcUri: tmp, filename: tmp.split("/").pop(), mimeType: "text/csv" });
}

async function exportPDF({ mode, rows, summary }) {
  const html = buildReportHTML({ mode, rows, summary });
  const { uri } = await Print.printToFileAsync({ html });
  await saveFileSmart({ srcUri: uri, filename: `greenloop_report_${Date.now()}.pdf`, mimeType: "application/pdf" });
}

/* --------------------------
   Screen
---------------------------*/
export default function UserAnalyticsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState("week"); // 'week' | 'month' | 'year'
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState({ totalRecycles: 0, earnedPoints: 0, badge: "Beginner Recycler" });

  // charts
  const [labels, setLabels] = useState([]);
  const [values, setValues] = useState([]);
  const [activityDots, setActivityDots] = useState([]);

  useEffect(() => {
    (async () => {
      const u = auth.currentUser;
      if (!u) return;
      setLoading(true);
      try {
        if (mode === "week") {
          await loadWeekly(u.uid);
        } else if (mode === "month") {
          await loadMonthly(u.uid);
        } else {
          await loadYearly(u.uid);
        }
      } catch (e) {
        Alert.alert("Error", e?.message || "Failed to load analytics.");
      } finally {
        setLoading(false);
      }
    })();
  }, [mode]);

  async function loadWeekly(uid) {
    const today = startOfDay(new Date());
    const since = addDays(today, -6);
    const forms = await fetchFormsSince(uid, since);

    const buckets = {};
    for (let i = 0; i < 7; i++) {
      const d = addDays(since, i);
      buckets[d.toDateString()] = 0;
    }
    forms.forEach(f => {
      const ts = f.createdAt?.toDate ? f.createdAt.toDate() : new Date(f.createdAt);
      const key = startOfDay(ts).toDateString();
      if (key in buckets) buckets[key] += Number(f.totalKg || 0);
    });

    const lb = [], vals = [], dots = [];
    for (let i = 0; i < 7; i++) {
      const d = addDays(since, i);
      const key = d.toDateString();
      lb.push(dayLabel(d));
      const v = Number((buckets[key] || 0).toFixed(1));
      vals.push(v);
      dots.push(v > 0);
    }

    const earned = vals.reduce((a,b)=>a+b,0);
    setLabels(lb);
    setValues(vals);
    setActivityDots(dots);
    setSummary(s => ({ ...s, totalRecycles: forms.length, earnedPoints: Number(earned.toFixed(1)) }));
  }

  async function loadMonthly(uid) {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() - 6, 1);
    const forms = await fetchFormsSince(uid, start);

    const buckets = {};
    for (let i = 6; i >= 0; i--) {
      const m = new Date(now.getFullYear(), now.getMonth() - i, 1);
      buckets[monthKey(m)] = 0;
    }
    forms.forEach(f => {
      const ts = f.createdAt?.toDate ? f.createdAt.toDate() : new Date(f.createdAt);
      const key = monthKey(ts);
      if (key in buckets) buckets[key] += Number(f.totalKg || 0);
    });

    const lb = [], vals = [], dots = [];
    Object.keys(buckets).forEach(k => {
      const [y, m] = k.split("-").map(Number);
      lb.push(monthLabel(m - 1));
      const v = Number((buckets[k] || 0).toFixed(1));
      vals.push(v);
      dots.push(v > 0);
    });

    const earned = vals.reduce((a,b)=>a+b,0);
    setLabels(lb);
    setValues(vals);
    setActivityDots(dots);
    setSummary(s => ({ ...s, totalRecycles: forms.length, earnedPoints: Number(earned.toFixed(1)) }));
  }

  async function loadYearly(uid) {
    const now = new Date();
    const start = new Date(now.getFullYear() - 6, 0, 1);
    const forms = await fetchFormsSince(uid, start);

    const buckets = {};
    for (let i = 6; i >= 0; i--) {
      const y = now.getFullYear() - i;
      buckets[String(y)] = 0;
    }
    forms.forEach(f => {
      const ts = f.createdAt?.toDate ? f.createdAt.toDate() : new Date(f.createdAt);
      const key = yearKey(ts);
      if (key in buckets) buckets[key] += Number(f.totalKg || 0);
    });

    const lb = Object.keys(buckets);
    const vals = lb.map(k => Number((buckets[k] || 0).toFixed(1)));
    const dots = vals.map(v => v > 0);

    const earned = vals.reduce((a,b)=>a+b,0);
    setLabels(lb);
    setValues(vals);
    setActivityDots(dots);
    setSummary(s => ({ ...s, totalRecycles: forms.length, earnedPoints: Number(earned.toFixed(1)) }));
  }

  // Build the 90-day data once when exporting
  async function getLast90DayRows() {
    const u = auth.currentUser;
    if (!u) return [];
    const since = addDays(startOfDay(new Date()), -89);
    const forms = await fetchFormsSince(u.uid, since);
    return forms.map(f => ({
      id: f.id,
      district: f.district || "",
      city: f.city || "",
      totalKg: Number(f.totalKg || 0),
      pointsEarned: Number(f.pointsEarned || f.totalKg || 0),
      status: f.status || "",
      categories: f.categories || {},
      date: (f.createdAt?.toDate ? f.createdAt.toDate() : new Date(f.createdAt)).toISOString(),
    }));
  }

  async function handleDownload() {
    try {
      const rows = await getLast90DayRows();
      // Make a nice PDF by default
      await exportPDF({ mode, rows, summary });
      // If you want CSV instead, call: await exportCSV(rows);
    } catch (e) {
      Alert.alert("Export failed", e?.message || "Could not export the report.");
    }
  }

  const badgeLabel = useMemo(
    () => getUserLevel(summary.earnedPoints),
    [summary.earnedPoints]
  );

  return (
    <SafeAreaView style={[styles.safeRoot]} edges={["left","right"]}>
      <ImageBackground
        source={require('../../../assets/background_final.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />
      <StatusBar barStyle="light-content" backgroundColor="#809C13" />

      {/* Header */}
      <View style={[styles.headerRow, { paddingTop: insets.top, backgroundColor: '#809C13' }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <Text style={styles.headerBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recycle History</Text>
        <View style={{ width: 42 }} />
      </View>

      {/* Segments */}
      <View style={styles.segmentRow}>
        {["week","month","year"].map(k => (
          <TouchableOpacity
            key={k}
            onPress={() => setMode(k)}
            style={[styles.segmentBtn, mode === k && styles.segmentActive]}
          >
            <Text style={[styles.segmentTxt, mode === k && styles.segmentTxtActive]}>
              {k === "week" ? "Week" : k === "month" ? "Month" : "Year"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
        {/* Summary */}
        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiVal}>{summary.totalRecycles}</Text>
            <Text style={styles.kpiLabel}>Total Recycles</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiVal}>{summary.earnedPoints.toFixed(1)}</Text>
            <Text style={styles.kpiLabel}>Earned Points</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiVal}>{BADGE_ICONS[badgeLabel] || "♻️"}</Text>
            <Text style={styles.kpiLabel}>Current Badge</Text>
          </View>
        </View>

        {/* Chart */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>
            {mode === "week" ? "Weekly" : mode === "month" ? "Monthly" : "Yearly"} Recycle Analytics
          </Text>
          <BarChart values={values} labels={labels} />
        </View>

        {/* Activity dots */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Your Statistics</Text>
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 8 }}>
            {(labels || []).map((l, i) => (
              <View key={i} style={{ alignItems: "center", width: (width - 16*2 - 8*6)/7 }}>
                <Text style={styles.dotLabel} numberOfLines={1}>{l}</Text>
                <View style={[styles.dot, activityDots[i] && styles.dotActive]} />
              </View>
            ))}
          </View>
        </View>

        {/* Compact Download button near content end */}
        <View style={{ paddingHorizontal: 16, marginTop: 12, marginBottom: insets.bottom + 12, alignItems: 'flex-end' }}>
          <TouchableOpacity style={styles.downloadPrimarySmall} onPress={handleDownload}>
            <Text style={styles.downloadPrimaryTxt}>Download</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: 'transparent' },

  headerRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 14 },
  headerBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" },
  headerBtnText: { color: "#fff", fontSize: 18, fontWeight: "900" },
  headerTitle: { flex: 1, textAlign: "center", color: TEXT, fontSize: 20, fontWeight: "800", fontFamily: Platform.select({ ios: "Georgia", android: "serif" }) },
  downloadBtn: { paddingHorizontal: 12, paddingVertical: 8, backgroundColor: ACCENT, borderRadius: 10 },
  downloadTxt: { color: "#10270a", fontWeight: "900" },

  footerBar: { position: "absolute", left: 0, right: 0, bottom: 0, paddingHorizontal: 16 },
  downloadPrimary: { height: 48, borderRadius: 12, backgroundColor: ACCENT, alignItems: "center", justifyContent: "center" },
  downloadPrimarySmall: { height: 44, paddingHorizontal: 22, borderRadius: 12, backgroundColor: ACCENT, alignItems: "center", justifyContent: "center" },
  downloadPrimaryTxt: { color: "#0b1d12", fontWeight: "900" },

  segmentRow: { flexDirection: "row", paddingHorizontal: 16, marginBottom: 6, marginTop: 12, gap: 8 },
  segmentBtn: { flex: 1, height: 42, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" },
  segmentActive: { backgroundColor: "#3f5e1d" },
  segmentTxt: { color: SUB, fontWeight: "800" },
  segmentTxtActive: { color: "#eaf7de" },

  kpiRow: { flexDirection: "row", paddingHorizontal: 16, gap: 10, marginTop: 8 },
  kpiCard: { flex: 1, borderRadius: 14, backgroundColor: CARD, borderWidth: 1, borderColor: SOFT, paddingVertical: 14, alignItems: "center" },
  kpiVal: { color: "#fff", fontSize: 20, fontWeight: "900" },
  kpiLabel: { color: SUB, fontSize: 12, marginTop: 4, fontWeight: "700" },

  sectionCard: { marginHorizontal: 16, marginTop: 12, padding: 14, borderRadius: 18, backgroundColor: CARD, borderWidth: 1, borderColor: SOFT },
  sectionTitle: { color: "#1E2500", fontWeight: "800", marginBottom: 8 },

  chartBox: { backgroundColor: "#1E2500", borderRadius: 12, paddingVertical: 10, paddingHorizontal: 8, borderWidth: 1, borderColor: SOFT },
  bar: { width: 22, borderRadius: 6, backgroundColor: ACCENT, marginHorizontal: 6 },
  barVal: { color: "#fff", fontSize: 11, textAlign: "center", marginTop: 6, opacity: 0.9 },
  barLabel: { color: "#cbd5e1", fontSize: 11 },

  dotLabel: { color: "#e7f2d9", fontSize: 12, marginBottom: 6, fontWeight: "700" },
  dot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: "#e7f2d9", backgroundColor: "transparent" },
  dotActive: { backgroundColor: ACCENT, borderColor: ACCENT, shadowColor: "#000", shadowOpacity: 0.25, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
});
