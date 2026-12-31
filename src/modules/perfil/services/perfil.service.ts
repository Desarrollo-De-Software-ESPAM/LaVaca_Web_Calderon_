import { API_URL, obtenerError } from '../../../core/services/api';
import type { AuthUser } from '../../auth/types/auth.types';

export type PerfilData = Pick<
  AuthUser,
  'name' | 'lastName' | 'identificationNumber' | 'email' | 'photoUrl'
>;

export async function actualizarPerfil(
  usuarioId: string,
  datos: PerfilData,
): Promise<AuthUser> {
  const response = await fetch(`${API_URL}/auth/profile/${usuarioId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(datos),
  });

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo actualizar el perfil.');
  }

  return response.json();
}
