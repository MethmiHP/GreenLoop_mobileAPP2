// // // components/screens/ChatbotScreen.js
// // import React, { useEffect, useMemo, useRef, useState } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   TouchableOpacity,
// //   TextInput,
// //   FlatList,
// //   KeyboardAvoidingView,
// //   Platform,
// //   StatusBar,
// //   Dimensions,
// // } from 'react-native';
// // import { useNavigation, useRoute } from '@react-navigation/native';

// // const { width } = Dimensions.get('window');

// // const GREEN_BG = '#10270a';
// // const GREEN_CARD = '#172f10';
// // const GREEN_SOFT = '#0f2010';
// // const GREEN_ACCENT = '#87a60d';

// // export default function ChatbotScreen() {
// //   const navigation = useNavigation();
// //   const { params } = useRoute();

// //   // context passed from summary screen (optional)
// //   const items = params?.items || [];                // e.g. ['metal','plastic']
// //   const city = params?.city || '';
// //   const district = params?.district || '';

// //   const welcome = useMemo(() => {
// //     const loc = [city, district].filter(Boolean).join(', ');
// //     const itemLine = items.length ? `I see ${items.join(', ')} in your form.` : '';
// //     return `Hi! I’m your GreenLoop Reuse Coach.\n${loc ? `Location: ${loc}. ` : ''}${itemLine} Ask anything or tap a button below.`;
// //   }, [items, city, district]);

// //   const [messages, setMessages] = useState([
// //     { id: 'm1', role: 'assistant', content: welcome },
// //   ]);
// //   const [input, setInput] = useState('');
// //   const listRef = useRef(null);

// //   // auto-scroll to latest
// //   useEffect(() => {
// //     const t = setTimeout(() => {
// //       if (listRef.current) listRef.current.scrollToEnd({ animated: true });
// //     }, 50);
// //     return () => clearTimeout(t);
// //   }, [messages.length]);

// //   const pushMessage = (role, content) => {
// //     setMessages((prev) => [
// //       ...prev,
// //       { id: `${Date.now()}_${Math.random()}`, role, content },
// //     ]);
// //   };

// //   const handleSend = async (textParam) => {
// //     const text = (textParam ?? input).trim();
// //     if (!text) return;

// //     // show user message immediately
// //     pushMessage('user', text);
// //     setInput('');

// //     // show a temporary "typing…" bubble
// //     const typingId = `${Date.now()}_typing`;
// //     setMessages((prev) => [...prev, { id: typingId, role: 'assistant', content: '…' }]);

// //     // TODO: replace this block with a real call later:
// //     // import { sendMessage } from '../../services/chat';
// //     // const { text: reply } = await sendMessage({ chatId, text, items, city, district });
// //     const canned =
// //       items.length
// //         ? `Here are quick reuse ideas for ${items.slice(0, 3).join(', ')}:\n• rinse & sort for crafting\n• upcycle into planters or organizers\n• donate usable pieces to local schools/community\nAsk for detailed steps on any item!`
// //         : `Got it! Ask about reuse ideas for plastic, metal, paper, e-waste, clothes, or more.`;
// //     const reply = canned;

// //     // replace typing bubble with real reply
// //     setMessages((prev) =>
// //       prev.map((m) => (m.id === typingId ? { ...m, content: reply } : m))
// //     );
// //   };

// //   const quickAskAnything = () => {
// //     setInput('What can you help me with about recycling and reuse?');
// //     // or auto-send:
// //     // handleSend('What can you help me with about recycling and reuse?');
// //   };

// //   const quickIdeasForMyItems = () => {
// //     const prompt =
// //       items.length
// //         ? `Suggest 5 creative ways to reuse: ${items.join(', ')}`
// //         : 'Suggest 5 creative, low-cost reuse ideas for common household waste';
// //     handleSend(prompt);
// //   };

// //   const renderItem = ({ item }) => {
// //     const mine = item.role === 'user';
// //     return (
// //       <View style={[styles.bubbleRow, mine ? { justifyContent: 'flex-end' } : { justifyContent: 'flex-start' }]}>
// //         <View style={[styles.bubble, mine ? styles.bubbleUser : styles.bubbleBot]}>
// //           <Text style={styles.bubbleText}>{item.content}</Text>
// //         </View>
// //       </View>
// //     );
// //   };

// //   return (
// //     <View style={styles.root}>
// //       <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

// //       {/* Header */}
// //       <View style={styles.header}>
// //         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
// //           <Text style={styles.headerBtnTxt}>‹</Text>
// //         </TouchableOpacity>
// //         <Text style={styles.headerTitle}>Chatty AI</Text>
// //         <View style={{ width: 40 }} />
// //       </View>

// //       {/* Card panel */}
// //       <KeyboardAvoidingView
// //         style={{ flex: 1 }}
// //         behavior={Platform.select({ ios: 'padding', android: undefined })}
// //         keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
// //       >
// //         <View style={styles.panel}>
// //           {/* capabilities area (shows only before you start chatting much) */}
// //           {messages.length <= 2 && (
// //             <View style={styles.capabilitiesBox}>
// //               <View style={styles.botBadge}><Text style={{ fontSize: 26 }}>🤖</Text></View>
// //               <Text style={styles.capTitle}>Capabilities ..</Text>
// //               <Text style={styles.capSub}>These are just few things that I can do ..</Text>

// //               <TouchableOpacity style={styles.capBtn} onPress={quickAskAnything}>
// //                 <Text style={styles.capBtnTitle}>Answer all your questions</Text>
// //                 <Text style={styles.capBtnSub}>Ask me anything you like to know</Text>
// //               </TouchableOpacity>

// //               <TouchableOpacity style={styles.capBtn} onPress={quickIdeasForMyItems}>
// //                 <Text style={styles.capBtnTitle}>Generate creative reuse ideas</Text>
// //                 <Text style={styles.capBtnSub}>based on category</Text>
// //               </TouchableOpacity>
// //             </View>
// //           )}

// //           {/* messages list */}
// //           <FlatList
// //             ref={listRef}
// //             contentContainerStyle={{ padding: 12, paddingBottom: 88 }}
// //             data={messages}
// //             keyExtractor={(m) => m.id}
// //             renderItem={renderItem}
// //           />

// //           {/* input row */}
// //           <View style={styles.inputBar}>
// //             <TextInput
// //               style={styles.input}
// //               placeholder="Ask me anything"
// //               placeholderTextColor="#9fb5a4"
// //               value={input}
// //               onChangeText={setInput}
// //               multiline
// //             />
// //             <TouchableOpacity style={styles.sendBtn} onPress={() => handleSend()}>
// //               <Text style={styles.sendIcon}>✈️</Text>
// //             </TouchableOpacity>
// //           </View>
// //         </View>
// //       </KeyboardAvoidingView>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   root: { flex: 1, backgroundColor: GREEN_BG },

// //   header: {
// //     paddingTop: 12, paddingBottom: 10, paddingHorizontal: 12,
// //     flexDirection: 'row', alignItems: 'center',
// //   },
// //   headerBtn: {
// //     width: 40, height: 40, borderRadius: 20,
// //     alignItems: 'center', justifyContent: 'center',
// //     backgroundColor: 'rgba(255,255,255,0.08)',
// //   },
// //   headerBtnTxt: { color: '#fff', fontSize: 20, fontWeight: '900' },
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
// //     padding: 14, borderRadius: 18, backgroundColor: GREEN_SOFT,
// //     borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
// //   },
// //   botBadge: {
// //     alignSelf: 'center', width: 54, height: 54, borderRadius: 27,
// //     backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
// //   },
// //   capTitle: { color: '#a7d34d', fontWeight: '900', textAlign: 'center', fontSize: 18 },
// //   capSub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 12 },

// //   capBtn: {
// //     backgroundColor: '#e7ece8', borderRadius: 14, paddingVertical: 14, paddingHorizontal: 14,
// //     marginTop: 10,
// //   },
// //   capBtnTitle: { color: '#1f2a24', fontWeight: '800', textAlign: 'center' },
// //   capBtnSub: { color: '#4b5a52', textAlign: 'center', marginTop: 2 },

// //   bubbleRow: { width, paddingHorizontal: 12, marginVertical: 4, flexDirection: 'row' },
// //   bubble: {
// //     maxWidth: width * 0.78,
// //     borderRadius: 14,
// //     paddingHorizontal: 12,
// //     paddingVertical: 10,
// //   },
// //   bubbleUser: { backgroundColor: '#1b4d32', alignSelf: 'flex-end' },
// //   bubbleBot: { backgroundColor: '#14371f', alignSelf: 'flex-start' },
// //   bubbleText: { color: '#e2f2e8' },

// //   inputBar: {
// //     position: 'absolute', left: 12, right: 12, bottom: 12,
// //     flexDirection: 'row', alignItems: 'flex-end', gap: 8,
// //     backgroundColor: 'transparent',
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
// // });

// // components/screens/ChatbotScreen.js
// import React, { useEffect, useMemo, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   FlatList,
//   KeyboardAvoidingView,
//   Platform,
//   StatusBar,
//   Dimensions,
//   Alert,                // <-- added
// } from 'react-native';
// import { useNavigation, useRoute } from '@react-navigation/native';
// import { sendMessage } from '../../services/chat';  // <-- use the client-only fallback

// const { width } = Dimensions.get('window');

// const GREEN_BG = '#10270a';
// const GREEN_CARD = '#172f10';
// const GREEN_SOFT = '#0f2010';
// const GREEN_ACCENT = '#87a60d';

// export default function ChatbotScreen() {
//   const navigation = useNavigation();
//   const { params } = useRoute();

//   // context passed from summary screen (optional)
//   const items = params?.items || [];                // e.g. ['metal','plastic']
//   const city = params?.city || '';
//   const district = params?.district || '';

//   const welcome = useMemo(() => {
//     const loc = [city, district].filter(Boolean).join(', ');
//     const itemLine = items.length ? `I see ${items.join(', ')} in your form.` : '';
//     return `Hi! I’m your GreenLoop Reuse Coach.\n${loc ? `Location: ${loc}. ` : ''}${itemLine} Ask anything or tap a button below.`;
//   }, [items, city, district]);

//   const [messages, setMessages] = useState([
//     { id: 'm1', role: 'assistant', content: welcome },
//   ]);
//   const [input, setInput] = useState('');
//   const [sending, setSending] = useState(false);    // <-- added
//   const listRef = useRef(null);

//   // auto-scroll to latest
//   useEffect(() => {
//     const t = setTimeout(() => {
//       if (listRef.current) listRef.current.scrollToEnd({ animated: true });
//     }, 50);
//     return () => clearTimeout(t);
//   }, [messages.length]);

//   const pushMessage = (role, content) => {
//     setMessages((prev) => [
//       ...prev,
//       { id: `${Date.now()}_${Math.random()}`, role, content },
//     ]);
//   };

//   const handleSend = async (textParam) => {
//     const text = (textParam ?? input).trim();
//     if (!text || sending) return;

//     // show user message immediately
//     pushMessage('user', text);
//     setInput('');

//     // show a temporary "typing…" bubble
//     const typingId = `${Date.now()}_typing`;
//     setMessages((prev) => [...prev, { id: typingId, role: 'assistant', content: '…' }]);

//     try {
//       setSending(true);
//       // Call your local client-only service (safe to run without backend)
//       const reply = await sendMessage({ text, items, city, district });

//       // replace typing bubble with real reply
//       setMessages((prev) =>
//         prev.map((m) => (m.id === typingId ? { ...m, content: reply } : m))
//       );
//     } catch (e) {
//       // On error, remove the typing bubble and show a toast
//       setMessages((prev) => prev.filter((m) => m.id !== typingId));
//       Alert.alert('Error', e?.message || 'Failed to get suggestions.');
//     } finally {
//       setSending(false);
//     }
//   };

//   const quickAskAnything = () => {
//     handleSend('What can you help me with about recycling and reuse?');
//   };

//   const quickIdeasForMyItems = () => {
//     const prompt =
//       items.length
//         ? `Suggest 5 creative ways to reuse: ${items.join(', ')}`
//         : 'Suggest 5 creative, low-cost reuse ideas for common household waste';
//     handleSend(prompt);
//   };

//   const renderItem = ({ item }) => {
//     const mine = item.role === 'user';
//     return (
//       <View style={[styles.bubbleRow, mine ? { justifyContent: 'flex-end' } : { justifyContent: 'flex-start' }]}>
//         <View style={[styles.bubble, mine ? styles.bubbleUser : styles.bubbleBot]}>
//           <Text style={styles.bubbleText}>{item.content}</Text>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <View style={styles.root}>
//       <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
//           <Text style={styles.headerBtnTxt}>‹</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Chatty AI</Text>
//         <View style={{ width: 40 }} />
//       </View>

//       {/* Card panel */}
//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.select({ ios: 'padding', android: undefined })}
//         keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
//       >
//         <View style={styles.panel}>
//           {/* capabilities area (shows only before you start chatting much) */}
//           {messages.length <= 2 && (
//             <View style={styles.capabilitiesBox}>
//               <View style={styles.botBadge}><Text style={{ fontSize: 26 }}>🤖</Text></View>
//               <Text style={styles.capTitle}>Capabilities ..</Text>
//               <Text style={styles.capSub}>These are just few things that I can do ..</Text>

//               <TouchableOpacity style={styles.capBtn} onPress={quickAskAnything}>
//                 <Text style={styles.capBtnTitle}>Answer all your questions</Text>
//                 <Text style={styles.capBtnSub}>Ask me anything you like to know</Text>
//               </TouchableOpacity>

//               <TouchableOpacity style={styles.capBtn} onPress={quickIdeasForMyItems}>
//                 <Text style={styles.capBtnTitle}>Generate creative reuse ideas</Text>
//                 <Text style={styles.capBtnSub}>based on category</Text>
//               </TouchableOpacity>
//             </View>
//           )}

//           {/* messages list */}
//           <FlatList
//             ref={listRef}
//             contentContainerStyle={{ padding: 12, paddingBottom: 88 }}
//             data={messages}
//             keyExtractor={(m) => m.id}
//             renderItem={renderItem}
//           />

//           {/* input row */}
//           <View style={styles.inputBar}>
//             <TextInput
//               style={styles.input}
//               placeholder="Ask me anything"
//               placeholderTextColor="#9fb5a4"
//               value={input}
//               onChangeText={setInput}
//               multiline
//               editable={!sending}
//             />
//             <TouchableOpacity
//               style={[styles.sendBtn, { opacity: sending ? 0.6 : 1 }]}
//               onPress={() => handleSend()}
//               disabled={sending}
//             >
//               <Text style={styles.sendIcon}>✈️</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </KeyboardAvoidingView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   root: { flex: 1, backgroundColor: GREEN_BG },

//   header: {
//     paddingTop: 12, paddingBottom: 10, paddingHorizontal: 12,
//     flexDirection: 'row', alignItems: 'center',
//   },
//   headerBtn: {
//     width: 40, height: 40, borderRadius: 20,
//     alignItems: 'center', justifyContent: 'center',
//     backgroundColor: 'rgba(255,255,255,0.08)',
//   },
//   headerBtnTxt: { color: '#fff', fontSize: 20, fontWeight: '900' },
//   headerTitle: {
//     flex: 1, textAlign: 'center',
//     color: '#e6f3d6', fontSize: 20, fontWeight: '800',
//     fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
//   },

//   panel: {
//     flex: 1,
//     marginHorizontal: 14, marginBottom: 14,
//     borderRadius: 22,
//     backgroundColor: GREEN_CARD,
//     shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 14, shadowOffset: { width: 0, height: 10 },
//   },

//   capabilitiesBox: {
//     marginTop: 14, marginHorizontal: 14, marginBottom: 6,
//     padding: 14, borderRadius: 18, backgroundColor: GREEN_SOFT,
//     borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
//   },
//   botBadge: {
//     alignSelf: 'center', width: 54, height: 54, borderRadius: 27,
//     backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
//   },
//   capTitle: { color: '#a7d34d', fontWeight: '900', textAlign: 'center', fontSize: 18 },
//   capSub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 12 },

//   capBtn: {
//     backgroundColor: '#e7ece8', borderRadius: 14, paddingVertical: 14, paddingHorizontal: 14,
//     marginTop: 10,
//   },
//   capBtnTitle: { color: '#1f2a24', fontWeight: '800', textAlign: 'center' },
//   capBtnSub: { color: '#4b5a52', textAlign: 'center', marginTop: 2 },

//   bubbleRow: { width, paddingHorizontal: 12, marginVertical: 4, flexDirection: 'row' },
//   bubble: {
//     maxWidth: width * 0.78,
//     borderRadius: 14,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//   },
//   bubbleUser: { backgroundColor: '#1b4d32', alignSelf: 'flex-end' },
//   bubbleBot: { backgroundColor: '#14371f', alignSelf: 'flex-start' },
//   bubbleText: { color: '#e2f2e8' },

//   inputBar: {
//     position: 'absolute', left: 12, right: 12, bottom: 12,
//     flexDirection: 'row', alignItems: 'flex-end', gap: 8,
//     backgroundColor: 'transparent',
//   },
//   input: {
//     flex: 1, minHeight: 44, maxHeight: 110,
//     paddingHorizontal: 14, paddingVertical: 12,
//     borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2f2e8',
//   },
//   sendBtn: {
//     width: 48, height: 48, borderRadius: 16, backgroundColor: GREEN_ACCENT,
//     alignItems: 'center', justifyContent: 'center',
//     shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 6 },
//   },
//   sendIcon: { fontSize: 18, color: '#0e1f10' },
// });

// components/screens/ChatbotScreen.js
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Dimensions,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { sendMessage } from '../../services/chat';

const { width } = Dimensions.get('window');

const GREEN_BG = '#10270a';
const GREEN_CARD = '#172f10';
const GREEN_SOFT = '#0f2010';
const GREEN_ACCENT = '#87a60d';

export default function ChatbotScreen() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const insets = useSafeAreaInsets();

  // context from previous screen (optional)
  const items = params?.items || [];
  const city = params?.city || '';
  const district = params?.district || '';

  const welcome = useMemo(() => {
    const loc = [city, district].filter(Boolean).join(', ');
    const itemLine = items.length ? `I see ${items.join(', ')} in your form.` : '';
    return `Hi! I’m your GreenLoop Reuse Coach.\n${loc ? `Location: ${loc}. ` : ''}${itemLine} Ask anything or tap a button below.`;
  }, [items, city, district]);

  const [messages, setMessages] = useState([{ id: 'm1', role: 'assistant', content: welcome }]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const listRef = useRef(null);

  // auto-scroll to latest
  useEffect(() => {
    const t = setTimeout(() => {
      if (listRef.current) listRef.current.scrollToEnd({ animated: true });
    }, 50);
    return () => clearTimeout(t);
  }, [messages.length]);

  const pushMessage = (role, content) => {
    setMessages(prev => [...prev, { id: `${Date.now()}_${Math.random()}`, role, content }]);
  };

  const handleSend = async (textParam) => {
    const text = (textParam ?? input).trim();
    if (!text || sending) return;

    pushMessage('user', text);
    setInput('');

    const typingId = `${Date.now()}_typing`;
    setMessages(prev => [...prev, { id: typingId, role: 'assistant', content: '…' }]);

    try {
      setSending(true);
      const reply = await sendMessage({ text, items, city, district });
      setMessages(prev => prev.map(m => (m.id === typingId ? { ...m, content: reply } : m)));
    } catch (e) {
      setMessages(prev => prev.filter(m => m.id !== typingId));
      Alert.alert('Error', e?.message || 'Failed to get suggestions.');
    } finally {
      setSending(false);
    }
  };

  const quickAskAnything = () => {
    handleSend('What can you help me with about recycling and reuse?');
  };

  const quickIdeasForMyItems = () => {
    const prompt = items.length
      ? `Suggest 5 creative ways to reuse: ${items.join(', ')}`
      : 'Suggest 5 creative, low-cost reuse ideas for common household waste';
    handleSend(prompt);
  };

  const renderItem = ({ item }) => {
    const mine = item.role === 'user';
    return (
      <View style={[styles.bubbleRow, mine ? { justifyContent: 'flex-end' } : { justifyContent: 'flex-start' }]}>
        <View style={[styles.bubble, mine ? styles.bubbleUser : styles.bubbleBot]}>
          <Text style={styles.bubbleText}>{item.content}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeRoot}>
      <StatusBar barStyle="light-content" backgroundColor={GREEN_BG} />

      {/* Header (notch-safe) */}
      <View style={[styles.header, { paddingTop: insets.top + 2 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <Text style={styles.headerBtnTxt}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chatty AI</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Card panel */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top + 64 : 0}
      >
        <View style={styles.panel}>
          {messages.length <= 2 && (
            <View style={styles.capabilitiesBox}>
              <View style={styles.botBadge}><Text style={{ fontSize: 26 }}>🤖</Text></View>
              <Text style={styles.capTitle}>Capabilities ..</Text>
              <Text style={styles.capSub}>These are just few things that I can do ..</Text>

              <TouchableOpacity style={styles.capBtn} onPress={quickAskAnything}>
                <Text style={styles.capBtnTitle}>Answer all your questions</Text>
                <Text style={styles.capBtnSub}>Ask me anything you like to know</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.capBtn} onPress={quickIdeasForMyItems}>
                <Text style={styles.capBtnTitle}>Generate creative reuse ideas</Text>
                <Text style={styles.capBtnSub}>based on category</Text>
              </TouchableOpacity>
            </View>
          )}

          <FlatList
            ref={listRef}
            contentContainerStyle={{ padding: 12, paddingBottom: 88 }}
            data={messages}
            keyExtractor={(m) => m.id}
            renderItem={renderItem}
          />

          <View style={styles.inputBar}>
            <TextInput
              style={styles.input}
              placeholder="Ask me anything"
              placeholderTextColor="#9fb5a4"
              value={input}
              onChangeText={setInput}
              multiline
              editable={!sending}
            />
            <TouchableOpacity
              style={[styles.sendBtn, { opacity: sending ? 0.6 : 1 }]}
              onPress={() => handleSend()}
              disabled={sending}
            >
              <Text style={styles.sendIcon}>✈️</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeRoot: { flex: 1, backgroundColor: GREEN_BG },

  header: {
    paddingBottom: 10, paddingHorizontal: 12,
    flexDirection: 'row', alignItems: 'center',
  },
  headerBtn: {
    width: 40, height: 40, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  headerBtnTxt: { color: '#fff', fontSize: 20, fontWeight: '900' },
  headerTitle: {
    flex: 1, textAlign: 'center',
    color: '#e6f3d6', fontSize: 20, fontWeight: '800',
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },

  panel: {
    flex: 1,
    marginHorizontal: 14, marginBottom: 14,
    borderRadius: 22,
    backgroundColor: GREEN_CARD,
    shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 14, shadowOffset: { width: 0, height: 10 },
  },

  capabilitiesBox: {
    marginTop: 14, marginHorizontal: 14, marginBottom: 6,
    padding: 14, borderRadius: 18, backgroundColor: GREEN_SOFT,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
  },
  botBadge: {
    alignSelf: 'center', width: 54, height: 54, borderRadius: 27,
    backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  capTitle: { color: '#a7d34d', fontWeight: '900', textAlign: 'center', fontSize: 18 },
  capSub: { color: '#cfe6b2', textAlign: 'center', marginTop: 6, marginBottom: 12 },

  capBtn: {
    backgroundColor: '#e7ece8', borderRadius: 14, paddingVertical: 14, paddingHorizontal: 14,
    marginTop: 10,
  },
  capBtnTitle: { color: '#1f2a24', fontWeight: '800', textAlign: 'center' },
  capBtnSub: { color: '#4b5a52', textAlign: 'center', marginTop: 2 },

  bubbleRow: { width, paddingHorizontal: 12, marginVertical: 4, flexDirection: 'row' },
  bubble: {
    maxWidth: width * 0.78,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  bubbleUser: { backgroundColor: '#1b4d32', alignSelf: 'flex-end' },
  bubbleBot: { backgroundColor: '#14371f', alignSelf: 'flex-start' },
  bubbleText: { color: '#e2f2e8' },

  inputBar: {
    position: 'absolute', left: 12, right: 12, bottom: 12,
    flexDirection: 'row', alignItems: 'flex-end', gap: 8,
    backgroundColor: 'transparent',
  },
  input: {
    flex: 1, minHeight: 44, maxHeight: 110,
    paddingHorizontal: 14, paddingVertical: 12,
    borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2f2e8',
  },
  sendBtn: {
    width: 48, height: 48, borderRadius: 16, backgroundColor: GREEN_ACCENT,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 6 },
  },
  sendIcon: { fontSize: 18, color: '#0e1f10' },
});
