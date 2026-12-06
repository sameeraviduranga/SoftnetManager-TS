
import type{ FieldValues, Path,UseFormSetError } from 'react-hook-form';
//validation errros
//old method
// export const extractValidationErrors = (response) => {
//     console.log(response.Error);
//     const errors = {};
//     var validationErros = response?.Error?.Errors ?? [];
//     validationErros.forEach((error) => {
//         if (!errors[error.Property]) {
//             errors[error.Property] = error.Error;
//         }
//     });

//     return errors;
// }

interface ServerValidationError {
    Property?: string;
    Error?: string;
}

interface ServerValidationResponse {
    Error?: ServerValidationError[] | null;
}


export const mapServerValidationErrors =<TFieldValues extends FieldValues> (response: ServerValidationResponse|null|undefined, setError: UseFormSetError<TFieldValues>) => {
    var validationErrors = response?.Error ?? [];
    validationErrors.forEach((error: ServerValidationError) => {
        if (!error?.Property || !error?.Error) {
            return;
        }

        setError(error.Property as Path<TFieldValues>, {
            type: 'server',
            message: error.Error
        });
    });
}