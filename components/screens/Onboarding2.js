// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Dimensions,
//   StatusBar,
//   ImageBackground,
// } from 'react-native';

// const { width, height } = Dimensions.get('window');

// const Onboarding2 = ({ navigation }) => {
//   const handleNext = () => {
//     navigation.navigate('Onboarding3');
//   };

//   const handleBack = () => {
//     navigation.goBack();
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#1E2500" />

//       {/* Background Image */}
//       <ImageBackground
//         source={require('../../assets/2.png')}
//         style={styles.backgroundImage}
//         resizeMode="cover"
//       >
//         {/* Dark Green Overlay */}
//         <View style={styles.overlay}>
//           <View style={styles.contentWrapper}>
//             {/* Rectangle Background */}
//             <View style={styles.rectangle} />

//             {/* Main Title */}
//             <View style={styles.titleContainer}>
//               <Text style={styles.title}>3 Easy Steps !</Text>
//             </View>

//             {/* Steps List */}
//             <View style={styles.stepsContainer}>
//               {/* Step 1 */}
//               <View style={styles.stepItem}>
//                 <View style={styles.iconContainer}>
//                   <Text style={styles.iconText}></Text>
//                 </View>
//                 <Text style={styles.stepText}>Log In & Tracking</Text>
//               </View>

//               {/* Step 2 */}
//               <View style={styles.stepItem}>
//                 <View style={styles.iconContainer}>
//                   <Text style={styles.iconText}></Text>
//                 </View>
//                 <Text style={styles.stepText}>Submit Your Trash</Text>
//               </View>

//               {/* Step 3 */}
//               <View style={styles.stepItem}>
//                 <View style={styles.iconContainer}>
//                   <Text style={styles.iconText}></Text>
//                 </View>
//                 <Text style={styles.stepText}>Reuse or Recycle</Text>
//               </View>
//             </View>

//             {/* Progress Dots */}
//             <View style={styles.dotsContainer}>
//               <View style={styles.dot} />
//               <View style={[styles.dot, styles.activeDot]} />
//               <View style={styles.dot} />
//             </View>

//             {/* Next Button */}
//             <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
//               <Text style={styles.nextButtonText}>NEXT</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </ImageBackground>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#1E2500',
//   },
//   backgroundImage: {
//     flex: 1,
//     width: '100%',
//     height: '100%',
//   },
//   overlay: {
//     flex: 1,
//     backgroundColor: 'rgba(30, 37, 0, 0.66)',
//   },
//   contentWrapper: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     paddingHorizontal: 24,
//     paddingBottom: 80,
//     alignItems: 'center',
//   },
//   titleContainer: {
//     marginBottom: 40,
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 36,
//     color: '#FFFFFF',
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },
//   stepsContainer: {
//     marginBottom: 48,
//     alignItems: 'center',
//   },
//   stepItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   iconContainer: {
//     width: 24,
//     height: 24,
//     marginRight: 16,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   iconText: {
//     fontSize: 18,
//     color: '#FFFFFF',
//   },
//   stepText: {
//     fontSize: 16,
//     color: '#FFFFFF',
//     fontWeight: '500',
//     textAlign: 'center',
//   },
//   dotsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 32,
//   },
//   dot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: 'rgba(255, 255, 255, 0.4)',
//     marginHorizontal: 4,
//   },
//   activeDot: {
//     backgroundColor: '#FFFFFF',
//   },

//   nextButton: {
//     backgroundColor: '#809C13',
//     paddingVertical: 16,
//     paddingHorizontal: 50,
//     borderRadius: 25,
//     alignItems: 'center',
//     marginHorizontal: 16,
//   },
  
//   nextButtonText: {
//     fontSize: 16,
//     color: '#FFFFFF',
//     fontWeight: '600',
//     letterSpacing: 1,
//   },

//   rectangle: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     height: height * 0.5,
//     backgroundColor: '#1E2500',
//     opacity: 0.7,
//     borderTopLeftRadius: 30,
//     borderTopRightRadius: 30,
//   },
// });

// export default Onboarding2;

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  ImageBackground,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const Onboarding2 = ({ navigation }) => {
  const handleNext = () => {
    navigation.navigate('Onboarding3');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E2500" />

      {/* Background Image */}
      <ImageBackground
        source={require('../../assets/2.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        {/* Dark Green Overlay */}
        <View style={styles.overlay}>
          <View style={styles.contentWrapper}>
            {/* Rectangle Background */}
            <View style={styles.rectangle} />

            {/* Main Title (moved slightly lower) */}
            <View style={styles.titleContainer}>
              <Text style={styles.title}>3 Easy Steps !</Text>
            </View>

            {/* Steps List (centered horizontally) */}
            <View style={styles.stepsContainer}>
              {/* Step 1 */}
              <View style={styles.stepItem}>
                <Text style={styles.stepText}>Log In & Tracking</Text>
              </View>

              {/* Step 2 */}
              <View style={styles.stepItem}>
                <Text style={styles.stepText}>Submit Your Trash</Text>
              </View>

              {/* Step 3 */}
              <View style={styles.stepItem}>
                <Text style={styles.stepText}>Reuse or Recycle</Text>
              </View>
            </View>

            {/* Progress Dots */}
            <View style={styles.dotsContainer}>
              <View style={styles.dot} />
              <View style={[styles.dot, styles.activeDot]} />
              <View style={styles.dot} />
            </View>

            {/* Next Button (made longer) */}
            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.nextButtonText}>NEXT</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E2500',
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(30, 37, 0, 0.66)',
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 80,
    alignItems: 'center',
  },

  // Title moved slightly lower
  titleContainer: {
    marginBottom: 30,
    alignItems: 'center',
    marginTop: 60,
  },
  title: {
    fontSize: 36,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // Steps horizontally centered
  stepsContainer: {
    marginBottom: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepItem: {
    alignItems: 'center',
    marginBottom: 20,
  },
  stepText: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: '700',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },

  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#FFFFFF',
  },

  // Next button made longer (wider)
  nextButton: {
    backgroundColor: '#809C13',
    paddingVertical: 16,
    width: width * 0.8, // longer button (80% of screen width)
    borderRadius: 25,
    alignItems: 'center',
    marginHorizontal: 16,
  },
  nextButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    letterSpacing: 1,
  },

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
});

export default Onboarding2;
