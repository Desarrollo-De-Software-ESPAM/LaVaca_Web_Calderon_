// Vite redirige /api al backend (ver vite.config.ts)
export const API_URL = '/api';

const SIN_CONEXION =
  'No hay conexión con la API de LaVaca. Verifica que el backend esté encendido en el puerto 4001.';

export async function obtenerError(response: Response, mensaje: string) {
  try {
    const error = await response.json();

    const detalle = Array.isArray(error.message)
      ? error.message.join(', ')
      : error.message;

    return new Error(detalle || mensaje);
  } catch {
    // La API siempre responde sus errores en JSON. Un 5xx sin JSON lo genera
    // el proxy de Vite cuando no encuentra el backend.
    return new Error(response.status >= 500 ? SIN_CONEXION : mensaje);
  }
}
