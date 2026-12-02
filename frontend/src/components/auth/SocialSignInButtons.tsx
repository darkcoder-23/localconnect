"use client";

import type { SocialProvider } from "@/features/authentication/types";

interface SocialSignInButtonsProps {
  disabled?: boolean;
  onSelect(provider: SocialProvider): void;
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="size-5">
      <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.7c3.9-3.6 6-8.8 6-15Z" />
      <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.7-5.1c-1.8 1.2-4 2-6.8 2-5.2 0-9.6-3.5-11.2-8.2H5.9v5.2A20 20 0 0 0 24 44Z" />
      <path fill="#FBBC05" d="M12.8 27.9a12 12 0 0 1 0-7.8v-5.2H5.9a20 20 0 0 0 0 18.2l6.9-5.2Z" />
      <path fill="#EA4335" d="M24 11.9c3 0 5.7 1 7.8 3.1l5.8-5.8A19.4 19.4 0 0 0 24 4 20 20 0 0 0 5.9 14.9l6.9 5.2c1.6-4.7 6-8.2 11.2-8.2Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
      <path fill="#1877F2" d="M24 12a12 12 0 1 0-13.875 11.86v-8.39H7.08V12h3.045V9.36c0-3.005 1.79-4.665 4.53-4.665 1.312 0 2.685.234 2.685.234v2.95h-1.512c-1.49 0-1.955.925-1.955 1.875V12h3.328l-.532 3.47h-2.796v8.39A12.002 12.002 0 0 0 24 12Z" />
      <path fill="#fff" d="M16.669 15.47 17.2 12h-3.328V9.754c0-.95.465-1.875 1.955-1.875h1.512v-2.95s-1.373-.234-2.685-.234c-2.74 0-4.53 1.66-4.53 4.665V12H7.08v3.47h3.045v8.39a12.1 12.1 0 0 0 3.747 0v-8.39h2.797Z" />
    </svg>
  );
}

const providers: Array<{
  provider: SocialProvider;
  label: string;
  Icon: () => React.JSX.Element;
}> = [
  { provider: "google", label: "Google", Icon: GoogleIcon },
  { provider: "facebook", label: "Facebook", Icon: FacebookIcon },
];

export default function SocialSignInButtons({
  disabled = false,
  onSelect,
}: SocialSignInButtonsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {providers.map(({ provider, label, Icon }) => (
        <button
          key={provider}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(provider)}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-[#142B4A] transition hover:border-[#2563EB] hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Icon />
          <span>{label}</span>
          <span className="text-xs font-normal text-slate-500">(demo)</span>
        </button>
      ))}
    </div>
  );
}
