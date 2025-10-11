// // components/screens/Onboarding3.js
// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Dimensions, StatusBar, ImageBackground } from 'react-native';
// import { auth, db } from '../../firebase';
// import { doc, getDoc } from 'firebase/firestore';

// const { width, height } = Dimensions.get('window');

// const Onboarding3 = ({ navigation }) => {
//   const handleNext = async () => {
//     // If user is already signed in, route to role-based dashboard.
//     const u = auth.currentUser;
//     if (u) {
//       let role = 'customer';
//       try {
//         const centerSnap = await getDoc(doc(db, 'recycleCenters', u.uid));
//         if (centerSnap.exists()) {
//           role = 'center';
//         } else {
//           const userSnap = await getDoc(doc(db, 'users', u.uid));
//           if (userSnap.exists()) role = userSnap.data()?.role || 'customer';
//         }
//       } catch {}
//       navigation.reset({ index: 0, routes: [{ name: 'HomeScreen' }] });
//       return;
//     }

//     // Not signed in → go to Login
//     navigation.replace('LoginScreen');
//   };

//   const handleBack = () => navigation.goBack();

//   return (
//     <View style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#1E2500" />
//       <ImageBackground source={require('../../assets/3.png')} style={styles.backgroundImage} resizeMode="cover">
//         <View style={styles.overlay}>
//           <View style={styles.contentWrapper}>
//             <View style={styles.titleContainer}>
//               <Text style={styles.title}>Meet your Green{'\n'}AI Buddy !</Text>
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

//             <TouchableOpacity style={styles.beginButton} onPress={handleNext}>
//               <Text style={styles.beginButtonText}>LET'S BEGIN</Text>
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
//   contentWrapper: { flex: 1, justifyContent: 'flex-end', paddingHorizontal: 24, paddingBottom: 80 },
//   titleContainer: { marginBottom: 24, alignItems: 'flex-start' },
//   title: { fontSize: 36, color: '#FFFFFF', fontWeight: 'bold', textAlign: 'left', lineHeight: 44 },
//   descriptionContainer: { marginBottom: 20, alignItems: 'flex-start' },
//   description: { fontSize: 16, color: '#FFFFFF', textAlign: 'left', lineHeight: 22, fontWeight: '400' },
//   subDescriptionContainer: { marginBottom: 48, alignItems: 'flex-start' },
//   subDescription: { fontSize: 14, color: '#FFFFFF', textAlign: 'left', lineHeight: 20, fontWeight: '400', opacity: 0.9 },
//   dotsContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 32 },
//   dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.4)', marginHorizontal: 4 },
//   activeDot: { backgroundColor: '#FFFFFF' },
//   beginButton: { backgroundColor: '#809C13', paddingVertical: 16, paddingHorizontal: 40, borderRadius: 25, alignItems: 'center', marginHorizontal: 16 },
//   beginButtonText: { fontSize: 16, color: '#FFFFFF', fontWeight: '600', letterSpacing: 1 },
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
      navigation.reset({ index: 0, routes: [{ name: 'HomeScreen' }] });
      return;
    }

    navigation.replace('LoginScreen');
  };

  const handleBack = () => navigation.goBack();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E2500" />
      <ImageBackground source={require('../../assets/3.png')} style={styles.backgroundImage} resizeMode="cover">
        <View style={styles.overlay}>
          
          {/* Rectangle background behind texts */}
          <View style={styles.rectangle} />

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
  
  rectangle: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.5,
    backgroundColor: '#1E2500',
    opacity: 0.7,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },

  contentWrapper: { 
    flex: 1, 
    justifyContent: 'flex-end', 
    paddingHorizontal: 24, 
    paddingBottom: 80, 
    alignItems: 'center' 
  },

  titleContainer: { marginBottom: 24, alignItems: 'center' },
  title: { 
    fontSize: 36, 
    color: '#FFFFFF', 
    fontWeight: 'bold', 
    textAlign: 'center', 
    lineHeight: 44 
  },

  descriptionContainer: { marginBottom: 20, alignItems: 'center' },
  description: { 
    fontSize: 16, 
    color: '#FFFFFF', 
    textAlign: 'center', 
    lineHeight: 22, 
    fontWeight: '400' 
  },

  subDescriptionContainer: { marginBottom: 48, alignItems: 'center' },
  subDescription: { 
    fontSize: 14, 
    color: '#FFFFFF', 
    textAlign: 'center', 
    lineHeight: 20, 
    fontWeight: '400', 
    opacity: 0.9 
  },

  dotsContainer: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 32 
  },
  dot: { 
    width: 8, 
    height: 8, 
    borderRadius: 4, 
    backgroundColor: 'rgba(255,255,255,0.4)', 
    marginHorizontal: 4 
  },
  activeDot: { backgroundColor: '#FFFFFF' },

  beginButton: { 
    backgroundColor: '#809C13',
    paddingVertical: 16,
    width: width * 0.8, // Increased button width (80% of screen width)
    borderRadius: 25,
    alignItems: 'center',
    marginHorizontal: 16,
  },
  beginButtonText: { 
    fontSize: 16, 
    color: '#FFFFFF', 
    fontWeight: '600', 
    letterSpacing: 1 
  },
});

export default Onboarding3;
