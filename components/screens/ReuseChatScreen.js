// // // components/screens/ReuseChatScreen.js
// // import React, { useEffect, useMemo, useRef, useState } from 'react';
// // import {
// //   View, Text, StyleSheet, TouchableOpacity, TextInput, FlatList,
// //   KeyboardAvoidingView, Platform, StatusBar, Dimensions, Alert,
// //   ImageBackground, Modal
// // } from 'react-native';
// // import { useNavigation, useRoute } from '@react-navigation/native';
// // import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// // import AsyncStorage from '@react-native-async-storage/async-storage';

// // import { reuseAIService, getQuickSuggestions } from '../../services/reuseAIService';

// // const { width } = Dimensions.get('window');
// // const GREEN_CARD = '#1E2500';
// // const GREEN_ACCENT = '#809C13';

// // export default function ReuseChatScreen() {
// //   const navigation = useNavigation();
// //   const { params } = useRoute();
// //   const insets = useSafeAreaInsets();

// //   const items = params?.items || [];
// //   const city = params?.city || '';
// //   const district = params?.district || '';
// //   const userId = params?.userId || 'local';

// //   const [lang, setLang] = useState('en');
// //   const [showLangModal, setShowLangModal] = useState(false);

// //   useEffect(() => {
// //     (async () => {
// //       const saved = await AsyncStorage.getItem('GL_REUSE_LANG');
// //       if (saved) setLang(saved);
// //     })();
// //   }, []);

// //   const welcome = useMemo(() => {
// //     const loc = [city, district].filter(Boolean).join(', ');
// //     const itemLine = items.length ? `Items: ${items.join(', ')}.` : '';
// //     if (lang === 'si') {
// //       return `හෙලෝ! මම GreenLoop Reuse Coach 🤖\n${loc ? `ස්ථානය: ${loc}. ` : ''}${itemLine} නැවත භාවිත/ප්‍රතිචක්‍රීකරණ අදහස් දීමට සුදානම්!`;
// //     }
// //     if (lang === 'ta') {
// //       return `வணக்கம்! நான் GreenLoop Reuse Coach 🤖\n${loc ? `இடம்: ${loc}. ` : ''}${itemLine} மறுபயன்பாடு/மறுசுழற்சி யோசனைகளில் உதவுகிறேன்!`;
// //     }
// //     return `Hi! I’m your GreenLoop Reuse Coach 🤖\n${loc ? `Location: ${loc}. ` : ''}${itemLine} Ask for reuse ideas or recycling tips!`;
// //   }, [items, city, district, lang]);

// //   const [messages, setMessages] = useState([{ id: 'm1', role: 'assistant', content: welcome }]);
// //   const [input, setInput] = useState('');
// //   const [sending, setSending] = useState(false);
// //   const listRef = useRef(null);

// //   useEffect(() => {
// //     const t = setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 80);
// //     return () => clearTimeout(t);
// //   }, [messages.length]);

// //   const push = (role, content) =>
// //     setMessages(prev => [...prev, { id: `${Date.now()}_${Math.random()}`, role, content }]);

// //   const send = async (text) => {
// //     const q = (text ?? input).trim();
// //     if (!q || sending) return;

// //     push('user', q);
// //     setInput('');

// //     const typingId = `${Date.now()}_typing`;
// //     setMessages(prev => [...prev, { id: typingId, role: 'assistant', content: '🤖 …' }]);

// //     try {
// //       setSending(true);
// //       const reply = await reuseAIService.generateResponse({
// //         text: q, lang, userId, items, city, district
// //       });
// //       setMessages(prev => prev.map(m => (m.id === typingId ? { ...m, content: reply } : m)));
// //     } catch (e) {
// //       setMessages(prev => prev.filter(m => m.id !== typingId));
// //       Alert.alert('Error', e?.message || 'Could not generate a reply.');
// //     } finally {
// //       setSending(false);
// //     }
// //   };

// //   const suggestions = getQuickSuggestions(lang);

// //   const Header = () => (
// //     <View style={[styles.header, { paddingTop: insets.top + 2, backgroundColor: '#809C13' }]}>
// //       <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
// //         <Text style={styles.headerBtnTxt}>‹</Text>
// //       </TouchableOpacity>
// //       <Text style={styles.headerTitle}>Reuse Coach</Text>
// //       <TouchableOpacity style={styles.headerBtn} onPress={() => setShowLangModal(true)}>
// //         <Text style={styles.headerBtnTxt}>🌐</Text>
// //       </TouchableOpacity>
// //     </View>
// //   );

// //   return (
// //     <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
// //       <ImageBackground
// //         source={require('../../assets/background_final.png')}
// //         style={StyleSheet.absoluteFillObject}
// //         resizeMode="cover"
// //       />
// //       <StatusBar barStyle="light-content" backgroundColor="#809C13" />

// //       <Header />

// //       <KeyboardAvoidingView
// //         style={{ flex: 1 }}
// //         behavior={Platform.select({ ios: 'padding', android: undefined })}
// //         keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top + 64 : 0}
// //       >
// //         <View style={styles.panel}>
// //           {messages.length <= 2 && (
// //             <View style={styles.capabilitiesBox}>
// //               <View style={styles.botBadge}><Text style={{ fontSize: 26 }}>🤖</Text></View>
// //               <Text style={styles.capTitle}>GreenLoop • Reuse & Recycling</Text>
// //               <Text style={styles.capSub}>
// //                 Get creative reuse ideas, safe recycling guidance, and tips to earn points.
// //               </Text>

// //               {suggestions.map((s, idx) => (
// //                 <TouchableOpacity key={idx} style={styles.capBtn} onPress={() => send(s)}>
// //                   <Text style={styles.capBtnTitle}>{s}</Text>
// //                 </TouchableOpacity>
// //               ))}
// //             </View>
// //           )}

// //           <FlatList
// //             ref={listRef}
// //             contentContainerStyle={{ padding: 12, paddingBottom: 88 }}
// //             data={messages}
// //             keyExtractor={(m) => m.id}
// //             renderItem={({ item }) => {
// //               const mine = item.role === 'user';
// //               return (
// //                 <View style={[styles.bubbleRow, mine ? { justifyContent: 'flex-end' } : { justifyContent: 'flex-start' }]}>
// //                   <View style={[styles.bubble, mine ? styles.bubbleUser : styles.bubbleBot]}>
// //                     <Text style={styles.bubbleText}>{item.content}</Text>
// //                   </View>
// //                 </View>
// //               );
// //             }}
// //           />

// //           <View style={styles.inputBar}>
// //             <TextInput
// //               style={styles.input}
// //               placeholder={
// //                 lang === 'si'
// //                   ? 'නැවත භාවිත/ප්‍රතිචක්‍රීකරණ ගැන අහන්න...'
// //                   : lang === 'ta'
// //                   ? 'மறுபயன்பாடு/மறுசுழற்சி பற்றி கேளுங்கள்...'
// //                   : 'Ask about reuse or recycling...'
// //               }
// //               placeholderTextColor="#9fb5a4"
// //               value={input}
// //               onChangeText={setInput}
// //               multiline
// //               editable={!sending}
// //             />
// //             <TouchableOpacity
// //               style={[styles.sendBtn, { opacity: sending ? 0.6 : 1 }]}
// //               onPress={() => send()}
// //               disabled={sending}
// //             >
// //               <Text style={styles.sendIcon}>✈️</Text>
// //             </TouchableOpacity>
// //           </View>
// //         </View>
// //       </KeyboardAvoidingView>

// //       {/* Language Modal */}
// //       <Modal visible={showLangModal} transparent animationType="fade" onRequestClose={() => setShowLangModal(false)}>
// //         <View style={styles.modalWrap}>
// //           <View style={styles.modalBox}>
// //             <Text style={styles.modalTitle}>Choose Language</Text>
// //             {[
// //               { code: 'en', label: 'English' },
// //               { code: 'si', label: 'සිංහල' },
// //               { code: 'ta', label: 'தமிழ்' },
// //             ].map(opt => (
// //               <TouchableOpacity
// //                 key={opt.code}
// //                 style={[styles.langBtn, lang === opt.code && { borderColor: GREEN_ACCENT }]}
// //                 onPress={async () => {
// //                   setLang(opt.code);
// //                   await AsyncStorage.setItem('GL_REUSE_LANG', opt.code);
// //                   setShowLangModal(false);
// //                 }}
// //               >
// //                 <Text style={styles.langTxt}>{opt.label}</Text>
// //               </TouchableOpacity>
// //             ))}
// //             <TouchableOpacity style={[styles.langBtn, { marginTop: 6 }]} onPress={() => setShowLangModal(false)}>
// //               <Text style={[styles.langTxt, { opacity: 0.8 }]}>Close</Text>
// //             </TouchableOpacity>
// //           </View>
// //         </View>
// //       </Modal>
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   header: {
// //     paddingBottom: 10, paddingHorizontal: 12,
// //     flexDirection: 'row', alignItems: 'center',
// //   },
// //   headerBtn: {
// //     width: 40, height: 40, borderRadius: 20,
// //     alignItems: 'center', justifyContent: 'center',
// //     backgroundColor: 'rgba(255,255,255,0.08)',
// //   },
// //   headerBtnTxt: { color: '#fff', fontSize: 18, fontWeight: '900' },
// //   headerTitle: {
// //     flex: 1, textAlign: 'center',
// //     color: '#e6f3d6', fontSize: 20, fontWeight: '800',
// //     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
// //   },

// //   panel: {
// //     flex: 1,
// //     marginHorizontal: 14, marginBottom: 14,
// //     borderRadius: 22,
// //     backgroundColor: GREEN_CARD,
// //     shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 14, shadowOffset: { width: 0, height: 10 },
// //   },

// //   capabilitiesBox: {
// //     marginTop: 14, marginHorizontal: 14, marginBottom: 6,
// //     padding: 14, borderRadius: 18, backgroundColor: '#1E2500',
// //     borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
// //   },
// //   botBadge: {
// //     alignSelf: 'center', width: 54, height: 54, borderRadius: 27,
// //     backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
// //   },
// //   capTitle: { color: '#a7d34d', fontWeight: '900', textAlign: 'center', fontSize: 18 },
// //   capSub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 12 },
// //   capBtn: { backgroundColor: '#e7ece8', borderRadius: 14, paddingVertical: 12, paddingHorizontal: 12, marginTop: 8 },
// //   capBtnTitle: { color: '#1f2a24', fontWeight: '800', textAlign: 'center' },

// //   bubbleRow: { width, paddingHorizontal: 12, marginVertical: 4, flexDirection: 'row' },
// //   bubble: { maxWidth: width * 0.78, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10 },
// //   bubbleUser: { backgroundColor: '#809C13', alignSelf: 'flex-end' },
// //   bubbleBot: { backgroundColor: '#14371f', alignSelf: 'flex-start' },
// //   bubbleText: { color: '#e2f2e8' },

// //   inputBar: {
// //     position: 'absolute', left: 12, right: 12, bottom: 12,
// //     flexDirection: 'row', alignItems: 'flex-end', gap: 8,
// //   },
// //   input: {
// //     flex: 1, minHeight: 44, maxHeight: 110,
// //     paddingHorizontal: 14, paddingVertical: 12,
// //     borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2f2e8',
// //   },
// //   sendBtn: {
// //     width: 48, height: 48, borderRadius: 16, backgroundColor: GREEN_ACCENT,
// //     alignItems: 'center', justifyContent: 'center',
// //     shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 6 },
// //   },
// //   sendIcon: { fontSize: 18, color: '#0e1f10' },

// //   // language modal
// //   modalWrap: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
// //   modalBox: { width: '82%', borderRadius: 16, padding: 16, backgroundColor: '#162011', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
// //   modalTitle: { color: '#cfe6b2', fontWeight: '900', fontSize: 16, marginBottom: 8, textAlign: 'center' },
// //   langBtn: { padding: 12, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', marginTop: 8 },
// //   langTxt: { color: '#e7f2d9', textAlign: 'center', fontWeight: '700' },
// // });

// // components/screens/ReuseChatScreen.js
// import React, { useEffect, useMemo, useRef, useState } from 'react';
// import {
//   View, Text, StyleSheet, TouchableOpacity, TextInput, FlatList,
//   KeyboardAvoidingView, Platform, StatusBar, Dimensions, Alert,
//   ImageBackground, Modal
// } from 'react-native';
// import { useNavigation, useRoute } from '@react-navigation/native';
// import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// import { reuseAIService, getQuickSuggestions } from '../../services/reuseAIService';

// const { width } = Dimensions.get('window');
// const GREEN_CARD = '#1E2500';
// const GREEN_ACCENT = '#809C13';

// export default function ReuseChatScreen() {
//   const navigation = useNavigation();
//   const { params } = useRoute();
//   const insets = useSafeAreaInsets();

//   const items = params?.items || [];
//   const city = params?.city || '';
//   const district = params?.district || '';
//   const userId = params?.userId || 'local';

//   const [lang, setLang] = useState('en');
//   const [showLangModal, setShowLangModal] = useState(false);

//   useEffect(() => {
//     (async () => {
//       const saved = await AsyncStorage.getItem('GL_REUSE_LANG');
//       if (saved) setLang(saved);
//     })();
//   }, []);

//   const welcome = useMemo(() => {
//     const loc = [city, district].filter(Boolean).join(', ');
//     const itemLine = items.length ? `Items: ${items.join(', ')}.` : '';
//     if (lang === 'si') {
//       return `හෙලෝ! මම GreenLoop Reuse Coach 🤖\n${loc ? `ස්ථානය: ${loc}. ` : ''}${itemLine} නැවත භාවිත/ප්‍රතිචක්‍රීකරණ අදහස් දීමට සුදානම්!`;
//     }
//     if (lang === 'ta') {
//       return `வணக்கம்! நான் GreenLoop Reuse Coach 🤖\n${loc ? `இடம்: ${loc}. ` : ''}${itemLine} மறுபயன்பாடு/மறுசுழற்சி யோசனைகளில் உதவுகிறேன்!`;
//     }
//     return `Hi! I’m your GreenLoop Reuse Coach 🤖\n${loc ? `Location: ${loc}. ` : ''}${itemLine} Ask for reuse ideas or recycling tips!`;
//   }, [items, city, district, lang]);

//   const [messages, setMessages] = useState([{ id: 'm1', role: 'assistant', content: welcome }]);
//   const [input, setInput] = useState('');
//   const [sending, setSending] = useState(false);
//   const listRef = useRef(null);

//   // Scroll when new message appears
//   useEffect(() => {
//     const t = setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
//     return () => clearTimeout(t);
//   }, [messages.length]);

//   const push = (role, content) =>
//     setMessages(prev => [...prev, { id: `${Date.now()}_${Math.random()}`, role, content }]);

//   const send = async (text) => {
//     const q = (text ?? input).trim();
//     if (!q || sending) return;

//     push('user', q);
//     setInput('');

//     const typingId = `${Date.now()}_typing`;
//     setMessages(prev => [...prev, { id: typingId, role: 'assistant', content: '🤖 …' }]);

//     try {
//       setSending(true);
//       const reply = await reuseAIService.generateResponse({
//         text: q, lang, userId, items, city, district
//       });
//       setMessages(prev => prev.map(m => (m.id === typingId ? { ...m, content: reply } : m)));
//     } catch (e) {
//       setMessages(prev => prev.filter(m => m.id !== typingId));
//       Alert.alert('Error', e?.message || 'Could not generate a reply.');
//     } finally {
//       setSending(false);
//     }
//   };

//   const suggestions = getQuickSuggestions(lang);

//   const Header = () => (
//     <View style={[styles.header, { paddingTop: insets.top + 2, backgroundColor: '#809C13' }]}>
//       <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
//         <Text style={styles.headerBtnTxt}>‹</Text>
//       </TouchableOpacity>
//       <Text style={styles.headerTitle}>Reuse Coach</Text>
//       <TouchableOpacity style={styles.headerBtn} onPress={() => setShowLangModal(true)}>
//         <Text style={styles.headerBtnTxt}>🌐</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   return (
//     <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
//       <ImageBackground
//         source={require('../../assets/background_final.png')}
//         style={StyleSheet.absoluteFillObject}
//         resizeMode="cover"
//       />
//       <StatusBar barStyle="light-content" backgroundColor="#809C13" />

//       <Header />

//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
//       >
//         <View style={styles.panel}>
//           <FlatList
//             ref={listRef}
//             contentContainerStyle={{ padding: 12, paddingBottom: 90 }}
//             data={[
//               ...(messages.length <= 2
//                 ? [
//                     {
//                       id: 'default_box',
//                       role: 'assistant',
//                       content: '__CAPABILITIES__',
//                     },
//                   ]
//                 : []),
//               ...messages,
//             ]}
//             keyExtractor={(m) => m.id}
//             renderItem={({ item }) => {
//               if (item.content === '__CAPABILITIES__') {
//                 return (
//                   <View style={styles.capabilitiesBox}>
//                     <View style={styles.botBadge}><Text style={{ fontSize: 26 }}>🤖</Text></View>
//                     <Text style={styles.capTitle}>GreenLoop • Reuse & Recycling</Text>
//                     <Text style={styles.capSub}>
//                       Get creative reuse ideas, safe recycling guidance, and tips to earn points.
//                     </Text>

//                     {suggestions.map((s, idx) => (
//                       <TouchableOpacity key={idx} style={styles.capBtn} onPress={() => send(s)}>
//                         <Text style={styles.capBtnTitle}>{s}</Text>
//                       </TouchableOpacity>
//                     ))}
//                   </View>
//                 );
//               }

//               const mine = item.role === 'user';
//               return (
//                 <View
//                   style={[
//                     styles.bubbleRow,
//                     mine ? { justifyContent: 'flex-end' } : { justifyContent: 'flex-start' },
//                   ]}
//                 >
//                   <View style={[styles.bubble, mine ? styles.bubbleUser : styles.bubbleBot]}>
//                     <Text style={styles.bubbleText}>{item.content}</Text>
//                   </View>
//                 </View>
//               );
//             }}
//             onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
//             onLayout={() => listRef.current?.scrollToEnd({ animated: true })}
//           />

//           <View style={[styles.inputBar, { paddingBottom: insets.bottom + 6 }]}>
//             <TextInput
//               style={styles.input}
//               placeholder={
//                 lang === 'si'
//                   ? 'නැවත භාවිත/ප්‍රතිචක්‍රීකරණ ගැන අහන්න...'
//                   : lang === 'ta'
//                   ? 'மறுபயன்பாடு/மறுசுழற்சி பற்றி கேளுங்கள்...'
//                   : 'Ask about reuse or recycling...'
//               }
//               placeholderTextColor="#9fb5a4"
//               value={input}
//               onChangeText={setInput}
//               multiline
//               onFocus={() =>
//                 setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 120)
//               }
//               editable={!sending}
//             />
//             <TouchableOpacity
//               style={[styles.sendBtn, { opacity: sending ? 0.6 : 1 }]}
//               onPress={() => send()}
//               disabled={sending}
//             >
//               <Text style={styles.sendIcon}>✈️</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </KeyboardAvoidingView>

//       {/* Language Modal */}
//       <Modal visible={showLangModal} transparent animationType="fade" onRequestClose={() => setShowLangModal(false)}>
//         <View style={styles.modalWrap}>
//           <View style={styles.modalBox}>
//             <Text style={styles.modalTitle}>Choose Language</Text>
//             {[{ code: 'en', label: 'English' }, { code: 'si', label: 'සිංහල' }, { code: 'ta', label: 'தமிழ்' }].map(opt => (
//               <TouchableOpacity
//                 key={opt.code}
//                 style={[styles.langBtn, lang === opt.code && { borderColor: GREEN_ACCENT }]}
//                 onPress={async () => {
//                   setLang(opt.code);
//                   await AsyncStorage.setItem('GL_REUSE_LANG', opt.code);
//                   setShowLangModal(false);
//                 }}
//               >
//                 <Text style={styles.langTxt}>{opt.label}</Text>
//               </TouchableOpacity>
//             ))}
//             <TouchableOpacity style={[styles.langBtn, { marginTop: 6 }]} onPress={() => setShowLangModal(false)}>
//               <Text style={[styles.langTxt, { opacity: 0.8 }]}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   header: {
//     paddingBottom: 10, paddingHorizontal: 12,
//     flexDirection: 'row', alignItems: 'center',
//   },
//   headerBtn: {
//     width: 40, height: 40, borderRadius: 20,
//     alignItems: 'center', justifyContent: 'center',
//     backgroundColor: 'rgba(255,255,255,0.08)',
//   },
//   headerBtnTxt: { color: '#fff', fontSize: 18, fontWeight: '900' },
//   headerTitle: {
//     flex: 1, textAlign: 'center',
//     color: '#e6f3d6', fontSize: 20, fontWeight: '800',
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },

//   panel: {
//     flex: 1,
//     marginHorizontal: 14, marginBottom: 0,
//     borderRadius: 22,
//     backgroundColor: GREEN_CARD,
//   },

//   // Default capability box
//   capabilitiesBox: {
//     marginTop: 14, marginHorizontal: 14, marginBottom: 6,
//     padding: 14, borderRadius: 18, backgroundColor: '#1E2500',
//     borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
//   },
//   botBadge: {
//     alignSelf: 'center', width: 54, height: 54, borderRadius: 27,
//     backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
//   },
//   capTitle: { color: '#a7d34d', fontWeight: '900', textAlign: 'center', fontSize: 18 },
//   capSub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 12 },
//   capBtn: { backgroundColor: '#e7ece8', borderRadius: 14, paddingVertical: 12, paddingHorizontal: 12, marginTop: 8 },
//   capBtnTitle: { color: '#1f2a24', fontWeight: '800', textAlign: 'center' },

//   bubbleRow: { width, paddingHorizontal: 12, marginVertical: 4, flexDirection: 'row' },
//   bubble: { maxWidth: width * 0.78, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10 },
//   bubbleUser: { backgroundColor: '#809C13', alignSelf: 'flex-end' },
//   bubbleBot: { backgroundColor: '#14371f', alignSelf: 'flex-start' },
//   bubbleText: { color: '#e2f2e8' },

//   inputBar: {
//     flexDirection: 'row',
//     alignItems: 'flex-end',
//     backgroundColor: GREEN_CARD,
//     paddingHorizontal: 10,
//     paddingVertical: 10,
//     borderTopWidth: 1,
//     borderTopColor: 'rgba(255,255,255,0.08)',
//   },
//   input: {
//     flex: 1, minHeight: 44, maxHeight: 110,
//     paddingHorizontal: 14, paddingVertical: 12,
//     borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2f2e8',
//   },
//   sendBtn: {
//     width: 48, height: 48, borderRadius: 16, backgroundColor: GREEN_ACCENT,
//     alignItems: 'center', justifyContent: 'center', marginLeft: 8,
//   },
//   sendIcon: { fontSize: 18, color: '#0e1f10' },

//   // Language modal
//   modalWrap: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
//   modalBox: { width: '82%', borderRadius: 16, padding: 16, backgroundColor: '#162011', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
//   modalTitle: { color: '#cfe6b2', fontWeight: '900', fontSize: 16, marginBottom: 8, textAlign: 'center' },
//   langBtn: { padding: 12, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', marginTop: 8 },
//   langTxt: { color: '#e7f2d9', textAlign: 'center', fontWeight: '700' },
// });

// components/screens/ReuseChatScreen.js
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput, FlatList,
  KeyboardAvoidingView, Platform, StatusBar, Dimensions, Alert,
  ImageBackground, Modal
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { reuseAIService, getQuickSuggestions } from '../../services/reuseAIService';

const { width } = Dimensions.get('window');
const GREEN_CARD = '#1E2500';
const GREEN_ACCENT = '#809C13';

export default function ReuseChatScreen() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const insets = useSafeAreaInsets();

  const items = params?.items || [];
  const city = params?.city || '';
  const district = params?.district || '';
  const userId = params?.userId || 'local';

  const [lang, setLang] = useState('en');
  const [showLangModal, setShowLangModal] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem('GL_REUSE_LANG');
      if (saved) setLang(saved);
    })();
  }, []);

  const welcome = useMemo(() => {
    const loc = [city, district].filter(Boolean).join(', ');
    const itemLine = items.length ? `Items: ${items.join(', ')}.` : '';
    if (lang === 'si') {
      return `හෙලෝ! මම GreenLoop Reuse Coach 🤖\n${loc ? `ස්ථානය: ${loc}. ` : ''}${itemLine} නැවත භාවිත/ප්‍රතිචක්‍රීකරණ අදහස් දීමට සුදානම්!`;
    }
    if (lang === 'ta') {
      return `வணக்கம்! நான் GreenLoop Reuse Coach 🤖\n${loc ? `இடம்: ${loc}. ` : ''}${itemLine} மறுபயன்பாடு/மறுசுழற்சி யோசனைகளில் உதவுகிறேன்!`;
    }
    return `Hi! I’m your GreenLoop Reuse Coach 🤖\n${loc ? `Location: ${loc}. ` : ''}${itemLine} Ask for reuse ideas or recycling tips!`;
  }, [items, city, district, lang]);

  const [messages, setMessages] = useState([{ id: 'm1', role: 'assistant', content: welcome }]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    return () => clearTimeout(t);
  }, [messages.length]);

  const push = (role, content) =>
    setMessages(prev => [...prev, { id: `${Date.now()}_${Math.random()}`, role, content }]);

  const send = async (text) => {
    const q = (text ?? input).trim();
    if (!q || sending) return;

    push('user', q);
    setInput('');

    const typingId = `${Date.now()}_typing`;
    setMessages(prev => [...prev, { id: typingId, role: 'assistant', content: '🤖 …' }]);

    try {
      setSending(true);
      const reply = await reuseAIService.generateResponse({
        text: q, lang, userId, items, city, district
      });
      setMessages(prev => prev.map(m => (m.id === typingId ? { ...m, content: reply } : m)));
    } catch (e) {
      setMessages(prev => prev.filter(m => m.id !== typingId));
      Alert.alert('Error', e?.message || 'Could not generate a reply.');
    } finally {
      setSending(false);
    }
  };

  const suggestions = getQuickSuggestions(lang);

  const Header = () => (
    <View style={[styles.header, { paddingTop: insets.top + 2, backgroundColor: '#809C13' }]}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
        <Text style={styles.headerBtnTxt}>‹</Text>
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Reuse Coach</Text>
      <TouchableOpacity style={styles.headerBtn} onPress={() => setShowLangModal(true)}>
        <Text style={styles.headerBtnTxt}>🌐</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <ImageBackground
        source={require('../../assets/background_final.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />
      <StatusBar barStyle="light-content" backgroundColor="#809C13" />

      <Header />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={styles.panel}>
          <FlatList
            ref={listRef}
            contentContainerStyle={{ padding: 12,paddingHorizontal: 14, paddingBottom: 90 }}
            data={[
              ...(messages.length <= 2
                ? [
                    {
                      id: 'default_box',
                      role: 'assistant',
                      content: '__CAPABILITIES__',
                    },
                  ]
                : []),
              ...messages,
            ]}
            keyExtractor={(m) => m.id}
            renderItem={({ item }) => {
              if (item.content === '__CAPABILITIES__') {
                return (
                  <View style={styles.capabilitiesBox}>
                    <View style={styles.botBadge}><Text style={{ fontSize: 26 }}>🤖</Text></View>
                    <Text style={styles.capTitle}>GreenLoop • Reuse & Recycling</Text>
                    <Text style={styles.capSub}>
                      Get creative reuse ideas, safe recycling guidance, and tips to earn points.
                    </Text>

                    {suggestions.map((s, idx) => (
                      <TouchableOpacity key={idx} style={styles.capBtn} onPress={() => send(s)}>
                        <Text style={styles.capBtnTitle}>{s}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                );
              }

              const mine = item.role === 'user';
              return (
                <View
                  style={[
                    styles.bubbleRow,
                    mine ? { justifyContent: 'flex-end' } : { justifyContent: 'flex-start' },
                  ]}
                >
                  <View style={[styles.bubble, mine ? styles.bubbleUser : styles.bubbleBot]}>
                    <Text style={styles.bubbleText}>{item.content}</Text>
                  </View>
                </View>
              );
            }}
            onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
            onLayout={() => listRef.current?.scrollToEnd({ animated: true })}
          />

          <View style={[styles.inputBar, { paddingBottom: insets.bottom + 6 }]}>
            <TextInput
              style={styles.input}
              placeholder={
                lang === 'si'
                  ? 'නැවත භාවිත/ප්‍රතිචක්‍රීකරණ ගැන අහන්න...'
                  : lang === 'ta'
                  ? 'மறுபயன்பாடு/மறுசுழற்சி பற்றி கேளுங்கள்...'
                  : 'Ask about reuse or recycling...'
              }
              placeholderTextColor="#9fb5a4"
              value={input}
              onChangeText={setInput}
              multiline
              onFocus={() =>
                setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 120)
              }
              editable={!sending}
            />
            <TouchableOpacity
              style={[styles.sendBtn, { opacity: sending ? 0.6 : 1 }]}
              onPress={() => send()}
              disabled={sending}
            >
              <Text style={styles.sendIcon}>✈️</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>

      <Modal visible={showLangModal} transparent animationType="fade" onRequestClose={() => setShowLangModal(false)}>
        <View style={styles.modalWrap}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Choose Language</Text>
            {[{ code: 'en', label: 'English' }, { code: 'si', label: 'සිංහල' }, { code: 'ta', label: 'தமிழ்' }].map(opt => (
              <TouchableOpacity
                key={opt.code}
                style={[styles.langBtn, lang === opt.code && { borderColor: GREEN_ACCENT }]}
                onPress={async () => {
                  setLang(opt.code);
                  await AsyncStorage.setItem('GL_REUSE_LANG', opt.code);
                  setShowLangModal(false);
                }}
              >
                <Text style={styles.langTxt}>{opt.label}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={[styles.langBtn, { marginTop: 6 }]} onPress={() => setShowLangModal(false)}>
              <Text style={[styles.langTxt, { opacity: 0.8 }]}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingBottom: 10, paddingHorizontal: 12,
    flexDirection: 'row', alignItems: 'center',
  },
  headerBtn: {
    width: 40, height: 40, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  headerBtnTxt: { color: '#fff', fontSize: 18, fontWeight: '900' },
  headerTitle: {
    flex: 1, textAlign: 'center',
    color: '#e6f3d6', fontSize: 20, fontWeight: '800',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },

  panel: {
    flex: 1,
    marginHorizontal: 14, marginBottom: 0,
    borderRadius: 22,
    backgroundColor: GREEN_CARD,
    overflow: 'hidden',               
  },

  capabilitiesBox: {
    marginTop: 14, marginHorizontal: 14, marginBottom: 6,
    padding: 14, borderRadius: 18, backgroundColor: '#1E2500',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
  },
  botBadge: {
    alignSelf: 'center', width: 54, height: 54, borderRadius: 27,
    backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  capTitle: { color: '#a7d34d', fontWeight: '900', textAlign: 'center', fontSize: 18 },
  capSub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 12 },
  capBtn: { backgroundColor: '#e7ece8', borderRadius: 14, paddingVertical: 12, paddingHorizontal: 12, marginTop: 8 },
  capBtnTitle: { color: '#1f2a24', fontWeight: '800', textAlign: 'center' },

  // 🟩 FIXED BUBBLE STYLES
  bubbleRow: { width: '100%', paddingHorizontal: 14, marginVertical: 4, flexDirection: 'row' },
  bubble: {
    maxWidth: width * 0.68, // reduced from 0.78 to avoid cutoff
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  bubbleUser: { backgroundColor: '#809C13', alignSelf: 'flex-end', },
  bubbleBot: { backgroundColor: '#14371f', alignSelf: 'flex-start', },
  bubbleText: { color: '#e2f2e8' },

  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: GREEN_CARD,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    alignSelf: 'stretch',
  },
  input: {
    flex: 1, minHeight: 44, maxHeight: 110,
    paddingHorizontal: 14, paddingVertical: 12,
    borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2f2e8',              
    width: '100%',
    marginHorizontal: 14
  },
  sendBtn: {
    width: 48, height: 48, borderRadius: 16, backgroundColor: GREEN_ACCENT,
    alignItems: 'center', justifyContent: 'center', marginLeft: 8,flexShrink: 0,
  },
  sendIcon: { fontSize: 18, color: '#0e1f10' },

  modalWrap: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
  modalBox: { width: '82%', borderRadius: 16, padding: 16, backgroundColor: '#162011', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  modalTitle: { color: '#cfe6b2', fontWeight: '900', fontSize: 16, marginBottom: 8, textAlign: 'center' },
  langBtn: { padding: 12, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', marginTop: 8 },
  langTxt: { color: '#e7f2d9', textAlign: 'center', fontWeight: '700' },
  
});
