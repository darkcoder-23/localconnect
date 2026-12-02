"use client";

import { BriefcaseBusiness, Building2, UserRound } from "lucide-react";
import type { AccountRole } from "@/features/authentication/types";

const roleOptions: Array<{
  role: AccountRole;
  title: string;
  description: string;
  Icon: typeof UserRound;
}> = [
  {
    role: "customer",
    title: "Customer",
    description: "Browse local services and brokers.",
    Icon: UserRound,
  },
  {
    role: "professional",
    title: "Service professional",
    description: "Offer services in your community.",
    Icon: BriefcaseBusiness,
  },
  {
    role: "broker",
    title: "Property broker",
    description: "Connect customers with properties.",
    Icon: Building2,
  },
];

interface RoleSelectorProps {
  value: AccountRole;
  onChange(role: AccountRole): void;
  compact?: boolean;
  roles?: AccountRole[];
}

export default function RoleSelector({
  value,
  onChange,
  compact = false,
  roles = ["customer", "professional", "broker"],
}: RoleSelectorProps) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-[#142B4A]">Account type</legend>
      <div className={`grid gap-3 ${compact ? "sm:grid-cols-2" : "md:grid-cols-3"}`}>
        {roleOptions.filter(({ role }) => roles.includes(role)).map(({ role, title, description, Icon }) => {
          const selected = value === role;
          return (
            <button
              key={role}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(role)}
              className={`rounded-xl border p-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                selected
                  ? "border-[#2563EB] bg-blue-50 ring-1 ring-[#2563EB]"
                  : "border-slate-200 bg-white hover:border-slate-400"
              }`}
            >
              <span className="flex items-center gap-2 text-sm font-semibold text-[#142B4A]">
                <Icon size={18} aria-hidden="true" />
                {title}
              </span>
              <span className="mt-1 block text-xs leading-5 text-slate-600">
                {description}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
