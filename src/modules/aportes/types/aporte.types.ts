export type AporteMetodo = 'TRANSFERENCIA' | 'EFECTIVO' | 'TARJETA';

export type AporteEstado = 'EN_REVISION' | 'APROBADO' | 'RECHAZADO';

export interface Aporte {
  id: string;
  metaId: string;
  usuarioId: string;
  monto: number;
  metodo: AporteMetodo;
  estado: AporteEstado;
  createdAt: string;
  updatedAt: string;
}