import React, { useEffect, useState, useContext } from 'react';
import {
  View, Text, FlatList, Image, StyleSheet, TextInput, TouchableOpacity
} from 'react-native';
// import { fetchProducts } from '../api/apiClient';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import api from '../services/api';

import { AuthContext } from '../context/AuthContext';
import { useAuth } from '../context/AuthContext'; // adjust relative path as needed


export default function HomeScreen() {
  const navigation = useNavigation();
  const [products, setProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  // const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const { cart, addToCart, removeFromCart } = useCart();
  // const { getToken } = useContext(AuthContext); // Or however you store token
  const { getToken, user } = useContext(AuthContext);

  const auth = useAuth();



  useEffect(() => {
    // Get token (async) and fetch products
    getToken().then(token => {
      console.log('[HomeScreen] Retrieved token:', token);
      if (token) {
        api.fetchProducts(token).then(list => {
          console.log('[HomeScreen] Fetched products:', list);
          setProducts(list);
          setDisplayedProducts(list);
        });
      }
    });
  }, []);


  const handleSearch = (text) => {
    setSearch(text);
    if (!text.trim()) {
      setDisplayedProducts(products);
    } else {
      setDisplayedProducts(products.filter(
        item => item.name.toLowerCase().includes(text.toLowerCase())
      ));
    }
  };

  // Add quantity
  // const addToCart = (item) => {
  //   setCart(prevCart => {
  //     const found = prevCart.find(i => i.id === item.id);
  //     if (found) {
  //       return prevCart.map(i =>
  //         i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
  //       );
  //     }
  //     return [...prevCart, { ...item, quantity: 1 }];
  //   });
  // };
  // // Subtract quantity
  // const removeFromCart = (item) => {
  //   setCart(prevCart => {
  //     const found = prevCart.find(i => i.id === item.id);
  //     if (found && found.quantity > 1) {
  //       return prevCart.map(i =>
  //         i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i
  //       );
  //     }
  //     // Remove item if quantity becomes 0 or less
  //     return prevCart.filter(i => i.id !== item.id);
  //   });
  // };

  const renderItem = ({ item }) => {
    const cartQuantity = cart.find(c => c.id === item.id)?.quantity || 0;
    return (
      <View style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>₹{item.price}.0 /pieces</Text>
        <Text style={styles.productDesc}>{item.description}</Text>
        {cartQuantity === 0 ? (
          <TouchableOpacity
            style={styles.cartButton}
            onPress={() => addToCart(item)}
          >
            <Text style={styles.cartButtonText}>+ Add to Cart</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.quantityRow}>
            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => removeFromCart(item)}
            >
              <Text style={styles.counterText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.quantityCount}>{cartQuantity}</Text>
            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => addToCart(item)}
            >
              <Text style={styles.counterText}>+</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Krishna Goshala</Text>
        {/* <Text style={styles.subtitle}>Nandi Gou Shala</Text> */}
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          value={search}
          onChangeText={handleSearch}
        />
      </View>
      <FlatList
        data={displayedProducts}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.row}
      />
      <TouchableOpacity
        style={styles.gotoCart}
        onPress={() => navigation.navigate('Cart', { cart })}
      >
        <Text style={styles.gotoCartText}>
          Go to Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { backgroundColor: '#2196F3', padding: 16 },
  title: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 2 },
  subtitle: { color: '#e0e0e0', fontSize: 14, marginBottom: 10 },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingVertical: 6,
    paddingHorizontal: 20,
    fontSize: 16
  },
  list: { padding: 8, paddingBottom: 100 },
  row: { justifyContent: 'space-between' },
  card: {
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    marginBottom: 16,
    flex: 0.48,
    padding: 8,
    alignItems: 'center'
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#e0e0e0'
  },
  productName: { fontWeight: 'bold', fontSize: 15, marginBottom: 2 },
  productPrice: { color: '#2196F3', fontWeight: 'bold', fontSize: 14 },
  productDesc: { color: '#888', fontSize: 12, marginBottom: 10 },
  cartButton: {
    backgroundColor: '#2196F3',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 16
  },
  cartButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#2196F3',
    paddingHorizontal: 10,
    paddingVertical: 2
  },
  counterButton: {
    padding: 4,
    marginHorizontal: 7
  },
  counterText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2196F3'
  },
  quantityCount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2196F3'
  },
  gotoCart: {
    backgroundColor: '#FFA726',
    alignItems: 'center',
    padding: 16,
    borderRadius: 24,
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 28,
    elevation: 3
  },
  gotoCartText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
