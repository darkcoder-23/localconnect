"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { socialSignupSchema } from "@/features/authentication/schemas";
import type { AccountRole, SocialDraft } from "@/features/authentication/types";
import { useAuth } from "@/hooks/useAuth";
import FormStatus from "./FormStatus";
import RoleSelector from "./RoleSelector";

interface SocialSignupFormProps {
  draft: SocialDraft;
  intent?: AccountRole | null;
  onCancel(): void;
}

export default function SocialSignupForm({
  draft,
  intent = null,
  onCancel,
}: SocialSignupFormProps) {
  const router = useRouter();
  const { roleIntent, setRoleIntent, completeSocialSignup } = useAuth();
  const [role, setRole] = useState<AccountRole>(intent ?? roleIntent ?? "customer");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    const input = {
      provider: draft.provider,
      providerUserId: draft.providerUserId,
      name: formData.get("name"),
      email: formData.get("email"),
      role,
      termsAccepted: formData.get("termsAccepted") === "on",
    };
    const parsed = socialSignupSchema.safeParse(input);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details and try again.");
      return;
    }

    setLoading(true);
    const result = await completeSocialSignup(parsed.data);
    setLoading(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    router.push("/verify-email");
  }

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <header>
        <p className="text-sm font-semibold text-[#2563EB]">
          {draft.provider === "google" ? "Google" : "Facebook"} demo sign-up
        </p>
        <h2 className="mt-1 text-xl font-bold text-[#142B4A]">Finish creating your account</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          No provider is contacted. Add a demo name and email; this email must be verified.
        </p>
      </header>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="social-name" className="mb-1.5 block text-sm font-medium text-[#142B4A]">
            Name
          </label>
          <input
            id="social-name"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            className="h-12 w-full rounded-lg border border-slate-300 px-3 text-base outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
        <div>
          <label htmlFor="social-email" className="mb-1.5 block text-sm font-medium text-[#142B4A]">
            Email
          </label>
          <input
            id="social-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="h-12 w-full rounded-lg border border-slate-300 px-3 text-base outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
        <RoleSelector
          value={role}
          onChange={(nextRole) => {
            setRole(nextRole);
            setRoleIntent(nextRole);
          }}
          compact
        />
        <label className="flex items-start gap-3 text-sm leading-5 text-slate-700">
          <input
            name="termsAccepted"
            type="checkbox"
            required
            className="mt-1 size-4 rounded border-slate-300 accent-[#2563EB]"
          />
          <span>
            I accept the <Link className="text-[#2563EB] underline" href="/privacy">terms and privacy policy</Link>.
          </span>
        </label>
        {error && <FormStatus kind="error">{error}</FormStatus>}
        <button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-lg bg-[#142B4A] px-4 font-semibold text-white transition hover:bg-[#1d3d68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? "Creating demo account…" : "Continue"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="w-full py-2 text-sm font-semibold text-slate-600 hover:text-[#142B4A] disabled:opacity-60"
        >
          Cancel
        </button>
      </form>
    </section>
  );
}
