import * as React from 'react';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';

import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { RootStackParamList } from './app/_types/types';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import LoginScreen from './app/login/index';
import EmailLoginScreen from './app/login/EmailLogin';
import EmailRegistrationScreen from './app/registration/index';
import PrivacyScreen from './app/privacy/index';
import EmailResetPasswordScreen from './app/login/EmailResetPassword';
import NewPasswordScreen from './app/login/NewPassword';
import CompleteProfile from './app/completeProfile/CompleteProfile';
import SyncData from './app/syncData/index';
import CarePlanPreview from './app/carePlan/CarePlanPreview';
import HomeTabs from './app/tabs/HomeTabs';
import HomePage from './app/home/HomePage';
// Import vector icons
import 'react-native-vector-icons/Ionicons';
import 'react-native-vector-icons/MaterialIcons';

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 5 * 60 * 1000 } } });

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootStack() {
  return (
    <Stack.Navigator initialRouteName="HomeTabs">
      <Stack.Screen name="Login" component={LoginScreen} options={{headerShown: false}} />
      <Stack.Screen name="HomeTabs" component={HomeTabs} options={{headerShown: false}} />
      <Stack.Screen name="CarePlanPreview" component={CarePlanPreview} options={{headerShown: false}} />
      <Stack.Screen name="Home" component={HomePage} options={{headerShown: false}} />
      <Stack.Screen name="CompleteProfile" component={CompleteProfile} options={{headerShown: false}} />
      <Stack.Screen name="SyncData" component={SyncData} options={{headerShown: false}} />
      <Stack.Screen name="Privacy" component={PrivacyScreen} options={{headerShown: false}} />
      <Stack.Screen name="EmailLogin" component={EmailLoginScreen} options={{headerShown: false}} />
      <Stack.Screen name="EmailRegistration" component={EmailRegistrationScreen} options={{headerShown: false}} />
      <Stack.Screen name="EmailResetPassword" component={EmailResetPasswordScreen} options={{headerShown: false}} />
      <Stack.Screen name="NewPassword" component={NewPasswordScreen} options={{headerShown: false}} />
    </Stack.Navigator>
  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <View style={styles.container}>
          <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          <RootStack />
        </View>
      </NavigationContainer>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;