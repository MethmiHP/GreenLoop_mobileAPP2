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
          
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerText}>Onboarding 2</Text>
          </View>

          {/* Content Container */}
          <View style={styles.contentWrapper}>
            
            {/* Main Title */}
            <View style={styles.titleContainer}>
              <Text style={styles.title}>3 Easy Steps !</Text>
            </View>

            {/* Steps List */}
            <View style={styles.stepsContainer}>
              
              {/* Step 1 */}
              <View style={styles.stepItem}>
                <View style={styles.iconContainer}>
                  <Text style={styles.iconText}>☺</Text>
                </View>
                <Text style={styles.stepText}>Log In & Tracking</Text>
              </View>

              {/* Step 2 */}
              <View style={styles.stepItem}>
                <View style={styles.iconContainer}>
                  <Text style={styles.iconText}>📋</Text>
                </View>
                <Text style={styles.stepText}>Submit Your Trash</Text>
              </View>

              {/* Step 3 */}
              <View style={styles.stepItem}>
                <View style={styles.iconContainer}>
                  <Text style={styles.iconText}>⚙</Text>
                </View>
                <Text style={styles.stepText}>Reuse or Recycle</Text>
              </View>

            </View>

            {/* Progress Dots */}
            <View style={styles.dotsContainer}>
              <View style={styles.dot} />
              <View style={[styles.dot, styles.activeDot]} />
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
    backgroundColor: 'rgba(30, 37, 0, 0.66)', // #1E2500 with 66% opacity
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  headerText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '400',
    opacity: 0.7,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 80,
  },
  titleContainer: {
    marginBottom: 40,
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 36,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'left',
  },
  stepsContainer: {
    marginBottom: 48,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 24,
    height: 24,
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  stepText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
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
    backgroundColor: '#7CB342',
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

export default Onboarding2;