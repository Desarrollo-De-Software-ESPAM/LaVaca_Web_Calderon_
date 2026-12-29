import Button from './design-system/atoms/Button';
import Input from './design-system/atoms/Input';
import Badge from './design-system/atoms/Badge';

function App() {
  return (
    <main className="container">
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
            label="Nombre de la vaca"
            placeholder="Ej. Todos por una causa solidaria"
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <Badge variant="success">Activa</Badge>
          <Badge variant="warning">Pendiente</Badge>
          <Badge variant="error">Cancelada</Badge>
          <Badge variant="info">Información</Badge>
        </div>
      </section>
    </main>
  );
}

export default App;