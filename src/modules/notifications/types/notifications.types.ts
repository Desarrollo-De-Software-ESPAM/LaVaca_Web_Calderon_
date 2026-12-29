export type NotificationTipo =
  | 'SOLICITUD'
  | 'INVITACION'
  | 'APORTE'
  | 'META_ALCANZADA';

export type NotificationEstado = 'LEIDA' | 'NO_LEIDA';

export interface Notification {
  id: string;
  destinatarioId: string;
  tipo: NotificationTipo;
  mensaje: string;
  estado: NotificationEstado;
  createdAt: string;
  updatedAt: string;
}