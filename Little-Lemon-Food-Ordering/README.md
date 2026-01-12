# Little Lemon Restaurant App - React Native Project Structure

## Project Setup Instructions

### 1. Create React Native App with Expo

```bash
npx create-expo-app little-lemon-app
cd little-lemon-app
```

### 2. Install Dependencies

```bash
npx expo install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
npx expo install @react-native-async-storage/async-storage
npm install @expo/vector-icons
```

---

## Folder Structure

````
little-lemon-app/
├── assets/
│   ├── icon.png
│   └── splash.png
├── src/
│   ├── screens/
│   │   ├── OnboardingScreen.js
│   │   ├── HomeScreen.js
│   │   ├── ProfileScreen.js
│   │   └── CartScreen.js
│   ├── components/
│   │   ├── Header.js
│   │   ├── HeroSection.js
│   │   ├── CategoryFilters.js
│   │   ├── MenuList.js
│   │   └── MenuItem.js
│   ├── data/
│   │   └── menuData.js
│   ├── utils/
│   │   └── storage.js
│   ├── navigation/
│   │   └── AppNavigator.js
│   └── styles/
│       └── colors.js
├── App.js
├── app.json
└── package.json
##  Run Instructions

```bash
# Start the development server
npx expo start

# Run on iOS simulator
npx expo start --ios

# Run on Android emulator
npx expo start --android

# Run on physical device (scan QR code with Expo Go app)
````

---

## Features Implemented

✅ Onboarding Screen with user registration
✅ Home Screen with menu display
✅ Search functionality
✅ Category filters (Appetizers, Salads, Beverages)
✅ Profile Screen with edit capability
✅ Shopping Cart with add/remove/quantity
✅ Order placement
✅ Persistent storage with AsyncStorage
✅ Stack navigation between screens
✅ Responsive mobile design

---

## Dependencies Used

- `expo` - React Native framework
- `@react-navigation/native` - Navigation
- `@react-navigation/native-stack` - Stack navigation
- `@react-native-async-storage/async-storage` - Data persistence
- `@expo/vector-icons` - Icon library
