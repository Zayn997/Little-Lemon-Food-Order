import AsyncStorage from '@react-native-async-storage/async-storage';

export const storage = {
  saveUser: async (userData) => {
    try {
      await AsyncStorage.setItem('littleLemonUser', JSON.stringify(userData));
    } catch (error) {
      console.error('Error saving user:', error);
    }
  },
  
  getUser: async () => {
    try {
      const stored = await AsyncStorage.getItem('littleLemonUser');
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  },
  
  removeUser: async () => {
    try {
      await AsyncStorage.removeItem('littleLemonUser');
    } catch (error) {
      console.error('Error removing user:', error);
    }
  }
};