"use client";

import { BriefcaseBusiness, Building2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { AccountRole } from "@/features/authentication/types";

interface RoleSelectorProps {
  onSelect(role: AccountRole): void;
}

const roles: Array<{
  value: AccountRole;
  title: string;
  description: string;
  Icon: LucideIcon;
}> = [
  {
    value: "professional",
    title: "Service professional",
    description: "Offer local home or business services.",
    Icon: BriefcaseBusiness,
  },
  {
    value: "broker",
    title: "Property broker",
    description: "Connect people with property opportunities.",
    Icon: Building2,
  },
];

export default function RoleSelector({ onSelect }: RoleSelectorProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {roles.map(({ value, title, description, Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => onSelect(value)}
          className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-[#0B4299] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4299]"
        >
          <Icon aria-hidden="true" className="mb-4 size-7 text-[#0B4299]" />
          <span className="block font-semibold text-slate-900">{title}</span>
          <span className="mt-1 block text-sm text-slate-600">{description}</span>
        </button>
      ))}
    </div>
  );
}
