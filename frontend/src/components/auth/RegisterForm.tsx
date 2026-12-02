"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { continueAfterAuthentication } from "@/features/authentication/authNavigation";
import { registerSchema } from "@/features/authentication/schemas";
import { getSafeReturnPath } from "@/features/authentication/returnPath";
import type { AccountRole, SocialProvider } from "@/features/authentication/types";
import { useAuth } from "@/hooks/useAuth";
import FormStatus from "./FormStatus";
import PasswordInput from "./PasswordInput";
import RoleSelector from "./RoleSelector";
import SocialSignInButtons from "./SocialSignInButtons";
import SocialSignupForm from "./SocialSignupForm";

interface RegisterFormProps {
  intent?: AccountRole | null;
  returnTo?: string | null;
}

const inputClass =
  "h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-base outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20";

export default function RegisterForm({ intent = null, returnTo = null }: RegisterFormProps) {
  const router = useRouter();
  const {
    roleIntent,
    setRoleIntent,
    register,
    selectRole,
    startSocialLogin,
    socialDraft,
    clearSocialDraft,
  } = useAuth();
  const [role, setRole] = useState<AccountRole>(intent ?? roleIntent ?? "customer");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function loginHref() {
    const params = new URLSearchParams();
    if (role !== "customer") params.set("intent", role);
    if (returnTo) params.set("returnTo", returnTo);
    const query = params.toString();
    return `/login${query ? `?${query}` : ""}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const data = new FormData(event.currentTarget);
    const parsed = registerSchema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      mobile: data.get("mobile"),
      password: data.get("password"),
      confirmPassword: data.get("confirmPassword"),
      role,
      termsAccepted: data.get("termsAccepted") === "on",
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details and try again.");
      return;
    }

    setLoading(true);
    const result = await register(parsed.data);
    setLoading(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    const safeReturnTo = getSafeReturnPath(returnTo);
    router.push(safeReturnTo ? `/verify-email?returnTo=${encodeURIComponent(safeReturnTo)}` : "/verify-email");
  }

  async function handleSocialLogin(provider: SocialProvider) {
    setError(null);
    setLoading(true);
    const result = await startSocialLogin(provider);
    setLoading(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    if (result.data.kind === "signup") {
      return;
    }

    const navigationResult = await continueAfterAuthentication({
      account: result.data.session.account,
      intent: intent ?? roleIntent,
      returnTo: getSafeReturnPath(returnTo),
      selectRole,
      router,
    });
    if (navigationResult && !navigationResult.ok) {
      setError(navigationResult.error.message);
    }
  }

  if (socialDraft) {
    return (
      <SocialSignupForm
        draft={socialDraft}
        intent={intent ?? roleIntent}
        onCancel={clearSocialDraft}
      />
    );
  }

  return (
    <section aria-busy={loading} className="space-y-5">
      <header className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-[#142B4A] sm:text-4xl">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-slate-600">Join LocalConnect with a demo account.</p>
      </header>

      <FormStatus kind="info">
        Demo only: use fictional details. Nothing is sent to a server or saved after this tab closes.
      </FormStatus>

      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="register-name" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            Name
          </label>
          <input
            id="register-name"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="register-email" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            Email
          </label>
          <input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputClass}
          />
        </div>
        <RoleSelector
          value={role}
          compact
          onChange={(nextRole) => {
            setRole(nextRole);
            setRoleIntent(nextRole);
          }}
        />
        <div>
          <label htmlFor="register-mobile" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            Mobile <span className="font-normal text-slate-500">(optional for customers)</span>
          </label>
          <input
            id="register-mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 98765 43210"
            className={inputClass}
          />
          {role !== "customer" && (
            <p className="mt-1 text-xs text-slate-500">
              A mobile number is required in professional onboarding and remains unverified until separately verified.
            </p>
          )}
        </div>
        <div>
          <label htmlFor="register-password" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            Password
          </label>
          <PasswordInput
            id="register-password"
            name="password"
            autoComplete="new-password"
            required
            minLength={15}
            maxLength={128}
            aria-describedby="password-guidance"
          />
          <p id="password-guidance" className="mt-1 text-xs text-slate-500">
            Use 15–128 characters. Spaces and paste are allowed.
          </p>
        </div>
        <div>
          <label htmlFor="register-confirm-password" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            Confirm password
          </label>
          <PasswordInput
            id="register-confirm-password"
            name="confirmPassword"
            autoComplete="new-password"
            required
            minLength={15}
            maxLength={128}
          />
        </div>
        <label className="flex items-start gap-3 text-sm leading-5 text-slate-700">
          <input
            name="termsAccepted"
            type="checkbox"
            required
            className="mt-1 size-4 rounded border-slate-300 accent-[#2563EB]"
          />
          <span>
            I accept the Terms of Service and{" "}
            <Link href="/privacy" className="font-medium text-[#2563EB] underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {error && <FormStatus kind="error">{error}</FormStatus>}
        <button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-lg bg-[#142B4A] px-4 font-semibold text-white transition hover:bg-[#1d3d68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <div className="flex items-center gap-3 text-xs text-slate-500">
        <span className="h-px flex-1 bg-slate-200" />
        <span>or sign up with a demo provider</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>
      <SocialSignInButtons disabled={loading} onSelect={handleSocialLogin} />

      <p className="text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link href={loginHref()} className="font-semibold text-[#2563EB] underline-offset-4 hover:underline">
          Sign in
        </Link>
      </p>
    </section>
  );
}
