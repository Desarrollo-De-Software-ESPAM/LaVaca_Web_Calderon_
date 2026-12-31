import { useEffect, useState } from 'react';
import Button from '../../../design-system/atoms/Button';
import {
  obtenerReporteMetasMensuales,
  obtenerReporteMayorAportante,
} from '../services/reports.service';
import type {
  ReporteMetasMensuales,
  ReporteMayorAportante,
} from '../types/reports.types';
import './ReportsPage.scss';

function ReportsPage() {
  const [metas, setMetas] = useState<ReporteMetasMensuales[]>([]);
  const [mayorAportante, setMayorAportante] =
    useState<ReporteMayorAportante | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarReportes = async () => {
    try {
      const [reporteMetas, reporteAportante] = await Promise.all([
        obtenerReporteMetasMensuales(),
        obtenerReporteMayorAportante(),
      ]);

      setMetas(reporteMetas);
      setMayorAportante(reporteAportante);
      setError('');
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar los reportes.',
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    void cargarReportes();
  }, []);

  if (cargando) {
    return (
      <main className="reports-page">
        <p>Cargando reportes...</p>
      </main>
    );
  }

  return (
    <main className="reports-page">
      <header className="reports-page__header">
        <div>
          <h1>Reportes</h1>
          <p>Consulta el resumen de actividad de LaVaca.</p>
        </div>

        <Button variant="outline" onClick={() => void cargarReportes()}>
          Actualizar
        </Button>
      </header>

      {error && (
        <p className="reports-page__error" role="alert">
          {error}
        </p>
      )}

      <section className="reports-page__section">
        <h2>Metas mensuales</h2>

        {metas.length === 0 ? (
          <p className="reports-page__empty">
            Todavía no hay metas registradas.
          </p>
        ) : (
          <div className="reports-page__table-wrapper">
            <table className="reports-page__table">
              <thead>
                <tr>
                  <th>Periodo</th>
                  <th>Cantidad de metas</th>
                  <th>Montos por moneda</th>
                </tr>
              </thead>

              <tbody>
                {metas.map((reporte) => (
                  <tr key={reporte.periodo}>
                    <td>{reporte.periodo}</td>
                    <td>{reporte.cantidadMetas}</td>
                    <td>
                      {Object.entries(reporte.montosPorMoneda)
                        .map(
                          ([moneda, monto]) =>
                            `${moneda}: ${monto.toLocaleString()}`,
                        )
                        .join(' | ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="reports-page__section">
        <h2>Mayor aportante</h2>

        {mayorAportante?.usuario ? (
          <article className="reports-page__contributor">
            <h3>
              {mayorAportante.usuario.nombre}{' '}
              {mayorAportante.usuario.apellido}
            </h3>
            <p>
              Aportes aprobados:{' '}
              <strong>
                {mayorAportante.cantidadAportesAprobados}
              </strong>
            </p>
          </article>
        ) : (
          <p className="reports-page__empty">
            Todavía no hay aportes aprobados registrados.
          </p>
        )}
      </section>
    </main>
  );
}

export default ReportsPage;