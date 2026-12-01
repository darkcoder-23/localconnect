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
    profile: onboardingSchema.optional(),
  }),
});
