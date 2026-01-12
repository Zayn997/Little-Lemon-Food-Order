import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import OnboardingScreen from './src/screens/OnboardingScreen';
import AppNavigator from './src/navigation/AppNavigator';
import { storage } from './src/utils/storage';

export default function App() {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [userData, setUserData] = useState({
    firstName: '',
    email: '',
    lastName: '',
    phoneNumber: '',
  });
  const [cart, setCart] = useState([]);

  useEffect(() => {
    checkOnboarding();
  }, []);

  const checkOnboarding = async () => {
    const stored = await storage.getUser();
    if (stored) {
      setUserData(stored);
      setIsOnboarded(true);
    }
  };

  const handleOnboardingComplete = async (data) => {
    await storage.saveUser(data);
    setUserData(data);
    setIsOnboarded(true);
  };

  const handleSave = async (data) => {
    await storage.saveUser(data);
    setUserData(data);
  };

  const handleLogout = async () => {
    await storage.removeUser();
    setUserData({ firstName: '', email: '', lastName: '', phoneNumber: '' });
    setCart([]);
    setIsOnboarded(false);
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, change) => {
    setCart(cart.map(item => {
      if (item.id === itemId) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  if (!isOnboarded) {
    return (
      <>
        
        
      </>
    );
  }

  return (
    <>
      
      
    </>
  );
}