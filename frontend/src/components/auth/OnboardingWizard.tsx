"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  brokerOnboardingSchema,
  professionalOnboardingSchema,
} from "@/features/authentication/schemas";
import type { AccountRole, RoleOnboardingInput } from "@/features/authentication/types";
import { useAuth } from "@/hooks/useAuth";
import FormMessage from "./FormMessage";

const categories = [
  "Cleaning",
  "Cooking",
  "Electrical",
  "Plumbing",
  "Carpentry",
  "Painting",
  "Appliance repair",
];
const availabilityOptions = ["Weekdays", "Weekends", "Evenings", "Flexible"];
const accommodationOptions = ["Single room", "Shared room", "PG", "Hostel", "1 BHK", "2 BHK", "Commercial"];

const inputClass =
  "h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-base outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20";
const textAreaClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20";

function splitList(value: FormDataEntryValue | null) {
  return typeof value === "string"
    ? value.split(/[\n,]/).map((part) => part.trim()).filter(Boolean)
    : [];
}

function numberValue(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text ? Number(text) : Number.NaN;
}

function CheckList({
  name,
  label,
  options,
  defaultValues = [],
}: {
  name: string;
  label: string;
  options: string[];
  defaultValues?: string[];
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-[#142B4A]">{label}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <label key={option} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700">
            <input
              type="checkbox"
              name={name}
              value={option}
              defaultChecked={defaultValues.includes(option)}
              className="size-4 accent-[#2563EB]"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Field({
  id,
  label,
  children,
  hint,
}: {
  id?: string;
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs leading-5 text-slate-500">{hint}</p>}
    </div>
  );
}

export default function OnboardingWizard({ role }: { role: Exclude<AccountRole, "customer"> }) {
  const router = useRouter();
  const { account, completeOnboarding } = useAuth();
  const [preview, setPreview] = useState<RoleOnboardingInput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function parseForm(formData: FormData): RoleOnboardingInput {
    if (role === "professional") {
      return {
        role,
        fullName: formData.get("fullName")?.toString() ?? "",
        mobile: formData.get("mobile")?.toString() ?? "",
        categories: formData.getAll("categories").map(String),
        skills: formData.get("skills")?.toString() ?? "",
        experienceYears: numberValue(formData.get("experienceYears")),
        city: formData.get("city")?.toString() ?? "",
        localities: splitList(formData.get("localities")),
        postalCodes: splitList(formData.get("postalCodes")),
        pricing: formData.get("pricing")?.toString() ?? "",
        availability: formData.getAll("availability").map(String),
        contactConsent: formData.get("contactConsent") === "on",
      };
    }

    return {
      role,
      fullName: formData.get("fullName")?.toString() ?? "",
      businessName: formData.get("businessName")?.toString() ?? "",
      mobile: formData.get("mobile")?.toString() ?? "",
      areasCovered: splitList(formData.get("areasCovered")),
      accommodationTypes: formData.getAll("accommodationTypes").map(String),
      minimumBudget: numberValue(formData.get("minimumBudget")),
      maximumBudget: numberValue(formData.get("maximumBudget")),
      brokerage: formData.get("brokerage")?.toString() ?? "",
      contactConsent: formData.get("contactConsent") === "on",
    };
  }

  function handlePreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    const input = parseForm(formData);
    const schema = role === "professional"
      ? professionalOnboardingSchema
      : brokerOnboardingSchema;
    const parsed = schema.safeParse(input);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Complete all required profile details.");
      return;
    }
    setPreview(parsed.data);
  }

  function handleSubmit() {
    if (!preview) return;
    setLoading(true);
    setError(null);
    try {
      completeOnboarding(preview);
      router.push(`/dashboard/${role}`);
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "Could not save this profile.",
      );
    } finally {
      setLoading(false);
    }
  }

  const fullName = preview?.fullName ?? account?.fullName ?? "";
  const mobile = preview?.mobile ?? account?.phone ?? "";

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm font-bold uppercase tracking-wide text-[#2563EB]">
          {role === "professional" ? "Service professional" : "Property broker"}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#142B4A]">
          Build your profile
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Add accurate details so local customers can find and contact you.
        </p>
      </header>

      <div className="grid gap-2 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
        <p>Email: <strong>{account?.emailVerified ? "Verified" : "Unverified"}</strong></p>
        <p>Mobile: <strong>Unverified</strong></p>
      </div>
      <p className="text-xs leading-5 text-slate-500">
        Your mobile number is not verified by this demo. Its presence does not confirm ownership.
      </p>

      <form className={`space-y-5 ${preview ? "hidden" : ""}`} onSubmit={handlePreview} noValidate>
        <Field id="onboarding-full-name" label="Full name">
          <input
            id="onboarding-full-name"
            name="fullName"
            defaultValue={fullName}
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            className={inputClass}
          />
        </Field>
        <Field
          id="onboarding-mobile"
          label="Indian mobile number"
          hint="Required for professional contact; it remains marked unverified."
        >
          <input
            id="onboarding-mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            defaultValue={mobile}
            placeholder="+91 98765 43210"
            required
            className={inputClass}
          />
        </Field>

        {role === "professional" ? (
          <>
            <CheckList
              name="categories"
              label="Service categories"
              options={categories}
              defaultValues={
                preview?.role === "professional" ? preview.categories : []
              }
            />
            <Field id="professional-skills" label="Skills and experience">
              <textarea
                id="professional-skills"
                name="skills"
                defaultValue={preview?.role === "professional" ? preview.skills : ""}
                rows={4}
                required
                className={textAreaClass}
              />
            </Field>
            <Field id="experience-years" label="Years of experience">
              <input
                id="experience-years"
                name="experienceYears"
                type="number"
                min={0}
                max={60}
                defaultValue={preview?.role === "professional" ? preview.experienceYears : ""}
                required
                className={inputClass}
              />
            </Field>
            <Field id="professional-city" label="City">
              <input
                id="professional-city"
                name="city"
                defaultValue={preview?.role === "professional" ? preview.city : ""}
                required
                className={inputClass}
              />
            </Field>
            <Field id="professional-localities" label="Localities" hint="Separate multiple localities with commas.">
              <textarea
                id="professional-localities"
                name="localities"
                defaultValue={preview?.role === "professional" ? preview.localities.join(", ") : ""}
                rows={2}
                required
                className={textAreaClass}
              />
            </Field>
            <Field id="professional-pins" label="PIN codes" hint="Use six-digit Indian PIN codes, separated by commas.">
              <textarea
                id="professional-pins"
                name="postalCodes"
                defaultValue={preview?.role === "professional" ? preview.postalCodes.join(", ") : ""}
                rows={2}
                required
                className={textAreaClass}
              />
            </Field>
            <Field id="professional-pricing" label="Pricing">
              <input
                id="professional-pricing"
                name="pricing"
                defaultValue={preview?.role === "professional" ? preview.pricing : ""}
                placeholder="For example, ₹500 per visit"
                required
                className={inputClass}
              />
            </Field>
            <CheckList
              name="availability"
              label="Availability"
              options={availabilityOptions}
              defaultValues={
                preview?.role === "professional" ? preview.availability : []
              }
            />
          </>
        ) : (
          <>
            <Field id="broker-business" label="Business or agency name">
              <input
                id="broker-business"
                name="businessName"
                defaultValue={preview?.role === "broker" ? preview.businessName : ""}
                required
                className={inputClass}
              />
            </Field>
            <Field id="broker-areas" label="Areas covered" hint="Separate cities or localities with commas.">
              <textarea
                id="broker-areas"
                name="areasCovered"
                defaultValue={preview?.role === "broker" ? preview.areasCovered.join(", ") : ""}
                rows={3}
                required
                className={textAreaClass}
              />
            </Field>
            <CheckList
              name="accommodationTypes"
              label="Accommodation types handled"
              options={accommodationOptions}
              defaultValues={
                preview?.role === "broker" ? preview.accommodationTypes : []
              }
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="minimum-budget" label="Minimum budget (₹)">
                <input
                  id="minimum-budget"
                  name="minimumBudget"
                  type="number"
                  min={0}
                  defaultValue={preview?.role === "broker" ? preview.minimumBudget : ""}
                  required
                  className={inputClass}
                />
              </Field>
              <Field id="maximum-budget" label="Maximum budget (₹)">
                <input
                  id="maximum-budget"
                  name="maximumBudget"
                  type="number"
                  min={0}
                  defaultValue={preview?.role === "broker" ? preview.maximumBudget : ""}
                  required
                  className={inputClass}
                />
              </Field>
            </div>
            <Field id="brokerage" label="Brokerage">
              <input
                id="brokerage"
                name="brokerage"
                defaultValue={preview?.role === "broker" ? preview.brokerage : ""}
                placeholder="Describe your brokerage terms"
                required
                className={inputClass}
              />
            </Field>
          </>
        )}

        <label className="flex items-start gap-3 text-sm leading-5 text-slate-700">
          <input
            name="contactConsent"
            type="checkbox"
            required
            defaultChecked={
              preview?.role === role ? preview.contactConsent : false
            }
            className="mt-1 size-4 rounded border-slate-300 accent-[#2563EB]"
          />
          <span>I consent to customers contacting me using the details in this profile.</span>
        </label>
        {error && <FormMessage>{error}</FormMessage>}
        <button
          type="submit"
          className="h-12 w-full rounded-lg bg-[#142B4A] font-semibold text-white hover:bg-[#1d3d68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          Preview profile
        </button>
      </form>

      {preview && (
        <section aria-labelledby="profile-preview-title" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
          <div>
            <h2 id="profile-preview-title" className="text-xl font-bold text-[#142B4A]">
              Preview profile
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Review these details before submitting for demo review.
            </p>
          </div>
          <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
            <PreviewItem label="Name" value={preview.fullName} />
            <PreviewItem label="Mobile (unverified)" value={preview.mobile} />
            {preview.role === "professional" ? (
              <>
                <PreviewItem label="Categories" value={preview.categories.join(", ")} />
                <PreviewItem label="Skills" value={preview.skills} />
                <PreviewItem label="City" value={preview.city} />
                <PreviewItem label="Localities" value={preview.localities.join(", ")} />
                <PreviewItem label="PIN codes" value={preview.postalCodes.join(", ")} />
                <PreviewItem label="Pricing" value={preview.pricing} />
                <PreviewItem label="Availability" value={preview.availability.join(", ")} />
              </>
            ) : (
              <>
                <PreviewItem label="Business" value={preview.businessName} />
                <PreviewItem
                  label="Areas covered"
                  value={preview.areasCovered.join(", ")}
                />
                <PreviewItem label="Accommodation types" value={preview.accommodationTypes.join(", ")} />
                <PreviewItem label="Budget range" value={`₹${preview.minimumBudget} – ₹${preview.maximumBudget}`} />
                <PreviewItem label="Brokerage" value={preview.brokerage} />
              </>
            )}
          </dl>
          <p className="text-xs text-slate-500">
            Identity status remains unverified. No property inventory is collected.
          </p>
          {error && <FormMessage>{error}</FormMessage>}
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setPreview(null)}
              disabled={loading}
              className="h-12 flex-1 rounded-lg border border-slate-300 font-semibold text-[#142B4A] hover:bg-slate-50 disabled:opacity-60"
            >
              Edit details
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="h-12 flex-1 rounded-lg bg-[#142B4A] font-semibold text-white hover:bg-[#1d3d68] disabled:cursor-wait disabled:opacity-60"
            >
              {loading ? "Submitting…" : "Submit profile"}
            </button>
          </div>
        </section>
      )}
    </section>
  );
}

function PreviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-semibold text-slate-700">{label}</dt>
      <dd className="mt-0.5 whitespace-pre-wrap text-slate-600">{value || "—"}</dd>
    </div>
  );
}
