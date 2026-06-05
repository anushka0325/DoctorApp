// AuthNavigator.js
// This file connects all screens together using a Stack Navigator.
// Think of a Stack like a stack of cards — when you navigate forward,
// a new card is placed on top. Going back removes the top card.

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Import all our screens
import SplashScreen from '../screens/auth/SplashScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/home/HomeScreen';

// createStackNavigator gives us Navigator + Screen components
const Stack = createStackNavigator();

const AuthNavigator = () => {
  return (
    // Stack.Navigator wraps all screens
    // initialRouteName sets which screen opens first
    <Stack.Navigator initialRouteName="Splash">

      {/* Splash Screen — no header shown */}
      <Stack.Screen
        name="Splash"
        component={SplashScreen}
        options={{ headerShown: false }}   // Hide top navigation bar
      />

      {/* Login Screen — no header shown */}
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />

      {/* Register Screen — header shown WITH back button */}
      {/* Back button lets user go back to Login */}
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{
          headerTitle: 'Create Account',
          headerStyle: { backgroundColor: '#1a4a7a' },
          headerTintColor: '#ffffff',       // White back arrow + title
        }}
      />

      {/* Home Screen — no header (we'll add tab bar later) */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />

    </Stack.Navigator>
  );
};

export default AuthNavigator;