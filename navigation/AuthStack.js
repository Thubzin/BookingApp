import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnboardingScreen from '../screens/OnboardingScreen';
import SignInScreen from '../screens/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack({ setUserLoggedIn }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />

      <Stack.Screen name="SignIn">
        {(props) => <SignInScreen {...props} setUserLoggedIn={setUserLoggedIn} />}
      </Stack.Screen>

      <Stack.Screen name="SignUp">
        {(props) => <SignUpScreen {...props} setUserLoggedIn={setUserLoggedIn} />}
      </Stack.Screen>

      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
}
