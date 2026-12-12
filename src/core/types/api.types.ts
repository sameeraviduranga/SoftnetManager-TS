export interface ApiResponse<T> {
  IsSuccess: boolean;
  Message: string;
  Data: T | null;
  Error: ApiValidationError[] | null;
}

export interface ApiValidationError {
  Property: string;
  Error: string;
}
