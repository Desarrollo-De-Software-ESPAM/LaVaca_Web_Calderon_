import { API_URL, obtenerError } from '../../../core/services/api';
import type { Aporte, AporteEstado } from '../types/aporte.types';

export async function obtenerAportesPorMeta(
  metaId: string,
): Promise<Aporte[]> {
  const response = await fetch(
    `${API_URL}/aportes/meta/${metaId}`,
  );

  if (!response.ok) {
    throw await obtenerError(
      response,
      'No se pudieron obtener las aportaciones.',
    );
  }

  return response.json();
}

export async function crearAporte(
  datos: {
    metaId: string;
    usuarioId: string;
    monto: number;
    metodo: Aporte['metodo'];
  },
): Promise<Aporte> {
  const response = await fetch(`${API_URL}/aportes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(datos),
  });

  if (!response.ok) {
    throw await obtenerError(
      response,
      'No se pudo registrar la aportación.',
    );
  }

  return response.json();
}

export async function actualizarEstadoAporte(
  id: string,
  estado: AporteEstado,
  usuarioId: string,
): Promise<Aporte> {
  if (estado !== 'APROBADO' && estado !== 'RECHAZADO') {
    throw new Error('El estado solicitado no es válido.');
  }

  const accion = estado === 'APROBADO' ? 'aprobar' : 'rechazar';

  const response = await fetch(
    `${API_URL}/aportes/${id}/${accion}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ usuarioId }),
    },
  );

  if (!response.ok) {
    throw await obtenerError(
      response,
      'No se pudo actualizar el estado de la aportación.',
    );
  }

  return response.json();
}
