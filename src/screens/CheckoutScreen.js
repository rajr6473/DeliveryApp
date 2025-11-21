import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useCart } from '../context/CartContext'; // update path as needed
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import moment from 'moment'; // if not installed: npm install moment



const CheckoutScreen = ({ route, navigation }) => {
  // Receives cart as a param from previous screen
  const { cart } = route.params;
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('COD'); // "COD" or "Online"
  const { clearCart } = useCart(); // Access clearCart from context
  const { getToken, user } = useContext(AuthContext);

  // Calculate total amount
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  // Handle placing order

const handlePlaceOrder = async () => {
  if (!address.trim()) {
    Alert.alert('Enter address', 'Please enter a delivery address.');
    return;
  }
  
  try {
    const token = await getToken();
    // Items mapping
    const items = cart.map(item => ({
      product_id: item.id,
      quantity: item.quantity,
      price: item.price,
      unit: item.unit
    }));

    // Delivery date = tomorrow
    const tomorrow = moment().add(1, 'day').format('YYYY-MM-DD');
    
    // Payment method
    const payment_method = payment === 'COD' ? 'cash' : 'online';

    // Compose payload as per API
    const payload = {
      customer_id: user.customer_id,
      items,
      delivery_date: tomorrow,
      delivery_time_slot: "morning", // Adjust as needed
      notes: "", // Add address or notes as needed
      payment_method
    };
    console.log('Placing order with payload:', payload);
    // Call API
    await api.placeOrder(token, payload);
    Alert.alert('Order Submitted', 
       payment === 'COD'
        ? 'Pay on Delivery'
        : 'Online Payment'
    );
    clearCart();
    navigation.navigate('Orders'); // or your order confirmation page
  } catch (error) {
    Alert.alert('Order failed', 'Please try again.');
  }
};

  const handleCancel = () => {
    navigation.navigate('Cart');
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemRow}>
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.itemQty}>x{item.quantity}</Text>
      <Text style={styles.itemPrice}>₹{item.price * item.quantity}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout</Text>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Delivery Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter delivery address"
          value={address}
          onChangeText={setAddress}
        />

        <Text style={styles.sectionTitle}>Payment Options</Text>
        <View style={styles.radioRow}>
          <TouchableOpacity
            style={[
              styles.radioButton,
              payment === 'COD' && styles.radioButtonSelected,
            ]}
            onPress={() => setPayment('COD')}
          >
            <Text style={styles.radioLabel}>Pay on Delivery</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.radioButton,
              payment === 'Online' && styles.radioButtonSelected,
            ]}
            onPress={() => setPayment('Online')}
          >
            <Text style={styles.radioLabel}>Online Payment</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Order Summary</Text>
        <FlatList
          data={cart}
          keyExtractor={(item, idx) => (item.id ? item.id.toString() : idx.toString())}
          renderItem={renderItem}
        />

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>₹{totalAmount}</Text>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: '#E11D48' }]}
            onPress={handleCancel}
          >
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handlePlaceOrder}
          >
            <Text style={styles.buttonText}>Place Order</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9', padding: 22 },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 16, alignSelf: 'center', color: '#2E2E2E' },
  card: { backgroundColor: '#FFF', borderRadius: 12, padding: 18, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2 },
  sectionTitle: { fontWeight: '700', fontSize: 18, marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#CCCCCC', borderRadius: 8, padding: 10, marginTop: 8, marginBottom: 18, backgroundColor: '#F7FAFC' },
  radioRow: { flexDirection: 'row', marginTop: 10, marginBottom: 18 },
  radioButton: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 16,
    backgroundColor: '#F7FAFC'
  },
  radioButtonSelected: { borderColor: '#2563EB', backgroundColor: '#DBEAFE' },
  radioLabel: { fontSize: 16, color: '#222', fontWeight: '600' },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  itemName: { flex: 1, fontSize: 16, color: '#333' },
  itemQty: { width: 35, textAlign: 'center', color: '#666' },
  itemPrice: { width: 70, fontWeight: '600', textAlign: 'right', color: '#1E293B' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#E2E8F0', paddingTop: 10, marginTop: 10, marginBottom: 18 },
  totalLabel: { fontSize: 18, fontWeight: '800', color: '#2B2B2B' },
  totalPrice: { fontSize: 18, fontWeight: '800', color: '#35495E' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between' },
  actionButton: { flex: 1, backgroundColor: '#2563EB', borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginHorizontal: 6 },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: '700' }
});

export default CheckoutScreen;
