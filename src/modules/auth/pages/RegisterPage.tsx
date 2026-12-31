import { useState, type FormEvent } from 'react';

import FormField from '../../../design-system/molecules/FormField';
import Button from '../../../design-system/atoms/Button';
import AuthLayout from '../../../design-system/templates/AuthLayout';

import { registrarUsuario } from '../services/auth.service';
import type { AuthUser } from '../types/auth.types';

interface RegisterPageProps {
  onRegister: (user: AuthUser) => void;
  onBackToLogin: () => void;
}

function RegisterPage({
  onRegister,
  onBackToLogin,
}: RegisterPageProps) {
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [identificationNumber, setIdentificationNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!name.trim() || !lastName.trim() || !identificationNumber.trim()) {
      setError('Completa tu nombre, apellido e identificación.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    setCargando(true);

    try {
      const user = await registrarUsuario({
        name: name.trim(),
        lastName: lastName.trim(),
        identificationNumber: identificationNumber.trim(),
        email,
        password,
      });

      onRegister(user);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo crear la cuenta.',
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <AuthLayout
      title="¡Únete a LaVaca!"
      description="Crea tu cuenta y comienza a compartir metas."
      footer={
        <p>
          ¿Ya tienes una cuenta?
          <button type="button" onClick={onBackToLogin}>
            Inicia sesión
          </button>
        </p>
      }
    >
      <form onSubmit={handleSubmit}>
        <FormField
          label="Nombre"
          name="name"
          placeholder="Ej. Gina"
          value={name}
          onChange={setName}
          required
        />

        <FormField
          label="Apellido"
          name="lastName"
          placeholder="Ej. Calderón"
          value={lastName}
          onChange={setLastName}
          required
        />

        <FormField
          label="Número de identificación"
          name="identificationNumber"
          placeholder="Ingresa tu identificación"
          value={identificationNumber}
          onChange={setIdentificationNumber}
          required
        />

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
          placeholder="Mínimo 8 caracteres"
          value={password}
          onChange={setPassword}
          required
        />

        <FormField
          label="Confirmar contraseña"
          name="confirmPassword"
          type="password"
          placeholder="Repite tu contraseña"
          value={confirmPassword}
          onChange={setConfirmPassword}
          required
        />

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <Button type="submit" variant="primary" disabled={cargando}>
          {cargando ? 'Creando cuenta...' : 'Crear cuenta'}
        </Button>
      </form>
    </AuthLayout>
  );
}

export default RegisterPage;
