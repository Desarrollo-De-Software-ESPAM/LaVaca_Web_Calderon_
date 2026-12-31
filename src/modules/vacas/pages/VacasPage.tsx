import { useCallback, useEffect, useState } from 'react';

import VacaCard from '../../../design-system/organisms/VacaCard';
import Button from '../../../design-system/atoms/Button';
import CreateVacaForm from '../components/CreateVacaForm';

import { obtenerVacas, crearVaca } from '../services/vacas.service';

import type { Vaca } from '../services/vacas.service';
import type { CrearVacaData } from '../types/vaca.types';

import './VacasPage.scss';

interface VacasPageProps {
  usuarioId: string;
  onGoToAportes: () => void;
  onViewVaca: (vacaId: string) => void;
}

function VacasPage({
  usuarioId,
  onGoToAportes,
  onViewVaca,
}: VacasPageProps) {
  const [vacas, setVacas] = useState<Vaca[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const refrescarVacas = useCallback(async () => {
    try {
      setVacas(await obtenerVacas(usuarioId));
      setError('');
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar las colectas.',
      );
    } finally {
      setCargando(false);
    }
  }, [usuarioId]);

  useEffect(() => {
    void refrescarVacas();
  }, [refrescarVacas]);

  const handleCreateVaca = async (datos: CrearVacaData) => {
    const nuevaVaca = await crearVaca(datos, usuarioId);

    setVacas((actuales) => [...actuales, nuevaVaca]);
    setShowForm(false);
  };

  return (
    <main className="vacas-page">
      <section className="vacas-page__header">
        <div>
          <h1>Mis vacas</h1>
          <p>Organiza tus colectas y alcanza tus metas en equipo.</p>
        </div>

        <div className="vacas-page__actions">
          <Button
            variant="outline"
            onClick={onGoToAportes}
          >
            Ver aportaciones
          </Button>

          <Button onClick={() => setShowForm(true)}>
            Crear colecta
          </Button>
        </div>
      </section>

      {error && (
        <p role="alert" className="vacas-page__error">
          {error}
        </p>
      )}

      {showForm && (
        <section className="vacas-page__form">
          <CreateVacaForm
            onSubmit={handleCreateVaca}
            onCancel={() => setShowForm(false)}
          />
        </section>
      )}

      <section className="vacas-page__content">
        <h2>Mis colectas</h2>

        {cargando ? (
          <p>Cargando colectas...</p>
        ) : vacas.length === 0 ? (
          <p>Aún no tienes colectas. ¡Crea la primera!</p>
        ) : (
          <div className="vacas-page__grid">
            {vacas.map((vaca) => (
              <VacaCard
                key={vaca.meta.id}
                meta={vaca.meta}
                progreso={vaca.progreso}
                onViewDetails={onViewVaca}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default VacasPage;
