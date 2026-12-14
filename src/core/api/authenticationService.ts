import { tokenService } from '@/core/services/tokenService';
import authApi from '@/features/auth/api/authApi';
import api from '@/core/api/axiosInstance';
import type {
  LoginCredential,
  LoginResponseData,
  RefreshTokenResponseData,
  RegisterUserData,
} from '../types/auth.types';
import type { ApiResponse } from '../types/api.types';
import type { UserResponseDto } from '@/features/auth/types/userApi.types';

const clientId = 'Client1';

//===================

//===================
//login
//===================
export const login = async (user: LoginCredential): Promise<ApiResponse<LoginResponseData>> => {
  const response = await authApi.post('/Auth', { ...user, ClientId: clientId });

  const { Token, RefreshToken } = response.data.Data;
  tokenService.setTokens(Token, RefreshToken);
  return response.data;
};
//===================
//register
//===================
export const registerUser = async (user: RegisterUserData): Promise<ApiResponse<unknown>> => {
  const response = await authApi.post('/User', user);
  return response.data;
};

export const getCurrentUser = async (): Promise<ApiResponse<UserResponseDto>> => {
  const response = await api.get('/User/me');
  return response.data;
};

//===================
//refreshtoken
//===================

export const refreshToken = async (): Promise<ApiResponse<RefreshTokenResponseData>> => {
  const response = await authApi.post('/Auth/RefreshToken', {
    RefreshToken: tokenService.getRefreshToken(),
    ClientId: clientId,
  });

  tokenService.setTokens(response.data.Data.Token, response.data.Data.RefreshToken);

  return response.data;
};
//===================
//logout
//===================
export const logout = (): void => {
  tokenService.clearTokens();
};
