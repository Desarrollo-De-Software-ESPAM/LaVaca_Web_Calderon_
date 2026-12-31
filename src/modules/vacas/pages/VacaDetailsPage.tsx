import { useCallback, useEffect, useState } from 'react';

import Button from '../../../design-system/atoms/Button';
import ProgressBar from '../../../design-system/molecules/ProgressBar';
import StatusBadge from '../../../design-system/molecules/StatusBadge';
import AporteCard from '../../../design-system/organisms/AporteCard';
import CreateVacaForm from '../components/CreateVacaForm';
import InviteParticipant from '../components/InviteParticipant';

import {
  actualizarVaca,
  cerrarVaca,
  invitarParticipante,
  obtenerInvitacion,
  obtenerVacaPorId,
} from '../services/vacas.service';
import {
  actualizarEstadoAporte,
  obtenerAportesPorMeta,
} from '../../aportes/services/aportes.service';
import { obtenerAmigos } from '../../friends/services/friends.service';
import {
  nombreDe,
  obtenerNombresUsuarios,
} from '../../../core/services/usuarios.service';

import type { Vaca } from '../services/vacas.service';
import type { Aporte, AporteEstado } from '../../aportes/types/aporte.types';
import type { NombresUsuarios } from '../../../core/services/usuarios.service';

import './VacaDetailsPage.scss';

interface VacaDetailsPageProps {
  vacaId: string;
  usuarioId: string;
  onBack: () => void;
}

function formatMoney(amount: number, currency: Vaca['meta']['moneda']) {
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency,
  }).format(amount);
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('es-EC', {
    dateStyle: 'long',
  }).format(new Date(`${date}T00:00:00`));
}

function VacaDetailsPage({ vacaId, usuarioId, onBack }: VacaDetailsPageProps) {
  const [vaca, setVaca] = useState<Vaca | null>(null);
  const [aportes, setAportes] = useState<Aporte[]>([]);
  const [amigos, setAmigos] = useState<string[]>([]);
  const [nombres, setNombres] = useState<NombresUsuarios>({});
  const [editando, setEditando] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  const cargarDatos = useCallback(async () => {
    try {
      const resultado = await obtenerVacaPorId(vacaId);
      setVaca(resultado);

      if (resultado) {
        const [listaAportes, listaAmigos, nombresUsuarios] = await Promise.all([
          obtenerAportesPorMeta(vacaId),
          obtenerAmigos(usuarioId),
          obtenerNombresUsuarios(),
        ]);

        setAportes(listaAportes);
        setAmigos(listaAmigos);
        setNombres(nombresUsuarios);
      }

      setError('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudieron cargar los detalles.',
      );
    } finally {
      setCargando(false);
    }
  }, [vacaId, usuarioId]);

  useEffect(() => {
    void cargarDatos();
  }, [cargarDatos]);

  // Ejecuta una operación y muestra su resultado, sea éxito o error.
  const ejecutar = async (accion: () => Promise<unknown>, exito: string) => {
    setError('');
    setMensaje('');

    try {
      await accion();
      await cargarDatos();
      setMensaje(exito);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo completar la operación.',
      );
    }
  };

  const compartir = async () => {
    setError('');
    setMensaje('');

    try {
      const invitacion = await obtenerInvitacion(vacaId);

      try {
        await navigator.clipboard.writeText(invitacion);
        setMensaje(`Invitación copiada: ${invitacion}`);
      } catch {
        // Sin permiso para el portapapeles: se muestra para copiarla a mano.
        setMensaje(invitacion);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo compartir la colecta.',
      );
    }
  };

  const cerrar = () => {
    if (
      window.confirm(
        '¿Cerrar esta colecta? Ya no recibirá aportes ni podrá editarse.',
      )
    ) {
      void ejecutar(() => cerrarVaca(vacaId, usuarioId), 'Colecta cerrada.');
    }
  };

  const revisar = (aporteId: string, estado: AporteEstado) =>
    void ejecutar(
      () => actualizarEstadoAporte(aporteId, estado, usuarioId),
      estado === 'APROBADO' ? 'Aporte aprobado.' : 'Aporte rechazado.',
    );

  if (!vaca) {
    return (
      <main className="vaca-details-page">
        <Button variant="outline" onClick={onBack}>
          Volver a mis vacas
        </Button>

        <p className="vaca-details-page__status" role="status">
          {cargando ? 'Cargando colecta...' : error || 'La colecta no existe.'}
        </p>
      </main>
    );
  }

  const { meta, progreso } = vaca;
  const esCreador = meta.creadorId === usuarioId;
  const activa = meta.estado !== 'CERRADA' && meta.estado !== 'CANCELADA';
  const candidatos = amigos
    .filter((id) => id !== meta.creadorId && !meta.participantes.includes(id))
    .map((id) => ({ id, nombre: nombreDe(nombres, id) }));

  return (
    <main className="vaca-details-page">
      <Button variant="outline" onClick={onBack}>
        Volver a mis vacas
      </Button>

      {error && (
        <p className="vaca-details-page__status form-error" role="alert">
          {error}
        </p>
      )}

      {mensaje && (
        <p className="vaca-details-page__status form-success" role="status">
          {mensaje}
        </p>
      )}

      {editando && (
        <div className="vaca-details-page__edit">
          <CreateVacaForm
            inicial={meta}
            onSubmit={async (datos) => {
              await actualizarVaca(vacaId, datos);
              setEditando(false);
              setMensaje('Colecta actualizada.');
              await cargarDatos();
            }}
            onCancel={() => setEditando(false)}
          />
        </div>
      )}

      <section className="vaca-details-page__content">
        <div className="vaca-details-page__header">
          <div>
            <h1>{meta.nombre}</h1>
            <StatusBadge status={meta.estado} />
          </div>

          <div className="vaca-details-page__actions">
            <Button variant="outline" onClick={() => void compartir()}>
              Compartir
            </Button>

            {esCreador && activa && (
              <>
                <Button variant="outline" onClick={() => setEditando(true)}>
                  Editar
                </Button>
                <Button onClick={cerrar}>Cerrar colecta</Button>
              </>
            )}
          </div>
        </div>

        {meta.imagenes.length > 0 ? (
          <img
            className="vaca-details-page__image"
            src={meta.imagenes[0]}
            alt={`Imagen de ${meta.nombre}`}
          />
        ) : (
          <div className="vaca-details-page__image-placeholder">
            Sin imagen disponible
          </div>
        )}

        <div className="vaca-details-page__section">
          <h2>Descripción</h2>
          <p>{meta.descripcion || 'Sin descripción disponible.'}</p>
        </div>

        <div className="vaca-details-page__section">
          <h2>Progreso de la colecta</h2>

          <ProgressBar
            value={progreso.porcentaje}
            max={100}
            label="Recaudación"
          />

          <div className="vaca-details-page__amounts">
            <p>
              Recaudado: {formatMoney(progreso.totalAportado, meta.moneda)}
            </p>
            <p>
              Meta: {formatMoney(meta.montoMeta, meta.moneda)}
            </p>
            <p>
              Restante: {formatMoney(progreso.restante, meta.moneda)}
            </p>
          </div>
        </div>

        <div className="vaca-details-page__section">
          <h2>Información de la colecta</h2>
          <p>Creada por: {nombreDe(nombres, meta.creadorId)}</p>
          <p>Fecha límite: {formatDate(meta.fechaLimite)}</p>
        </div>

        <div className="vaca-details-page__section">
          <h2>Participantes ({meta.participantes.length})</h2>

          {meta.participantes.length > 0 ? (
            <ul>
              {meta.participantes.map((id) => (
                <li key={id}>{nombreDe(nombres, id)}</li>
              ))}
            </ul>
          ) : (
            <p>Aún no hay participantes registrados.</p>
          )}

          {esCreador && activa && (
            <InviteParticipant
              candidatos={candidatos}
              onInvite={(id) =>
                ejecutar(
                  () => invitarParticipante(vacaId, id),
                  `Invitaste a ${nombreDe(nombres, id)}.`,
                )
              }
            />
          )}
        </div>

        <div className="vaca-details-page__section">
          <h2>Aportes ({aportes.length})</h2>

          {aportes.length > 0 ? (
            <div className="vaca-details-page__aportes">
              {aportes.map((aporte) => (
                <AporteCard
                  key={aporte.id}
                  aporte={aporte}
                  moneda={meta.moneda}
                  aportante={nombreDe(nombres, aporte.usuarioId)}
                  onApprove={
                    esCreador ? (id) => revisar(id, 'APROBADO') : undefined
                  }
                  onReject={
                    esCreador ? (id) => revisar(id, 'RECHAZADO') : undefined
                  }
                />
              ))}
            </div>
          ) : (
            <p>Todavía no hay aportes en esta colecta.</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default VacaDetailsPage;
