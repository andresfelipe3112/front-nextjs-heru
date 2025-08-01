'use client';

import { mutate } from 'swr';
import axios from 'axios';
import useSWR from 'swr';
import { ProductsFilter } from 'types/e-commerce';

// endpoint base
const API_BASE_URL = 'http://localhost:3000';
const endpoints = {
  key: `${API_BASE_URL}/products`,
  insert: `${API_BASE_URL}/products`
};

const axiosInstance = axios.create({
  baseURL: API_BASE_URL
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Función para obtener los productos con SWR
export function useGetProducts() {
  const { data, error, isLoading } = useSWR(endpoints.key, async (url) => {
    const response = await axiosInstance.get(url);
    return response.data;
  });

  return {
    products: data,
    productsLoading: isLoading,
    productsError: error
  };
}

// Función para insertar un producto
export async function insertProduct(productData: any) {
  try {
    const token = localStorage.getItem('authToken');
    if (!token) throw new Error('No token found in localStorage');

    mutate(endpoints.key, async (currentProducts: any) => {
      return {
        ...currentProducts,
        products: [...(currentProducts?.products || []), productData]
      };
    }, false);

    const response = await axiosInstance.post(
      endpoints.insert,
      productData
    );

    mutate(endpoints.key);
    return response.data;
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
}


export async function deleteProduct(productId: any) {
  try {
    const response = await axiosInstance.delete(`${endpoints.key}/${productId}`);
    mutate(endpoints.key); // Actualiza la caché de productos
    return response.data;
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
}


// ==============================|| FILTRAR PRODUCTOS ||============================== //
// Esta función filtra los productos localmente
export function productFilter(products: any[], filter: ProductsFilter) {
  const { search, sort, gender, categories, colors, price, rating } = filter;

  let filteredProducts = products;

  // Filtrar por búsqueda
  if (search) {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Filtrar por categorías
  if (categories && !categories.includes('all')) {
    filteredProducts = filteredProducts.filter((product) =>
      product.categories.some((cat: string) => categories.includes(cat))
    );
  }

  // Filtrar por género
  if (gender && gender.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      gender.includes(product.gender)
    );
  }
  
  // Filtrar por colores
  if (colors && colors.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      product.colors.some((color: string) => colors.includes(color))
    );
  }

  // Filtrar por precio
  if (price) {
    const [min, max] = price.split('-');
    filteredProducts = filteredProducts.filter((product) =>
      product.offerPrice >= parseFloat(min) && product.offerPrice <= parseFloat(max)
    );
  }

  // Filtrar por rating
  if (rating > 0) {
    filteredProducts = filteredProducts.filter((product) => product.rating >= rating);
  }

  // Ordenar productos
  switch (sort) {
    case 'high':
      filteredProducts.sort((a, b) => b.offerPrice - a.offerPrice);
      break;
    case 'low':
      filteredProducts.sort((a, b) => a.offerPrice - b.offerPrice);
      break;
    case 'popularity':
      filteredProducts.sort((a, b) => b.popularity - a.popularity);
      break;
    case 'new':
      filteredProducts.sort((a, b) => b.isNew - a.isNew);
      break;
    default:
      break;
  }

  return filteredProducts;
}