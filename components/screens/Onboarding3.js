// // import React from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   TouchableOpacity,
// //   Dimensions,
// //   StatusBar,
// // } from 'react-native';

// // const { width, height } = Dimensions.get('window');

// // const Onboarding3 = ({ navigation }) => {
// //   const handleGetStarted = () => {
// //     navigation.navigate('SignupScreen');
// //   };

// //   const handleBack = () => {
// //     navigation.goBack();
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <StatusBar barStyle="light-content" backgroundColor="red" />
      
// //       {/* Ocean Background Effect */}
// //       <View style={styles.backgroundEffect}>
// //         <View style={styles.jellyfish1} />
// //         <View style={styles.jellyfish2} />
// //         <View style={styles.jellyfish3} />
// //         <View style={styles.jellyfish4} />
// //         <View style={styles.jellyfish5} />
// //       </View>

// //       {/* Back Button */}
// //       <TouchableOpacity style={styles.backButton} onPress={handleBack}>
// //         <Text style={styles.backButtonText}>‹</Text>
// //       </TouchableOpacity>

// //       {/* Content Card */}
// //       <View style={styles.contentCard}>
// //         {/* Progress Indicators */}
// //         <View style={styles.progressContainer}>
// //           <View style={styles.progressDot} />
// //           <View style={styles.progressDot} />
// //           <View style={[styles.progressDot, styles.activeDot]} />
// //         </View>

// //         {/* Main Content */}
// //         <View style={styles.contentContainer}>
// //           <Text style={styles.title}>
// //             <Text style={styles.titleRegular}>Save the </Text>
// //             <Text style={styles.titleHighlight}>sea</Text>
// //           </Text>
          
// //           <View style={styles.keywordsContainer}>
// //             <Text style={styles.keyword}>Protect</Text>
// //             <Text style={styles.separator}>|</Text>
// //             <Text style={styles.keyword}>Act</Text>
// //             <Text style={styles.separator}>|</Text>
// //             <Text style={styles.keyword}>Inspire</Text>
// //           </View>
          
// //           <Text style={styles.description}>
// //             Be an ocean hero, learn, act, and inspire others to reduce waste and protect marine life
// //           </Text>
// //         </View>

// //         {/* Start Button */}
// //       <TouchableOpacity style={styles.startButton} onPress={handleGetStarted}>
// //           <Text style={styles.startButtonText}>Start {'>'}</Text>
// //         </TouchableOpacity>
// //       </View>
// //     </View>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: 'red',
// //   },
// //   backgroundEffect: {
// //     position: 'absolute',
// //     top: 0,
// //     left: 0,
// //     width: width,
// //     height: height * 0.6,
// //   },
// //   jellyfish1: {
// //     position: 'absolute',
// //     top: 80,
// //     left: 40,
// //     width: 35,
// //     height: 35,
// //     backgroundColor: '#60A5FA',
// //     opacity: 0.6,
// //     borderRadius: 17.5,
// //   },
// //   jellyfish2: {
// //     position: 'absolute',
// //     top: 120,
// //     right: 60,
// //     width: 28,
// //     height: 28,
// //     backgroundColor: '#3B82F6',
// //     opacity: 0.5,
// //     borderRadius: 14,
// //   },
// //   jellyfish3: {
// //     position: 'absolute',
// //     top: 160,
// //     left: 100,
// //     width: 32,
// //     height: 32,
// //     backgroundColor: '#2563EB',
// //     opacity: 0.4,
// //     borderRadius: 16,
// //   },
// //   jellyfish4: {
// //     position: 'absolute',
// //     top: 200,
// //     right: 100,
// //     width: 25,
// //     height: 25,
// //     backgroundColor: '#1D4ED8',
// //     opacity: 0.7,
// //     borderRadius: 12.5,
// //   },
// //   jellyfish5: {
// //     position: 'absolute',
// //     top: 140,
// //     left: 200,
// //     width: 30,
// //     height: 30,
// //     backgroundColor: '#1E40AF',
// //     opacity: 0.3,
// //     borderRadius: 15,
// //   },
// //   backButton: {
// //     position: 'absolute',
// //     top: 60,
// //     left: 20,
// //     width: 40,
// //     height: 40,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     zIndex: 10,
// //   },
// //   backButtonText: {
// //     fontSize: 24,
// //     color: '#FFFFFF',
// //     fontWeight: 'bold',
// //   },
// //   contentCard: {
// //     position: 'absolute',
// //     bottom: 0,
// //     left: 0,
// //     right: 0,
// //     backgroundColor: '#FFFFFF',
// //     borderTopLeftRadius: 30,
// //     borderTopRightRadius: 30,
// //     paddingTop: 20,
// //     paddingHorizontal: 30,
// //     paddingBottom: 50,
// //     minHeight: height * 0.45,
// //   },
// //   progressContainer: {
// //     flexDirection: 'row',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginBottom: 30,
// //   },
// //   progressDot: {
// //     width: 8,
// //     height: 8,
// //     borderRadius: 4,
// //     backgroundColor: '#D1D5DB',
// //     marginHorizontal: 4,
// //   },
// //   activeDot: {
// //     backgroundColor: '#3B82F6',
// //     width: 24,
// //     height: 8,
// //     borderRadius: 4,
// //   },
// //   contentContainer: {
// //     alignItems: 'center',
// //     marginBottom: 40,
// //   },
// //   title: {
// //     fontSize: 32,
// //     fontWeight: 'bold',
// //     textAlign: 'center',
// //     marginBottom: 20,
// //   },
// //   titleRegular: {
// //     color: '#1F2937',
// //   },
// //   titleHighlight: {
// //     color: '#3B82F6',
// //   },
// //   keywordsContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     marginBottom: 20,
// //   },
// //   keyword: {
// //     fontSize: 16,
// //     color: '#6B7280',
// //     fontWeight: '500',
// //   },
// //   separator: {
// //     fontSize: 16,
// //     color: '#D1D5DB',
// //     marginHorizontal: 12,
// //   },
// //   description: {
// //     fontSize: 14,
// //     color: '#6B7280',
// //     textAlign: 'center',
// //     lineHeight: 20,
// //   },
// //   startButton: {
// //     backgroundColor: '#1F2937',
// //     paddingHorizontal: 30,
// //     paddingVertical: 16,
// //     borderRadius: 12,
// //     alignSelf: 'stretch',
// //     alignItems: 'center',
// //   },
// //   startButtonText: {
// //     fontSize: 16,
// //     color: '#FFFFFF',
// //     fontWeight: 'bold',
// //   },
// // });

// // export default Onboarding3;

// // import React from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   TouchableOpacity,
// //   Dimensions,
// //   StatusBar,
// //   ImageBackground,
// // } from 'react-native';

// // const { width, height } = Dimensions.get('window');

// // const Onboarding3 = ({ navigation }) => {
// //   const handleNext = () => {
// //     navigation.navigate('LoginScreen'); // or whatever the next screen is
// //   };

// //   const handleBack = () => {
// //     navigation.goBack();
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <StatusBar barStyle="light-content" backgroundColor="#1E2500" />
      
// //       {/* Background Image */}
// //       <ImageBackground 
// //         source={require('../../assets/3.png')}
// //         style={styles.backgroundImage}
// //         resizeMode="cover"
// //       >
// //         {/* Dark Green Overlay */}
// //         <View style={styles.overlay}>
          
// //           {/* Header
// //           <View style={styles.header}>
// //             <Text style={styles.headerText}>Onboarding 3</Text>
// //           </View> */}

// //           {/* Content Container */}
// //           <View style={styles.contentWrapper}>
            
// //             {/* Main Title */}
// //             <View style={styles.titleContainer}>
// //               <Text style={styles.title}>
// //                 Meet your Green{'\n'}
// //                 AI Buddy !
// //               </Text>
// //             </View>

// //             {/* Description */}
// //             <View style={styles.descriptionContainer}>
// //               <Text style={styles.description}>
// //                 Wondering what to do with{'\n'}
// //                 that old bottle, box, or fabric?
// //               </Text>
// //             </View>

// //             {/* Sub Description */}
// //             <View style={styles.subDescriptionContainer}>
// //               <Text style={styles.subDescription}>
// //                 Ask our AI assistant for eco-friendly{'\n'}
// //                 practices and reuse tips in seconds.{'\n'}
// //                 Right inside the app
// //               </Text>
// //             </View>

// //             {/* Progress Dots */}
// //             <View style={styles.dotsContainer}>
// //               <View style={styles.dot} />
// //               <View style={styles.dot} />
// //               <View style={[styles.dot, styles.activeDot]} />
// //             </View>

// //             {/* Let's Begin Button */}
// //             <TouchableOpacity style={styles.beginButton} onPress={handleNext}>
// //               <Text style={styles.beginButtonText}>LET'S BEGIN</Text>
// //             </TouchableOpacity>

// //           </View>
// //         </View>
// //       </ImageBackground>
// //     </View>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: '#1E2500',
// //   },
// //   backgroundImage: {
// //     flex: 1,
// //     width: '100%',
// //     height: '100%',
// //   },
// //   overlay: {
// //     flex: 1,
// //     backgroundColor: 'rgba(30, 37, 0, 0.66)', // #1E2500 with 66% opacity
// //   },
// //   header: {
// //     paddingTop: 60,
// //     paddingHorizontal: 24,
// //     marginBottom: 20,
// //   },
// //   headerText: {
// //     fontSize: 18,
// //     color: '#FFFFFF',
// //     fontWeight: '400',
// //     opacity: 0.7,
// //   },
// //   contentWrapper: {
// //     flex: 1,
// //     justifyContent: 'flex-end',
// //     paddingHorizontal: 24,
// //     paddingBottom: 80,
// //   },
// //   titleContainer: {
// //     marginBottom: 24,
// //     alignItems: 'flex-start',
// //   },
// //   title: {
// //     fontSize: 36,
// //     color: '#FFFFFF',
// //     fontWeight: 'bold',
// //     textAlign: 'left',
// //     lineHeight: 44,
// //   },
// //   descriptionContainer: {
// //     marginBottom: 20,
// //     alignItems: 'flex-start',
// //   },
// //   description: {
// //     fontSize: 16,
// //     color: '#FFFFFF',
// //     textAlign: 'left',
// //     lineHeight: 22,
// //     fontWeight: '400',
// //   },
// //   subDescriptionContainer: {
// //     marginBottom: 48,
// //     alignItems: 'flex-start',
// //   },
// //   subDescription: {
// //     fontSize: 14,
// //     color: '#FFFFFF',
// //     textAlign: 'left',
// //     lineHeight: 20,
// //     fontWeight: '400',
// //     opacity: 0.9,
// //   },
// //   dotsContainer: {
// //     flexDirection: 'row',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginBottom: 32,
// //   },
// //   dot: {
// //     width: 8,
// //     height: 8,
// //     borderRadius: 4,
// //     backgroundColor: 'rgba(255, 255, 255, 0.4)',
// //     marginHorizontal: 4,
// //   },
// //   activeDot: {
// //     backgroundColor: '#FFFFFF',
// //   },
// //   beginButton: {
// //     backgroundColor: '#7CB342',
// //     paddingVertical: 16,
// //     paddingHorizontal: 40,
// //     borderRadius: 25,
// //     alignItems: 'center',
// //     marginHorizontal: 16,
// //   },
// //   beginButtonText: {
// //     fontSize: 16,
// //     color: '#FFFFFF',
// //     fontWeight: '600',
// //     letterSpacing: 1,
// //   },
// // });

// // export default Onboarding3;

// // components/screens/Onboarding3.js
// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Dimensions,
//   StatusBar,
//   ImageBackground,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const { width, height } = Dimensions.get('window');

// const Onboarding3 = ({ navigation }) => {
//   const [saving, setSaving] = useState(false);

//   // const handleNext = async () => {
//   //   if (saving) return;
//   //   try {
//   //     setSaving(true);
//   //     // mark onboarding as completed for this device
//   //     await AsyncStorage.setItem('hasCompletedOnboarding', 'true');
//   //     // go to Login; replace so user can't go back to onboarding
//   //     navigation.replace('LoginScreen');
//   //   } catch (e) {
//   //     // if something goes wrong, still try to move on
//   //     navigation.replace('LoginScreen');
//   //   } finally {
//   //     setSaving(false);
//   //   }
//   // };
//   const handleNext = async () => {
//     await AsyncStorage.setItem('hasCompletedOnboarding', 'true');
//     navigation.replace('LoginScreen');
//   };

//   const handleBack = () => {
//     navigation.goBack();
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#1E2500" />
      
//       <ImageBackground 
//         source={require('../../assets/3.png')}
//         style={styles.backgroundImage}
//         resizeMode="cover"
//       >
//         <View style={styles.overlay}>
//           <View style={styles.contentWrapper}>
//             <View style={styles.titleContainer}>
//               <Text style={styles.title}>
//                 Meet your Green{'\n'}
//                 AI Buddy !
//               </Text>
//             </View>

//             <View style={styles.descriptionContainer}>
//               <Text style={styles.description}>
//                 Wondering what to do with{'\n'}
//                 that old bottle, box, or fabric?
//               </Text>
//             </View>

//             <View style={styles.subDescriptionContainer}>
//               <Text style={styles.subDescription}>
//                 Ask our AI assistant for eco-friendly{'\n'}
//                 practices and reuse tips in seconds.{'\n'}
//                 Right inside the app
//               </Text>
//             </View>

//             <View style={styles.dotsContainer}>
//               <View style={styles.dot} />
//               <View style={styles.dot} />
//               <View style={[styles.dot, styles.activeDot]} />
//             </View>

//             <TouchableOpacity
//               style={[styles.beginButton, saving && { opacity: 0.7 }]}
//               onPress={handleNext}
//               disabled={saving}
//             >
//               <Text style={styles.beginButtonText}>
//                 {saving ? "PLEASE WAIT..." : "LET'S BEGIN"}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </ImageBackground>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#1E2500' },
//   backgroundImage: { flex: 1, width: '100%', height: '100%' },
//   overlay: { flex: 1, backgroundColor: 'rgba(30, 37, 0, 0.66)' },
//   contentWrapper: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     paddingHorizontal: 24,
//     paddingBottom: 80,
//   },
//   titleContainer: { marginBottom: 24, alignItems: 'flex-start' },
//   title: {
//     fontSize: 36, color: '#FFFFFF', fontWeight: 'bold',
//     textAlign: 'left', lineHeight: 44,
//   },
//   descriptionContainer: { marginBottom: 20, alignItems: 'flex-start' },
//   description: {
//     fontSize: 16, color: '#FFFFFF', textAlign: 'left',
//     lineHeight: 22, fontWeight: '400',
//   },
//   subDescriptionContainer: { marginBottom: 48, alignItems: 'flex-start' },
//   subDescription: {
//     fontSize: 14, color: '#FFFFFF', textAlign: 'left',
//     lineHeight: 20, fontWeight: '400', opacity: 0.9,
//   },
//   dotsContainer: {
//     flexDirection: 'row', justifyContent: 'center',
//     alignItems: 'center', marginBottom: 32,
//   },
//   dot: {
//     width: 8, height: 8, borderRadius: 4,
//     backgroundColor: 'rgba(255, 255, 255, 0.4)', marginHorizontal: 4,
//   },
//   activeDot: { backgroundColor: '#FFFFFF' },
//   beginButton: {
//     backgroundColor: '#7CB342', paddingVertical: 16, paddingHorizontal: 40,
//     borderRadius: 25, alignItems: 'center', marginHorizontal: 16,
//   },
//   beginButtonText: {
//     fontSize: 16, color: '#FFFFFF', fontWeight: '600', letterSpacing: 1,
//   },
// });

// export default Onboarding3;

// components/screens/Onboarding3.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, StatusBar, ImageBackground } from 'react-native';
import { auth, db } from '../../firebase';
import { doc, getDoc } from 'firebase/firestore';

const { width, height } = Dimensions.get('window');

const Onboarding3 = ({ navigation }) => {
  const handleNext = async () => {
    // If user is already signed in, route to role-based dashboard.
    const u = auth.currentUser;
    if (u) {
      let role = 'customer';
      try {
        const centerSnap = await getDoc(doc(db, 'recycleCenters', u.uid));
        if (centerSnap.exists()) {
          role = 'center';
        } else {
          const userSnap = await getDoc(doc(db, 'users', u.uid));
          if (userSnap.exists()) role = userSnap.data()?.role || 'customer';
        }
      } catch {}
      navigation.reset({
        index: 0,
        routes: [{ name: role === 'center' ? 'CenterTabs' : 'MainTabs' }],
      });
      return;
    }

    // Not signed in → go to Login
    navigation.replace('LoginScreen');
  };

  const handleBack = () => navigation.goBack();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E2500" />
      <ImageBackground source={require('../../assets/3.png')} style={styles.backgroundImage} resizeMode="cover">
        <View style={styles.overlay}>
          <View style={styles.contentWrapper}>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Meet your Green{'\n'}AI Buddy !</Text>
            </View>

            <View style={styles.descriptionContainer}>
              <Text style={styles.description}>
                Wondering what to do with{'\n'}
                that old bottle, box, or fabric?
              </Text>
            </View>

            <View style={styles.subDescriptionContainer}>
              <Text style={styles.subDescription}>
                Ask our AI assistant for eco-friendly{'\n'}
                practices and reuse tips in seconds.{'\n'}
                Right inside the app
              </Text>
            </View>

            <View style={styles.dotsContainer}>
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={[styles.dot, styles.activeDot]} />
            </View>

            <TouchableOpacity style={styles.beginButton} onPress={handleNext}>
              <Text style={styles.beginButtonText}>LET'S BEGIN</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1E2500' },
  backgroundImage: { flex: 1, width: '100%', height: '100%' },
  overlay: { flex: 1, backgroundColor: 'rgba(30, 37, 0, 0.66)' },
  contentWrapper: { flex: 1, justifyContent: 'flex-end', paddingHorizontal: 24, paddingBottom: 80 },
  titleContainer: { marginBottom: 24, alignItems: 'flex-start' },
  title: { fontSize: 36, color: '#FFFFFF', fontWeight: 'bold', textAlign: 'left', lineHeight: 44 },
  descriptionContainer: { marginBottom: 20, alignItems: 'flex-start' },
  description: { fontSize: 16, color: '#FFFFFF', textAlign: 'left', lineHeight: 22, fontWeight: '400' },
  subDescriptionContainer: { marginBottom: 48, alignItems: 'flex-start' },
  subDescription: { fontSize: 14, color: '#FFFFFF', textAlign: 'left', lineHeight: 20, fontWeight: '400', opacity: 0.9 },
  dotsContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 32 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.4)', marginHorizontal: 4 },
  activeDot: { backgroundColor: '#FFFFFF' },
  beginButton: { backgroundColor: '#7CB342', paddingVertical: 16, paddingHorizontal: 40, borderRadius: 25, alignItems: 'center', marginHorizontal: 16 },
  beginButtonText: { fontSize: 16, color: '#FFFFFF', fontWeight: '600', letterSpacing: 1 },
});

export default Onboarding3;
