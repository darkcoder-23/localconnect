import type {
  AccountRole,
  AuthResult,
  AuthSession,
  LoginInput,
  OnboardingInput,
  PasswordResetRequestResult,
  RegisterInput,
  RegistrationResult,
  ResetPasswordInput,
  SocialProvider,
  SocialSignupInput,
  SocialStartResult,
  VerificationResult,
} from "./types";

export const DEMO_EMAIL_OTP = "123456";
export const DEMO_PASSWORD_RESET_CODE = "654321";

export interface AuthService {
  register(input: RegisterInput): Promise<AuthResult<RegistrationResult>>;
  login(input: LoginInput): Promise<AuthResult<AuthSession>>;
  verifyEmail(code: string): Promise<AuthResult<AuthSession>>;
  resendEmail(): Promise<AuthResult<VerificationResult>>;
  changePendingEmail(email: string): Promise<AuthResult<VerificationResult>>;
  requestReset(email: string): Promise<AuthResult<PasswordResetRequestResult>>;
  resetPassword(input: ResetPasswordInput): Promise<AuthResult<void>>;
  getSession(): Promise<AuthResult<AuthSession | null>>;
  logout(): Promise<AuthResult<void>>;
  startSocialLogin(provider: SocialProvider): Promise<AuthResult<SocialStartResult>>;
  completeSocialSignup(input: SocialSignupInput): Promise<AuthResult<RegistrationResult>>;
  selectRole(role: AccountRole): Promise<AuthResult<AuthSession>>;
  submitOnboarding(profile: OnboardingInput): Promise<AuthResult<AuthSession>>;
}
