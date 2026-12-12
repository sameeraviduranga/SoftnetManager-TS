import api from '@/core/api/axiosInstance';
import type { ApiResponse } from '@/core/types/api.types';
import type { AvailabilityDto, UserLookupDataDto, UserResponseDto } from '../types/userApi.types';

const userApi = {
  getUsers: () => api.get(`/User`),
  createUser: (data: FormData) => api.post<ApiResponse<UserResponseDto>>(`/User/CreateUser`, data), //unknows = userDto
  checkEmailAvailibility: (email: string) =>
    api.get<ApiResponse<AvailabilityDto>>(`/User/check-email`, {
      params: { email },
    }),
  checkNicAvailablility: (nic: string) =>
    api.get<ApiResponse<AvailabilityDto>>(`/User/check-nic`, {
      params: { nic },
    }),

  //lookup data
  getUserFormLookUpData: () => api.get<ApiResponse<UserLookupDataDto>>(`/LookUp/user-form-data`),
};

export default userApi;
