import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const HERO_IMAGE =
  'https://www.figma.com/api/mcp/asset/7af6984e-fcb2-49e0-9f13-0d87018dbe26';

export default function OnboardingScreen({ onGetStarted }) {
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={{ uri: HERO_IMAGE }}
        style={styles.imageBackground}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.bottomContainer}>
            <LinearGradient
              colors={['transparent', '#050505']}
              locations={[0, 0.3]}
              style={styles.gradient}
            />

            <View style={styles.textContainer}>
              <Text style={styles.title}>
                Fall in Love with{'\n'}Coffee in Blissful{'\n'}Delight!
              </Text>

              <Text style={styles.subtitle}>
                Welcome to our cozy coffee corner, where{'\n'}
                every cup is a delightful for you.
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.button}
              onPress={onGetStarted}
            >
              <Text style={styles.buttonText}>Get Started</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
}

const BUTTON_COLOR = '#C67C4E';
const SUBTITLE_COLOR = '#A2A2A2';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000000',
  },
  imageBackground: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  textContainer: {
    marginBottom: 24,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 12,
    color: SUBTITLE_COLOR,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  button: {
    marginTop: 8,
    backgroundColor: BUTTON_COLOR,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});