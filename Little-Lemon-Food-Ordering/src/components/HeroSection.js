import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';

export default function HeroSection({ searchQuery, setSearchQuery }) {
  return (
    
      
        We are a family owned Mediterranean restaurant, focused on traditional 
        recipes served with a modern twist.
      
      
        
        
      
    
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    padding: 20,
    paddingTop: 0,
  },
  description: {
    color: colors.white,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 15,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 45,
    fontSize: 16,
    color: colors.darkGray,
  },
});