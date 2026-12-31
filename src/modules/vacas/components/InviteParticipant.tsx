import { useState } from 'react';

import Button from '../../../design-system/atoms/Button';
import Select from '../../../design-system/atoms/Select';

interface InviteParticipantProps {
  candidatos: { id: string; nombre: string }[];
  onInvite: (usuarioId: string) => Promise<void>;
}

function InviteParticipant({ candidatos, onInvite }: InviteParticipantProps) {
  const [amigoId, setAmigoId] = useState('');
  const [cargando, setCargando] = useState(false);

  if (candidatos.length === 0) {
    return (
      <p>
        No tienes amigos por invitar. Agrega amigos desde la sección «Mis
        amigos».
      </p>
    );
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCargando(true);
    await onInvite(amigoId);
    setAmigoId('');
    setCargando(false);
  };

  return (
    <form className="vaca-details-page__invite" onSubmit={handleSubmit}>
      <Select
        label="Invitar a un amigo"
        name="amigo"
        value={amigoId}
        onChange={(event) => setAmigoId(event.target.value)}
        required
      >
        <option value="">Selecciona un amigo</option>
        {candidatos.map((amigo) => (
          <option key={amigo.id} value={amigo.id}>
            {amigo.nombre}
          </option>
        ))}
      </Select>

      <Button type="submit" disabled={cargando}>
        {cargando ? 'Invitando...' : 'Invitar'}
      </Button>
    </form>
  );
}

export default InviteParticipant;
