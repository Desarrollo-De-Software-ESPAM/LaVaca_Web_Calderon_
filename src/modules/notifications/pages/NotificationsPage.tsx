import { useCallback, useEffect, useState } from 'react';
import Button from '../../../design-system/atoms/Button';
import {
  obtenerNotificaciones,
  marcarComoLeida,
} from '../services/notifications.service';
import type { Notification } from '../types/notifications.types';
import './NotificationsPage.scss';

interface NotificationsPageProps {
  usuarioId: string;
}

function NotificationsPage({ usuarioId }: NotificationsPageProps) {
  const [notificaciones, setNotificaciones] = useState<Notification[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarNotificaciones = useCallback(async () => {
    try {
      const datos = await obtenerNotificaciones(usuarioId);
      setNotificaciones(datos);
      setError('');
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar las notificaciones.',
      );
    } finally {
      setCargando(false);
    }
  }, [usuarioId]);

  useEffect(() => {
    void cargarNotificaciones();
  }, [cargarNotificaciones]);

  const handleMarcarComoLeida = async (notificacionId: string) => {
    try {
      setError('');

      const actualizada = await marcarComoLeida(notificacionId, usuarioId);

      setNotificaciones((actuales) =>
        actuales.map((notificacion) =>
          notificacion.id === actualizada.id ? actualizada : notificacion,
        ),
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudo actualizar la notificación.',
      );
    }
  };

  const pendientes = notificaciones.filter(
    (notificacion) => notificacion.estado === 'NO_LEIDA',
  ).length;

  if (cargando) {
    return (
      <main className="notifications-page">
        <p>Cargando notificaciones...</p>
      </main>
    );
  }

  return (
    <main className="notifications-page">
      <header className="notifications-page__header">
        <div>
          <h1>Notificaciones</h1>
          <p>Tienes {pendientes} notificaciones pendientes.</p>
        </div>

        <Button variant="outline" onClick={() => void cargarNotificaciones()}>
          Actualizar
        </Button>
      </header>

      {error && (
        <p className="notifications-page__error" role="alert">
          {error}
        </p>
      )}

      {notificaciones.length === 0 ? (
        <p className="notifications-page__empty">
          Todavía no tienes notificaciones.
        </p>
      ) : (
        <section className="notifications-page__list">
          {notificaciones.map((notificacion) => (
            <article
              className={`notifications-page__card notifications-page__card--${notificacion.estado.toLowerCase()}`}
              key={notificacion.id}
            >
              <div className="notifications-page__content">
                <div className="notifications-page__title">
                  <strong>{notificacion.tipo.replace('_', ' ')}</strong>
                  <span>
                    {notificacion.estado === 'NO_LEIDA'
                      ? 'Nueva'
                      : 'Leída'}
                  </span>
                </div>

                <p>{notificacion.mensaje}</p>

                <small>
                  {new Date(notificacion.createdAt).toLocaleString()}
                </small>
              </div>

              {notificacion.estado === 'NO_LEIDA' && (
                <Button
                  variant="outline"
                  onClick={() => void handleMarcarComoLeida(notificacion.id)}
                >
                  Marcar como leída
                </Button>
              )}
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default NotificationsPage;