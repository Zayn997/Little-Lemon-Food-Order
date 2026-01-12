import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '../App';
// Removed Checkbox import as it's not standard in Expo/RN core, implementing custom checkbox row

const Profile = () => {
  const { signOut } = useContext(AuthContext);

  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    emailNotifications: {
      orderStatuses: true,
      passwordChanges: true,
      specialOffers: true,
      newsletter: true,
    },
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const userData = await AsyncStorage.getItem('userToken');
      const savedProfile = await AsyncStorage.getItem('userProfile');

      let parsedData = {};

      if (userData) {
          const user = JSON.parse(userData);
          parsedData = { ...parsedData, ...user };
      }

      if (savedProfile) {
          parsedData = { ...parsedData, ...JSON.parse(savedProfile) };
      }

      setProfile((prev) => ({
        ...prev,
        ...parsedData,
      }));

    } catch (e) {
      console.error(e);
    }
  };

  const updateProfile = (key, value) => {
    setProfile((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const toggleNotification = (key) => {
    setProfile((prev) => ({
      ...prev,
      emailNotifications: {
        ...prev.emailNotifications,
        [key]: !prev.emailNotifications[key],
      },
    }));
  };

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem('userProfile', JSON.stringify(profile));
      Alert.alert('Success', 'Profile changes saved!');
    } catch (e) {
      Alert.alert('Error', 'Failed to save changes');
    }
  };

  const handleLogout = () => {
    signOut();
  };

  const CheckboxRow = ({ label, value, onPress }) => (
    <TouchableOpacity style={styles.checkboxRow} onPress={onPress}>
        <View style={[styles.checkbox, value && styles.checkboxChecked]} />
        <Text style={styles.checkboxLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Personal information</Text>
        <Text style={styles.avatarLabel}>Avatar</Text>
        <View style={styles.avatarContainer}>
            <View style={styles.avatarPlaceholder}>
             <Text style={styles.avatarInitials}>
                 {profile.firstName ? profile.firstName[0] : ''}{profile.lastName ? profile.lastName[0] : ''}
             </Text>
            </View>
            <TouchableOpacity style={styles.changeButton}>
                <Text style={styles.changeButtonText}>Change</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.removeButton}>
                <Text style={styles.removeButtonText}>Remove</Text>
            </TouchableOpacity>
        </View>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>First name</Text>
        <TextInput
          style={styles.input}
          value={profile.firstName}
          onChangeText={(text) => updateProfile('firstName', text)}
        />

        <Text style={styles.label}>Last name</Text>
        <TextInput
          style={styles.input}
          value={profile.lastName}
          onChangeText={(text) => updateProfile('lastName', text)}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={profile.email}
          onChangeText={(text) => updateProfile('email', text)}
          keyboardType="email-address"
        />

        <Text style={styles.label}>Phone number</Text>
        <TextInput
          style={styles.input}
          value={profile.phoneNumber}
          onChangeText={(text) => updateProfile('phoneNumber', text)}
          keyboardType="phone-pad"
        />
      </View>

      <View style={styles.notifications}>
        <Text style={styles.sectionTitle}>Email notifications</Text>

        <CheckboxRow
            label="Order statuses"
            value={profile.emailNotifications.orderStatuses}
            onPress={() => toggleNotification('orderStatuses')}
        />
        <CheckboxRow
            label="Password changes"
            value={profile.emailNotifications.passwordChanges}
            onPress={() => toggleNotification('passwordChanges')}
        />
        <CheckboxRow
            label="Special offers"
            value={profile.emailNotifications.specialOffers}
            onPress={() => toggleNotification('specialOffers')}
        />
        <CheckboxRow
            label="Newsletter"
            value={profile.emailNotifications.newsletter}
            onPress={() => toggleNotification('newsletter')}
        />
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Log out</Text>
      </TouchableOpacity>

      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.discardButton} onPress={loadProfile}>
            <Text style={styles.discardButtonText}>Discard changes</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save changes</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  avatarLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F4CE14', // Little Lemon Yellow
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarInitials: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  changeButton: {
    backgroundColor: '#495E57',
    padding: 10,
    borderRadius: 8,
    marginRight: 10,
  },
  changeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  removeButton: {
    borderWidth: 1,
    borderColor: '#495E57',
    padding: 10,
    borderRadius: 8,
  },
  removeButtonText: {
    color: '#495E57',
  },
  form: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
    marginTop: 10,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  notifications: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#495E57',
    borderRadius: 4,
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#495E57',
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#333',
  },
  logoutButton: {
    backgroundColor: '#F4CE14',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#d4a012',
  },
  logoutButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  actionButtons: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginBottom: 40,
  },
  discardButton: {
      padding: 10,
      borderWidth: 1,
      borderColor: '#495E57',
      borderRadius: 8,
      width: '45%',
      alignItems: 'center',
  },
  discardButtonText: {
      color: '#495E57',
  },
  saveButton: {
      padding: 10,
      backgroundColor: '#495E57',
      borderRadius: 8,
      width: '45%',
      alignItems: 'center',
  },
  saveButtonText: {
      color: '#fff',
  }
});

export default Profile;
