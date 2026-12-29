import type { AuthUser } from '../../modules/auth/types/auth.types';

// La API todavía no entrega tokens: solo se recuerda qué usuario inició sesión
// para no perderla al recargar. Se borra al cerrar la pestaña.
const CLAVE = 'lavaca.usuario';

export function leerSesion(): AuthUser | null {
  try {
    const guardado = sessionStorage.getItem(CLAVE);
    return guardado ? (JSON.parse(guardado) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function guardarSesion(user: AuthUser | null) {
  try {
    if (user) {
      sessionStorage.setItem(CLAVE, JSON.stringify(user));
    } else {
      sessionStorage.removeItem(CLAVE);
    }
  } catch {
    // Sin almacenamiento disponible, la sesión dura hasta recargar.
  }
}
