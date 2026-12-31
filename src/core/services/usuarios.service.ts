import { API_URL, obtenerError } from './api';
import type { AuthUser } from '../../modules/auth/types/auth.types';

export type NombresUsuarios = Record<string, string>;

// Las demás respuestas de la API solo traen IDs; esto permite mostrar nombres.
export async function obtenerNombresUsuarios(): Promise<NombresUsuarios> {
  const response = await fetch(`${API_URL}/users`);

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudieron obtener los usuarios.');
  }

  const usuarios: AuthUser[] = await response.json();

  return Object.fromEntries(
    usuarios.map((usuario) => [
      String(usuario.id),
      `${usuario.name} ${usuario.lastName}`,
    ]),
  );
}

export async function buscarUsuarioPorCorreo(
  email: string,
): Promise<AuthUser | null> {
  const response = await fetch(`${API_URL}/users/${encodeURIComponent(email)}`);

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo buscar al usuario.');
  }

  // La API responde 200 con el cuerpo vacío cuando el correo no existe.
  const texto = await response.text();
  return texto ? (JSON.parse(texto) as AuthUser) : null;
}

// La API usa 1, 2, 3...; en pantalla se muestra 0001, 0002, 0003...
export function formatearId(id: string | number) {
  return String(id).padStart(4, '0');
}

// Convierte lo que escribe la persona (0002 o 2) al ID que espera la API.
export function leerId(texto: string) {
  const id = texto.trim();
  return /^\d+$/.test(id) ? String(Number(id)) : id;
}

export function nombreDe(nombres: NombresUsuarios, id: string) {
  return nombres[id] ?? `Usuario ${formatearId(id)}`;
}
