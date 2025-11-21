import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';

export default function SettingsScreen1() {
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  return (
    <View style={{ padding: 16 }}>
      <Text>Email:</Text>
      <TextInput value={email} onChangeText={setEmail} style={{ borderWidth: 1, borderRadius: 4, marginBottom: 12, padding: 8 }} />
      <Text>Delivery Address:</Text>
      <TextInput value={address} onChangeText={setAddress} style={{ borderWidth: 1, borderRadius: 4, padding: 8 }} />
    </View>
  );
}
