
import { useState } from 'react';

import FormField from '../../../design-system/molecules/FormField';
import Select from '../../../design-system/atoms/Select';
import Button from '../../../design-system/atoms/Button';

import type { AporteMetodo } from '../types/aporte.types';
import type { Vaca } from '../../vacas/services/vacas.service';

import './CreateAporteForm.scss';

interface CreateAporteFormProps {
  vacas: Vaca[];
  usuarioId: string;
  onCreate: (datos: {
    metaId: string;
    usuarioId: string;
    monto: number;
    metodo: AporteMetodo;
  }) => Promise<void>;
  onCancel: () => void;
}

function CreateAporteForm({
  vacas,
  usuarioId,
  onCreate,
  onCancel,
}: CreateAporteFormProps) {
  const [metaId, setMetaId] = useState(vacas[0]?.meta.id ?? '');
  const [monto, setMonto] = useState('');
  const [metodo, setMetodo] = useState<AporteMetodo>('TRANSFERENCIA');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const montoNumerico = Number(monto);

    if (!metaId) {
      setError('Selecciona una colecta.');
      return;
    }

    if (!monto || montoNumerico <= 0 || !Number.isFinite(montoNumerico)) {
      setError('Ingresa un monto válido mayor que cero.');
      return;
    }

    try {
      setError('');
      setCargando(true);

      await onCreate({
        metaId,
        usuarioId,
        monto: montoNumerico,
        metodo,
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudo registrar la aportación.',
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <form className="create-aporte-form" onSubmit={handleSubmit}>
      <h2>Registrar aportación</h2>

      <Select
        label="Seleccionar colecta"
        name="metaId"
        value={metaId}
        onChange={(event) => setMetaId(event.target.value)}
        required
      >
        <option value="">Selecciona una colecta</option>

        {vacas.map((vaca) => (
          <option key={vaca.meta.id} value={vaca.meta.id}>
            {vaca.meta.nombre} ({vaca.meta.moneda})
          </option>
        ))}
      </Select>

      <FormField
        label="Monto de la aportación"
        name="monto"
        type="number"
        min="0.01"
        step="0.01"
        placeholder="Ej. 25.00"
        value={monto}
        onChange={setMonto}
        error={error}
        required
      />

      <Select
        label="Método de pago"
        name="metodo"
        value={metodo}
        onChange={(event) => setMetodo(event.target.value as AporteMetodo)}
      >
        <option value="TRANSFERENCIA">Transferencia</option>
        <option value="EFECTIVO">Efectivo</option>
        <option value="TARJETA">Tarjeta</option>
      </Select>

      {vacas.length === 0 && (
        <p>No tienes colectas abiertas en las que puedas aportar.</p>
      )}

      <div className="create-aporte-form__actions">
        <Button type="submit" disabled={cargando || vacas.length === 0}>
          {cargando ? 'Registrando...' : 'Registrar aportación'}
        </Button>

        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}

export default CreateAporteForm;
