// src/hooks/useAuth.ts

import { useMemo } from 'react';
import useSWR, { mutate } from 'swr';
import { fetcher } from 'utils/axios';

// Definición de tipos para las respuestas de la API
interface LoginResponse {
  token: string;
}

interface ValidateResponse {
  status: 'valid' | 'invalid';
}

interface LoginResult {
  success: boolean;
  error?: string;
}

const authEndpoints = {
  // URLs corregidas para usar el puerto 3002
  login: 'http://localhost:3002/auth/generate-token',
  validate: 'http://localhost:3002/auth/validate-token',
};

// Hook para obtener el estado de autenticación (opcional, pero útil)
export function useAuth() {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

  // Usa SWR para validar el token si existe
  const { data, error, isLoading, isValidating } = useSWR<ValidateResponse>(
    token ? [authEndpoints.validate, token] : null,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      shouldRetryOnError: false,
    }
  );

  const isAuthenticated = !!token && !error && !isLoading && data?.status === 'valid';

  const memoizedValue = useMemo(
    () => ({
      isAuthenticated,
      isAuthLoading: isLoading,
      authError: error,
      isAuthValidating: isValidating,
    }),
    [isAuthenticated, isLoading, error, isValidating]
  );

  return memoizedValue;
}

// === FUNCIÓN DE LOGIN MODIFICADA PARA USAR userid Y role ===
export async function login(userid: string, role: string): Promise<LoginResult> {
  try {
    const response = await fetch(authEndpoints.login, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userid, role }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Login failed');
    }

    const data: LoginResponse = await response.json();
    const { token } = data;
    localStorage.setItem('authToken', token);

    return { success: true };
  } catch (error: any) {
    console.error('Error during login:', error);
    return { success: false, error: error.message };
  }
}

// Función para cerrar sesión
export function logout() {
  localStorage.removeItem('authToken');
  // Opcional: limpiar la caché de SWR para forzar una revalidación
  mutate(authEndpoints.validate, null, false);
}