export interface UsuariosMetricas {
  total: number;
  activos: number;
  bloqueados: number;
  administradores: number;
}

export interface MetasMetricas {
  total: number;
  borrador: number;
  abiertas: number;
  cerradas: number;
  completadas: number;
  canceladas: number;
}

export interface AportesMetricas {
  total: number;
  enRevision: number;
  aprobados: number;
  rechazados: number;
}

export interface AdministrationMetrics {
  usuarios: UsuariosMetricas;
  metas: MetasMetricas;
  aportes: AportesMetricas;
}