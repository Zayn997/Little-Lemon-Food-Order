import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import CategoryFilters from '../components/CategoryFilters';
import MenuList from '../components/MenuList';
import { menuData } from '../data/menuData';

export default function HomeScreen({ navigation, addToCart, cartCount }) {
  const [menuItems, setMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    appetizers: true,
    salads: true,
    beverages: true,
  });

  useEffect(() => {
    const allItems = [
      ...menuData.appetizers,
      ...menuData.salads,
      ...menuData.beverages,
    ];
    setMenuItems(allItems);
    setFilteredItems(allItems);
  }, []);

  useEffect(() => {
    let filtered = menuItems.filter((item) => {
      const matchesCategory = activeFilters[item.category];
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
    setFilteredItems(filtered);
  }, [activeFilters, searchQuery, menuItems]);

  const toggleFilter = (category) => {
    setActiveFilters((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  return (
    
      <Header
        onProfilePress={() => navigation.navigate('Profile')}
        onCartPress={() => navigation.navigate('Cart')}
        cartCount={cartCount}
      />
      
      
      
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});