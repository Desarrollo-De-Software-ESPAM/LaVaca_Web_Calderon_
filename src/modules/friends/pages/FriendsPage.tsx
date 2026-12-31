import { useCallback, useEffect, useState } from 'react';

import Button from '../../../design-system/atoms/Button';
import Input from '../../../design-system/atoms/Input';
import Badge from '../../../design-system/atoms/Badge';

import {
  aceptarSolicitud,
  enviarSolicitud,
  obtenerAmigos,
  obtenerSolicitudesPendientes,
  rechazarSolicitud,
} from '../services/friends.service';

import {
  buscarUsuarioPorCorreo,
  formatearId,
  leerId,
  nombreDe,
  obtenerNombresUsuarios,
} from '../../../core/services/usuarios.service';

import type { NombresUsuarios } from '../../../core/services/usuarios.service';
import type { FriendRequest } from '../types/friends.types';

import './FriendsPage.scss';

interface FriendsPageProps {
  usuarioId: string;
  onBack: () => void;
}

function FriendsPage({ usuarioId, onBack }: FriendsPageProps) {
  const [amigos, setAmigos] = useState<string[]>([]);
  const [solicitudes, setSolicitudes] = useState<FriendRequest[]>([]);
  const [nombres, setNombres] = useState<NombresUsuarios>({});
  const [nuevoAmigoId, setNuevoAmigoId] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  const cargarDatos = useCallback(async () => {
    try {
      const [listaAmigos, pendientes, nombresUsuarios] = await Promise.all([
        obtenerAmigos(usuarioId),
        obtenerSolicitudesPendientes(usuarioId),
        obtenerNombresUsuarios(),
      ]);

      setAmigos(listaAmigos);
      setSolicitudes(pendientes);
      setNombres(nombresUsuarios);
      setError('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudieron cargar los datos de amigos.',
      );
    } finally {
      setCargando(false);
    }
  }, [usuarioId]);

  useEffect(() => {
    void cargarDatos();
  }, [cargarDatos]);

  async function handleEnviarSolicitud() {
    const busqueda = nuevoAmigoId.trim();

    if (!busqueda) {
      setError('Ingresa el correo o identificador del usuario.');
      return;
    }

    try {
      setError('');
      setMensaje('');

      let receptorId = leerId(busqueda);

      if (busqueda.includes('@')) {
        const usuario = await buscarUsuarioPorCorreo(busqueda);

        if (!usuario) {
          setError('No existe un usuario con ese correo.');
          return;
        }

        receptorId = String(usuario.id);
      }

      await enviarSolicitud({ solicitanteId: usuarioId, receptorId });

      setNuevoAmigoId('');
      setMensaje('Solicitud de amistad enviada correctamente.');
      await cargarDatos();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo enviar la solicitud.',
      );
    }
  }

  async function handleAceptar(solicitudId: string) {
    try {
      setError('');
      setMensaje('');
      await aceptarSolicitud(solicitudId, usuarioId);
      setMensaje('Solicitud aceptada correctamente.');
      await cargarDatos();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo aceptar la solicitud.',
      );
    }
  }

  async function handleRechazar(solicitudId: string) {
    try {
      setError('');
      setMensaje('');
      await rechazarSolicitud(solicitudId, usuarioId);
      setMensaje('Solicitud rechazada.');
      await cargarDatos();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo rechazar la solicitud.',
      );
    }
  }

  return (
    <main className="friends-page">
      <header className="friends-page__header">
        <div>
          <h1>Mis amigos</h1>
          <p>Conecta con otras personas en LaVaca.</p>
        </div>

        <Button onClick={onBack} variant="secondary">
          Volver
        </Button>
      </header>

      {error && (
        <p className="friends-page__error" role="alert">
          {error}
        </p>
      )}

      {mensaje && (
        <p className="friends-page__success" role="status">
          {mensaje}
        </p>
      )}

      <section className="friends-page__section">
        <h2>Agregar un amigo</h2>

        <p className="friends-page__hint">
          Tu identificador es <strong>{formatearId(usuarioId)}</strong>.
          Compártelo, o comparte tu correo, para que otras personas puedan agregarte.
        </p>

        <div className="friends-page__form">
          <Input
            id="nuevo-amigo"
            label="Correo o identificador del usuario"
            placeholder="Ej. gina@correo.com o 0002"
            value={nuevoAmigoId}
            onChange={(event) => setNuevoAmigoId(event.target.value)}
          />

          <Button onClick={handleEnviarSolicitud}>
            Enviar solicitud
          </Button>
        </div>
      </section>

      <section className="friends-page__section">
        <h2>Solicitudes pendientes</h2>

        {cargando ? (
          <p>Cargando solicitudes...</p>
        ) : solicitudes.length === 0 ? (
          <p>No tienes solicitudes pendientes.</p>
        ) : (
          <ul className="friends-page__list">
            {solicitudes.map((solicitud) => (
              <li key={solicitud.id} className="friends-page__item">
                <div>
                  <strong>{nombreDe(nombres, solicitud.solicitanteId)}</strong>{' '}
                  <Badge variant="warning">Pendiente</Badge>
                </div>

                <div className="friends-page__actions">
                  <Button onClick={() => handleAceptar(solicitud.id)}>
                    Aceptar
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => handleRechazar(solicitud.id)}
                  >
                    Rechazar
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="friends-page__section">
        <h2>Mis amigos ({amigos.length})</h2>

        {cargando ? (
          <p>Cargando amigos...</p>
        ) : amigos.length === 0 ? (
          <p>Aún no tienes amigos agregados.</p>
        ) : (
          <ul className="friends-page__list">
            {amigos.map((amigoId) => (
              <li key={amigoId} className="friends-page__item">
                <strong>{nombreDe(nombres, amigoId)}</strong>
                <Badge variant="success">Amigo</Badge>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default FriendsPage;
