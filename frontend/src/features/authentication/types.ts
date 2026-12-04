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

export interface BasicOnboardingInput {
  businessName: string;
  location: string;
  description: string;
}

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

export type RoleOnboardingInput =
  | ProfessionalOnboardingInput
  | BrokerOnboardingInput;

export type OnboardingInput = BasicOnboardingInput | RoleOnboardingInput;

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
