export interface ApiResponse<T>{
    IsSuccess: boolean;
    Message: string;
    Data: T;
}
