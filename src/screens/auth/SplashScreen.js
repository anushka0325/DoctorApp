// SplashScreen.js
// This is the FIRST screen users see when they open the app.
// It shows for 2 seconds, then automatically goes to Login.

import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SplashScreen = () => {
  // useNavigation gives us the ability to move between screens
  const navigation = useNavigation();

  // useEffect runs code AFTER the screen appears on screen
  // The empty array [] means "run this only once, when screen first loads"
  useEffect(() => {
    // setTimeout waits 2000 milliseconds (= 2 seconds), then runs the function
    const timer = setTimeout(() => {
      // 'replace' means: go to Login AND remove Splash from history
      // So pressing back on Login won't bring them back here
      navigation.replace('Login');
    }, 2000);

    // Cleanup: if screen is removed before 2s, cancel the timer
    // This prevents memory leaks
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.appName}>DoctorApp</Text>
      <Text style={styles.subtitle}>Your health, simplified</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,                        // Take up the full screen height
    backgroundColor: '#1a4a7a',     // Dark blue background (as specified)
    justifyContent: 'center',       // Center vertically
    alignItems: 'center',           // Center horizontally
  },
  appName: {
    color: '#ffffff',               // White text
    fontSize: 36,                   // Large font
    fontWeight: 'bold',             // Bold
  },
  subtitle: {
    color: '#aac4e0',               // Light blue (as specified)
    fontSize: 16,
    marginTop: 10,                  // Small space below app name
  },
});

export default SplashScreen;