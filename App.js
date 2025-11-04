import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View, ActivityIndicator } from 'react-native';
import AuthStack from './navigation/AuthStack';
import MainTabs from './navigation/MainTabs';

export default function App() {
  const [userLoggedIn, setUserLoggedIn] = useState(false);

  return (
    <NavigationContainer>
      {userLoggedIn ? (
        <MainTabs />
      ) : (
        <AuthStack setUserLoggedIn={setUserLoggedIn} />
      )}
    </NavigationContainer>
  );
}
