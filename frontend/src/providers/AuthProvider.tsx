"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { mockAuthAdapter } from "@/features/authentication/mockAdapter";
import type {
  AccountRole,
  AuthAccount,
  AuthResult,
  AuthSession,
  LoginInput,
  OnboardingInput,
  RegisterInput,
  ResetPasswordInput,
  SocialDraft,
  SocialProvider,
  SocialSignupInput,
} from "@/features/authentication/types";
import type {
  PasswordResetRequestResult,
  RegistrationResult,
  SocialStartResult,
  VerificationResult,
} from "@/features/authentication/types";

export interface AuthContextValue {
  account: AuthAccount | null;
  session: AuthSession | null;
  isReady: boolean;
  roleIntent: AccountRole | null;
  socialDraft: SocialDraft | null;
  demoEmailCode: string | null;
  demoResetCode: string | null;
  setRoleIntent(role: AccountRole | null): void;
  clearSocialDraft(): void;
  register(input: RegisterInput): Promise<AuthResult<RegistrationResult>>;
  login(input: LoginInput): Promise<AuthResult<AuthSession>>;
  verifyEmail(code: string): Promise<AuthResult<AuthSession>>;
  resendEmail(): Promise<AuthResult<VerificationResult>>;
  changePendingEmail(email: string): Promise<AuthResult<VerificationResult>>;
  requestReset(email: string): Promise<AuthResult<PasswordResetRequestResult>>;
  resetPassword(input: ResetPasswordInput): Promise<AuthResult<void>>;
  startSocialLogin(provider: SocialProvider): Promise<AuthResult<SocialStartResult>>;
  completeSocialSignup(input: SocialSignupInput): Promise<AuthResult<RegistrationResult>>;
  selectRole(role: AccountRole): Promise<AuthResult<AuthSession>>;
  submitOnboarding(input: OnboardingInput): Promise<AuthResult<AuthSession>>;
  logout(): Promise<AuthResult<void>>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [roleIntent, setRoleIntent] = useState<AccountRole | null>(null);
  const [socialDraft, setSocialDraft] = useState<SocialDraft | null>(null);
  const [demoEmailCode, setDemoEmailCode] = useState<string | null>(null);
  const [demoResetCode, setDemoResetCode] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void mockAuthAdapter.getSession().then((result) => {
      if (!active) {
        return;
      }
      if (result.ok) {
        setSession(result.data);
      }
      setIsReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const register = useCallback(async (input: RegisterInput) => {
    const result = await mockAuthAdapter.register({
      ...input,
      role: roleIntent ?? input.role,
    });
    if (result.ok) {
      setSession(result.data.session);
      setDemoEmailCode(result.data.demoCode);
      setRoleIntent(null);
    }
    return result;
  }, [roleIntent]);

  const login = useCallback(async (input: LoginInput) => {
    const result = await mockAuthAdapter.login(input);
    if (result.ok) {
      setSession(result.data);
    }
    return result;
  }, []);

  const verifyEmail = useCallback(async (code: string) => {
    const result = await mockAuthAdapter.verifyEmail(code);
    if (result.ok) {
      setSession(result.data);
      setDemoEmailCode(null);
    }
    return result;
  }, []);

  const resendEmail = useCallback(async () => {
    const result = await mockAuthAdapter.resendEmail();
    if (result.ok) {
      setSession(result.data.session);
      setDemoEmailCode(result.data.demoCode);
    }
    return result;
  }, []);

  const changePendingEmail = useCallback(async (email: string) => {
    const result = await mockAuthAdapter.changePendingEmail(email);
    if (result.ok) {
      setSession(result.data.session);
      setDemoEmailCode(result.data.demoCode);
    }
    return result;
  }, []);

  const requestReset = useCallback(async (email: string) => {
    const result = await mockAuthAdapter.requestReset(email);
    if (result.ok) {
      setDemoResetCode(result.data.demoCode);
    }
    return result;
  }, []);

  const resetPassword = useCallback(async (input: ResetPasswordInput) => {
    const result = await mockAuthAdapter.resetPassword(input);
    if (result.ok) {
      setDemoResetCode(null);
    }
    return result;
  }, []);

  const startSocialLogin = useCallback(async (provider: SocialProvider) => {
    const result = await mockAuthAdapter.startSocialLogin(provider);
    if (result.ok) {
      if (result.data.kind === "login") {
        setSession(result.data.session);
        setSocialDraft(null);
      } else {
        setSocialDraft(result.data.draft);
      }
    }
    return result;
  }, []);

  const completeSocialSignup = useCallback(async (input: SocialSignupInput) => {
    const result = await mockAuthAdapter.completeSocialSignup({
      ...input,
      role: roleIntent ?? input.role,
    });
    if (result.ok) {
      setSession(result.data.session);
      setDemoEmailCode(result.data.demoCode);
      setSocialDraft(null);
      setRoleIntent(null);
    }
    return result;
  }, [roleIntent]);

  const selectRole = useCallback(async (role: AccountRole) => {
    const result = await mockAuthAdapter.selectRole(role);
    if (result.ok) {
      setSession(result.data);
      setRoleIntent(role);
    }
    return result;
  }, []);

  const submitOnboarding = useCallback(async (input: OnboardingInput) => {
    const result = await mockAuthAdapter.submitOnboarding(input);
    if (result.ok) {
      setSession(result.data);
    }
    return result;
  }, []);

  const logout = useCallback(async () => {
    const result = await mockAuthAdapter.logout();
    if (result.ok) {
      setSession(null);
      setRoleIntent(null);
      setSocialDraft(null);
      setDemoEmailCode(null);
      setDemoResetCode(null);
    }
    return result;
  }, []);

  const clearSocialDraft = useCallback(() => setSocialDraft(null), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      account: session?.account ?? null,
      session,
      isReady,
      roleIntent,
      socialDraft,
      demoEmailCode,
      demoResetCode,
      setRoleIntent,
      clearSocialDraft,
      register,
      login,
      verifyEmail,
      resendEmail,
      changePendingEmail,
      requestReset,
      resetPassword,
      startSocialLogin,
      completeSocialSignup,
      selectRole,
      submitOnboarding,
      logout,
    }),
    [
      session,
      isReady,
      roleIntent,
      socialDraft,
      demoEmailCode,
      demoResetCode,
      clearSocialDraft,
      register,
      login,
      verifyEmail,
      resendEmail,
      changePendingEmail,
      requestReset,
      resetPassword,
      startSocialLogin,
      completeSocialSignup,
      selectRole,
      submitOnboarding,
      logout,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
