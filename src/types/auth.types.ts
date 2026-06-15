export interface LoginFormData {
  email: string;
  password: string;
  rememberPassword?: boolean;
}

export interface ForgotPasswordFormData {
  email: string;
}

export interface VerifyOtpFormData {
  otp: string;
}

export interface SetNewPasswordFormData {
  newPassword: string;
  confirmNewPassword: string;
}
