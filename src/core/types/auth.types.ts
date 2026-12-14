import type { UserResponseDto } from '@/features/auth/types/userApi.types';
import type { JwtPayload } from 'jwt-decode';

export interface LoginCredential {
  email: string;
  password: string;
}

export interface LoginResponseData {
  Token: string;
  RefreshToken: string;
}

export interface RefreshTokenResponseData {
  Token: string;
  RefreshToken: string;
}

export interface RegisterUserData {
  FirstName: string;
  LastName: string;
  Email: string;
  Password: string;
  ConfirmPassword: string;
}

export interface AuthContextType {
  user: AuthUser | null;
  Profile: UserResponseDto | null;
  //setUser,dont export
  initializing: boolean;
  loggingIn: boolean;
  registering: boolean;
  //setLoading,
  register: (userData: RegisterUserData) => Promise<unknown>;
  login: (credential: LoginCredential) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

export interface AuthUser {
  id?: string;
  name?: string;
  email?: string;
  role?: string | string[];
  permissions?: string | string[];
}
export interface AccessTokenPayload extends JwtPayload {
  sub?: string;
  name?: string;
  email?: string;
  role?: string | string[];
  permission?: string | string[];
}
