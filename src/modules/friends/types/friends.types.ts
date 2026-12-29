export type FriendRequestEstado =
  | 'PENDIENTE'
  | 'ACEPTADA'
  | 'RECHAZADA';

export interface FriendRequest {
  id: string;
  solicitanteId: string;
  receptorId: string;
  estado: FriendRequestEstado;
  fechaSolicitud: string;
  updatedAt: string;
}

export interface SendFriendRequestDto {
  solicitanteId: string;
  receptorId: string;
}

export interface RespondFriendRequestDto {
  usuarioId: string;
}