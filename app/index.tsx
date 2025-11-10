import Header from '@/components/Header';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
const TITLE = 'Вход'

export default function LoginScreen() {
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const handleLogin = () => {
    router.replace('/(tabs)/chats');
  };

  return (
    <View style={styles.container}>
      <Header title={TITLE}/>
      <KeyboardAvoidingView style={styles.contentContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <TextInput 
          placeholder='Логин'
          style={styles.input}
          value={login}
          onChangeText={setLogin}
          placeholderTextColor='white'
        />
        <TextInput 
          placeholder='Пароль'
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholderTextColor='white'
        />
        <TouchableOpacity onPress={handleLogin} style={styles.button} disabled={!login || !password}>
          <Text style={styles.buttonText}>Войти</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#07080C',
    gap: 16,
  },
  input: {
    width: '80%',
    borderRadius: 12,
    height: 44,
    backgroundColor: '#1D212F',
    paddingLeft: 12,
    color: 'white',
  },
  button: {
    width: '80%',
    display: 'flex',
    textAlign: 'center',
    justifyContent: 'center',
    backgroundColor: '#252C48',
    borderRadius: 12,
    height: 44,
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
  }
})
