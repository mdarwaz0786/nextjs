import apiClient from "@/services/apiClient";
import { ENDPOINTS } from "@/services/endpoints";

export const getProductsApi = async (skip = 0) => {
  try {
    const { data } = await apiClient.get(`${ENDPOINTS.PRODUCTS}?limit=10&skip=${skip}`);
    return data;
  } catch (error) {
    throw new Error(error?.response?.data?.message || "Failed to fetch products");
  }
};

export const searchProductsApi = async (query) => {
  try {
    const { data } = await apiClient.get(`${ENDPOINTS.PRODUCT_SEARCH}?q=${query}`);
    return data;
  } catch (error) {
    throw new Error(error?.response?.data?.message || "Failed to search products");
  }
};

export const getProductByIdApi = async (id) => {
  try {
    const { data } = await apiClient.get(`${ENDPOINTS.PRODUCTS}/${id}`);
    return data;
  } catch (error) {
    throw new Error(error?.response?.data?.message || "Failed to fetch product details");
  }
};