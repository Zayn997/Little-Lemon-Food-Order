import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

export default function MenuItem({ item, onAddToCart }) {
  return (
    
      
        {item.name}
        
          {item.description}
        
        
          ${item.price}
          <TouchableOpacity style={styles.addButton} onPress={() => onAddToCart(item)}>
            Add
          
        
      
      
    
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  content: {
    flex: 1,
    marginRight: 15,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: colors.darkGray,
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  addButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 15,
  },
  addButtonText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
});