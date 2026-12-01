export type AccountRole = "professional" | "broker";

export interface RegisterInput {
  fullName: string;
  phone: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface OnboardingInput {
  businessName: string;
  location: string;
  description: string;
}

export interface AuthAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: AccountRole | null;
  emailVerified: boolean;
  onboardingComplete: boolean;
  profile?: OnboardingInput;
}

export interface AuthSession {
  token: string;
  account: AuthAccount;
}
