import type {
  AccountRole,
  AuthSession,
  LoginInput,
  OnboardingInput,
  RegisterInput,
} from "./types";

export const DEMO_VERIFICATION_CODE = "123456";

export function getOnboardingPath(role: AccountRole) {
  return `/onboarding/${role === "professional" ? "provider" : "broker"}`;
}

export interface AuthService {
  getSession(): AuthSession | null;
  register(input: RegisterInput, role: AccountRole | null): AuthSession;
  signIn(input: LoginInput): AuthSession;
  verifyEmail(code: string): AuthSession;
  requestPasswordReset(email: string): void;
  resetPassword(email: string, code: string, password: string): void;
  setRole(role: AccountRole): AuthSession;
  completeOnboarding(input: OnboardingInput): AuthSession;
  signOut(): void;
}
