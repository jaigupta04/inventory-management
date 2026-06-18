import { api } from "../utils/api.js";

export const inventoryService = {
  getDashboardSummary: async () => {
    const response = await api.get("/dashboard/summary");
    return response.data;
  },

  getProducts: async () => {
    const response = await api.get("/products");
    return response.data;
  },

  createProduct: async (payload) => {
    const response = await api.post("/products", payload);
    return response.data;
  },

  updateStock: async (productId, payload) => {
    const response = await api.patch(`/products/${productId}/stock`, payload);
    return response.data;
  },

  getLowStockProducts: async () => {
    const response = await api.get("/products/low-stock");
    return response.data;
  },

  getProductHistory: async (productId) => {
    const response = await api.get(`/products/${productId}/history`);
    return response.data;
  },

  getProductById: async (productId) => {
    const response = await api.get(`/products/${productId}`);
    return response.data;
  },
};
