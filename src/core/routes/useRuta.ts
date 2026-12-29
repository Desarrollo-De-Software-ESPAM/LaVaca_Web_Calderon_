import { useCallback, useSyncExternalStore } from 'react';

export const VISTAS = [
  'vacas',
  'aportes',
  'amigos',
  'notificaciones',
  'reportes',
  'perfil',
  'administracion',
  'componentes',
] as const;

export type Vista = (typeof VISTAS)[number];

function suscribir(avisar: () => void) {
  window.addEventListener('hashchange', avisar);
  return () => window.removeEventListener('hashchange', avisar);
}

// Rutas del tipo #/vacas o #/vacas/<id>. Funcionan con F5 y el botón Atrás.
export function useRuta() {
  const hash = useSyncExternalStore(suscribir, () => window.location.hash);
  const [, segmento, id] = hash.split('/');
  const vista = VISTAS.find((opcion) => opcion === segmento) ?? 'vacas';

  const navegar = useCallback((destino: Vista, destinoId?: string) => {
    window.location.hash = destinoId
      ? `/${destino}/${destinoId}`
      : `/${destino}`;
  }, []);

  return { vista, id: id || undefined, navegar };
}
