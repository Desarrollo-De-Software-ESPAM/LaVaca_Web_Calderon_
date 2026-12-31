import { API_URL, obtenerError } from '../../../core/services/api';
import type {
  AuthUser,
  LoginCredentials,
  RegisterData,
} from '../types/auth.types';

export async function iniciarSesion(
  credentials: LoginCredentials,
): Promise<AuthUser> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo iniciar sesión.');
  }

  return response.json();
}

export async function registrarUsuario(
  data: RegisterData,
): Promise<AuthUser> {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo completar el registro.');
  }

  return response.json();
}

export async function recuperarContrasena(email: string): Promise<string> {
  const response = await fetch(`${API_URL}/auth/reset-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo recuperar la contraseña.');
  }

  const data = await response.json();
  return data.message;
}
