export interface ReporteMetasMensuales {
  periodo: string;
  cantidadMetas: number;
  montosPorMoneda: Record<string, number>;
}

export interface ReporteMayorAportante {
  usuario: {
    id: number;
    nombre: string;
    apellido: string;
  } | null;
  cantidadAportesAprobados: number;
}