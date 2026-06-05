// App.js
// This is the ROOT of your entire app — the very first file React Native loads.
// Its only job: wrap everything with NavigationContainer and render AppNavigator.
//
// NavigationContainer is like the "brain" that manages navigation state.
// It MUST wrap your entire app — without it, navigation won't work.

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
};

export default App;