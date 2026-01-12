import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';

export default function CartScreen({ 
  navigation, 
  cart, 
  updateQuantity, 
  removeFromCart, 
  getCartTotal 
}) {
  const renderCartItem = ({ item }) => (
    
      
      
        {item.name}
        ${item.price}
      
      
        <TouchableOpacity
          style={styles.quantityButton}
          onPress={() => updateQuantity(item.id, -1)}
        >
          
        
        {item.quantity}
        <TouchableOpacity
          style={styles.quantityButton}
          onPress={() => updateQuantity(item.id, 1)}
        >
          
        
      
      <TouchableOpacity onPress={() => removeFromCart(item.id)}>
        
      
    
  );

  const handleCheckout = () => {
    alert(`Order placed successfully!\n\nTotal: $${getCartTotal().toFixed(2)}\n\nThank you for ordering from Little Lemon!`);
    navigation.goBack();
  };

  return (
    
      
        <TouchableOpacity onPress={() => navigation.goBack()}>
          
        
        Your Cart
        
      

      {cart.length === 0 ? (
        
          
          Your cart is empty
          Add some delicious items!
        
      ) : (
        <>
          <FlatList
            data={cart}
            renderItem={renderCartItem}
            keyExtractor={item => item.id.toString()}
            style={styles.list}
          />
          
            
              Total
              ${getCartTotal().toFixed(2)}
            
            
              Place Order
            
          
        </>
      )}
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  header: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 50,
  },
  emptyText: {
    fontSize: 20,
    color: colors.darkGray,
    marginTop: 20,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.darkGray,
    marginTop: 10,
  },
  list: {
    flex: 1,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: colors.white,
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 10,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 15,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  itemPrice: {
    fontSize: 14,
    color: colors.primary,
    marginTop: 5,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  quantityButton: {
    width: 30,
    height: 30,
    backgroundColor: colors.lightGray,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 15,
    color: colors.primary,
  },
  footer: {
    backgroundColor: colors.white,
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  checkoutButton: {
    backgroundColor: colors.secondary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },
});