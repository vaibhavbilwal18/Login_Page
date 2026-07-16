import { z } from 'zod';
import type { LoginFormData } from '../types/auth';

export const loginSchema = z.object({
  email: z
    .string({ error: 'Email is required.' })
    .trim()
    .min(1, 'Email is required.')
    .email('Enter a valid email address.'),
  password: z
    .string({ error: 'Password is required.' })
    .trim()
    .min(1, 'Password is required.')
    .min(8, 'Password must be at least 8 characters.'),
  rememberMe: z.boolean().default(false),
});

export type LoginSchemaData = z.infer<typeof loginSchema>;

export const getInitialLoginValues = (): LoginFormData => ({
  email: '',
  password: '',
  rememberMe: false,
});
