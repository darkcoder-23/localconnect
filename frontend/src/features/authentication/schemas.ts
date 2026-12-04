import { z } from "zod";

const passwordSchema = z.string().min(8, "Use at least 8 characters.");

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name."),
  phone: z.string().trim().min(7, "Enter a valid phone number."),
  email: z.string().trim().email("Enter a valid email address."),
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

export const verificationCodeSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Enter the 6-digit code."),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
});

export const resetPasswordSchema = z
  .object({
    email: z.string().trim().email("Enter a valid email address."),
    code: z.string().regex(/^\d{6}$/, "Enter the 6-digit code."),
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const onboardingSchema = z.object({
  businessName: z.string().trim().min(2, "Enter your business name."),
  location: z.string().trim().min(2, "Enter your service area."),
  description: z.string().trim().min(10, "Add at least 10 characters about your services."),
});

const requiredConsent = z.boolean().refine(Boolean, "Consent is required to continue.");

export const professionalOnboardingSchema = z.object({
  role: z.literal("professional"),
  fullName: z.string().trim().min(2, "Enter your full name."),
  mobile: z.string().trim().min(7, "Enter a valid mobile number."),
  categories: z.array(z.string()).min(1, "Select at least one service category."),
  skills: z.string().trim().min(2, "Describe your skills and experience."),
  experienceYears: z.number().int().min(0).max(60),
  city: z.string().trim().min(2, "Enter your city."),
  localities: z.array(z.string().trim().min(1)).min(1, "Enter at least one locality."),
  postalCodes: z.array(z.string().regex(/^\d{6}$/, "Enter valid six-digit PIN codes.")).min(1, "Enter at least one PIN code."),
  pricing: z.string().trim().min(1, "Enter your pricing."),
  availability: z.array(z.string()).min(1, "Select at least one availability option."),
  contactConsent: requiredConsent,
});

export const brokerOnboardingSchema = z.object({
  role: z.literal("broker"),
  fullName: z.string().trim().min(2, "Enter your full name."),
  businessName: z.string().trim().min(2, "Enter your business or agency name."),
  mobile: z.string().trim().min(7, "Enter a valid mobile number."),
  areasCovered: z.array(z.string().trim().min(1)).min(1, "Enter at least one area."),
  accommodationTypes: z.array(z.string()).min(1, "Select at least one accommodation type."),
  minimumBudget: z.number().finite().nonnegative("Enter a valid minimum budget."),
  maximumBudget: z.number().finite().nonnegative("Enter a valid maximum budget."),
  brokerage: z.string().trim().min(2, "Describe your brokerage terms."),
  contactConsent: requiredConsent,
}).refine((value) => value.maximumBudget >= value.minimumBudget, {
  message: "Maximum budget must be at least the minimum budget.",
  path: ["maximumBudget"],
});

export const onboardingProfileSchema = z.union([
  onboardingSchema,
  professionalOnboardingSchema,
  brokerOnboardingSchema,
]);

export const authSessionSchema = z.object({
  token: z.string().min(1),
  account: z.object({
    id: z.string().min(1),
    fullName: z.string(),
    email: z.string().email(),
    phone: z.string(),
    role: z.enum(["professional", "broker"]).nullable(),
    emailVerified: z.boolean(),
    onboardingComplete: z.boolean(),
    profile: onboardingProfileSchema.optional(),
  }),
});
