import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

export default function CategoryFilters({ activeFilters, toggleFilter }) {
  return (
    
      ORDER FOR DELIVERY!
      
        <TouchableOpacity
          style={[styles.filterButton, activeFilters.appetizers && styles.filterButtonActive]}
          onPress={() => toggleFilter('appetizers')}
        >
          
            Appetizers
          
        
        <TouchableOpacity
          style={[styles.filterButton, activeFilters.salads && styles.filterButtonActive]}
          onPress={() => toggleFilter('salads')}
        >
          
            Salads
          
        
        <TouchableOpacity
          style={[styles.filterButton, activeFilters.beverages && styles.filterButtonActive]}
          onPress={() => toggleFilter('beverages')}
        >
          
            Beverages
          
        
      
    
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.lightGray,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 15,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  filterButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
  },
  filterText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  filterTextActive: {
    color: colors.white,
  },
});