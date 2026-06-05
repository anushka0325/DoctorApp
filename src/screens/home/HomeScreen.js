// HomeScreen.js
// This is just a PLACEHOLDER for today (Day 2).
// The real home screen will be built in Day 3.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to DoctorApp!</Text>
      <Text style={styles.subText}>Home Screen — Coming Day 3</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a4a7a',
  },
  subText: {
    fontSize: 14,
    color: '#888',
    marginTop: 8,
  },
});

export default HomeScreen;