import { useMutation } from '@tanstack/react-query';
import { authService } from '@/services/api/authService';
import { useAppDispatch } from '@/store/hooks';
import { loginSuccess, logout } from '@/store/slices/authSlice';
import { queryClient } from '@/services/queryClient';
import {
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  VerifyOtpPayload,
} from '@/services/api/types';

export function useLoginMutation() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (payload: LoginPayload) => authService.login(payload),
    onSuccess: (data) => {
      dispatch(loginSuccess(data.user));
      queryClient.setQueryData(['profile', 'me'], data.user);
    },
  });
}

export function useRegisterMutation() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (payload: RegisterPayload) => authService.register(payload),
    onSuccess: (data) => {
      dispatch(loginSuccess(data.user));
    },
  });
}

export function useVerifyEmailMutation() {
  return useMutation({
    mutationFn: (payload: VerifyOtpPayload) => authService.verifyEmail(payload),
  });
}

export function useResendCodeMutation() {
  return useMutation({
    mutationFn: (email: string) => authService.resendCode(email),
  });
}

export function useForgotPasswordMutation() {
  return useMutation({
    mutationFn: (payload: ForgotPasswordPayload) =>
      authService.forgotPassword(payload),
  });
}

export function useVerifyResetOtpMutation() {
  return useMutation({
    mutationFn: (payload: VerifyOtpPayload) =>
      authService.verifyResetOtp(payload),
  });
}

export function useResetPasswordMutation() {
  return useMutation({
    mutationFn: (payload: ResetPasswordPayload) =>
      authService.resetPassword(payload),
  });
}

export function useLogoutMutation() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSettled: () => {
      dispatch(logout());
      queryClient.clear();
    },
  });
}
