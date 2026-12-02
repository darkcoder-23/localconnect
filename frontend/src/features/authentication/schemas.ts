import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .email("Enter a valid email address.")
  .transform((email) => email.toLowerCase());

const nameSchema = z
  .string()
  .trim()
  .min(2, "Name must be at least 2 characters.")
  .max(100, "Name must be 100 characters or fewer.");

export const passwordSchema = z
  .string()
  .min(15, "Password must be at least 15 characters.")
  .max(128, "Password must be 128 characters or fewer.");

export const normalizeIndianMobile = (value: string) => {
  const digits = value.replace(/\D/g, "");
  const nationalNumber =
    digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  if (!/^[6-9]\d{9}$/.test(nationalNumber)) {
    return null;
  }
  return `+91${nationalNumber}`;
};

const optionalIndianMobileSchema = z
  .string()
  .trim()
  .optional()
  .transform((value, context) => {
    if (!value) {
      return undefined;
    }
    const normalized = normalizeIndianMobile(value);
    if (!normalized) {
      context.addIssue({
        code: "custom",
        message: "Enter a valid Indian mobile number.",
      });
      return z.NEVER;
    }
    return normalized;
  });

const requiredIndianMobileSchema = z
  .string()
  .trim()
  .transform((value, context) => {
    const normalized = normalizeIndianMobile(value);
    if (!normalized) {
      context.addIssue({
        code: "custom",
        message: "Enter a valid Indian mobile number.",
      });
      return z.NEVER;
    }
    return normalized;
  });

const termsSchema = z.boolean().refine(Boolean, "You must accept the terms to continue.");

export const registerSchema = z
  .object({
    name: nameSchema,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
    role: z.enum(["customer", "professional", "broker"]),
    mobile: optionalIndianMobileSchema,
    termsAccepted: termsSchema,
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password."),
  rememberMe: z.boolean().optional(),
});

export const socialSignupSchema = z.object({
  provider: z.enum(["google", "facebook"]),
  providerUserId: z.string().min(1),
  name: nameSchema,
  email: emailSchema,
  role: z.enum(["customer", "professional", "broker"]),
  termsAccepted: termsSchema,
});

export const verificationCodeSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Enter the 6-digit code."),
});

export const changeEmailSchema = z.object({ email: emailSchema });

export const requestResetSchema = z.object({ email: emailSchema });

export const resetPasswordSchema = z
  .object({
    email: emailSchema,
    code: z.string().regex(/^\d{6}$/, "Enter the 6-digit reset code."),
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

const nonEmptyList = (label: string) =>
  z.array(z.string().trim().min(1)).min(1, `Select or enter at least one ${label}.`);

export const professionalOnboardingSchema = z.object({
  role: z.literal("professional"),
  fullName: nameSchema,
  mobile: requiredIndianMobileSchema,
  categories: nonEmptyList("service category"),
  skills: z.string().trim().min(2, "Describe your skills."),
  experienceYears: z.coerce.number().int().min(0).max(60),
  city: z.string().trim().min(2, "Enter your city."),
  localities: nonEmptyList("locality"),
  postalCodes: z
    .array(z.string().regex(/^\d{6}$/, "PIN codes must contain 6 digits."))
    .min(1, "Enter at least one PIN code."),
  pricing: z.string().trim().min(1, "Add your pricing information."),
  availability: nonEmptyList("availability option"),
  contactConsent: z.literal(true, "Contact consent is required."),
});

export const brokerOnboardingSchema = z
  .object({
    role: z.literal("broker"),
    fullName: nameSchema,
    businessName: z.string().trim().min(2, "Enter your business name."),
    mobile: requiredIndianMobileSchema,
    areasCovered: nonEmptyList("area"),
    accommodationTypes: nonEmptyList("accommodation type"),
    minimumBudget: z.coerce.number().min(0),
    maximumBudget: z.coerce.number().min(0),
    brokerage: z.string().trim().min(1, "Describe your brokerage."),
    contactConsent: z.literal(true, "Contact consent is required."),
  })
  .refine((value) => value.maximumBudget >= value.minimumBudget, {
    message: "Maximum budget must be at least the minimum budget.",
    path: ["maximumBudget"],
  });

export const onboardingSchema = z.discriminatedUnion("role", [
  professionalOnboardingSchema,
  brokerOnboardingSchema,
]);

export const accountStatusSchema = z.enum([
  "pending_email",
  "active",
  "suspended",
  "deactivated",
]);
