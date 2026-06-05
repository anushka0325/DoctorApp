// RegisterScreen.js
// New user registration form with 5 fields + validation.
// On success: navigate back to Login with a success message.

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,   // Allows the page to scroll when keyboard appears
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const RegisterScreen = () => {
  const navigation = useNavigation();

  // One useState for each input field
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // One useState for each field's error message
  const [fullNameError, setFullNameError] = useState('');
  const [mobileNumberError, setMobileNumberError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  const handleRegister = () => {
    // Step 1: Clear all previous errors
    setFullNameError('');
    setMobileNumberError('');
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');

    // Step 2: Validate each field
    let hasError = false;

    if (fullName.trim() === '') {
      setFullNameError('Full name is required');
      hasError = true;
    }

    if (mobileNumber.trim() === '') {
      setMobileNumberError('Mobile number is required');
      hasError = true;
    }

    if (email.trim() === '') {
      setEmailError('Email is required');
      hasError = true;
    }

    if (password.trim() === '') {
      setPasswordError('Password is required');
      hasError = true;
    }

    if (confirmPassword.trim() === '') {
      setConfirmPasswordError('Please confirm your password');
      hasError = true;
    }

    // Step 3: Check if passwords match (only if both are filled)
    if (
      password.trim() !== '' &&
      confirmPassword.trim() !== '' &&
      password !== confirmPassword
    ) {
      setConfirmPasswordError('Passwords do not match');
      hasError = true;
    }

    // Step 4: If everything is valid, go back to Login
    if (!hasError) {
      // navigate('Login') goes back AND we pass a param 'registered: true'
      // so LoginScreen can optionally show a success message
      navigation.navigate('Login', { registered: true });
    }
  };

  return (
    // ScrollView wraps everything so it scrolls when keyboard appears
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"  // Tapping button closes keyboard
    >
      {/* App branding at top */}
      <View style={styles.logoArea}>
        <Text style={styles.appName}>DoctorApp</Text>
        <Text style={styles.subtitle}>Create your account</Text>
      </View>

      {/* Full Name */}
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        placeholderTextColor="#999"
        value={fullName}
        onChangeText={setFullName}
      />
      {fullNameError !== '' && (
        <Text style={styles.errorText}>{fullNameError}</Text>
      )}

      {/* Mobile Number */}
      <TextInput
        style={styles.input}
        placeholder="Mobile Number"
        placeholderTextColor="#999"
        value={mobileNumber}
        onChangeText={setMobileNumber}
        keyboardType="numeric"
        maxLength={10}
      />
      {mobileNumberError !== '' && (
        <Text style={styles.errorText}>{mobileNumberError}</Text>
      )}

      {/* Email */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"       // Shows email keyboard
        autoCapitalize="none"              // Don't auto-capitalize email
      />
      {emailError !== '' && (
        <Text style={styles.errorText}>{emailError}</Text>
      )}

      {/* Password */}
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#999"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />
      {passwordError !== '' && (
        <Text style={styles.errorText}>{passwordError}</Text>
      )}

      {/* Confirm Password */}
      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        placeholderTextColor="#999"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry={true}
      />
      {confirmPasswordError !== '' && (
        <Text style={styles.errorText}>{confirmPasswordError}</Text>
      )}

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitButton} onPress={handleRegister}>
        <Text style={styles.submitButtonText}>Register</Text>
      </TouchableOpacity>

      {/* Link back to Login */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.loginLink}>
          Already have an account? <Text style={styles.loginLinkBold}>Login</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    backgroundColor: '#ffffff',
  },
  container: {
    paddingHorizontal: 24,
    paddingBottom: 40,              // Space at bottom so last element isn't cut off
  },
  logoArea: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a4a7a',
  },
  subtitle: {
    fontSize: 14,
    color: '#aac4e0',
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 4,
    color: '#333',
    marginTop: 10,                  // Space between fields
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginBottom: 2,
    marginLeft: 4,
  },
  submitButton: {
    backgroundColor: '#2c6fad',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
    width: '100%',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginLink: {
    textAlign: 'center',
    marginTop: 20,
    color: '#666',
    fontSize: 14,
  },
  loginLinkBold: {
    color: '#2c6fad',
    fontWeight: 'bold',
  },
});

export default RegisterScreen;