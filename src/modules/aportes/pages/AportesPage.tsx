import { useCallback, useEffect, useState } from 'react';

import AporteCard from '../../../design-system/organisms/AporteCard';
import Button from '../../../design-system/atoms/Button';
import CreateAporteForm from '../components/CreateAporteForm';

import {
  obtenerAportesPorMeta,
  crearAporte,
  actualizarEstadoAporte,
} from '../services/aportes.service';

import { obtenerVacas } from '../../vacas/services/vacas.service';

import {
  nombreDe,
  obtenerNombresUsuarios,
} from '../../../core/services/usuarios.service';

import type { NombresUsuarios } from '../../../core/services/usuarios.service';
import type { Vaca } from '../../vacas/services/vacas.service';
import type { Aporte, AporteEstado } from '../types/aporte.types';

import './AportesPage.scss';

interface AportesPageProps {
  usuarioId: string;
  onGoToVacas: () => void;
}

function AportesPage({ usuarioId, onGoToVacas }: AportesPageProps) {
  const [vacas, setVacas] = useState<Vaca[]>([]);
  const [aportes, setAportes] = useState<Aporte[]>([]);
  const [nombres, setNombres] = useState<NombresUsuarios>({});
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarDatos = useCallback(async () => {
    try {
      const [vacasUsuario, nombresUsuarios] = await Promise.all([
        obtenerVacas(usuarioId),
        obtenerNombresUsuarios(),
      ]);

      const aportesPorVaca = await Promise.all(
        vacasUsuario.map((vaca) =>
          obtenerAportesPorMeta(vaca.meta.id),
        ),
      );

      setVacas(vacasUsuario);
      setNombres(nombresUsuarios);
      setAportes(aportesPorVaca.flat());
      setError('');
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar las aportaciones.',
      );
    } finally {
      setCargando(false);
    }
  }, [usuarioId]);

  useEffect(() => {
    void cargarDatos();
  }, [cargarDatos]);

  const registrarAporte = async (datos: {
    metaId: string;
    usuarioId: string;
    monto: number;
    metodo: Aporte['metodo'];
  }) => {
    const nuevoAporte = await crearAporte(datos);

    setAportes((actuales) => [...actuales, nuevoAporte]);
    setMostrarFormulario(false);
  };

  const cambiarEstado = async (id: string, estado: AporteEstado) => {
    try {
      setError('');

      const aporteActualizado = await actualizarEstadoAporte(
        id,
        estado,
        usuarioId,
      );

      setAportes((actuales) =>
        actuales.map((aporte) =>
          aporte.id === id ? aporteActualizado : aporte,
        ),
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudo actualizar la aportación.',
      );
    }
  };

  const buscarMeta = (metaId: string) =>
    vacas.find((vaca) => vaca.meta.id === metaId)?.meta;

  return (
    <main className="aportes-page">
      <header className="aportes-page__header">
        <div>
          <h1>Aportaciones</h1>
          <p>Registra y administra las aportaciones de las colectas.</p>
        </div>

        <div className="aportes-page__actions">
          <Button variant="outline" onClick={onGoToVacas}>
            Volver a mis vacas
          </Button>

          <Button
            onClick={() => setMostrarFormulario(!mostrarFormulario)}
          >
            {mostrarFormulario ? 'Cerrar formulario' : 'Nueva aportación'}
          </Button>
        </div>
      </header>

      {error && (
        <p role="alert" className="aportes-page__error">
          {error}
        </p>
      )}

      {mostrarFormulario && (
        <CreateAporteForm
          vacas={vacas.filter((vaca) => vaca.meta.estado === 'ABIERTA')}
          usuarioId={usuarioId}
          onCreate={registrarAporte}
          onCancel={() => setMostrarFormulario(false)}
        />
      )}

      <div className="aportes-page__list">
        {cargando ? (
          <p>Cargando aportaciones...</p>
        ) : aportes.length > 0 ? (
          aportes.map((aporte) => {
            const meta = buscarMeta(aporte.metaId);
            // Solo quien creó la vaca puede revisar sus aportes.
            const puedeRevisar = meta?.creadorId === usuarioId;

            return (
              <AporteCard
                key={aporte.id}
                aporte={aporte}
                moneda={meta?.moneda ?? 'USD'}
                vacaNombre={meta?.nombre}
                aportante={nombreDe(nombres, aporte.usuarioId)}
                onApprove={
                  puedeRevisar
                    ? (id) => void cambiarEstado(id, 'APROBADO')
                    : undefined
                }
                onReject={
                  puedeRevisar
                    ? (id) => void cambiarEstado(id, 'RECHAZADO')
                    : undefined
                }
              />
            );
          })
        ) : (
          <p className="aportes-page__empty">
            Todavía no hay aportaciones registradas.
          </p>
        )}
      </div>
    </main>
  );
}

export default AportesPage;
