// // // // import React, { useEffect } from 'react';
// // // // import {
// // // //   View,
// // // //   Text,
// // // //   StyleSheet,
// // // //   StatusBar,
// // // // } from 'react-native';

// // // // const LaunchScreen = ({ navigation }) => {
// // // //   useEffect(() => {
// // // //     // Auto navigate to next screen after 3 seconds
// // // //     const timer = setTimeout(() => {
// // // //       navigation.replace('LaunchIntroScreen');
// // // //     }, 3000);

// // // //     return () => clearTimeout(timer);
// // // //   }, [navigation]);

// // // //   return (
// // // //     <View style={styles.container}>
// // // //       <StatusBar barStyle="light-content" backgroundColor="#0A0B2E" />

// // // //       {/* Background to mimic the provided purple/blue gradient */}
// // // //       <View style={styles.backgroundLayer}>
// // // //         <View style={styles.pinkGlow} />
// // // //         <View style={styles.purpleGlow} />
// // // //         <View style={styles.blueGlow} />
// // // //         <View style={styles.vignette} />
// // // //       </View>

// // // //       {/* Centered wordmark */}
// // // //       <View style={styles.brandContainer}>
// // // //         <View style={styles.brandRow}>
// // // //           <Text style={styles.brandPela}>Pela</Text>
// // // //           <Text style={styles.brandGuard}>guard</Text>
// // // //           <Text style={styles.brandTM}>™</Text>
// // // //         </View>
// // // //         <Text style={styles.tagline}>Defend the Sea, Sustain Life</Text>
// // // //         <Text style={styles.tagline}>Defend the Sea, Sustain Life</Text>
// // // //       </View>
// // // //     </View>
// // // //   );
// // // // };

// // // // const styles = StyleSheet.create({
// // // //   container: {
// // // //     flex: 1,
// // // //     backgroundColor: '#0A0B2E',
// // // //   },
// // // //   backgroundLayer: {
// // // //     ...StyleSheet.absoluteFillObject,
// // // //     backgroundColor: '#0A0B2E',
// // // //   },
// // // //   pinkGlow: {
// // // //     position: 'absolute',
// // // //     top: -140,
// // // //     left: -80,
// // // //     width: 420,
// // // //     height: 320,
// // // //     borderRadius: 320,
// // // //     backgroundColor: '#D946EF',
// // // //     opacity: 0.55,
// // // //   },
// // // //   purpleGlow: {
// // // //     position: 'absolute',
// // // //     top: -40,
// // // //     right: 80,
// // // //     width: 240,
// // // //     height: 180,
// // // //     borderRadius: 200,
// // // //     backgroundColor: '#7C3AED',
// // // //     opacity: 0.45,
// // // //   },
// // // //   blueGlow: {
// // // //     position: 'absolute',
// // // //     bottom: -80,
// // // //     right: -80,
// // // //     width: 520,
// // // //     height: 380,
// // // //     borderRadius: 380,
// // // //     backgroundColor: '#1E3A8A',
// // // //     opacity: 0.85,
// // // //   },
// // // //   vignette: {
// // // //     ...StyleSheet.absoluteFillObject,
// // // //     backgroundColor: 'rgba(3,6,30,0.55)',
// // // //   },
// // // //   brandContainer: {
// // // //     flex: 1,
// // // //     justifyContent: 'center',
// // // //     alignItems: 'center',
// // // //   },
// // // //   brandRow: {
// // // //     flexDirection: 'row',
// // // //     alignItems: 'flex-start',
// // // //   },
// // // //   brandPela: {
// // // //     fontSize: 34,
// // // //     color: '#FFFFFF',
// // // //     fontWeight: '600',
// // // //     letterSpacing: 0.4,
// // // //   },
// // // //   brandGuard: {
// // // //     fontSize: 34,
// // // //     color: '#FFFFFF',
// // // //     fontWeight: '900',
// // // //     letterSpacing: 0.4,
// // // //   },
// // // //   brandTM: {
// // // //     color: '#FFFFFF',
// // // //     fontSize: 10,
// // // //     marginLeft: 4,
// // // //     marginTop: 6,
// // // //     opacity: 0.9,
// // // //   },
// // // //   tagline: {
// // // //     marginTop: 16,
// // // //     color: '#D1D5DB',
// // // //     fontSize: 12,
// // // //     fontWeight: '400',
// // // //     letterSpacing: 0.2,
// // // //   },
// // // // });

// // // // export default LaunchScreen;

// // // import React, { useEffect } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   Image,
// // //   StyleSheet,
// // //   ImageBackground,
// // //   Dimensions,
// // // } from 'react-native';
// // // import { useNavigation } from '@react-navigation/native';

// // // const { width, height } = Dimensions.get('window');

// // // const LandingScreen = () => {
// // //   const navigation = useNavigation();

// // //   useEffect(() => {
// // //     // Navigate to onboarding screen after 3 seconds
// // //     const timer = setTimeout(() => {
// // //       navigation.replace('Onboarding1'); // Use 'replace' to prevent going back to landing
// // //       // Alternative: navigation.navigate('OnboardingScreen1'); // Use 'navigate' if you want back navigation
// // //     }, 3000); // 3000ms = 3 seconds

// // //     // Cleanup timer if component unmounts
// // //     return () => clearTimeout(timer);
// // //   }, [navigation]);

// // //   return (
// // //     <ImageBackground
// // //       source={require('../../assets/background.png')}
// // //       style={styles.backgroundImage}
// // //       resizeMode="cover"
// // //     >
// // //       <View style={styles.container}>
// // //         <View style={styles.header}>
     
// // //         </View>
        
// // //         <View style={styles.logoContainer}>
// // //           <Image
// // //             source={require('../../assets/Logo1.png')}
// // //             style={styles.logo}
// // //             resizeMode="contain"
// // //           />
          
// // //         </View>
// // //       </View>
// // //     </ImageBackground>
// // //   );
// // // };

// // // const styles = StyleSheet.create({
// // //   backgroundImage: {
// // //     flex: 1,
// // //     width: width,
// // //     height: height,
// // //   },
// // //   container: {
// // //     flex: 1,
// // //     justifyContent: 'space-between',
// // //     alignItems: 'center',
// // //     paddingVertical: 60,
// // //     paddingHorizontal: 20,
// // //   },
// // //   header: {
// // //     alignItems: 'center',
// // //     marginTop: 20,
// // //   },
// // //   landingText: {
// // //     fontSize: 18,
// // //     fontWeight: '400',
// // //     color: '#999999',
// // //     letterSpacing: 0.5,
// // //   },
// // //   logoContainer: {
// // //     alignItems: 'center',
// // //     justifyContent: 'center',
// // //     flex: 1,
// // //     marginBottom: 100,
// // //   },
// // //   logo: {
// // //     width: 300,
// // //     height: 300,
// // //     marginBottom: 15,
// // //   },
// // //   brandText: {
// // //     fontSize: 24,
// // //     fontWeight: 'bold',
// // //     color: '#2E7D32',
// // //     letterSpacing: 2,
// // //     textAlign: 'center',
// // //   },
// // // });

// // // export default LandingScreen;

// // // components/screens/LaunchScreen.js
// // import React, { useEffect } from 'react';
// // import {
// //   View,
// //   Image,
// //   StyleSheet,
// //   ImageBackground,
// //   Dimensions,
// //   StatusBar,
// //   ActivityIndicator,
// // } from 'react-native';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { useNavigation } from '@react-navigation/native';

// // const { width, height } = Dimensions.get('window');
// // const DELAY_MS = 1500; // splash delay

// // export default function LaunchScreen() {
// //   const navigation = useNavigation();

// //   useEffect(() => {
// //     let mounted = true;
// //     const boot = async () => {
// //       try {
// //         const seen = await AsyncStorage.getItem('hasCompletedOnboarding');
// //         const next = seen === 'true' ? 'LoginScreen' : 'Onboarding1';
// //         setTimeout(() => {
// //           if (!mounted) return;
// //           navigation.replace(next);
// //         }, DELAY_MS);
// //       } catch (e) {
// //         // safest default: show onboarding
// //         setTimeout(() => {
// //           if (!mounted) return;
// //           navigation.replace('Onboarding1');
// //         }, DELAY_MS);
// //       }
// //     };
// //     boot();
// //     return () => { mounted = false; };
// //   }, [navigation]);

// //   return (
// //     <ImageBackground
// //       source={require('../../assets/background.png')}
// //       style={styles.backgroundImage}
// //       resizeMode="cover"
// //       imageStyle={{ opacity: 0.45 }}
// //     >
// //       <StatusBar barStyle="light-content" backgroundColor="#1E2500" />
// //       <View style={styles.container}>
// //         <View style={styles.logoContainer}>
// //           <Image
// //             source={require('../../assets/Logo1.png')}
// //             style={styles.logo}
// //             resizeMode="contain"
// //           />
// //         </View>

// //         {/* small spinner at bottom for a polished feel */}
// //         <View style={styles.footer}>
// //           <ActivityIndicator color="#eaf7de" />
// //         </View>
// //       </View>
// //     </ImageBackground>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   backgroundImage: {
// //     flex: 1,
// //     width,
// //     height,
// //   },
// //   container: {
// //     flex: 1,
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     paddingVertical: 60,
// //     paddingHorizontal: 20,
// //   },
// //   logoContainer: {
// //     flex: 1,
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //     marginBottom: 100,
// //   },
// //   logo: {
// //     width: 300,
// //     height: 300,
// //   },
// //   footer: {
// //     height: 40,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginBottom: 24,
// //   },
// // });

// // components/screens/LaunchScreen.js
// import React, { useEffect } from 'react';
// import { View, Image, StyleSheet, ImageBackground, Dimensions, StatusBar, ActivityIndicator } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const { width, height } = Dimensions.get('window');
// const DELAY_MS = 5000;

// export default function LaunchScreen() {
//   const navigation = useNavigation();

//   useEffect(() => {
//     let mounted = true;
//     (async () => {
//       try {
//         const seen = await AsyncStorage.getItem('hasCompletedOnboarding');
//         const next = seen === 'true' ? 'LoginScreen' : 'Onboarding1';
//         setTimeout(() => {
//           if (mounted) navigation.replace(next);
//         }, DELAY_MS);
//       } catch {
//         setTimeout(() => {
//           if (mounted) navigation.replace('Onboarding1');
//         }, DELAY_MS);
//       }
//     })();
//     return () => { mounted = false; };
//   }, [navigation]);

//   return (
//     <ImageBackground
//       source={require('../../assets/background.png')}
//       style={styles.bg}
//       resizeMode="cover"
//       imageStyle={{ opacity: 0.45 }}
//     >
//       <StatusBar barStyle="light-content" backgroundColor="#1E2500" />
//       <View style={styles.container}>
//         <View style={styles.logoWrap}>
//           <Image source={require('../../assets/Logo1.png')} style={styles.logo} resizeMode="contain" />
//         </View>
//         <View style={styles.footer}><ActivityIndicator color="#eaf7de" /></View>
//       </View>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   bg: { flex: 1, width, height },
//   container: { flex: 1, justifyContent: 'space-between', alignItems: 'center', paddingVertical: 60, paddingHorizontal: 20 },
//   logoWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 100 },
//   logo: { width: 300, height: 300 },
//   footer: { height: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
// });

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
