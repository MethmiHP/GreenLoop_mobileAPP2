// // components/screens/ForgotPasswordScreen.js
// import React, { useState } from 'react';
// import {
//   View, Text, TextInput, TouchableOpacity,
//   StyleSheet, Alert, ActivityIndicator, StatusBar,
// } from 'react-native';
// import { sendPasswordResetEmail } from 'firebase/auth';
// import { auth } from '../../firebase';

// export default function ForgotPasswordScreen({ navigation }) {
//   const [email, setEmail] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleSend = async () => {
//     if (!email) {
//       Alert.alert('Enter email', 'Please enter your email address.');
//       return;
//     }
//     try {
//       setLoading(true);
//       await sendPasswordResetEmail(auth, email.trim());
//       Alert.alert('Check your inbox', 'Password reset email sent.');
//       navigation.goBack();
//     } catch (e) {
//       Alert.alert('Error', e?.message || 'Could not send reset email.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.root}>
//       <StatusBar barStyle="light-content" backgroundColor="#1E2500" />
//       <View style={styles.card}>
//         <Text style={styles.title}>Reset password</Text>
//         <Text style={styles.subtitle}>Enter your email to receive a reset link</Text>

//         <TextInput
//           style={styles.input}
//           placeholder="Email"
//           value={email}
//           onChangeText={setEmail}
//           keyboardType="email-address"
//           autoCapitalize="none"
//           placeholderTextColor="rgba(255,255,255,0.5)"
//         />

//         <TouchableOpacity style={styles.btn} onPress={handleSend} disabled={loading}>
//           {loading ? <ActivityIndicator color="#0b1d12" /> : <Text style={styles.btnText}>Send reset email</Text>}
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 12 }}>
//           <Text style={styles.link}>Back to Login</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   root: { flex: 1, backgroundColor: '#1E2500', justifyContent: 'center', padding: 16 },
//   card: { padding: 18, borderRadius: 14, backgroundColor: '#1E2500', borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
//   title: { color: '#eaf7de', fontWeight: '900', fontSize: 18, marginBottom: 6 },
//   subtitle: { color: '#9fb5a4', marginBottom: 12 },
//   input: { height: 50, backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 12, paddingHorizontal: 12, color: '#eef7e8', marginTop: 8 },
//   btn: { height: 48, borderRadius: 12, backgroundColor: '#92c21a', alignItems: 'center', justifyContent: 'center', marginTop: 12 },
//   btnText: { color: '#0b1d12', fontWeight: '800' },
//   link: { color: '#d8f0bf', textAlign: 'center', fontWeight: '700' },
// });


// components/screens/ForgotPasswordScreen.js
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator, StatusBar,
  ImageBackground, KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../firebase';

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!email) {
      Alert.alert('Enter email', 'Please enter your email address.');
      return;
    }
    try {
      setLoading(true);
      await sendPasswordResetEmail(auth, email.trim());
      Alert.alert('Check your inbox', 'Password reset email sent.');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e?.message || 'Could not send reset email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/background_final.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.root} keyboardShouldPersistTaps="handled">
          <StatusBar barStyle="light-content" backgroundColor="#1E2500" />

          <View style={styles.card}>
            <Text style={styles.title}>Reset password</Text>
            <Text style={styles.subtitle}>
              Enter your email to receive a reset link
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="rgba(255,255,255,0.5)"
            />

            <TouchableOpacity style={styles.btn} onPress={handleSend} disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#0b1d12" />
              ) : (
                <Text style={styles.btnText}>Send reset email</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 12 }}>
              <Text style={styles.link}>Back to Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  root: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    padding: 18,
    borderRadius: 14,
    backgroundColor: 'rgba(30, 37, 0, 0.85)', // semi-transparent dark overlay
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  title: {
    color: '#eaf7de',
    fontWeight: '900',
    fontSize: 20,
    marginBottom: 6,
  },
  subtitle: {
    color: '#9fb5a4',
    marginBottom: 12,
  },
  input: {
    height: 50,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 12,
    paddingHorizontal: 12,
    color: '#eef7e8',
    marginTop: 8,
  },
  btn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#92c21a',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  btnText: {
    color: '#0b1d12',
    fontWeight: '800',
  },
  link: {
    color: '#d8f0bf',
    textAlign: 'center',
    fontWeight: '700',
  },
});
