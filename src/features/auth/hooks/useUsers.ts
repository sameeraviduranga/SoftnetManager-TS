import * as userService from '@/features/auth/services/userService'
import { useState } from 'react';
import buildFormData from '@/features/auth/utils/userFormData';
import type { UserDto } from '../types/user.types';
import { isAxiosError } from 'axios';



const useUsers = () => {
    const [isCreating, setIsCreating] = useState<boolean>(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState<boolean | null>(null);
    const [responseMessage, setresponseMessage] = useState<string | undefined>('');



    const createUser = async (data: UserDto) => {

        setIsCreating(false);
        setSubmitError(null);
        setIsSuccess(false);
        setresponseMessage('');

        try {

            setIsCreating(true);

            const formData = buildFormData(data);
            const response = await userService.createUser(formData);
            if (!response?.IsSuccess) {
                setSubmitError(response?.Message ?? "Unable to create user.");
                return { success: false, error: response }
            }

            setIsSuccess(true);
            setresponseMessage(response?.Message || "User created successfully.");
            return { success: true, data: response }



        } catch (e: unknown) {

            let errorMessage = 'Something went wrong while creating the user.';
            let errorResponse = undefined;
            if (isAxiosError(e)) {
                errorResponse = e.response?.data;
                errorMessage =
                    errorResponse?.Message || e.message || errorMessage;
            } else if (e instanceof Error) {
                errorMessage = e.message || errorMessage;
            }


            console.log(errorResponse);

            setSubmitError(errorMessage);

            return {
                success: false,
                error: errorResponse,
                message: errorMessage,
            };

        } finally {
            setIsCreating(false)
        }
    }





    return {
        isCreating,
        isSuccess,
        createUser,
        submitError,
        responseMessage

    }

}

export default useUsers