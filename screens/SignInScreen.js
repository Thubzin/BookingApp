import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function SignInScreen({ navigation, setUserLoggedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = () => {
    // Dummy login logic
    if (email === 'test@test.com' && password === '123456') {
      setUserLoggedIn(true); // Switch to MainTabs
    } else {
      Alert.alert('Login failed', 'Invalid email or password');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Sign In</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, borderColor: '#ccc', marginBottom: 15, padding: 10 }}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, borderColor: '#ccc', marginBottom: 15, padding: 10 }}
      />

      <TouchableOpacity
        onPress={handleSignIn}
        style={{ backgroundColor: '#007AFF', padding: 15, alignItems: 'center', borderRadius: 8 }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Sign In</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('SignUp')} style={{ marginTop: 15 }}>
        <Text style={{ color: '#007AFF' }}>Don't have an account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}
