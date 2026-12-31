import { useState, type FormEvent } from 'react';

import FormField from '../../../design-system/molecules/FormField';
import Button from '../../../design-system/atoms/Button';
import AuthLayout from '../../../design-system/templates/AuthLayout';

import { iniciarSesion } from '../services/auth.service';
import type { AuthUser } from '../types/auth.types';

interface LoginPageProps {
  onLogin: (user: AuthUser) => void;
  onGoToRegister: () => void;
  onForgotPassword: () => void;
}

function LoginPage({
  onLogin,
  onGoToRegister,
  onForgotPassword,
}: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setCargando(true);

    try {
      const user = await iniciarSesion({ email, password });
      onLogin(user);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo iniciar sesión.',
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <AuthLayout
      title="¡Qué bueno tenerte de vuelta!"
      description="Ingresa a tu cuenta para continuar."
      footer={
        <>
          <button type="button" onClick={onForgotPassword}>
            ¿Olvidaste tu contraseña?
          </button>

          <p>
            ¿Todavía no tienes una cuenta?
            <button type="button" onClick={onGoToRegister}>
              Regístrate
            </button>
          </p>
        </>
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

        <FormField
          label="Contraseña"
          name="password"
          type="password"
          placeholder="Ingresa tu contraseña"
          value={password}
          onChange={setPassword}
          required
        />

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <Button type="submit" variant="primary" disabled={cargando}>
          {cargando ? 'Ingresando...' : 'Iniciar sesión'}
        </Button>
      </form>
    </AuthLayout>
  );
}

export default LoginPage;
