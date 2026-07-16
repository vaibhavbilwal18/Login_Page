import { Lock, Mail } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/Button/Button';
import { Checkbox } from '../../components/Checkbox/Checkbox';
import { Input } from '../../components/Input/Input';
import { PasswordInput } from '../../components/PasswordInput/PasswordInput';
import { REMEMBER_ME_KEY, SAVED_EMAIL_KEY } from '../../constants/auth';
import { useLogin } from '../../hooks/useLogin';
import { getInitialLoginValues, loginSchema } from '../../utils/validation';
import type { LoginFormData } from '../../types/auth';

interface LoginFormProps {
  onSubmit?: (values: LoginFormData) => void;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [formData, setFormData] = useState<LoginFormData>(getInitialLoginValues);
  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof LoginFormData, boolean>>>({});
  const [capsLockOn, setCapsLockOn] = useState(false);
  const { login, isSubmitting, toast, dismissToast } = useLogin();

  useEffect(() => {
    const savedEmail = window.localStorage.getItem(SAVED_EMAIL_KEY);
    const savedRememberMe = window.localStorage.getItem(REMEMBER_ME_KEY);

    if (savedEmail) {
      setFormData((prev) => ({ ...prev, email: savedEmail }));
    }

    if (savedRememberMe === 'true') {
      setFormData((prev) => ({ ...prev, rememberMe: true }));
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.getModifierState?.('CapsLock')) {
        setCapsLockOn(true);
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (!event.getModifierState?.('CapsLock')) {
        setCapsLockOn(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const validateField = (name: keyof LoginFormData, value: string | boolean) => {
    const result = loginSchema.safeParse({ ...formData, [name]: value });

    if (!result.success) {
      const fieldError = result.error.flatten().fieldErrors[name as keyof typeof formData]?.[0];
      return fieldError ?? '';
    }

    return '';
  };

  const validateForm = useMemo(() => {
    const result = loginSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      return {
        email: fieldErrors.email?.[0] ?? '',
        password: fieldErrors.password?.[0] ?? '',
        rememberMe: fieldErrors.rememberMe?.[0] ?? '',
      };
    }
    return { email: '', password: '', rememberMe: '' };
  }, [formData]);

  const handleFieldChange = (name: keyof LoginFormData, value: string | boolean) => {
    const nextData = { ...formData, [name]: value };
    setFormData(nextData);

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (name: keyof LoginFormData) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, formData[name]) }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = loginSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        email: fieldErrors.email?.[0] ?? '',
        password: fieldErrors.password?.[0] ?? '',
        rememberMe: fieldErrors.rememberMe?.[0] ?? '',
      });
      setTouched({ email: true, password: true, rememberMe: true });
      return;
    }

    if (formData.rememberMe) {
      window.localStorage.setItem(SAVED_EMAIL_KEY, formData.email);
      window.localStorage.setItem(REMEMBER_ME_KEY, 'true');
    } else {
      window.localStorage.removeItem(SAVED_EMAIL_KEY);
      window.localStorage.removeItem(REMEMBER_ME_KEY);
    }

    try {
      await login({ ...formData });
      onSubmit?.(formData);
      window.location.href = '/dashboard';
    } catch {
      // Error is handled by the hook toast state.
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(15,23,42,0.08),_transparent_45%),linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_100%)] px-4 py-10 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-xl items-center justify-center">
        <div className="w-full animate-[fadeIn_0.6s_ease-out] rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_30px_80px_-25px_rgba(15,23,42,0.2)] backdrop-blur sm:p-10">
          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-2xl bg-slate-900 p-3 text-white">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Secure Access</p>
              <h1 className="text-2xl font-semibold text-slate-900">Welcome back</h1>
            </div>
          </div>

          <p className="mb-8 text-sm leading-6 text-slate-600 sm:text-base">
            Sign in to continue to your dashboard and manage your workspace with confidence.
          </p>

          {toast ? (
            <div className={`mb-6 rounded-2xl border px-4 py-3 text-sm ${toast.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
              <div className="flex items-start justify-between gap-3">
                <span>{toast.message}</span>
                <button type="button" className="font-semibold underline" onClick={dismissToast}>
                  Dismiss
                </button>
              </div>
            </div>
          ) : null}

          <form className="space-y-5" onSubmit={handleSubmit} noValidate>
            <Input
              id="email"
              label="Email"
              type="email"
              value={formData.email}
              onChange={(event) => handleFieldChange('email', event.target.value)}
              onBlur={() => handleBlur('email')}
              placeholder="you@example.com"
              autoComplete="email"
              autoFocus
              error={touched.email ? errors.email ?? validateForm.email : ''}
              icon={<Mail className="h-4 w-4" />}
              disabled={isSubmitting}
            />

            <div>
              <PasswordInput
                id="password"
                label="Password"
                value={formData.password}
                onChange={(value) => handleFieldChange('password', value)}
                onBlur={() => handleBlur('password')}
                placeholder="Enter your password"
                error={touched.password ? errors.password ?? validateForm.password : ''}
                disabled={isSubmitting}
              />
              {capsLockOn ? (
                <p className="mt-2 text-sm text-amber-600">Caps Lock is on.</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Checkbox
                id="rememberMe"
                checked={formData.rememberMe}
                onChange={(value) => handleFieldChange('rememberMe', value)}
                label="Remember me"
                disabled={isSubmitting}
              />
              <Link to="/forgot-password" className="text-sm font-medium text-slate-700 transition hover:text-slate-900">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" fullWidth loading={isSubmitting} disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Login'}
            </Button>
            <p className="mt-4 text-xs text-slate-500 sm:text-sm">
              By signing in, you agree to our{' '}
              <a href="/terms" className="font-semibold text-slate-700 hover:text-slate-900">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="/privacy" className="font-semibold text-slate-700 hover:text-slate-900">
                Privacy Policy
              </a>.
            </p>
          </form>
        </div>

      </div>
    </div>
  );
}
