import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  TextInput,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import debounce from 'lodash.debounce';

import {
  createTable,
  getMenuItems,
  saveMenuItems,
  filterByQueryAndCategories,
} from '../utils/database';

const sections = ['starters', 'mains', 'desserts', 'drinks'];

const Home = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [data, setData] = useState([]);
  const [searchBarText, setSearchBarText] = useState('');
  const [query, setQuery] = useState('');
  const [filterSelections, setFilterSelections] = useState(
    sections.map(() => false)
  );
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        await createTable();
        let menuItems = await getMenuItems();

        if (!menuItems.length) {
          const response = await fetch(
            'https://raw.githubusercontent.com/Meta-Mobile-Developer-PC/Working-With-Data-API/main/capstone.json'
          );
          const json = await response.json();
          menuItems = json.menu.map((item) => ({
            ...item,
            category: item.category.title ? item.category.title : item.category // Handle potential data structure diffs
          }));
          await saveMenuItems(menuItems);
        }

        setData(menuItems);

        // Load profile info for avatar
        // Since we didn't implement image picking completely, we just use placeholder logic
        // But let's check if we had any image logic in Profile (we didn't fully implement it there either)

      } catch (e) {
        Alert.alert(e.message);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const activeCategories = sections.filter((s, i) => {
          if (filterSelections.every((item) => item === false)) {
            return true; // No filter selected = all selected
          }
          return filterSelections[i];
        });

        // Use the query state which is debounced
        const menuItems = await filterByQueryAndCategories(
          query,
          activeCategories
        );
        setData(menuItems);
      } catch (e) {
        Alert.alert(e.message);
      }
    })();
  }, [filterSelections, query]);

  const lookup = useCallback((q) => {
    setQuery(q);
  }, []);

  const debouncedLookup = useMemo(() => debounce(lookup, 500), [lookup]);

  const handleSearchChange = (text) => {
    setSearchBarText(text);
    debouncedLookup(text);
  };

  const handleFiltersChange = (index) => {
    const arrayCopy = [...filterSelections];
    arrayCopy[index] = !filterSelections[index];
    setFilterSelections(arrayCopy);
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View style={styles.itemBody}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.itemPrice}>${item.price}</Text>
      </View>
      <Image
        style={styles.itemImage}
        source={{
          uri: `https://github.com/Meta-Mobile-Developer-PC/Working-With-Data-API/blob/main/images/${item.image}?raw=true`,
        }}
      />
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Image
          source={require('../assets/little-lemon-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <TouchableOpacity
          style={styles.avatar}
          onPress={() => navigation.navigate('Profile')}
        >
             <View style={styles.avatarPlaceholder} />
             {/* Placeholder for avatar image */}
        </TouchableOpacity>
      </View>

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Little Lemon</Text>
        <Text style={styles.heroSubtitle}>Chicago</Text>
        <View style={styles.heroBody}>
          <Text style={styles.heroText}>
            We are a family owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </Text>
          <Image
            source={require('../assets/hero-image.png')}
            style={styles.heroImage}
          />
        </View>
        <View style={styles.searchBar}>
            <View style={styles.searchIconPlaceholder} />
            <TextInput
                style={styles.searchInput}
                placeholder="Search"
                placeholderTextColor="#333"
                value={searchBarText}
                onChangeText={handleSearchChange}
            />
        </View>
      </View>

      <View style={styles.filters}>
        <Text style={styles.sectionsTitle}>ORDER FOR DELIVERY!</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {sections.map((section, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.filterButton,
                filterSelections[index] && styles.filterButtonActive,
              ]}
              onPress={() => handleFiltersChange(index)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  filterSelections[index] && styles.filterButtonTextActive,
                ]}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    position: 'relative',
  },
  logo: {
    height: 40,
    width: 150,
  },
  avatar: {
    position: 'absolute',
    right: 20,
    top: 15,
  },
  avatarPlaceholder: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: '#F4CE14',
  },
  hero: {
    backgroundColor: '#495E57',
    padding: 20,
  },
  heroTitle: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#F4CE14',
    fontFamily: 'serif',
  },
  heroSubtitle: {
    fontSize: 30,
    color: '#fff',
    fontFamily: 'serif',
    marginBottom: 10,
  },
  heroBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  heroText: {
    color: '#fff',
    fontSize: 16,
    maxWidth: '60%',
  },
  heroImage: {
    width: 120,
    height: 120,
    borderRadius: 16,
  },
  searchBar: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIconPlaceholder: {
      width: 20,
      height: 20,
      backgroundColor: '#333',
      marginRight: 10,
      borderRadius: 10,
  },
  searchInput: {
      fontSize: 16,
      flex: 1,
  },
  filters: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  sectionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  filterButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#EDEFEE',
    borderRadius: 16,
    marginRight: 15,
  },
  filterButtonActive: {
    backgroundColor: '#495E57',
  },
  filterButtonText: {
    color: '#495E57',
    fontWeight: 'bold',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  item: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
  },
  itemBody: {
    flex: 1,
    paddingRight: 10,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  itemDescription: {
    color: '#666',
    marginBottom: 10,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#495E57',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 0,
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginHorizontal: 20,
  },
});

export default Home;
