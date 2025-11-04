import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function SignUpScreen({ navigation, setUserLoggedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    if (email && password) {
      setUserLoggedIn(true); // Switch to MainTabs
    } else {
      Alert.alert('Sign Up failed', 'Please enter email and password');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Sign Up</Text>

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
        onPress={handleSignUp}
        style={{ backgroundColor: '#007AFF', padding: 15, alignItems: 'center', borderRadius: 8 }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('SignIn')} style={{ marginTop: 15 }}>
        <Text style={{ color: '#007AFF' }}>Already have an account? Sign In</Text>
      </TouchableOpacity>
    </View>
  );
}
