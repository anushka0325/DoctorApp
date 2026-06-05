// LoginScreen.js
// Users enter their mobile number + password to log in.
// No real API — if both fields are filled, we navigate to Home.

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
  const navigation = useNavigation();

  // useState stores the value the user types
  // [currentValue, functionToUpdateValue] = useState(initialValue)
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');

  // These store error messages shown below each field
  const [mobileError, setMobileError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // This function runs when user presses the Login button
  const handleLogin = () => {
    // Reset errors first (in case user tried before)
    setMobileError('');
    setPasswordError('');

    // Track if anything is wrong
    let hasError = false;

    // Check if mobile field is empty
    if (mobile.trim() === '') {
      setMobileError('Mobile number is required');
      hasError = true;
    }

    // Check if password field is empty
    if (password.trim() === '') {
      setPasswordError('Password is required');
      hasError = true;
    }

    // If no errors, go to HomeScreen
    if (!hasError) {
      navigation.navigate('Home');
    }
  };

  return (
    <View style={styles.container}>
      {/* App name at top — same style as SplashScreen */}
      <View style={styles.logoArea}>
        <Text style={styles.appName}>DoctorApp</Text>
        <Text style={styles.subtitle}>Your health, simplified</Text>
      </View>

      <View style={styles.form}>
        {/* Mobile Number Input */}
        <TextInput
          style={styles.input}
          placeholder="Mobile Number"
          placeholderTextColor="#999"
          value={mobile}
          onChangeText={setMobile}     // Updates 'mobile' state as user types
          keyboardType="numeric"        // Shows number keyboard on phone
          maxLength={10}
        />
        {/* Error message — only shows if mobileError is not empty */}
        {mobileError !== '' && (
          <Text style={styles.errorText}>{mobileError}</Text>
        )}

        {/* Password Input */}
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}        // Hides password characters
        />
        {passwordError !== '' && (
          <Text style={styles.errorText}>{passwordError}</Text>
        )}

        {/* Login Button */}
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        {/* Link to Register */}
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.registerLink}>
            Don't have an account? <Text style={styles.registerLinkBold}>Register</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',     // White background
    paddingHorizontal: 24,
  },
  logoArea: {
    alignItems: 'center',
    marginTop: 70,
    marginBottom: 40,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a4a7a',               // Dark blue — matches splash screen brand color
  },
  subtitle: {
    fontSize: 14,
    color: '#aac4e0',
    marginTop: 6,
  },
  form: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,                // Rounded corners
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 4,                // Small space before error message
    color: '#333',
  },
  errorText: {
    color: 'red',                   // Red error text
    fontSize: 12,
    marginBottom: 10,
    marginLeft: 4,
  },
  loginButton: {
    backgroundColor: '#2c6fad',     // Blue button (as specified)
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
    width: '100%',                  // Full width
  },
  loginButtonText: {
    color: '#ffffff',               // White text
    fontSize: 16,
    fontWeight: 'bold',
  },
  registerLink: {
    textAlign: 'center',
    marginTop: 20,
    color: '#666',
    fontSize: 14,
  },
  registerLinkBold: {
    color: '#2c6fad',
    fontWeight: 'bold',
  },
});

export default LoginScreen;