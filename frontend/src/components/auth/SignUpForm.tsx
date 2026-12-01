"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { registerSchema } from "@/features/authentication/schemas";
import { useAuth } from "@/hooks/useAuth";
import FormMessage from "./FormMessage";
import PasswordInput from "./PasswordInput";

const inputClassName =
  "h-11 w-full rounded-md border border-[#82899B] bg-transparent px-3 text-sm text-[#20232B] outline-none transition placeholder:text-[#858995] focus:border-[#0B4299] focus:ring-2 focus:ring-[#0B4299]/15";

export default function SignUpForm() {
  const router = useRouter();
  const { register } = useAuth();
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    const result = registerSchema.safeParse(Object.fromEntries(formData.entries()));
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Check your details and try again.");
      return;
    }

    try {
      register(result.data);
      router.push("/verify-email");
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "Could not create your account.",
      );
    }
  }

  return (
    <section className="w-full rounded-[28px] bg-[#F4F3F6] p-6 shadow-sm sm:p-7">
      <header className="mb-8 text-center">
        <h1 className="text-5xl font-medium leading-tight tracking-tight text-[#0B4299] sm:text-[52px]">
          Create<br />Account
        </h1>
        <p className="mt-2 text-sm text-[#747782]">Sign up to get started</p>
      </header>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="full-name" className="mb-2 block text-xs font-medium text-[#20232B]">
            Full Name
          </label>
          <input
            id="full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            placeholder="John Doe"
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-xs font-medium text-[#20232B]">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="+1 (555) 123-4567"
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="register-email" className="mb-2 block text-xs font-medium text-[#20232B]">
            Email
          </label>
          <input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="register-password" className="mb-2 block text-xs font-medium text-[#20232B]">
            Password
          </label>
          <PasswordInput
            id="register-password"
            name="password"
            autoComplete="new-password"
            required
            placeholder="At least 8 characters"
          />
        </div>

        {error && <FormMessage>{error}</FormMessage>}

        <button
          type="submit"
          className="flex h-11 w-full items-center justify-center rounded-full bg-[#0B4299] px-5 text-sm font-semibold text-white transition hover:bg-[#08377F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4299]"
        >
          Create Account
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-[#718096]">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-[#0B4299] hover:underline">
          Sign in
        </Link>
      </p>
    </section>
  );
}
