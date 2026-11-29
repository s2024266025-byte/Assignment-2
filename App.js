

import React, { useState } from 'react';
import { Alert } from 'react-native';
import SignUpScreen from './screens/SignUpScreen';
import LoginScreen from './screens/LoginScreen';

export default function App() {
  const [screen, setScreen] = useState('signup'); // first run shows SignUp
  const [users, setUsers] = useState([]);          // array of user objects

  const handleRegister = (newUser) => {
    const exists = users.some((u) => u.email === newUser.email);
    if (exists) {
      Alert.alert('Error', 'This email is already registered');
      return;
    }
    setUsers([...users, newUser]);
    Alert.alert('Success', 'Account created. Please log in.');
    setScreen('login');
  };

  if (screen === 'signup') {
    return (
      <SignUpScreen
        onRegister={handleRegister}
        goToLogin={() => setScreen('login')}
      />
    );
  }

  return (
    <LoginScreen
      users={users}
      goToSignUp={() => setScreen('signup')}
    />
  );
}