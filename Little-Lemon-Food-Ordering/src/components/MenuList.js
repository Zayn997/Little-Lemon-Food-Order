import React from 'react';
import { FlatList, Text, View, StyleSheet } from 'react-native';
import MenuItem from './MenuItem';
import { colors } from '../styles/colors';

export default function MenuList({ items, onAddToCart }) {
  if (items.length === 0) {
    return (
      
        No menu items found
      
    );
  }

  return (
    <FlatList
      data={items}
      renderItem={({ item }) => }
      keyExtractor={item => item.id.toString()}
    />
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 50,
  },
  emptyText: {
    fontSize: 16,
    color: colors.darkGray,
  },
});