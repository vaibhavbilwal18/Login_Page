import type { AuthResponse, LoginRequest } from '../types/auth';

export const authService = {
  async login(payload: LoginRequest): Promise<AuthResponse> {
    await new Promise((resolve) => window.setTimeout(resolve, 2000));

    console.log('Login request submitted:', payload);

    if (payload.email.toLowerCase().includes('fail') || payload.password === 'wrongpass') {
      throw new Error('The provided credentials are invalid. Please try again.');
    }

    return {
      success: true,
      message: 'Welcome back! Your session has been started.',
      user: {
        email: payload.email,
        name: payload.email.split('@')[0],
      },
    };
  },
};
