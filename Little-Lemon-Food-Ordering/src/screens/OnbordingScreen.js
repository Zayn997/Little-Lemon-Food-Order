import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { colors } from '../styles/colors';

export default function OnboardingScreen({ onComplete }) {
  const [userData, setUserData] = useState({
    firstName: '',
    email: '',
    lastName: '',
    phoneNumber: '',
  });

  const isValid = userData.firstName.trim() && userData.email.trim();

  const handleComplete = () => {
    if (isValid) {
      onComplete(userData);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      
        
          🍋
          Little Lemon
          Chicago
        

        
          Welcome! Please enter your details to get started.
        

        
          <TextInput
            style={styles.input}
            placeholder="First Name *"
            value={userData.firstName}
            onChangeText={(text) => setUserData({ ...userData, firstName: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="Email *"
            value={userData.email}
            onChangeText={(text) => setUserData({ ...userData, email: text })}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Last Name"
            value={userData.lastName}
            onChangeText={(text) => setUserData({ ...userData, lastName: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            value={userData.phoneNumber}
            onChangeText={(text) => setUserData({ ...userData, phoneNumber: text })}
            keyboardType="phone-pad"
          />
        
      

      
        Next
      
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    fontSize: 80,
    marginBottom: 10,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  subtitle: {
    fontSize: 16,
    color: colors.lightGray,
    marginTop: 5,
  },
  welcomeText: {
    color: colors.white,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },
  form: {
    gap: 15,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: colors.secondary,
    padding: 20,
    margin: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: colors.darkGray,
    opacity: 0.5,
  },
  buttonText: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },
});