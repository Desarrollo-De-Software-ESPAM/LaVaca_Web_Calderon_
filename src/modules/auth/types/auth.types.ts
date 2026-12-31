export type UserRole = 'usuario' | 'administrador';

export interface AuthUser {
  id: number;
  name: string;
  lastName: string;
  identificationNumber: string;
  email: string;
  photoUrl: string;
  blocked: boolean;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  lastName: string;
  identificationNumber: string;
  email: string;
  password: string;
}