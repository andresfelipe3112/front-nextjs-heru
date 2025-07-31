// src/hooks/useAuth.ts

import { useMemo } from 'react';
import useSWR from 'swr';
import { fetcher } from 'utils/axios';

const authEndpoints = {
  login: '/api/auth/generate-token',
  validate: '/api/auth/validate-token',
};

// Hook para obtener el estado de autenticación (opcional, pero útil)
export function useAuth() {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

  // Usa SWR para validar el token si existe
  const { data, error, isLoading } = useSWR(token ? authEndpoints.validate : null, fetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    shouldRetryOnError: false,
  });

  const isAuthenticated = !!token && !error && !isLoading && data?.status === 'valid';

  const memoizedValue = useMemo(
    () => ({
      isAuthenticated,
      isAuthLoading: isLoading,
      authError: error,
    }),
    [isAuthenticated, isLoading, error]
  );

  return memoizedValue;
}

// Función para iniciar sesión
export async function login(email, password) {
  try {
    const response = await fetch(authEndpoints.login, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Login failed');
    }

    const data = await response.json();
    const { token } = data;
    localStorage.setItem('authToken', token);

    return { success: true };
  } catch (error) {
    console.error('Error during login:', error);
    return { success: false, error: error.message };
  }
}

// Función para cerrar sesión
export function logout() {
  localStorage.removeItem('authToken');
  // Opcional: limpiar cache de SWR si es necesario
  // mutate(authEndpoints.validate, null, false);
}

// Hook para usar las funciones de autenticación
export function useAuthActions() {
  return {
    login,
    logout,
  };
}