import React, { useState } from 'react';
import {
  View, Text, Image, FlatList, TouchableOpacity, StyleSheet, Alert
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useCart } from '../context/CartContext';

export default function CartScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  // get initial cart from route params
  // const [cart, setCart] = useState(route.params?.cart || []);
    const { cart, addToCart, removeFromCart } = useCart();
  

  // increase quantity
  const handleAdd = (item) => {
    addToCart(item);
  };

  // decrease quantity (remove item if quantity == 1)
  const handleRemove = (item) => {
   removeFromCart(item);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert('Cart is empty', 'Please add products before checkout.');
      return;
    }
    navigation.navigate('Checkout', { cart });
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productDesc}>{item.description}</Text>
        <Text style={styles.productPrice}>₹{item.price} x {item.quantity} = ₹{item.price * item.quantity}</Text>
        <View style={styles.quantityRow}>
          <TouchableOpacity
            onPress={() => handleRemove(item)}
            style={styles.counterButton}
          >
            <Text style={styles.counterText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantityCount}>{item.quantity}</Text>
          <TouchableOpacity
            onPress={() => handleAdd(item)}
            style={styles.counterButton}
          >
            <Text style={styles.counterText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Cart</Text>
      <TouchableOpacity
      style={{ marginBottom: 16}}
      onPress={() => navigation.navigate('MainTabs')}
    >
      <Text style={{ fontSize: 16, color: '#007bff' }}>← Back</Text>
    </TouchableOpacity>
      <FlatList
        data={cart}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text style={{ color: '#888', fontSize: 16, alignSelf: 'center', marginTop: 60 }}>
            Your cart is empty!
          </Text>
        }
        contentContainerStyle={{ padding: 12, paddingBottom: 110 }}
      />
      <View style={styles.footer}>
        <Text style={styles.totalText}>Total: ₹{total}</Text>
        <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
          <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginVertical: 18,
    color: '#2196F3'
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 10,
    marginBottom: 14,
    elevation: 2
  },
  image: { width: 70, height: 70, borderRadius: 7, backgroundColor: '#eee' },
  productName: { fontWeight: 'bold', fontSize: 16, marginBottom: 2 },
  productDesc: { color: '#888', fontSize: 12, marginBottom: 5 },
  productPrice: { color: '#2196F3', fontWeight: 'bold', fontSize: 15, marginBottom: 5 },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#2196F3',
    paddingHorizontal: 10,
    paddingVertical: 2,
    alignSelf: 'flex-start'
  },
  counterButton: { padding: 4, marginHorizontal: 7 },
  counterText: { fontSize: 18, fontWeight: 'bold', color: '#2196F3' },
  quantityCount: { fontSize: 15, fontWeight: 'bold', color: '#2196F3' },
  footer: {
    position: 'absolute',
    left: 0, right: 0, bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#eee',
    elevation: 8
  },
  totalText: { fontSize: 18, fontWeight: 'bold', color: '#2196F3' },
  checkoutButton: {
    backgroundColor: '#FFA726',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 20
  },
  checkoutButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 15 }
});
