import { apiRequest } from "@/lib/queryClient";

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
}

export const api = {
  // Auth
  login: async (credentials: { identifier: string; password: string }) => {
    const response = await apiRequest("POST", "/api/auth/login", credentials);
    return response.json();
  },

  register: async (userData: { email: string; username: string; password: string }) => {
    const response = await apiRequest("POST", "/api/auth/register", userData);
    return response.json();
  },

  logout: async () => {
    const response = await apiRequest("POST", "/api/auth/logout");
    return response.json();
  },

  me: async () => {
    const response = await apiRequest("GET", "/api/auth/me");
    return response.json();
  },

  // Products
  getProducts: async (category?: string) => {
    const url = category ? `/api/products?category=${category}` : "/api/products";
    const response = await apiRequest("GET", url);
    return response.json();
  },

  getProduct: async (id: string) => {
    const response = await apiRequest("GET", `/api/products/${id}`);
    return response.json();
  },

  // Orders
  createOrder: async (orderData: { items: any[]; totalAmount: number }) => {
    const response = await apiRequest("POST", "/api/orders", orderData);
    return response.json();
  },

  getOrders: async () => {
    const response = await apiRequest("GET", "/api/orders");
    return response.json();
  },

  getOrder: async (id: string) => {
    const response = await apiRequest("GET", `/api/orders/${id}`);
    return response.json();
  },

  // Balance
  addBalance: async (amount: number) => {
    const response = await apiRequest("POST", "/api/user/balance", { amount });
    return response.json();
  },
};
