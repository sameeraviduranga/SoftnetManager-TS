import * as userService from '@/features/auth/services/userService';
import { useState } from 'react';
import buildFormData from '@/features/auth/utils/userFormData';
import { isAxiosError } from 'axios';
import type { ApiResponse, ApiValidationError } from '@/core/types/api.types';
import type { CreateUserSubmission } from '@/features/auth/schemas/createUserSchema';
import type { UserResponseDto } from '../types/userApi.types';

type CreateUserResult =
  | { success: true; data: UserResponseDto | null; message?: string }
  | { success: false; errors: ApiValidationError[] | null; message?: string };

const useUsers = () => {
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean | null>(null);
  const [responseMessage, setresponseMessage] = useState<string>('');

  const createUser = async (data: CreateUserSubmission): Promise<CreateUserResult> => {
    //setIsCreating(false);
    setSubmitError(null);
    setIsSuccess(false);
    setresponseMessage('');

    try {
      setIsCreating(true);

      const formData = buildFormData(data);
      const response = await userService.createUser(formData);
      if (!response?.IsSuccess) {
        const message = response?.Message ?? 'Unable to create user.';
        setSubmitError(message);
        return { success: false, errors: response.Error, message };
      }

      const message = response.Message || 'User created successfully.';
      setIsSuccess(true);
      setresponseMessage(message);
      return { success: true, data: response.Data!, message };
    } catch (e: unknown) {
      let errorMessage = 'Something went wrong while creating the user.';
      let errors: ApiValidationError[] = [];
      if (isAxiosError<ApiResponse<unknown>>(e)) {
        const errorResponse = e.response?.data;

        errorMessage = errorResponse?.Message || e.message || errorMessage;
        errors = errorResponse?.Error ?? [];
      } else if (e instanceof Error) {
        errorMessage = e.message;
      }

      console.log(errorMessage);

      setSubmitError(errorMessage);

      return {
        success: false,
        errors,
        message: errorMessage,
      };
    } finally {
      setIsCreating(false);
    }
  };

  return {
    isCreating,
    isSuccess,
    createUser,
    submitError,
    responseMessage,
  };
};

export default useUsers;
