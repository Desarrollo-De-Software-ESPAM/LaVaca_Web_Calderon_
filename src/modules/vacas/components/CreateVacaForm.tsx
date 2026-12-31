import { useState } from 'react';

import FormField from '../../../design-system/molecules/FormField';
import ImagePicker from '../../../design-system/molecules/ImagePicker';
import Select from '../../../design-system/atoms/Select';
import Textarea from '../../../design-system/atoms/Textarea';
import Button from '../../../design-system/atoms/Button';
import { prepararImagen } from '../../../core/services/imagen';
import type { MetaMoneda, CrearVacaData, VacaMeta } from '../types/vaca.types';

import './CreateVacaForm.scss';

interface CreateVacaFormProps {
  // Con una vaca inicial, el formulario sirve para editarla.
  inicial?: VacaMeta;
  onSubmit: (meta: CrearVacaData) => Promise<void>;
  onCancel: () => void;
}

// Fecha local: toISOString usa UTC y de noche en Ecuador ya daría "mañana".
function fechaDeHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

function CreateVacaForm({
  inicial,
  onSubmit,
  onCancel,
}: CreateVacaFormProps) {
  const [nombre, setNombre] = useState(inicial?.nombre ?? '');
  const [descripcion, setDescripcion] = useState(
    inicial?.descripcion ?? '',
  );
  const [montoMeta, setMontoMeta] = useState(
    inicial ? String(inicial.montoMeta) : '',
  );
  const [moneda, setMoneda] = useState<MetaMoneda>(
    inicial?.moneda ?? 'USD',
  );
  const [fechaLimite, setFechaLimite] = useState(
    inicial?.fechaLimite ?? '',
  );
  const [imagenes, setImagenes] = useState(inicial?.imagenes ?? []);
  const [fechaMinima] = useState(fechaDeHoy);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const elegirFoto = async (archivo: File) => {
    try {
      setError('');
      setImagenes([await prepararImagen(archivo, 800, 400)]);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'No se pudo cargar la foto.',
      );
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const monto = Number(montoMeta);

    if (!nombre.trim() || !montoMeta || !fechaLimite || monto <= 0) {
      setError('Completa los campos e ingresa un monto válido.');
      return;
    }

    try {
      setError('');
      setCargando(true);

      await onSubmit({
        nombre: nombre.trim(),
        descripcion: descripcion.trim(),
        imagenes,
        montoMeta: monto,
        moneda,
        fechaLimite,
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudo guardar la colecta.',
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <form className="create-vaca-form" onSubmit={handleSubmit}>
      <h2>{inicial ? 'Editar colecta' : 'Crear nueva colecta'}</h2>

      <ImagePicker
        label="Foto de la colecta"
        image={imagenes[0]}
        placeholder="Sin foto (opcional)"
        onSelect={(archivo) => void elegirFoto(archivo)}
        onRemove={() => setImagenes([])}
      />

      <FormField
        label="Nombre de la colecta"
        name="nombre"
        placeholder="Ej. Ayuda para damnificados"
        value={nombre}
        onChange={setNombre}
        required
      />

      <Textarea
        label="Descripción"
        name="descripcion"
        value={descripcion}
        onChange={(event) => setDescripcion(event.target.value)}
        placeholder="Cuéntanos acerca de tu colecta"
        rows={3}
      />

      <div className="create-vaca-form__row">
        <FormField
          label="Monto de la meta"
          name="montoMeta"
          type="number"
          min="0.01"
          step="0.01"
          placeholder="Ej. 500"
          value={montoMeta}
          onChange={setMontoMeta}
          required
        />

        <Select
          label="Moneda"
          name="moneda"
          value={moneda}
          onChange={(event) => setMoneda(event.target.value as MetaMoneda)}
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="MXN">MXN</option>
          <option value="COP">COP</option>
        </Select>
      </div>

      <FormField
        label="Fecha límite"
        name="fechaLimite"
        type="date"
        min={fechaMinima}
        value={fechaLimite}
        onChange={setFechaLimite}
        required
      />

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="create-vaca-form__actions">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>

        <Button type="submit" disabled={cargando}>
          {cargando
            ? 'Guardando...'
            : inicial
              ? 'Guardar cambios'
              : 'Crear colecta'}
        </Button>
      </div>
    </form>
  );
}

export default CreateVacaForm;
