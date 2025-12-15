import React from 'react';
import { View } from 'react-native';
import OnboardingScreen from './screens/OnboardingScreen';

export default function App() {
  const handleGetStarted = () => {
    console.log('Get Started pressed');
  };

  return (
    <View style={{ flex: 1 }}>
      <OnboardingScreen onGetStarted={handleGetStarted} />
    </View>
  );
}