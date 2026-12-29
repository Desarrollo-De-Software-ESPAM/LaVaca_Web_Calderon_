import { API_URL, obtenerError } from '../../../core/services/api';
import type {
  FriendRequest,
  SendFriendRequestDto,
} from '../types/friends.types';

export async function enviarSolicitud(
  dto: SendFriendRequestDto,
): Promise<FriendRequest> {
  const response = await fetch(`${API_URL}/friends/solicitudes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(dto),
  });

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo enviar la solicitud de amistad.');
  }

  return response.json();
}

export async function obtenerSolicitudesPendientes(
  usuarioId: string,
): Promise<FriendRequest[]> {
  const response = await fetch(`${API_URL}/friends/${usuarioId}/solicitudes`);

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudieron obtener las solicitudes pendientes.');
  }

  return response.json();
}

export async function obtenerAmigos(
  usuarioId: string,
): Promise<string[]> {
  const response = await fetch(`${API_URL}/friends/${usuarioId}`);

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo obtener la lista de amigos.');
  }

  return response.json();
}

export async function aceptarSolicitud(
  solicitudId: string,
  usuarioId: string,
): Promise<FriendRequest> {
  const response = await fetch(
    `${API_URL}/friends/solicitudes/${solicitudId}/aceptar`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ usuarioId }),
    },
  );

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo aceptar la solicitud.');
  }

  return response.json();
}

export async function rechazarSolicitud(
  solicitudId: string,
  usuarioId: string,
): Promise<FriendRequest> {
  const response = await fetch(
    `${API_URL}/friends/solicitudes/${solicitudId}/rechazar`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ usuarioId }),
    },
  );

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo rechazar la solicitud.');
  }

  return response.json();
}
