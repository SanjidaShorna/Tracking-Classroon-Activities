export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  timestamp: Date;
}

export function createApiResponse<T>(
  data?: T,
  message?: string,
  success = true,
): ApiResponse<T> {
  return {
    success,
    message,
    data,
    timestamp: new Date(),
  };
}

export function createErrorResponse(
  error: string,
  message?: string,
): ApiResponse<null> {
  return {
    success: false,
    message,
    error,
    timestamp: new Date(),
  };
}