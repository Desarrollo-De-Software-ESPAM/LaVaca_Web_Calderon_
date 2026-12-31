import { useRef, type ChangeEvent } from 'react';

import Button from '../../../design-system/atoms/Button';
import { prepararFoto } from '../services/foto.service';

import './FotoPerfil.scss';

interface FotoPerfilProps {
  foto: string;
  inicial: string;
  onChange: (foto: string) => void;
  onError: (mensaje: string) => void;
}

function FotoPerfil({ foto, inicial, onChange, onError }: FotoPerfilProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleArchivo = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const archivo = input.files?.[0];

    if (!archivo) {
      return;
    }

    try {
      onError('');
      onChange(await prepararFoto(archivo));
    } catch (err) {
      onError(
        err instanceof Error ? err.message : 'No se pudo cargar la foto.',
      );
    } finally {
      // Permite volver a elegir el mismo archivo.
      input.value = '';
    }
  };

  return (
    <div className="foto-perfil">
      {foto ? (
        <img className="foto-perfil__imagen" src={foto} alt="Tu foto de perfil" />
      ) : (
        <span className="foto-perfil__imagen" aria-hidden="true">
          {inicial}
        </span>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        aria-label="Foto de perfil"
        hidden
        onChange={(event) => void handleArchivo(event)}
      />

      <div className="foto-perfil__acciones">
        <Button
          type="button"
          variant="outline"
          onClick={() => inputRef.current?.click()}
        >
          {foto ? 'Cambiar foto' : 'Subir foto'}
        </Button>

        {foto && (
          <Button type="button" variant="outline" onClick={() => onChange('')}>
            Quitar foto
          </Button>
        )}
      </div>
    </div>
  );
}

export default FotoPerfil;
