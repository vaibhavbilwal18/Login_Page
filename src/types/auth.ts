export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginRequest extends LoginFormData {}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: {
    email: string;
    name: string;
  };
}
