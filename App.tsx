//npx @react-native-community/cli init HorseBookingApp


/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { SafeAreaProvider } from 'react-native-safe-area-context';
import React from 'react';
import { Text } from 'react-native';
import Header from './src/screens/Header/Header';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import GeneralInfo from './src/screens/info/GeneralInfo';
import HomeScreen from './src/screens/HomeScreen/HomeScreen';
import MainStack from './src/Navigation/mainStack';

const Stack = createStackNavigator();

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <MainStack />
      </NavigationContainer>
    </SafeAreaProvider>
  );
};



export default App;


// cd /d f:\MyProjects\HorseBookingApp
// npx react-native start --reset-cache
// npx react-native start
// adb devices
// adb reverse tcp:8081 tcp:8081
// npx react-native run-android