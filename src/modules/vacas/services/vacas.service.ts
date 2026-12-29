import { API_URL, obtenerError } from '../../../core/services/api';
import type {
  VacaMeta,
  VacaProgress,
  CrearVacaData,
} from '../types/vaca.types';

export interface Vaca {
  meta: VacaMeta;
  progreso: VacaProgress;
}

async function consultarProgreso(meta: VacaMeta): Promise<VacaProgress> {
  const response = await fetch(
    `${API_URL}/aportes/meta/${meta.id}/resumen`,
  );

  if (!response.ok) {
    throw await obtenerError(
      response,
      'No se pudo consultar el progreso de la colecta.',
    );
  }

  return response.json();
}

// La API solo filtra por creador, así que las vacas en las que el usuario
// participa se filtran aquí.
export async function obtenerVacas(usuarioId: string): Promise<Vaca[]> {
  const response = await fetch(`${API_URL}/metas`);

  if (!response.ok) {
    throw await obtenerError(
      response,
      'No se pudieron obtener las colectas.',
    );
  }

  const metas: VacaMeta[] = await response.json();

  return Promise.all(
    metas
      .filter(
        (meta) =>
          meta.creadorId === usuarioId ||
          meta.participantes.includes(usuarioId),
      )
      .map(async (meta) => ({
        meta,
        progreso: await consultarProgreso(meta),
      })),
  );
}

export async function obtenerVacaPorId(id: string): Promise<Vaca | null> {
  const response = await fetch(`${API_URL}/metas/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw await obtenerError(
      response,
      'No se pudo obtener la colecta.',
    );
  }

  const meta: VacaMeta = await response.json();
  const progreso = await consultarProgreso(meta);

  return { meta, progreso };
}

export async function crearVaca(
  datos: CrearVacaData,
  creadorId: string,
): Promise<Vaca> {
  const response = await fetch(`${API_URL}/metas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...datos,
      creadorId: String(creadorId),
    }),
  });

  if (!response.ok) {
    throw await obtenerError(
      response,
      'No se pudo crear la colecta.',
    );
  }

  const meta: VacaMeta = await response.json();
  const progreso = await consultarProgreso(meta);

  return { meta, progreso };
}

export async function actualizarVaca(
  id: string,
  datos: Partial<CrearVacaData>,
): Promise<Vaca> {
  const response = await fetch(`${API_URL}/metas/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(datos),
  });

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo actualizar la colecta.');
  }

  const meta: VacaMeta = await response.json();
  const progreso = await consultarProgreso(meta);

  return { meta, progreso };
}

export async function cerrarVaca(
  id: string,
  usuarioId: string,
): Promise<Vaca> {
  const response = await fetch(`${API_URL}/metas/${id}/cerrar`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ usuarioId }),
  });

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo cerrar la colecta.');
  }

  const meta: VacaMeta = await response.json();
  const progreso = await consultarProgreso(meta);

  return { meta, progreso };
}

export async function invitarParticipante(
  id: string,
  usuarioId: string,
): Promise<Vaca> {
  const response = await fetch(`${API_URL}/metas/${id}/participantes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ usuarioId }),
  });

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo invitar al participante.');
  }

  const meta: VacaMeta = await response.json();
  const progreso = await consultarProgreso(meta);

  return { meta, progreso };
}

export async function obtenerInvitacion(id: string): Promise<string> {
  const response = await fetch(`${API_URL}/metas/${id}/compartir`);

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo compartir la colecta.');
  }

  const data = await response.json();
  return data.mensaje;
}
