import { useEffect, useState } from 'react';
import { leerId } from '../../../core/services/usuarios.service';
import Button from '../../../design-system/atoms/Button';
import Input from '../../../design-system/atoms/Input';
import Select from '../../../design-system/atoms/Select';
import {
  obtenerMetricas,
  bloquearUsuario,
  desbloquearUsuario,
} from '../services/administration.service';
import type { AdministrationMetrics } from '../types/administration.types';
import './AdministrationPage.scss';

function AdministrationPage() {
  const [metricas, setMetricas] = useState<AdministrationMetrics | null>(null);
  const [usuarioId, setUsuarioId] = useState('');
  const [accion, setAccion] = useState<'bloquear' | 'desbloquear'>('bloquear');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  const cargarMetricas = async () => {
    try {
      const datos = await obtenerMetricas();
      setMetricas(datos);
      setError('');
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar las métricas.',
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    void cargarMetricas();
  }, []);

  const handleGestionarUsuario = async () => {
    if (!usuarioId.trim() || Number(usuarioId) <= 0) {
      setMensaje('');
      setError('Ingresa un ID de usuario válido.');
      return;
    }

    try {
      setError('');
      setMensaje('');

      if (accion === 'bloquear') {
        await bloquearUsuario(leerId(usuarioId));
        setMensaje('Usuario bloqueado correctamente.');
      } else {
        await desbloquearUsuario(leerId(usuarioId));
        setMensaje('Usuario desbloqueado correctamente.');
      }

      setUsuarioId('');
      await cargarMetricas();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudo completar la operación.',
      );
    }
  };

  if (cargando) {
    return (
      <main className="administration-page">
        <p>Cargando información administrativa...</p>
      </main>
    );
  }

  return (
    <main className="administration-page">
      <header className="administration-page__header">
        <div>
          <h1>Administración</h1>
          <p>Resumen general y gestión de usuarios de LaVaca.</p>
        </div>

        <Button variant="outline" onClick={() => void cargarMetricas()}>
          Actualizar
        </Button>
      </header>

      {error && (
        <p className="administration-page__error" role="alert">
          {error}
        </p>
      )}

      {mensaje && (
        <p className="administration-page__success" role="status">
          {mensaje}
        </p>
      )}

      {metricas && (
        <>
          <section className="administration-page__section">
            <h2>Usuarios</h2>
            <div className="administration-page__grid">
              <article className="administration-page__card">
                <span>Total</span>
                <strong>{metricas.usuarios.total}</strong>
              </article>
              <article className="administration-page__card">
                <span>Activos</span>
                <strong>{metricas.usuarios.activos}</strong>
              </article>
              <article className="administration-page__card">
                <span>Bloqueados</span>
                <strong>{metricas.usuarios.bloqueados}</strong>
              </article>
              <article className="administration-page__card">
                <span>Administradores</span>
                <strong>{metricas.usuarios.administradores}</strong>
              </article>
            </div>
          </section>

          <section className="administration-page__section">
            <h2>Metas</h2>
            <div className="administration-page__grid">
              <article className="administration-page__card">
                <span>Total</span>
                <strong>{metricas.metas.total}</strong>
              </article>
              <article className="administration-page__card">
                <span>Borrador</span>
                <strong>{metricas.metas.borrador}</strong>
              </article>
              <article className="administration-page__card">
                <span>Abiertas</span>
                <strong>{metricas.metas.abiertas}</strong>
              </article>
              <article className="administration-page__card">
                <span>Cerradas</span>
                <strong>{metricas.metas.cerradas}</strong>
              </article>
              <article className="administration-page__card">
                <span>Completadas</span>
                <strong>{metricas.metas.completadas}</strong>
              </article>
              <article className="administration-page__card">
                <span>Canceladas</span>
                <strong>{metricas.metas.canceladas}</strong>
              </article>
            </div>
          </section>

          <section className="administration-page__section">
            <h2>Aportes</h2>
            <div className="administration-page__grid">
              <article className="administration-page__card">
                <span>Total</span>
                <strong>{metricas.aportes.total}</strong>
              </article>
              <article className="administration-page__card">
                <span>En revisión</span>
                <strong>{metricas.aportes.enRevision}</strong>
              </article>
              <article className="administration-page__card">
                <span>Aprobados</span>
                <strong>{metricas.aportes.aprobados}</strong>
              </article>
              <article className="administration-page__card">
                <span>Rechazados</span>
                <strong>{metricas.aportes.rechazados}</strong>
              </article>
            </div>
          </section>
        </>
      )}

      <section className="administration-page__section">
        <h2>Gestionar usuarios</h2>

        <div className="administration-page__form">
          <Input
            id="usuario-id"
            label="Identificador del usuario"
            type="number"
            min="1"
            value={usuarioId}
            onChange={(event) => setUsuarioId(event.target.value)}
            placeholder="Ej. 0002"
          />

          <Select
            label="Acción"
            value={accion}
            onChange={(event) =>
              setAccion(event.target.value as 'bloquear' | 'desbloquear')
            }
          >
            <option value="bloquear">Bloquear usuario</option>
            <option value="desbloquear">Desbloquear usuario</option>
          </Select>

          <Button onClick={() => void handleGestionarUsuario()}>
            Ejecutar acción
          </Button>
        </div>
      </section>
    </main>
  );
}

export default AdministrationPage;