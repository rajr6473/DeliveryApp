import axios from 'axios';
import { AuthContext } from '../context/AuthContext';


// Base axios instance - set your baseURL here
const client = axios.create({
baseURL: 'https://shri-krishna-gsh.onrender.com',
timeout: 15000,
});


const api = {
// Auth
login: async ({ phone_number, password }) => {
  try {
    const res = await client.post('/api/v1/login', { phone_number, password });
    console.log('[DEBUG] login API raw response', res);
    return res.data;
  } catch (error) {
    console.warn('[DEBUG] login API error', error?.response?.data ?? error);
    throw error; // rethrow to context
  }
}
,
register: async (payload) => {
  try {
   
    const res = await client.post(
      '/api/v1/signup',
      payload, // or JSON.stringify(payload) if backend expects string
      { headers: { "Content-Type": "application/json" } }
    );
    if (res.status === 200 || res.status === 201) {
      console.log('[DEBUG] Register API raw response:', res);
      return res.data;
    } else {
      throw new Error(`Unexpected status: ${res.status}`);
    }
    // console.log('[DEBUG] Register API raw response:', res);
    // return res.data;
  } catch (error) {
    console.log('Register API error:', error);
    console.log('Register API error response:', error?.response);
    throw error; // rethrow for the RegisterScreen to handle
  }
},
// src/services/api.js
fetchProducts: async (token) => {
  try {
    console.log('Fetching products with token:', token);
    const res = await client.get('/api/v1/products', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return res.data; // array of products
  } catch (error) {
    console.error('Fetch products error:', error);
    return [];
  }
},

forgotPassword: async ({ email }) => {
const res = await client.post('/auth/forgot-password', { email });
return res.data;
},
// Profile (used to figure role)
getProfile: async (token) => {
// If token is provided, set header
const headers = token ? { Authorization: `Bearer ${token}` } : {}
const res = await client.get('/auth/profile', { headers });
return res.data; // expected { id, name, role: 'user'|'agent', email }
},


// User-specific endpoints
getUserDashboard: async (token) => {
const res = await client.get('/user/dashboard', { headers: { Authorization: `Bearer ${token}` } });
return res.data; // { myInsurance:[], upcomingInstallment:[], upcomingRenewal:[] }
},
downloadPolicyDocument: async (token, policyId) => {
// return file url or blob
const res = await client.get(`/policy/${policyId}/download`, { headers:{ Authorization:`Bearer ${token}` } });
return res.data;
},


// Agent-specific endpoints
addCustomer: async (token, payload) => {
const res = await client.post('/agent/customers', payload, { headers:{ Authorization:`Bearer ${token}` } });
return res.data;
},
addPolicy: async (token, payload) => {
const res = await client.post('/agent/policies', payload, { headers:{ Authorization:`Bearer ${token}` } });
return res.data;
},
// Add this inside your api object
fetchOrders: async (token, customer_id, status = '') => {
  try {
    let url = `/api/v1/orders?customer_id=${customer_id}`;
    if (status) url += `&status=${status}`;
    const res = await client.get(url, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('Fetch orders response:', res);
    return res.data;
  } catch (error) {
    console.error('Fetch orders error:', error);
    return [];
  }
},
placeOrder: async (token, orderPayload) => {
  try {
    const res = await client.post(
      '/api/v1/place_order', 
      orderPayload,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    console.log('Place Order API response:', res);
    return res.data;
  } catch (error) {
    console.error('Place Order API error:', error);
    throw error;
  }
},

}


export default api;
// > **NOTE:** Replace `baseURL` and endpoints with the real URLs your backend provides. Each functionality uses its own API function so you can wire them independently.