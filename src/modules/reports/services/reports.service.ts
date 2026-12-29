import { API_URL, obtenerError } from '../../../core/services/api';
import type {
  ReporteMetasMensuales,
  ReporteMayorAportante,
} from '../types/reports.types';

export async function obtenerReporteMetasMensuales(): Promise<
  ReporteMetasMensuales[]
> {
  const response = await fetch(`${API_URL}/reports/monthly-goals`);

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo obtener el reporte de metas mensuales.');
  }

  return response.json();
}

export async function obtenerReporteMayorAportante(): Promise<ReporteMayorAportante> {
  const response = await fetch(`${API_URL}/reports/top-contributor`);

  if (!response.ok) {
    throw await obtenerError(response, 'No se pudo obtener el reporte del mayor aportante.');
  }

  return response.json();
}
