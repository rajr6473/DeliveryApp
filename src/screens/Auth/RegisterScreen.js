import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import api from '../../services/api'; // Adjust path if needed
import { useNavigation } from '@react-navigation/native'; // assuming react-navigation is set up


export default function RegisterScreen({ navigation }) {
  // State variables
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  

  
  
  const handleRegister = async () => {
    // setLoading(true);
    setError('');
    setSuccess('');
    // Basic presence validation
  if (
    !firstName  || !email || !password ||
    !passwordConfirmation || !mobile  || !address
  ) {
    setLoading(false);
    setError('Please fill all required fields');
    return;
  }

  const payload = {
    name: firstName,
    email,
    password,
    // password_confirmation: passwordConfirmation,
    phone_number: mobile,
    role: 'customer',
    address,
  };
    try {
      console.log('Register payload:', payload);
      const response = await api.register(payload);
      console.log('Register response:', response);
      if (response && response.token) {
            setSuccess('Registration successful! Navigating to login screen...');
            // setLoading(false);
            setTimeout(() => {
                navigation.navigate('Login');
            }, 3000); // waits for 3 seconds (3000 ms)
        } else {
          // setLoading(false);
        console.log('Registration error response:', response);
        setError(response.message || 'Registration failed');
      }
    } catch (e) {
      setError(
        e.response?.data?.errors?.join('\n') ||
        e.response?.data?.message ||
        e.message ||
        'Unknown error occurred'
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Register</Text>
      <TouchableOpacity
        style={{ marginBottom: 16}}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={{ fontSize: 16, color: '#007bff' }}>← Back</Text>
      </TouchableOpacity>
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        keyboardShouldPersistTaps="handled"
      >
        <TextInput style={styles.input} placeholder="Name" value={firstName} onChangeText={setFirstName} />
        <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
        <TextInput style={styles.input} placeholder="Password Confirmation" secureTextEntry value={passwordConfirmation} onChangeText={setPasswordConfirmation} />
        <TextInput style={styles.input} placeholder="Mobile" value={mobile} onChangeText={setMobile} />


        <TextInput style={styles.input} placeholder="Address" value={address} onChangeText={setAddress} />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {success ? <Text style={styles.success}>{success}</Text> : null}

        <Button title="Sign up" disabled={loading} onPress={handleRegister} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginVertical: 16, textAlign: 'center' },
  scrollContent: { padding: 18, paddingBottom: 40 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 7, padding: 10, marginBottom: 10, backgroundColor: '#fff' },
  label: { marginBottom: 4, fontWeight: '500', marginTop: 8 },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 7,
    marginBottom: 10,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  picker: { height: 50, width: '100%' },
  pickerItem: { fontSize: 16 },
  error: { color: 'red', marginBottom: 10 },
  success: { color: 'green', marginBottom: 10 },
});
