import { useCallback, useState } from 'react';
import type { AuthResponse, LoginRequest } from '../types/auth';
import { authService } from '../services/auth.service';

export interface ToastState {
  type: 'success' | 'error' | 'info';
  message: string;
}

export function useLogin() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const login = useCallback(async (payload: LoginRequest): Promise<AuthResponse> => {
    setIsSubmitting(true);
    setToast(null);

    try {
      const response = await authService.login(payload);
      setToast({ type: 'success', message: response.message });
      return response;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to sign in right now.';
      setToast({ type: 'error', message });
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  return {
    login,
    isSubmitting,
    toast,
    setToast,
    dismissToast,
  };
}
