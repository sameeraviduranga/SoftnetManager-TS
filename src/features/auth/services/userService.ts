import userApi from '@/features/auth/api/userApi';

export interface LookUpItemDto {
  Id: number;
  Name: string;
}

export interface UserLookUpDataDto {
  Salutations: LookUpItemDto[];
  Genders: LookUpItemDto[];
  MaritialStatus: LookUpItemDto[];
  Branches: LookUpItemDto[];
  Designations: LookUpItemDto[];
  Roles: LookUpItemDto[];
}

export const createUser = async (data: FormData) => {
  const response = await userApi.createUser(data);
  return response.data;
};

//lookup data
export const getUserFormLookUpData = async () => {
  const response = await userApi.getUserFormLookUpData();
  return response.data;
};
//check email
export const checkEmailAvailibility = async (email: string) => {
  const response = await userApi.checkEmailAvailibility(email);
  return response.data;
};

export const checkNicAvailablility = async (nic: string) => {
  const response = await userApi.checkNicAvailablility(nic);
  return response.data;
};
