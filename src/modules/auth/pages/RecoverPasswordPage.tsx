import { useState, type FormEvent } from 'react';

import FormField from '../../../design-system/molecules/FormField';
import Button from '../../../design-system/atoms/Button';
import AuthLayout from '../../../design-system/templates/AuthLayout';

import { recuperarContrasena } from '../services/auth.service';

interface RecoverPasswordPageProps {
  onBackToLogin: () => void;
}

function RecoverPasswordPage({ onBackToLogin }: RecoverPasswordPageProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setMensaje('');
    setCargando(true);

    try {
      setMensaje(await recuperarContrasena(email));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo recuperar la contraseña.',
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <AuthLayout
      title="Recupera tu contraseña"
      description="Te enviaremos una contraseña temporal."
      footer={
        <button type="button" onClick={onBackToLogin}>
          Volver al inicio de sesión
        </button>
      }
    >
      <form onSubmit={handleSubmit}>
        <FormField
          label="Correo electrónico"
          name="email"
          type="email"
          placeholder="ejemplo@correo.com"
          value={email}
          onChange={setEmail}
          required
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
          {cargando ? 'Enviando...' : 'Enviar contraseña temporal'}
        </Button>
      </form>
    </AuthLayout>
  );
}

export default RecoverPasswordPage;
