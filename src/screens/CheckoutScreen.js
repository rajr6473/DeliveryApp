import React, { useState } from 'react';
import { View, TextInput, Text, Button, Alert } from 'react-native';
import { placeOrder } from '../api/apiClient';

export default function CheckoutScreen({ route, navigation }) {
  const [address, setAddress] = useState('');
  const { cart } = route.params;

  const handleCheckout = () => {
    const order = { userId: '1', items: cart, address, total: cart.reduce((s, i) => s + (i.price * (i.quantity || 1)), 0) };
    placeOrder(order).then(() => {
      Alert.alert('Order placed!');
      navigation.navigate('Orders');
    });
  };

  return (
    <View style={{ padding: 16 }}>
      <Text>Delivery Address:</Text>
      <TextInput value={address} onChangeText={setAddress} style={{ borderWidth: 1, marginVertical: 8, borderRadius: 4, padding: 8 }} />
      <Button title="Place Order" onPress={handleCheckout} />
    </View>
  );
}
