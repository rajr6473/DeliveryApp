import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import api from '../../services/api'; // Adjust path if needed
import { useNavigation } from '@react-navigation/native'; // assuming react-navigation is set up


export default function RegisterScreen({ navigation }) {
  // State variables
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [mobile, setMobile] = useState('');
  const [userType, setUserType] = useState('user');
  const [role, setRole] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [gstNumber, setGstNumber] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [occupation, setOccupation] = useState('');
  const [annualIncome, setAnnualIncome] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  
  const userTypes = ['agent', 'user'];
  const roles = ['agent_role', 'user_role']; // Update as needed

  const handleRegister = async () => {
    setError('');
    setSuccess('');
    // Basic presence validation
  if (
    !firstName || !lastName || !email || !password ||
    !passwordConfirmation || !mobile || !userType || !role ||
    !address || !city || !state || !panNumber || !gstNumber ||
    !dob || !gender || !occupation || !annualIncome
  ) {
    setError('Please fill all required fields');
    return;
  }

  const payload = {
    first_name: firstName,
    last_name: lastName,
    email,
    password,
    password_confirmation: passwordConfirmation,
    mobile,
    user_type: userType,
    role,
    address,
    city,
    state,
    pan_number: panNumber,
    gst_number: gstNumber,
    date_of_birth: dob,
    gender,
    occupation,
    annual_income: annualIncome
  };
    try {
      console.log('Register payload:', payload);
      const response = await api.register(payload);
      console.log('Register response:', response);
      if (response.success) {
            setSuccess('Registration successful! Navigating to login screen...');
            setTimeout(() => {
                navigation.navigate('Login');
            }, 3000); // waits for 3 seconds (3000 ms)
        } else {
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
        <TextInput style={styles.input} placeholder="First Name" value={firstName} onChangeText={setFirstName} />
        <TextInput style={styles.input} placeholder="Last Name" value={lastName} onChangeText={setLastName} />
        <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
        <TextInput style={styles.input} placeholder="Password Confirmation" secureTextEntry value={passwordConfirmation} onChangeText={setPasswordConfirmation} />
        <TextInput style={styles.input} placeholder="Mobile" value={mobile} onChangeText={setMobile} />

        <Text style={styles.label}>User Type</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={userType}
            onValueChange={setUserType}
            style={styles.picker}
            itemStyle={styles.pickerItem}
          >
            {userTypes.map(t => (
              <Picker.Item label={t} value={t} key={t} />
            ))}
          </Picker>
        </View>

        <Text style={styles.label}>Role</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={role}
            onValueChange={setRole}
            style={styles.picker}
            itemStyle={styles.pickerItem}
          >
            {roles.map(r => (
              <Picker.Item label={r} value={r} key={r} />
            ))}
          </Picker>
        </View>

        <TextInput style={styles.input} placeholder="Address" value={address} onChangeText={setAddress} />
        <TextInput style={styles.input} placeholder="City" value={city} onChangeText={setCity} />
        <TextInput style={styles.input} placeholder="State" value={state} onChangeText={setState} />
        <TextInput style={styles.input} placeholder="PAN Number" value={panNumber} onChangeText={setPanNumber} />
        <TextInput style={styles.input} placeholder="GST Number" value={gstNumber} onChangeText={setGstNumber} />
        <TextInput style={styles.input} placeholder="Date of Birth (YYYY-MM-DD)" value={dob} onChangeText={setDob} />
        <TextInput style={styles.input} placeholder="Gender" value={gender} onChangeText={setGender} />
        <TextInput style={styles.input} placeholder="Occupation" value={occupation} onChangeText={setOccupation} />
        <TextInput style={styles.input} placeholder="Annual Income" value={annualIncome} onChangeText={setAnnualIncome} keyboardType="numeric" />

        {error ? <Text style={styles.error}>{error}</Text> : null}
        {success ? <Text style={styles.success}>{success}</Text> : null}

        <Button title="Register" onPress={handleRegister} />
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
