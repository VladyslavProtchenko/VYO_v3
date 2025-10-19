import { Text, View } from 'react-native';
import "./global.css"
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './app/login';
import { RootStackParamList } from './app/_types/types';
import Home from './app/home';
import EmailLogin from './app/login/EmailLogin';
import EmailRegistration from './app/registration/index';
import EmailResetPassword from './app/login/EmailResetPassword';
import Intro from './app/intro/Intro';
import CompleteProfile from './app/completeProfile/CompleteProfile';
import Calendar from './app/calendar/calendar';
const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        <Stack.Screen name="EmailLogin" component={EmailLogin} options={{ headerShown: false }} />
        <Stack.Screen name="EmailRegistration" component={EmailRegistration} options={{ headerShown: false }} />
        <Stack.Screen name="EmailResetPassword" component={EmailResetPassword} options={{ headerShown: false }} />
        <Stack.Screen name="Intro" component={Intro} options={{ headerShown: false }} />
        <Stack.Screen name="CompleteProfile" component={CompleteProfile} options={{ headerShown: false }} />
        <Stack.Screen name="Calendar" component={Calendar} options={{ headerShown: false }} />
        {/* <Stack.Screen name="Details" component={Logout} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}


export default App;
