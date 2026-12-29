import { API_URL, obtenerError } from '../../../core/services/api';
import type { AdministrationMetrics } from '../types/administration.types';

export async function obtenerMetricas(): Promise<AdministrationMetrics> {
  const response = await fetch(`${API_URL}/administration/metrics`);

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudieron obtener las métricas.');
  }

  return response.json();
}

export async function bloquearUsuario(usuarioId: string): Promise<void> {
  const response = await fetch(`${API_URL}/administration/users/${usuarioId}/block`, {
    method: 'PATCH',
  });

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo bloquear al usuario.');
  }
}

export async function desbloquearUsuario(usuarioId: string): Promise<void> {
  const response = await fetch(`${API_URL}/administration/users/${usuarioId}/unblock`, {
    method: 'PATCH',
  });

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo desbloquear al usuario.');
  }
}
