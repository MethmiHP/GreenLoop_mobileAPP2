// // // components/screens/Analytics/UserAnalyticsScreen.js
// // import React, { useEffect, useMemo, useState } from "react";
// // import {
// //   View, Text, StyleSheet, TouchableOpacity, Dimensions,
// //   ScrollView, StatusBar, Platform, Alert, Share
// // } from "react-native";
// // import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// // import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
// // import { auth, db } from "../../../firebase";

// // const { width } = Dimensions.get("window");

// // const BG = "#0b1d12";
// // const CARD = "#102a19";
// // const SOFT = "rgba(255,255,255,0.08)";
// // const ACCENT = "#87a60d";
// // const TEXT = "#eaf7de";
// // const SUB = "#cbd5e1";

// // const BADGE_ICONS = {
// //   "Beginner Recycler": "♻️",
// //   "Eco Learner": "🌱",
// //   "Eco Star": "⭐",
// //   "Earth Champion": "🏆",
// // };

// // function getUserLevel(points) {
// //   if (points >= 100) return "Earth Champion";
// //   if (points >= 50) return "Eco Star";
// //   if (points >= 20) return "Eco Learner";
// //   return "Beginner Recycler";
// // }

// // /* --------------------------
// //    Bucketing helpers
// // ---------------------------*/
// // const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
// // const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
// // const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
// // const yearKey = (d) => `${d.getFullYear()}`;

// // const dayLabel = (d) => ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()];
// // const monthLabel = (i) => ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i];

// // async function fetchFormsSince(uid, sinceDate) {
// //   const qy = query(
// //     collection(db, "recycleForms"),
// //     where("uid", "==", uid),
// //     where("createdAt", ">=", sinceDate),
// //     orderBy("createdAt", "asc")
// //   );
// //   const snap = await getDocs(qy);
// //   return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// // }

// // /* --------------------------
// //    Simple BarChart (no deps)
// // ---------------------------*/
// // function BarChart({ values = [], labels = [] }) {
// //   const max = Math.max(1, ...values);
// //   return (
// //     <View style={styles.chartBox}>
// //       <View style={{ flexDirection: "row", alignItems: "flex-end", height: 140 }}>
// //         {values.map((v, i) => (
// //           <View key={i} style={{ flex: 1, alignItems: "center" }}>
// //             <View style={[styles.bar, { height: (v / max) * 120 }]} />
// //             <Text style={styles.barVal}>{v}</Text>
// //           </View>
// //         ))}
// //       </View>
// //       <View style={{ flexDirection: "row", marginTop: 6 }}>
// //         {labels.map((l, i) => (
// //           <Text key={i} style={[styles.barLabel, { flex: 1, textAlign: "center" }]} numberOfLines={1}>{l}</Text>
// //         ))}
// //       </View>
// //     </View>
// //   );
// // }

// // /* --------------------------
// //    Export helpers (CSV/PDF)
// // ---------------------------*/
// // const fmtNum = (n) => (typeof n === "number" ? n.toFixed(n % 1 === 0 ? 0 : 1) : String(n ?? ""));
// // const fmtDateISO = (d) => new Date(d).toISOString().replace(".000Z", "Z");
// // const prettyDate = (d) => {
// //   const dt = new Date(d);
// //   return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,"0")}-${String(dt.getDate()).padStart(2,"0")} ${String(dt.getHours()).padStart(2,"0")}:${String(dt.getMinutes()).padStart(2,"0")}`;
// // };
// // const prettyCats = (obj = {}) =>
// //   Object.keys(obj).sort().map(k => `${k}: ${obj[k]}`).join(", ");

// // function toCSV(rows) {
// //   const header = ["Date","District","City","TotalKg","PointsEarned","Status","FormId","Categories"];
// //   const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
// //   const lines = [header.join(",")];
// //   rows.forEach(r => {
// //     lines.push([
// //       r.date, r.district, r.city, r.totalKg, r.pointsEarned, r.status, r.id, JSON.stringify(r.categories || {})
// //     ].map(escape).join(","));
// //   });
// //   // Add UTF-8 BOM for Excel friendliness
// //   return "\uFEFF" + lines.join("\n");
// // }

// // async function shareFile(path, title) {
// //   await Share.share({
// //     url: Platform.OS === "ios" ? `file://${path}` : path,
// //     title,
// //     message: title
// //   });
// // }

// // function buildHtmlReport({ rows, totalKg, totalPoints, totalCount, userEmail }) {
// //   const today = new Date();
// //   const toISO = (d) => new Date(d).toISOString();
// //   const since = addDays(startOfDay(today), -89);

// //   const tableRows = rows.map(r => `
// //     <tr>
// //       <td>${prettyDate(r.date)}</td>
// //       <td>${r.district || ""}</td>
// //       <td>${r.city || ""}</td>
// //       <td class="num">${fmtNum(r.totalKg)}</td>
// //       <td class="num">${fmtNum(r.pointsEarned)}</td>
// //       <td>${r.status || ""}</td>
// //       <td class="mono">${r.id}</td>
// //       <td>${prettyCats(r.categories)}</td>
// //     </tr>`).join("");

// //   return `
// // <!doctype html>
// // <html>
// // <head>
// //   <meta charset="utf-8" />
// //   <title>GreenLoop — Recycle History (Last 90 Days)</title>
// //   <style>
// //     @page { margin: 28px; }
// //     body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, Helvetica, Arial, sans-serif; color: #0b1d12; }
// //     h1 { font-size: 22px; margin: 0 0 8px; color: #0b1d12; }
// //     .sub { color: #33543c; font-size: 12px; margin-bottom: 18px; }
// //     .kpis { display: flex; gap: 12px; margin-bottom: 16px; }
// //     .kpi { flex: 1; border: 1px solid #E6EAE3; border-radius: 10px; padding: 12px; background: #F6FAF3; }
// //     .kpi h3 { margin: 0 0 4px; font-size: 12px; color: #355e2a; text-transform: uppercase; letter-spacing: .04em; }
// //     .kpi .val { font-size: 20px; font-weight: 800; color: #0b1d12; }
// //     table { width: 100%; border-collapse: collapse; }
// //     th, td { font-size: 12px; border-bottom: 1px solid #EBEFE9; padding: 8px 6px; vertical-align: top; }
// //     th { background: #f1f6ec; text-align: left; color: #23471a; }
// //     .num { text-align: right; }
// //     .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace; font-size: 11px; color: #324d3a; }
// //     .footer { margin-top: 16px; color: #355e2a; font-size: 11px; }
// //   </style>
// // </head>
// // <body>
// //   <h1>GreenLoop — Recycle History</h1>
// //   <div class="sub">
// //     Report period: <strong>${toISO(since).slice(0,10)}</strong> to <strong>${toISO(today).slice(0,10)}</strong><br/>
// //     Generated for: <strong>${userEmail || "Current user"}</strong> • Generated at: <strong>${toISO(today).slice(0,19).replace("T"," ")}</strong>
// //   </div>

// //   <div class="kpis">
// //     <div class="kpi"><h3>Total Recycles</h3><div class="val">${totalCount}</div></div>
// //     <div class="kpi"><h3>Total Quantity (kg)</h3><div class="val">${fmtNum(totalKg)}</div></div>
// //     <div class="kpi"><h3>Total Points</h3><div class="val">${fmtNum(totalPoints)}</div></div>
// //   </div>

// //   <h2 style="font-size:16px; margin: 12px 0 8px;">Detailed Entries (Last 90 Days)</h2>
// //   <table>
// //     <thead>
// //       <tr>
// //         <th style="width:120px">Date</th>
// //         <th style="width:90px">District</th>
// //         <th style="width:90px">City</th>
// //         <th class="num" style="width:70px">Total Kg</th>
// //         <th class="num" style="width:80px">Points</th>
// //         <th style="width:80px">Status</th>
// //         <th style="width:140px">Form ID</th>
// //         <th>Categories</th>
// //       </tr>
// //     </thead>
// //     <tbody>
// //       ${tableRows || `<tr><td colspan="8" style="text-align:center;color:#607b67;">No entries in the last 90 days.</td></tr>`}
// //     </tbody>
// //   </table>

// //   <div class="footer">
// //     Thank you for recycling with GreenLoop. Keep it up 🌱
// //   </div>
// // </body>
// // </html>
// //   `;
// // }

// // // Write CSV (used as final fallback)
// // async function saveAndShareCSV(filename, csv) {
// //   try {
// //     const RNFS = require("react-native-fs");
// //     const path = `${RNFS.DocumentDirectoryPath}/${filename}`;
// //     await RNFS.writeFile(path, csv, "utf8");
// //     await shareFile(path, filename);
// //   } catch {
// //     await Share.share({ title: filename, message: csv });
// //   }
// // }

// // export default function UserAnalyticsScreen({ navigation }) {
// //   const insets = useSafeAreaInsets();
// //   const [mode, setMode] = useState("week"); // 'week' | 'month' | 'year'
// //   const [loading, setLoading] = useState(false);
// //   const [summary, setSummary] = useState({ totalRecycles: 0, earnedPoints: 0, badge: "Beginner Recycler" });

// //   // charts
// //   const [labels, setLabels] = useState([]);
// //   const [values, setValues] = useState([]);
// //   const [activityDots, setActivityDots] = useState([]);

// //   useEffect(() => {
// //     (async () => {
// //       const u = auth.currentUser;
// //       if (!u) return;
// //       setLoading(true);
// //       try {
// //         if (mode === "week") {
// //           await loadWeekly(u.uid);
// //         } else if (mode === "month") {
// //           await loadMonthly(u.uid);
// //         } else {
// //           await loadYearly(u.uid);
// //         }
// //       } catch (e) {
// //         Alert.alert("Error", e?.message || "Failed to load analytics.");
// //       } finally {
// //         setLoading(false);
// //       }
// //     })();
// //   }, [mode]);

// //   async function loadWeekly(uid) {
// //     const today = startOfDay(new Date());
// //     const since = addDays(today, -6);
// //     const forms = await fetchFormsSince(uid, since);
// //     const buckets = {};
// //     for (let i = 0; i < 7; i++) {
// //       const d = addDays(since, i);
// //       buckets[d.toDateString()] = 0;
// //     }
// //     forms.forEach(f => {
// //       const ts = f.createdAt?.toDate ? f.createdAt.toDate() : new Date(f.createdAt);
// //       const key = startOfDay(ts).toDateString();
// //       if (key in buckets) buckets[key] += Number(f.totalKg || 0);
// //     });

// //     const lb = [], vals = [], dots = [];
// //     for (let i = 0; i < 7; i++) {
// //       const d = addDays(since, i);
// //       const key = d.toDateString();
// //       lb.push(dayLabel(d));
// //       const v = Number((buckets[key] || 0).toFixed(1));
// //       vals.push(v);
// //       dots.push(v > 0);
// //     }

// //     const earned = vals.reduce((a,b)=>a+b,0);
// //     setLabels(lb);
// //     setValues(vals);
// //     setActivityDots(dots);
// //     setSummary(s => ({ ...s, totalRecycles: forms.length, earnedPoints: Number(earned.toFixed(1)) }));
// //   }

// //   async function loadMonthly(uid) {
// //     const now = new Date();
// //     const start = new Date(now.getFullYear(), now.getMonth() - 6, 1);
// //     const forms = await fetchFormsSince(uid, start);

// //     const buckets = {};
// //     for (let i = 6; i >= 0; i--) {
// //       const m = new Date(now.getFullYear(), now.getMonth() - i, 1);
// //       buckets[monthKey(m)] = 0;
// //     }
// //     forms.forEach(f => {
// //       const ts = f.createdAt?.toDate ? f.createdAt.toDate() : new Date(f.createdAt);
// //       const key = monthKey(ts);
// //       if (key in buckets) buckets[key] += Number(f.totalKg || 0);
// //     });

// //     const lb = [], vals = [], dots = [];
// //     Object.keys(buckets).forEach(k => {
// //       const [y, m] = k.split("-").map(Number);
// //       lb.push(monthLabel(m - 1));
// //       const v = Number((buckets[k] || 0).toFixed(1));
// //       vals.push(v);
// //       dots.push(v > 0);
// //     });

// //     const earned = vals.reduce((a,b)=>a+b,0);
// //     setLabels(lb);
// //     setValues(vals);
// //     setActivityDots(dots);
// //     setSummary(s => ({ ...s, totalRecycles: forms.length, earnedPoints: Number(earned.toFixed(1)) }));
// //   }

// //   async function loadYearly(uid) {
// //     const now = new Date();
// //     const start = new Date(now.getFullYear() - 6, 0, 1);
// //     const forms = await fetchFormsSince(uid, start);

// //     const buckets = {};
// //     for (let i = 6; i >= 0; i--) {
// //       const y = now.getFullYear() - i;
// //       buckets[String(y)] = 0;
// //     }
// //     forms.forEach(f => {
// //       const ts = f.createdAt?.toDate ? f.createdAt.toDate() : new Date(f.createdAt);
// //       const key = yearKey(ts);
// //       if (key in buckets) buckets[key] += Number(f.totalKg || 0);
// //     });

// //     const lb = Object.keys(buckets);
// //     const vals = lb.map(k => Number((buckets[k] || 0).toFixed(1)));
// //     const dots = vals.map(v => v > 0);

// //     const earned = vals.reduce((a,b)=>a+b,0);
// //     setLabels(lb);
// //     setValues(vals);
// //     setActivityDots(dots);
// //     setSummary(s => ({ ...s, totalRecycles: forms.length, earnedPoints: Number(earned.toFixed(1)) }));
// //   }

// //   // --- NEW: Professional PDF/HTML export with headings ---
// //   async function exportLast90Days() {
// //     const u = auth.currentUser;
// //     if (!u) return;
// //     try {
// //       const since = addDays(startOfDay(new Date()), -89);
// //       const forms = await fetchFormsSince(u.uid, since);

// //       const rows = forms.map(f => ({
// //         id: f.id,
// //         district: f.district || "",
// //         city: f.city || "",
// //         totalKg: Number(f.totalKg || 0),
// //         pointsEarned: Number(f.pointsEarned ?? f.totalKg ?? 0),
// //         status: f.status || "",
// //         categories: f.categories || {},
// //         date: (f.createdAt?.toDate ? f.createdAt.toDate() : new Date(f.createdAt)).toISOString(),
// //       }));

// //       const totals = rows.reduce((acc, r) => {
// //         acc.kg += r.totalKg || 0;
// //         acc.pts += r.pointsEarned || 0;
// //         return acc;
// //       }, { kg: 0, pts: 0 });

// //       const html = buildHtmlReport({
// //         rows,
// //         totalKg: Number(totals.kg.toFixed(1)),
// //         totalPoints: Number(totals.pts.toFixed(1)),
// //         totalCount: rows.length,
// //         userEmail: u.email || "",
// //       });

// //       const fileBase = `greenloop_report_${Date.now()}`;

// //       // 1) Try react-native-html-to-pdf
// //       try {
// //         const RNHTMLtoPDF = require("react-native-html-to-pdf");
// //         const { filePath } = await RNHTMLtoPDF.convert({
// //           html,
// //           fileName: fileBase,
// //           directory: "Documents",
// //           base64: false,
// //         });
// //         await shareFile(filePath, `${fileBase}.pdf`);
// //         return;
// //       } catch (err1) {
// //         // continue to fallback
// //       }

// //       // 2) Try Expo Print (Expo-managed apps)
// //       try {
// //         const Print = require("expo-print");
// //         const { uri } = await Print.printToFileAsync({ html });
// //         await shareFile(uri, `${fileBase}.pdf`);
// //         return;
// //       } catch (err2) {
// //         // continue to fallback
// //       }

// //       // 3) Save HTML for sharing if neither PDF option worked
// //       try {
// //         const RNFS = require("react-native-fs");
// //         const htmlPath = `${RNFS.DocumentDirectoryPath}/${fileBase}.html`;
// //         await RNFS.writeFile(htmlPath, html, "utf8");
// //         await shareFile(htmlPath, `${fileBase}.html`);
// //         return;
// //       } catch (err3) {
// //         // Final fallback: CSV
// //         const csv = toCSV(rows);
// //         await saveAndShareCSV(`${fileBase}.csv`, csv);
// //       }
// //     } catch (e) {
// //       Alert.alert("Export failed", e?.message || "Could not create the report.");
// //     }
// //   }

// //   const badgeLabel = useMemo(
// //     () => getUserLevel(summary.earnedPoints),
// //     [summary.earnedPoints]
// //   );

// //   return (
// //     <SafeAreaView style={[styles.safeRoot]} edges={["top","left","right","bottom"]}>
// //       <StatusBar barStyle="light-content" backgroundColor="#10270a" />

// //       {/* Header */}
// //       <View style={[styles.headerRow, { paddingTop: insets.top + 2 }]}>
// //         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
// //           <Text style={styles.headerBtnText}>‹</Text>
// //         </TouchableOpacity>
// //         <Text style={styles.headerTitle}>Recycle History</Text>
// //         <TouchableOpacity onPress={exportLast90Days} style={styles.downloadBtn}>
// //           <Text style={styles.downloadTxt}>Download</Text>
// //         </TouchableOpacity>
// //       </View>

// //       {/* Segments */}
// //       <View style={styles.segmentRow}>
// //         {["week","month","year"].map(k => (
// //           <TouchableOpacity
// //             key={k}
// //             onPress={() => setMode(k)}
// //             style={[styles.segmentBtn, mode === k && styles.segmentActive]}
// //           >
// //             <Text style={[styles.segmentTxt, mode === k && styles.segmentTxtActive]}>
// //               {k === "week" ? "Week" : k === "month" ? "Month" : "Year"}
// //             </Text>
// //           </TouchableOpacity>
// //         ))}
// //       </View>

// //       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
// //         {/* Summary */}
// //         <View style={styles.kpiRow}>
// //           <View style={styles.kpiCard}>
// //             <Text style={styles.kpiVal}>{summary.totalRecycles}</Text>
// //             <Text style={styles.kpiLabel}>Total Recycles</Text>
// //           </View>
// //           <View style={styles.kpiCard}>
// //             <Text style={styles.kpiVal}>{summary.earnedPoints.toFixed(1)}</Text>
// //             <Text style={styles.kpiLabel}>Earned Points</Text>
// //           </View>
// //           <View style={styles.kpiCard}>
// //             <Text style={styles.kpiVal}>{BADGE_ICONS[badgeLabel] || "♻️"}</Text>
// //             <Text style={styles.kpiLabel}>Current Badge</Text>
// //           </View>
// //         </View>

// //         {/* Chart */}
// //         <View style={styles.sectionCard}>
// //           <Text style={styles.sectionTitle}>
// //             {mode === "week" ? "Weekly" : mode === "month" ? "Monthly" : "Yearly"} Recycle Analytics
// //           </Text>
// //           <BarChart values={values} labels={labels} />
// //         </View>

// //         {/* Activity dots */}
// //         <View style={styles.sectionCard}>
// //           <Text style={styles.sectionTitle}>Your Statistics</Text>
// //           <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 8 }}>
// //             {(labels || []).map((l, i) => (
// //               <View key={i} style={{ alignItems: "center", width: (width - 16*2 - 8*6)/7 }}>
// //                 <Text style={styles.dotLabel} numberOfLines={1}>{l}</Text>
// //                 <View style={[styles.dot, activityDots[i] && styles.dotActive]} />
// //               </View>
// //             ))}
// //           </View>
// //         </View>
// //       </ScrollView>
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   safeRoot: { flex: 1, backgroundColor: BG },

// //   headerRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingBottom: 8 },
// //   headerBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" },
// //   headerBtnText: { color: "#fff", fontSize: 20, fontWeight: "700" },
// //   headerTitle: { flex: 1, textAlign: "center", color: TEXT, fontSize: 20, fontWeight: "800", fontFamily: Platform.select({ ios: "Georgia", android: "serif" }) },
// //   downloadBtn: { paddingHorizontal: 12, paddingVertical: 8, backgroundColor: ACCENT, borderRadius: 10 },
// //   downloadTxt: { color: "#10270a", fontWeight: "900" },

// //   segmentRow: { flexDirection: "row", paddingHorizontal: 16, marginBottom: 6, marginTop: 2, gap: 8 },
// //   segmentBtn: { flex: 1, height: 42, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" },
// //   segmentActive: { backgroundColor: "#3f5e1d" },
// //   segmentTxt: { color: SUB, fontWeight: "800" },
// //   segmentTxtActive: { color: "#eaf7de" },

// //   kpiRow: { flexDirection: "row", paddingHorizontal: 16, gap: 10, marginTop: 8 },
// //   kpiCard: { flex: 1, borderRadius: 14, backgroundColor: CARD, borderWidth: 1, borderColor: SOFT, paddingVertical: 14, alignItems: "center" },
// //   kpiVal: { color: "#fff", fontSize: 20, fontWeight: "900" },
// //   kpiLabel: { color: SUB, fontSize: 12, marginTop: 4, fontWeight: "700" },

// //   sectionCard: { marginHorizontal: 16, marginTop: 12, padding: 14, borderRadius: 18, backgroundColor: CARD, borderWidth: 1, borderColor: SOFT },
// //   sectionTitle: { color: "#e7f2d9", fontWeight: "800", marginBottom: 8 },

// //   chartBox: { backgroundColor: "#0f2010", borderRadius: 12, paddingVertical: 10, paddingHorizontal: 8, borderWidth: 1, borderColor: SOFT },
// //   bar: { width: 22, borderRadius: 6, backgroundColor: ACCENT, marginHorizontal: 6 },
// //   barVal: { color: "#fff", fontSize: 11, textAlign: "center", marginTop: 6, opacity: 0.9 },
// //   barLabel: { color: "#cbd5e1", fontSize: 11 },

// //   dotLabel: { color: "#e7f2d9", fontSize: 12, marginBottom: 6, fontWeight: "700" },
// //   dot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: "#e7f2d9", backgroundColor: "transparent" },
// //   dotActive: { backgroundColor: ACCENT, borderColor: ACCENT, shadowColor: "#000", shadowOpacity: 0.25, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
// // });


// // components/screens/Analytics/UserAnalyticsScreen.js
// import React, { useEffect, useMemo, useState } from "react";
// import {
//   View, Text, StyleSheet, TouchableOpacity, Dimensions,
//   ScrollView, StatusBar, Platform, Alert
// } from "react-native";
// import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
// import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
// import { auth, db } from "../../../firebase";

// // ✅ Expo-only imports (work in Expo Go)
// import * as Print from "expo-print";
// import * as Sharing from "expo-sharing";
// import * as FileSystem from "expo-file-system";

// const { width } = Dimensions.get("window");

// const BG = "#0b1d12";
// const CARD = "#102a19";
// const SOFT = "rgba(255,255,255,0.08)";
// const ACCENT = "#87a60d";
// const TEXT = "#eaf7de";
// const SUB = "#cbd5e1";

// const BADGE_ICONS = {
//   "Beginner Recycler": "♻️",
//   "Eco Learner": "🌱",
//   "Eco Star": "⭐",
//   "Earth Champion": "🏆",
// };

// function getUserLevel(points) {
//   if (points >= 100) return "Earth Champion";
//   if (points >= 50) return "Eco Star";
//   if (points >= 20) return "Eco Learner";
//   return "Beginner Recycler";
// }

// /* --------------------------
//    Bucketing helpers
// ---------------------------*/
// const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
// const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
// const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
// const yearKey = (d) => `${d.getFullYear()}`;

// const dayLabel = (d) => ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()];
// const monthLabel = (i) => ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i];

// async function fetchFormsSince(uid, sinceDate) {
//   const qy = query(
//     collection(db, "recycleForms"),
//     where("uid", "==", uid),
//     where("createdAt", ">=", sinceDate),
//     orderBy("createdAt", "asc")
//   );
//   const snap = await getDocs(qy);
//   return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
// }

// /* --------------------------
//    Simple BarChart (no deps)
// ---------------------------*/
// function BarChart({ values = [], labels = [] }) {
//   const max = Math.max(1, ...values);
//   return (
//     <View style={styles.chartBox}>
//       <View style={{ flexDirection: "row", alignItems: "flex-end", height: 140 }}>
//         {values.map((v, i) => (
//           <View key={i} style={{ flex: 1, alignItems: "center" }}>
//             <View style={[styles.bar, { height: (v / max) * 120 }]} />
//             <Text style={styles.barVal}>{v}</Text>
//           </View>
//         ))}
//       </View>
//       <View style={{ flexDirection: "row", marginTop: 6 }}>
//         {labels.map((l, i) => (
//           <Text key={i} style={[styles.barLabel, { flex: 1, textAlign: "center" }]} numberOfLines={1}>{l}</Text>
//         ))}
//       </View>
//     </View>
//   );
// }

// /* --------------------------
//    Build professional PDF HTML
// ---------------------------*/
// function buildReportHTML({ rows, totalRecycles, totalPoints, generatedAt }) {
//   return `
//   <html>
//     <head>
//       <meta charset="utf-8"/>
//       <style>
//         body{font-family:-apple-system, Roboto, Arial; padding:20px; color:#08210f}
//         h1{margin:6px 0 12px}
//         .muted{color:#3a5b3f; font-size:12px}
//         .kpis{display:flex; gap:12px; margin:10px 0 16px}
//         .card{border:1px solid #dfe7dc; border-radius:10px; padding:12px; flex:1;}
//         .big{font-size:22px; font-weight:800}
//         .badge{display:inline-block; padding:4px 8px; border-radius:999px; background:#eaf6d9; font-weight:700}
//         table{width:100%; border-collapse:collapse; margin-top:8px}
//         th,td{border:1px solid #e7efdf; padding:8px; font-size:12px}
//         th{background:#f5fbef; text-align:left}
//         .right{text-align:right}
//         .nowrap{white-space:nowrap}
//         pre{white-space:pre-wrap; margin:0}
//       </style>
//     </head>
//     <body>
//       <h1>GreenLoop — Recycle Report</h1>
//       <div class="muted">Last 90 days • Generated ${generatedAt}</div>

//       <div class="kpis">
//         <div class="card"><div class="big">${totalRecycles}</div><div>Total Recycles</div></div>
//         <div class="card"><div class="big">${totalPoints.toFixed(1)}</div><div>Earned Points</div></div>
//         <div class="card"><div class="big badge">${getUserLevel(totalPoints)}</div><div>Current Badge</div></div>
//       </div>

//       <h3>Submission Details</h3>
//       <table>
//         <thead>
//           <tr>
//             <th class="nowrap">Date</th><th>District</th><th>City</th>
//             <th class="right">Total (kg)</th><th class="right">Points</th>
//             <th>Status</th><th class="nowrap">Form ID</th><th>Categories</th>
//           </tr>
//         </thead>
//         <tbody>
//           ${rows.map(r => `
//             <tr>
//               <td class="nowrap">${new Date(r.date).toLocaleString()}</td>
//               <td>${r.district}</td>
//               <td>${r.city}</td>
//               <td class="right">${r.totalKg.toFixed(1)}</td>
//               <td class="right">${r.pointsEarned.toFixed(1)}</td>
//               <td>${r.status}</td>
//               <td class="nowrap">${r.id.slice(0,8)}…</td>
//               <td><pre>${JSON.stringify(r.categories || {}, null, 0)}</pre></td>
//             </tr>
//           `).join("")}
//         </tbody>
//       </table>
//     </body>
//   </html>
//   `.trim();
// }

// /* --------------------------
//    Screen
// ---------------------------*/
// export default function UserAnalyticsScreen({ navigation }) {
//   const insets = useSafeAreaInsets();
//   const [mode, setMode] = useState("week"); // 'week' | 'month' | 'year'
//   const [loading, setLoading] = useState(false);
//   const [summary, setSummary] = useState({ totalRecycles: 0, earnedPoints: 0, badge: "Beginner Recycler" });

//   // charts
//   const [labels, setLabels] = useState([]);
//   const [values, setValues] = useState([]);
//   const [activityDots, setActivityDots] = useState([]);

//   useEffect(() => {
//     (async () => {
//       const u = auth.currentUser;
//       if (!u) return;
//       setLoading(true);
//       try {
//         if (mode === "week") {
//           await loadWeekly(u.uid);
//         } else if (mode === "month") {
//           await loadMonthly(u.uid);
//         } else {
//           await loadYearly(u.uid);
//         }
//       } catch (e) {
//         Alert.alert("Error", e?.message || "Failed to load analytics.");
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [mode]);

//   async function loadWeekly(uid) {
//     const today = startOfDay(new Date());
//     const since = addDays(today, -6);
//     const forms = await fetchFormsSince(uid, since);

//     const buckets = {};
//     for (let i = 0; i < 7; i++) {
//       const d = addDays(since, i);
//       buckets[d.toDateString()] = 0;
//     }
//     forms.forEach(f => {
//       const ts = f.createdAt?.toDate ? f.createdAt.toDate() : new Date(f.createdAt);
//       const key = startOfDay(ts).toDateString();
//       if (key in buckets) buckets[key] += Number(f.totalKg || 0);
//     });

//     const lb = [], vals = [], dots = [];
//     for (let i = 0; i < 7; i++) {
//       const d = addDays(since, i);
//       const key = d.toDateString();
//       lb.push(dayLabel(d));
//       const v = Number((buckets[key] || 0).toFixed(1));
//       vals.push(v);
//       dots.push(v > 0);
//     }

//     const earned = vals.reduce((a,b)=>a+b,0);
//     setLabels(lb);
//     setValues(vals);
//     setActivityDots(dots);
//     setSummary(s => ({ ...s, totalRecycles: forms.length, earnedPoints: Number(earned.toFixed(1)) }));
//   }

//   async function loadMonthly(uid) {
//     const now = new Date();
//     const start = new Date(now.getFullYear(), now.getMonth() - 6, 1);
//     const forms = await fetchFormsSince(uid, start);

//     const buckets = {};
//     for (let i = 6; i >= 0; i--) {
//       const m = new Date(now.getFullYear(), now.getMonth() - i, 1);
//       buckets[monthKey(m)] = 0;
//     }
//     forms.forEach(f => {
//       const ts = f.createdAt?.toDate ? f.createdAt.toDate() : new Date(f.createdAt);
//       const key = monthKey(ts);
//       if (key in buckets) buckets[key] += Number(f.totalKg || 0);
//     });

//     const lb = [], vals = [], dots = [];
//     Object.keys(buckets).forEach(k => {
//       const [y, m] = k.split("-").map(Number);
//       lb.push(monthLabel(m - 1));
//       const v = Number((buckets[k] || 0).toFixed(1));
//       vals.push(v);
//       dots.push(v > 0);
//     });

//     const earned = vals.reduce((a,b)=>a+b,0);
//     setLabels(lb);
//     setValues(vals);
//     setActivityDots(dots);
//     setSummary(s => ({ ...s, totalRecycles: forms.length, earnedPoints: Number(earned.toFixed(1)) }));
//   }

//   async function loadYearly(uid) {
//     const now = new Date();
//     const start = new Date(now.getFullYear() - 6, 0, 1);
//     const forms = await fetchFormsSince(uid, start);

//     const buckets = {};
//     for (let i = 6; i >= 0; i--) {
//       const y = now.getFullYear() - i;
//       buckets[String(y)] = 0;
//     }
//     forms.forEach(f => {
//       const ts = f.createdAt?.toDate ? f.createdAt.toDate() : new Date(f.createdAt);
//       const key = yearKey(ts);
//       if (key in buckets) buckets[key] += Number(f.totalKg || 0);
//     });

//     const lb = Object.keys(buckets);
//     const vals = lb.map(k => Number((buckets[k] || 0).toFixed(1)));
//     const dots = vals.map(v => v > 0);

//     const earned = vals.reduce((a,b)=>a+b,0);
//     setLabels(lb);
//     setValues(vals);
//     setActivityDots(dots);
//     setSummary(s => ({ ...s, totalRecycles: forms.length, earnedPoints: Number(earned.toFixed(1)) }));
//   }

//   /* ---------------------------------------------------------
//      Export last 90 days (Expo Go friendly across iOS/Android)
//   ----------------------------------------------------------*/
//   async function exportLast90Days() {
//     const u = auth.currentUser;
//     if (!u) return;

//     // Fetch & prepare rows
//     const since = addDays(startOfDay(new Date()), -89);
//     const forms = await fetchFormsSince(u.uid, since);
//     const rows = forms.map(f => ({
//       id: f.id,
//       district: f.district || "",
//       city: f.city || "",
//       totalKg: Number(f.totalKg || 0),
//       pointsEarned: Number(f.pointsEarned || f.totalKg || 0),
//       status: f.status || "",
//       categories: f.categories || {},
//       date: (f.createdAt?.toDate ? f.createdAt.toDate() : new Date(f.createdAt)).toISOString(),
//     }));
//     const totalRecycles = rows.length;
//     const totalPoints = rows.reduce((s, r) => s + (r.pointsEarned || 0), 0);

//     const html = buildReportHTML({
//       rows,
//       totalRecycles,
//       totalPoints,
//       generatedAt: new Date().toLocaleString(),
//     });

//     try {
//       const { uri } = await Print.printToFileAsync({ html }); // app sandbox file:///...
//       const filename = `greenloop_report_${Date.now()}.pdf`;

//       // ANDROID (Expo Go): use SAF to place in user-visible Downloads.
//       if (Platform.OS === "android") {
//         // Try to prompt with Downloads as the initial folder
//         const initial =
//           "content://com.android.externalstorage.documents/document/primary:Download";
//         let permissions;
//         try {
//           permissions =
//             await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync(initial);
//         } catch {
//           permissions =
//             await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
//         }

//         if (permissions.granted) {
//           const base64 = await FileSystem.readAsStringAsync(uri, {
//             encoding: FileSystem.EncodingType.Base64,
//           });
//           const destUri = await FileSystem.StorageAccessFramework.createFileAsync(
//             permissions.directoryUri,
//             filename,
//             "application/pdf"
//           );
//           await FileSystem.writeAsStringAsync(destUri, base64, {
//             encoding: FileSystem.EncodingType.Base64,
//           });
//           Alert.alert("Saved", "Report saved to the selected folder (Downloads).");
//           return;
//         }
//         // If user cancels, fall back to share sheet
//       }

//       // iOS or Android fallback: open the share sheet
//       if (await Sharing.isAvailableAsync()) {
//         await Sharing.shareAsync(uri, {
//           mimeType: "application/pdf",
//           dialogTitle: "Share or Save your GreenLoop report",
//           UTI: "com.adobe.pdf",
//         });
//       } else {
//         Alert.alert("Report ready", "Sharing is not available on this device.");
//       }
//     } catch (e) {
//       Alert.alert("Export failed", e?.message || "Could not create the report.");
//     }
//   }

//   const badgeLabel = useMemo(
//     () => getUserLevel(summary.earnedPoints),
//     [summary.earnedPoints]
//   );

//   return (
//     <SafeAreaView style={[styles.safeRoot]} edges={["top","left","right","bottom"]}>
//       <StatusBar barStyle="light-content" backgroundColor="#10270a" />

//       {/* Header */}
//       <View style={[styles.headerRow, { paddingTop: insets.top + 2 }]}>
//         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
//           <Text style={styles.headerBtnText}>‹</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Recycle History</Text>
//         <TouchableOpacity onPress={exportLast90Days} style={styles.downloadBtn}>
//           <Text style={styles.downloadTxt}>Download</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Segments */}
//       <View style={styles.segmentRow}>
//         {["week","month","year"].map(k => (
//           <TouchableOpacity
//             key={k}
//             onPress={() => setMode(k)}
//             style={[styles.segmentBtn, mode === k && styles.segmentActive]}
//           >
//             <Text style={[styles.segmentTxt, mode === k && styles.segmentTxtActive]}>
//               {k === "week" ? "Week" : k === "month" ? "Month" : "Year"}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
//         {/* Summary */}
//         <View style={styles.kpiRow}>
//           <View style={styles.kpiCard}>
//             <Text style={styles.kpiVal}>{summary.totalRecycles}</Text>
//             <Text style={styles.kpiLabel}>Total Recycles</Text>
//           </View>
//           <View style={styles.kpiCard}>
//             <Text style={styles.kpiVal}>{summary.earnedPoints.toFixed(1)}</Text>
//             <Text style={styles.kpiLabel}>Earned Points</Text>
//           </View>
//           <View style={styles.kpiCard}>
//             <Text style={styles.kpiVal}>{BADGE_ICONS[badgeLabel] || "♻️"}</Text>
//             <Text style={styles.kpiLabel}>Current Badge</Text>
//           </View>
//         </View>

//         {/* Chart */}
//         <View style={styles.sectionCard}>
//           <Text style={styles.sectionTitle}>
//             {mode === "week" ? "Weekly" : mode === "month" ? "Monthly" : "Yearly"} Recycle Analytics
//           </Text>
//           <BarChart values={values} labels={labels} />
//         </View>

//         {/* Activity dots */}
//         <View style={styles.sectionCard}>
//           <Text style={styles.sectionTitle}>Your Statistics</Text>
//           <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 8 }}>
//             {(labels || []).map((l, i) => (
//               <View key={i} style={{ alignItems: "center", width: (width - 16*2 - 8*6)/7 }}>
//                 <Text style={styles.dotLabel} numberOfLines={1}>{l}</Text>
//                 <View style={[styles.dot, activityDots[i] && styles.dotActive]} />
//               </View>
//             ))}
//           </View>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeRoot: { flex: 1, backgroundColor: BG },

//   headerRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingBottom: 8 },
//   headerBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" },
//   headerBtnText: { color: "#fff", fontSize: 20, fontWeight: "700" },
//   headerTitle: { flex: 1, textAlign: "center", color: TEXT, fontSize: 20, fontWeight: "800", fontFamily: Platform.select({ ios: "Georgia", android: "serif" }) },
//   downloadBtn: { paddingHorizontal: 12, paddingVertical: 8, backgroundColor: ACCENT, borderRadius: 10 },
//   downloadTxt: { color: "#10270a", fontWeight: "900" },

//   segmentRow: { flexDirection: "row", paddingHorizontal: 16, marginBottom: 6, marginTop: 2, gap: 8 },
//   segmentBtn: { flex: 1, height: 42, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" },
//   segmentActive: { backgroundColor: "#3f5e1d" },
//   segmentTxt: { color: SUB, fontWeight: "800" },
//   segmentTxtActive: { color: "#eaf7de" },

//   kpiRow: { flexDirection: "row", paddingHorizontal: 16, gap: 10, marginTop: 8 },
//   kpiCard: { flex: 1, borderRadius: 14, backgroundColor: CARD, borderWidth: 1, borderColor: SOFT, paddingVertical: 14, alignItems: "center" },
//   kpiVal: { color: "#fff", fontSize: 20, fontWeight: "900" },
//   kpiLabel: { color: SUB, fontSize: 12, marginTop: 4, fontWeight: "700" },

//   sectionCard: { marginHorizontal: 16, marginTop: 12, padding: 14, borderRadius: 18, backgroundColor: CARD, borderWidth: 1, borderColor: SOFT },
//   sectionTitle: { color: "#e7f2d9", fontWeight: "800", marginBottom: 8 },

//   chartBox: { backgroundColor: "#0f2010", borderRadius: 12, paddingVertical: 10, paddingHorizontal: 8, borderWidth: 1, borderColor: SOFT },
//   bar: { width: 22, borderRadius: 6, backgroundColor: ACCENT, marginHorizontal: 6 },
//   barVal: { color: "#fff", fontSize: 11, textAlign: "center", marginTop: 6, opacity: 0.9 },
//   barLabel: { color: "#cbd5e1", fontSize: 11 },

//   dotLabel: { color: "#e7f2d9", fontSize: 12, marginBottom: 6, fontWeight: "700" },
//   dot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: "#e7f2d9", backgroundColor: "transparent" },
//   dotActive: { backgroundColor: ACCENT, borderColor: ACCENT, shadowColor: "#000", shadowOpacity: 0.25, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
// });

import React, { useEffect, useMemo, useState } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, Dimensions,
  ScrollView, StatusBar, Platform, Alert
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { auth, db } from "../../../firebase";

import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import * as Print from "expo-print";

const { width } = Dimensions.get("window");

const BG = "#0b1d12";
const CARD = "#102a19";
const SOFT = "rgba(255,255,255,0.08)";
const ACCENT = "#87a60d";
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
    <SafeAreaView style={[styles.safeRoot]} edges={["top","left","right","bottom"]}>
      <StatusBar barStyle="light-content" backgroundColor="#10270a" />

      {/* Header */}
      <View style={[styles.headerRow, { paddingTop: insets.top + 2 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <Text style={styles.headerBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recycle History</Text>
        <TouchableOpacity onPress={handleDownload} style={styles.downloadBtn}>
          <Text style={styles.downloadTxt}>Download</Text>
        </TouchableOpacity>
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
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: BG },

  headerRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingBottom: 8 },
  headerBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" },
  headerBtnText: { color: "#fff", fontSize: 20, fontWeight: "700" },
  headerTitle: { flex: 1, textAlign: "center", color: TEXT, fontSize: 20, fontWeight: "800", fontFamily: Platform.select({ ios: "Georgia", android: "serif" }) },
  downloadBtn: { paddingHorizontal: 12, paddingVertical: 8, backgroundColor: ACCENT, borderRadius: 10 },
  downloadTxt: { color: "#10270a", fontWeight: "900" },

  segmentRow: { flexDirection: "row", paddingHorizontal: 16, marginBottom: 6, marginTop: 2, gap: 8 },
  segmentBtn: { flex: 1, height: 42, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" },
  segmentActive: { backgroundColor: "#3f5e1d" },
  segmentTxt: { color: SUB, fontWeight: "800" },
  segmentTxtActive: { color: "#eaf7de" },

  kpiRow: { flexDirection: "row", paddingHorizontal: 16, gap: 10, marginTop: 8 },
  kpiCard: { flex: 1, borderRadius: 14, backgroundColor: CARD, borderWidth: 1, borderColor: SOFT, paddingVertical: 14, alignItems: "center" },
  kpiVal: { color: "#fff", fontSize: 20, fontWeight: "900" },
  kpiLabel: { color: SUB, fontSize: 12, marginTop: 4, fontWeight: "700" },

  sectionCard: { marginHorizontal: 16, marginTop: 12, padding: 14, borderRadius: 18, backgroundColor: CARD, borderWidth: 1, borderColor: SOFT },
  sectionTitle: { color: "#e7f2d9", fontWeight: "800", marginBottom: 8 },

  chartBox: { backgroundColor: "#0f2010", borderRadius: 12, paddingVertical: 10, paddingHorizontal: 8, borderWidth: 1, borderColor: SOFT },
  bar: { width: 22, borderRadius: 6, backgroundColor: ACCENT, marginHorizontal: 6 },
  barVal: { color: "#fff", fontSize: 11, textAlign: "center", marginTop: 6, opacity: 0.9 },
  barLabel: { color: "#cbd5e1", fontSize: 11 },

  dotLabel: { color: "#e7f2d9", fontSize: 12, marginBottom: 6, fontWeight: "700" },
  dot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: "#e7f2d9", backgroundColor: "transparent" },
  dotActive: { backgroundColor: ACCENT, borderColor: ACCENT, shadowColor: "#000", shadowOpacity: 0.25, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
});
