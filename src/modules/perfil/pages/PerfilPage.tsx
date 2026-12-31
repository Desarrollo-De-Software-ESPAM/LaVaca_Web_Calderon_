import { useState, type FormEvent } from 'react';

import Button from '../../../design-system/atoms/Button';
import FormField from '../../../design-system/molecules/FormField';

import { actualizarPerfil } from '../services/perfil.service';
import type { PerfilData } from '../services/perfil.service';
import type { AuthUser } from '../../auth/types/auth.types';

import './PerfilPage.scss';

interface PerfilPageProps {
  user: AuthUser;
  onUpdate: (user: AuthUser) => void;
}

function PerfilPage({ user, onUpdate }: PerfilPageProps) {
  const [datos, setDatos] = useState<PerfilData>({
    name: user.name,
    lastName: user.lastName,
    identificationNumber: user.identificationNumber,
    email: user.email,
    photoUrl: user.photoUrl,
  });
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  const cambiar = (campo: keyof PerfilData) => (valor: string) =>
    setDatos((actuales) => ({ ...actuales, [campo]: valor }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setMensaje('');

    if (
      !datos.name.trim() ||
      !datos.lastName.trim() ||
      !datos.identificationNumber.trim()
    ) {
      setError('Completa tu nombre, apellido e identificación.');
      return;
    }

    setCargando(true);

    try {
      onUpdate(await actualizarPerfil(String(user.id), datos));
      setMensaje('Perfil actualizado correctamente.');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo actualizar el perfil.',
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="perfil-page">
      <header className="perfil-page__header">
        {user.photoUrl ? (
          <img className="perfil-page__photo" src={user.photoUrl} alt="" />
        ) : (
          <span className="perfil-page__photo" aria-hidden="true">
            {user.name.charAt(0).toUpperCase()}
          </span>
        )}

        <div>
          <h1>Mi perfil</h1>
          <p>
            {user.name} {user.lastName} · ID {user.id}
          </p>
        </div>
      </header>

      <form className="perfil-page__form" onSubmit={handleSubmit}>
        <FormField
          label="Nombre"
          name="name"
          value={datos.name}
          onChange={cambiar('name')}
          required
        />
        <FormField
          label="Apellido"
          name="lastName"
          value={datos.lastName}
          onChange={cambiar('lastName')}
          required
        />
        <FormField
          label="Número de identificación"
          name="identificationNumber"
          value={datos.identificationNumber}
          onChange={cambiar('identificationNumber')}
          required
        />
        <FormField
          label="Correo electrónico"
          name="email"
          type="email"
          value={datos.email}
          onChange={cambiar('email')}
          required
        />
        <FormField
          label="Enlace de tu foto (opcional)"
          name="photoUrl"
          type="url"
          placeholder="https://..."
          value={datos.photoUrl}
          onChange={cambiar('photoUrl')}
        />

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        {mensaje && (
          <p className="form-success" role="status">
            {mensaje}
          </p>
        )}

        <Button type="submit" disabled={cargando}>
          {cargando ? 'Guardando...' : 'Guardar cambios'}
        </Button>
      </form>
    </main>
  );
}

export default PerfilPage;
