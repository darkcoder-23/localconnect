"use client";

import {
  createContext,
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { authStore, mockAuthAdapter } from "@/features/authentication/mockAdapter";
import type {
  AccountRole,
  AuthAccount,
  AuthSession,
  LoginInput,
  OnboardingInput,
  RegisterInput,
} from "@/features/authentication/types";

export interface AuthContextValue {
  account: AuthAccount | null;
  isReady: boolean;
  pendingRole: AccountRole | null;
  initializationError: string | null;
  register(input: RegisterInput): AuthSession;
  signIn(input: LoginInput): AuthSession;
  verifyEmail(code: string): AuthSession;
  requestPasswordReset(email: string): void;
  resetPassword(email: string, code: string, password: string): void;
  selectRole(role: AccountRole): AuthSession | null;
  completeOnboarding(input: OnboardingInput): AuthSession;
  signOut(): void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    authStore.subscribe,
    authStore.getSnapshot,
    authStore.getServerSnapshot,
  );
  const [pendingRole, setPendingRole] = useState<AccountRole | null>(null);
  const session = snapshot.session;

  const register = useCallback(
    (input: RegisterInput) => {
      const nextSession = mockAuthAdapter.register(input, pendingRole);
      setPendingRole(null);
      return nextSession;
    },
    [pendingRole],
  );

  const signIn = useCallback((input: LoginInput) => {
    return mockAuthAdapter.signIn(input);
  }, []);

  const verifyEmail = useCallback((code: string) => {
    return mockAuthAdapter.verifyEmail(code);
  }, []);

  const requestPasswordReset = useCallback((email: string) => {
    mockAuthAdapter.requestPasswordReset(email);
  }, []);

  const resetPassword = useCallback((email: string, code: string, password: string) => {
    mockAuthAdapter.resetPassword(email, code, password);
  }, []);

  const selectRole = useCallback(
    (role: AccountRole) => {
      if (!session) {
        setPendingRole(role);
        return null;
      }
      setPendingRole(null);
      return mockAuthAdapter.setRole(role);
    },
    [session],
  );

  const completeOnboarding = useCallback((input: OnboardingInput) => {
    return mockAuthAdapter.completeOnboarding(input);
  }, []);

  const signOut = useCallback(() => {
    mockAuthAdapter.signOut();
    setPendingRole(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      account: session?.account ?? null,
      isReady: snapshot.isReady,
      pendingRole,
      initializationError: snapshot.initializationError,
      register,
      signIn,
      verifyEmail,
      requestPasswordReset,
      resetPassword,
      selectRole,
      completeOnboarding,
      signOut,
    }),
    [
      session,
      snapshot.isReady,
      pendingRole,
      snapshot.initializationError,
      register,
      signIn,
      verifyEmail,
      requestPasswordReset,
      resetPassword,
      selectRole,
      completeOnboarding,
      signOut,
    ],
  );

  return (
    <AuthContext.Provider value={value}>
      {snapshot.initializationError && (
        <p className="bg-red-50 px-4 py-2 text-center text-sm text-red-700" role="alert">
          Demo session could not be loaded: {snapshot.initializationError}
        </p>
      )}
      {children}
    </AuthContext.Provider>
  );
}
