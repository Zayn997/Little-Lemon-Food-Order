import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CartScreen from '../screens/CartScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator({ 
  userData, 
  onSave, 
  onLogout,
  cart,
  addToCart,
  updateQuantity,
  removeFromCart,
  getCartTotal,
  getCartItemCount
}) {
  return (
    
      
        
          {(props) => (
            
          )}
        
        
          {(props) => (
            
          )}
        
        
          {(props) => (
            
          )}
        
      
    
  );
}