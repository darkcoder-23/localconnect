export type AccountRole = "customer" | "professional" | "broker";
export type SocialProvider = "google" | "facebook";
export type AccountStatus = "pending_email" | "active" | "suspended" | "deactivated";
export type ProfileStatus = "draft" | "pending_review" | "approved" | "rejected" | "suspended";
export type IdentityStatus = "unverified" | "pending" | "verified" | "rejected";

export interface ProfessionalProfile {
  role: "professional";
  fullName: string;
  mobileE164: string;
  categories: string[];
  skills: string;
  experienceYears: number;
  city: string;
  localities: string[];
  postalCodes: string[];
  pricing: string;
  availability: string[];
  contactConsent: true;
}

export interface BrokerProfile {
  role: "broker";
  fullName: string;
  businessName: string;
  mobileE164: string;
  areasCovered: string[];
  accommodationTypes: string[];
  minimumBudget: number;
  maximumBudget: number;
  brokerage: string;
  contactConsent: true;
}

export type OnboardingProfile = ProfessionalProfile | BrokerProfile;

export interface ProfessionalOnboardingInput {
  role: "professional";
  fullName: string;
  mobile: string;
  categories: string[];
  skills: string;
  experienceYears: number;
  city: string;
  localities: string[];
  postalCodes: string[];
  pricing: string;
  availability: string[];
  contactConsent: boolean;
}

export interface BrokerOnboardingInput {
  role: "broker";
  fullName: string;
  businessName: string;
  mobile: string;
  areasCovered: string[];
  accommodationTypes: string[];
  minimumBudget: number;
  maximumBudget: number;
  brokerage: string;
  contactConsent: boolean;
}

export type OnboardingInput = ProfessionalOnboardingInput | BrokerOnboardingInput;

export interface AuthAccount {
  id: string;
  name: string;
  email: string;
  role: AccountRole;
  accountStatus: AccountStatus;
  emailVerified: boolean;
  mobileE164?: string;
  mobileVerified: boolean;
  identityStatus: IdentityStatus;
  profileStatus: ProfileStatus | null;
  profile: OnboardingProfile | null;
  authMethod: "password" | SocialProvider;
  termsAcceptedAt: string;
}

export interface AuthSession {
  account: AuthAccount;
  createdAt: number;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: AccountRole;
  mobile?: string;
  termsAccepted: boolean;
}

export interface LoginInput {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SocialSignupInput {
  provider: SocialProvider;
  providerUserId: string;
  name: string;
  email: string;
  role: AccountRole;
  termsAccepted: boolean;
}

export interface SocialDraft {
  provider: SocialProvider;
  providerUserId: string;
}

export interface ResetPasswordInput {
  email: string;
  code: string;
  password: string;
  confirmPassword: string;
}

export type AuthErrorCode =
  | "validation"
  | "email_exists"
  | "invalid_credentials"
  | "account_unavailable"
  | "invalid_code"
  | "expired_code"
  | "cooldown"
  | "no_pending_verification"
  | "social_account_exists"
  | "not_authenticated"
  | "role_mismatch"
  | "unknown";

export type AuthResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: { code: AuthErrorCode; message: string } };

export type SocialStartResult =
  | { kind: "login"; session: AuthSession }
  | { kind: "signup"; draft: SocialDraft };

export interface RegistrationResult {
  session: AuthSession;
  demoCode: string;
}

export interface VerificationResult {
  session: AuthSession;
  demoCode: string;
  expiresAt: number;
}

export interface PasswordResetRequestResult {
  message: string;
  demoCode: string;
}
