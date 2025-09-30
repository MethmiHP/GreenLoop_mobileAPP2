// components/screens/LaunchScreen.js
import React, { useEffect } from 'react';
import { View, Image, StyleSheet, ImageBackground, Dimensions, StatusBar, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');
const DELAY_MS = 5000;

export default function LaunchScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    const t = setTimeout(() => {
      navigation.replace('Onboarding1');
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.bg}
      resizeMode="cover"
      imageStyle={{ opacity: 0.45 }}
    >
      <StatusBar barStyle="light-content" backgroundColor="#1E2500" />
      <View style={styles.container}>
        <View style={styles.logoWrap}>
          <Image source={require('../../assets/Logo1.png')} style={styles.logo} resizeMode="contain" />
        </View>
        <View style={styles.footer}>
          <ActivityIndicator color="#eaf7de" />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, width, height },
  container: { flex: 1, justifyContent: 'space-between', alignItems: 'center', paddingVertical: 60, paddingHorizontal: 20 },
  logoWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 100 },
  logo: { width: 300, height: 300 },
  footer: { height: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
});
