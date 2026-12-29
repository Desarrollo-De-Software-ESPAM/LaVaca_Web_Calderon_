
export type MetaMoneda = 'USD' | 'EUR' | 'MXN' | 'COP';

export type MetaEstado =
  | 'BORRADOR'
  | 'ABIERTA'
  | 'CERRADA'
  | 'COMPLETADA'
  | 'CANCELADA';

export interface VacaMeta {
  id: string;
  creadorId: string;
  nombre: string;
  descripcion?: string;
  imagenes: string[];
  montoMeta: number;
  moneda: MetaMoneda;
  fechaLimite: string;
  participantes: string[];
  estado: MetaEstado;
  createdAt: string;
  updatedAt: string;
}

export interface VacaProgress {
  metaId: string;
  montoMeta: number;
  totalAportado: number;
  restante: number;
  porcentaje: number;
  moneda: MetaMoneda;
  metaAlcanzada: boolean;
}

export interface CrearVacaData {
  nombre: string;
  descripcion?: string;
  imagenes?: string[];
  montoMeta: number;
  moneda: MetaMoneda;
  fechaLimite: string;
  estado?: 'BORRADOR' | 'ABIERTA';
}
