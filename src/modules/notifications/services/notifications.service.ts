import { API_URL, obtenerError } from '../../../core/services/api';
import type { Notification } from '../types/notifications.types';

export async function obtenerNotificaciones(
  usuarioId: string,
): Promise<Notification[]> {
  const response = await fetch(
    `${API_URL}/notifications/usuario/${usuarioId}`,
  );

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudieron obtener las notificaciones.');
  }

  return response.json();
}

export async function marcarComoLeida(
  notificacionId: string,
  usuarioId: string,
): Promise<Notification> {
  const response = await fetch(
    `${API_URL}/notifications/${notificacionId}/leida`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ usuarioId }),
    },
  );

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo marcar la notificación como leída.');
  }

  return response.json();
}
