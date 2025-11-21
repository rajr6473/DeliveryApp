// src/api/apiClient.js

// Dummy orders data
const dummyOrders = [
  {
    id: "ORD001",
    date: "2025-11-21",
    status: "delivered",
    statusColor: "#4CAF50",
    total: 3600,
    address: "123 Main St, Bangalore",
    items: [
      { name: "A2 Ghee", quantity: 1, price: 2500 },
      { name: "Amruth Dhara Drop", quantity: 2, price: 250 },
      { name: "A2 Cow Butter", quantity: 1, price: 600 }
    ]
  },
  {
    id: "ORD002",
    date: "2025-11-20",
    status: "in-transit",
    statusColor: "#FF9800",
    total: 1605,
    address: "456 Park Avenue, Bangalore",
    items: [
      { name: "Agnihothra kit", quantity: 1, price: 1500 },
      { name: "Amruth Sambrani cup", quantity: 1, price: 105 }
    ]
  },
  {
    id: "ORD003",
    date: "2025-11-19",
    status: "processing",
    statusColor: "#2196F3",
    total: 2800,
    address: "789 Green Lane, Bangalore",
    items: [
      { name: "A2 Ghee", quantity: 1, price: 2500 },
      { name: "Castor Oil", quantity: 1, price: 300 }
    ]
  },
  {
    id: "ORD004",
    date: "2025-11-15",
    status: "delivered",
    statusColor: "#4CAF50",
    total: 1800,
    address: "321 Oak Road, Bangalore",
    items: [
      { name: "A2 Cow Butter", quantity: 3, price: 600 }
    ]
  },
  {
    id: "ORD005",
    date: "2025-11-10",
    status: "delivered",
    statusColor: "#4CAF50",
    total: 950,
    address: "555 Beach Street, Bangalore",
    items: [
      { name: "Castor Oil", quantity: 2, price: 300 },
      { name: "Amruth Dhara Drop", quantity: 2, price: 250 },
      { name: "Amruth Sambrani cup", quantity: 1, price: 105 }
    ]
  }
];

export const fetchOrders = (userId) => new Promise((resolve) => {
  setTimeout(() => {
    resolve(dummyOrders);
  }, 600);
});

export const placeOrder = (order) => new Promise((resolve) => {
  setTimeout(() => {
    resolve({ success: true, order });
  }, 800);
});
// src/api/apiClient.js

// src/api/apiClient.js

const dummyProducts = [
  {
    id: "1",
    name: "A2 Ghee",
    price: 2500,
    description: "Limited stock",
    image: "https://picsum.photos/seed/1/120"
  },
  {
    id: "2",
    name: "Agnihothra kit",
    price: 1500,
    description: "Limited stock",
    image: "https://picsum.photos/seed/2/120"
  },
  {
    id: "3",
    name: "Amruth Dhara Drop",
    price: 250,
    description: "Limited stock",
    image: "https://picsum.photos/seed/3/120"
  },
  {
    id: "4",
    name: "Amruth Sambrani cup",
    price: 105,
    description: "Limited stock",
    image: "https://picsum.photos/seed/4/120"
  },
  {
    id: "5",
    name: "A2 Cow Butter",
    price: 600,
    description: "Limited stock",
    image: "https://picsum.photos/seed/5/120"
  },
  {
    id: "6",
    name: "Castor Oil",
    price: 300,
    description: "Limited stock",
    image: "https://picsum.photos/seed/6/120"
  }
];

export async function fetchProducts() {
  return new Promise(resolve => setTimeout(() => resolve(dummyProducts), 500));
}
