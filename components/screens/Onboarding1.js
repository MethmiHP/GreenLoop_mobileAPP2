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

// const Onboarding1 = ({ navigation }) => {
//   const handleNext = () => {
//     navigation.navigate('Onboarding2');
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#1E2500" />
      
//       {/* Background Image */}
//       <ImageBackground 
//         source={require('../../assets/1.png')}
//         style={styles.backgroundImage}
//         resizeMode="cover"
//       >
//         {/* Dark Green Overlay */}
//         <View style={styles.overlay}>
          
//           {/* Header
//           <View style={styles.header}>
//             <Text style={styles.headerText}>Onboarding 1</Text>
//           </View> */}

//           {/* Content Container */}
//           <View style={styles.contentWrapper}>
            
//             {/* Main Title */}
//             <View style={styles.titleContainer}>
//               <Text style={styles.title}>
//                 Welcome to a{'\n'}
//                 Greener Future !
//               </Text>
//             </View>

//             {/* Description */}
//             <View style={styles.descriptionContainer}>
//               <Text style={styles.description}>
//                 Earn rewards while helping{'\n'}
//                 the planet. Track your impact,{'\n'}
//                 recycle smarter, and inspire{'\n'}
//                 change
//               </Text>
//             </View>

//             {/* Progress Dots */}
//             <View style={styles.dotsContainer}>
//               <View style={[styles.dot, styles.activeDot]} />
//               <View style={styles.dot} />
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
//     backgroundColor: 'rgba(30, 37, 0, 0.66)', // #1E2500 with 66% opacity
//   },
//   header: {
//     paddingTop: 60,
//     paddingHorizontal: 24,
//     marginBottom: 20,
//   },
//   headerText: {
//     fontSize: 18,
//     color: '#FFFFFF',
//     fontWeight: '400',
//     opacity: 0.7,
//   },
//   contentWrapper: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     paddingHorizontal: 24,
//     paddingBottom: 80,
//   },
//   titleContainer: {
//     marginBottom: 32,
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 36,
//     color: '#FFFFFF',
//     fontWeight: 'bold',
//     textAlign: 'center',
//     lineHeight: 44,
//   },
//   descriptionContainer: {
//     marginBottom: 48,
//     alignItems: 'center',
//   },
//   description: {
//     fontSize: 16,
//     color: '#FFFFFF',
//     textAlign: 'center',
//     lineHeight: 24,
//     fontWeight: '400',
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
//     paddingHorizontal: 40,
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
// });

// export default Onboarding1;


// Onboarding1.js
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

const Onboarding1 = ({ navigation }) => {
  const handleNext = () => {
    navigation.navigate('Onboarding2');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E2500" />

      {/* Background Image */}
      <ImageBackground
        source={require('../../assets/1.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        {/* Dark Green Overlay */}
        <View style={styles.overlay}>
          <View style={styles.contentWrapper}>

            {/* Rectangle Background */}
            <View style={styles.rectangle} />

            {/* Title */}
            <View style={styles.titleContainer}>
              <Text style={styles.title}>
                Welcome to a{'\n'}
                Greener Future !
              </Text>
            </View>

            {/* Description */}
            <View style={styles.descriptionContainer}>
              <Text style={styles.description}>
                Earn rewards while helping{'\n'}
                the planet. Track your impact,{'\n'}
                recycle smarter, and inspire{'\n'}
                change
              </Text>
            </View>

            {/* Progress Dots */}
            <View style={styles.dotsContainer}>
              <View style={[styles.dot, styles.activeDot]} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>

            {/* Next Button */}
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
  },
  rectangle: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.5, // Adjust height as needed
    backgroundColor: '#1E2500',
    opacity: 0.7,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  titleContainer: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 44,
  },
  descriptionContainer: {
    marginBottom: 48,
    alignItems: 'center',
  },
  description: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '400',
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
  nextButton: {
    backgroundColor: '#809C13',
    paddingVertical: 16,
    paddingHorizontal: 40,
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
});

export default Onboarding1;
