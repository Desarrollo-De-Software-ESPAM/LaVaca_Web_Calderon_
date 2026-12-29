import { useState } from 'react';

import Button from './design-system/atoms/Button';
import Input from './design-system/atoms/Input';
import Badge from './design-system/atoms/Badge';

import SearchBar from './design-system/molecules/SearchBar';
import FormField from './design-system/molecules/FormField';
import ProgressBar from './design-system/molecules/ProgressBar';
import StatusBadge from './design-system/molecules/StatusBadge';

import VacaCard from './design-system/organisms/VacaCard';
import AporteCard from './design-system/organisms/AporteCard';

import PageTemplate from './design-system/templates/PageTemplate';

function App() {
  const [searchResult, setSearchResult] = useState('');
  const [causeName, setCauseName] = useState('');

  // Datos temporales para probar VacaCard
  const metaPrueba = {
    id: 'meta-prueba-01',
    nombre: 'Todos por una causa social',
    descripcion: 'Una meta para ayudar a quienes más lo necesitan.',
    imagenes: [],
    montoMeta: 1000,
    moneda: 'USD' as const,
    fechaLimite: '2027-01-31',
    participantes: ['usuario-01', 'usuario-02', 'usuario-03'],
    estado: 'ABIERTA' as const,
  };

  const progresoPrueba = {
    totalAportado: 250,
    restante: 750,
    porcentaje: 25,
  };

  // Datos temporales para probar AporteCard
  const aportePrueba = {
    id: 'aporte-prueba-01',
    metaId: 'meta-prueba-01',
    usuarioId: 'usuario-01',
    monto: 50,
    metodo: 'TRANSFERENCIA' as const,
    estado: 'EN_REVISION' as const,
    createdAt: '2026-12-28T10:30:00.000Z',
    updatedAt: '2026-12-28T10:30:00.000Z',
  };

  return (
    <PageTemplate onSearch={(value) => setSearchResult(value)}>
      <div className="container">
        <h1>LaVaca</h1>
        <p>Juntos hacemos realidad nuestras metas.</p>

        <section style={{ marginTop: '2rem' }}>
          <h2>Prueba de átomos</h2>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <Button>Crear una vaca</Button>
            <Button variant="secondary">Ver detalles</Button>
            <Button variant="outline">Cancelar</Button>
          </div>

          <div style={{ maxWidth: '350px', marginTop: '2rem' }}>
            <Input
              id="atom-name"
              label="Nombre de la vaca"
              placeholder="Ej. Todos por una causa solidaria"
            />
          </div>

          <div
            style={{
              display: 'flex',
              gap: '1rem',
              marginTop: '2rem',
              flexWrap: 'wrap',
            }}
          >
            <Badge variant="success">Activa</Badge>
            <Badge variant="warning">Pendiente</Badge>
            <Badge variant="error">Cancelada</Badge>
            <Badge variant="info">Información</Badge>
          </div>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2>Prueba de moléculas</h2>

          <div style={{ maxWidth: '550px', marginTop: '1rem' }}>
            <SearchBar
              placeholder="Todos por una causa social"
              onSearch={(value) => setSearchResult(value)}
            />
          </div>

          {searchResult && (
            <p style={{ marginTop: '1rem' }}>
              Búsqueda realizada: <strong>{searchResult}</strong>
            </p>
          )}
        </section>

        <section style={{ maxWidth: '550px', marginTop: '2rem' }}>
          <h2>Prueba de FormField</h2>

          <FormField
            label="Nombre de la causa"
            name="causeName"
            placeholder="Ej. Una esperanza para María"
            value={causeName}
            onChange={setCauseName}
            required
          />

          {causeName && <p>Causa ingresada: {causeName}</p>}
        </section>

        <section style={{ maxWidth: '550px', marginTop: '2rem' }}>
          <h2>Prueba de ProgressBar</h2>

          <div style={{ marginTop: '1rem' }}>
            <ProgressBar
              value={250}
              max={1000}
              label="Recaudación de la causa"
            />
          </div>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2>Estados de las vacas</h2>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              marginTop: '1rem',
            }}
          >
            <StatusBadge status="BORRADOR" />
            <StatusBadge status="ABIERTA" />
            <StatusBadge status="CERRADA" />
            <StatusBadge status="COMPLETADA" />
            <StatusBadge status="CANCELADA" />
          </div>
        </section>

        <section style={{ marginTop: '2rem', marginBottom: '2rem' }}>
          <h2>Prueba de VacaCard</h2>

          <div style={{ marginTop: '1rem' }}>
            <VacaCard
              meta={metaPrueba}
              progreso={progresoPrueba}
              onViewDetails={(metaId) =>
                console.log('Meta seleccionada:', metaId)
              }
            />
          </div>
        </section>

        <section style={{ marginTop: '2rem', marginBottom: '2rem' }}>
          <h2>Prueba de AporteCard</h2>

          <div style={{ marginTop: '1rem' }}>
            <AporteCard
              aporte={aportePrueba}
              moneda="USD"
              onApprove={(aporteId) =>
                console.log('Aprobar aporte:', aporteId)
              }
              onReject={(aporteId) =>
                console.log('Rechazar aporte:', aporteId)
              }
            />
          </div>
        </section>
      </div>
    </PageTemplate>
  );
}

export default App;