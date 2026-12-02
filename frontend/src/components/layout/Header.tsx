"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Home Services", href: "/services" },
  { label: "Find Brokers", href: "/find-brokers" },
];

const linkClass =
  "rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-[#142B4A]";

export default function Header() {
  const router = useRouter();
  const { account, logout } = useAuth();
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const dashboardPath =
    account?.role === "broker"
      ? "/dashboard/broker"
      : account?.role === "professional"
        ? "/dashboard/professional"
        : "/dashboard/customer";

  async function handleLogout() {
    setLogoutError(null);
    const result = await logout();
    if (result.ok) {
      router.push("/");
    } else {
      setLogoutError(result.error.message);
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-4 sm:h-20 sm:px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#142B4A] text-lg font-bold text-white sm:size-10">
            L
          </span>
          <span className="text-lg font-bold tracking-tight text-[#142B4A] sm:text-xl">
            Local<span className="text-blue-600">Connect</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {account ? (
            <AccountMenu
              accountName={account.name}
              dashboardPath={dashboardPath}
              logoutError={logoutError}
              onLogout={handleLogout}
            />
          ) : (
            <GuestActions />
          )}
        </div>

        <details className="relative md:hidden">
          <summary
            aria-label="Open navigation menu"
            className="flex size-10 cursor-pointer list-none items-center justify-center rounded-lg border border-slate-200 text-[#142B4A]"
          >
            <Menu size={21} aria-hidden="true" />
          </summary>
          <div className="absolute right-0 top-12 flex w-[min(18rem,calc(100vw-2rem))] flex-col gap-1 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            ))}
            {account ? (
              <AccountLinks
                accountName={account.name}
                dashboardPath={dashboardPath}
                logoutError={logoutError}
                onLogout={handleLogout}
              />
            ) : (
              <GuestActions mobile />
            )}
          </div>
        </details>
      </div>
    </header>
  );
}

function GuestActions({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      <Link
        href="/login"
        className={
          mobile
            ? linkClass
            : "rounded-lg px-4 py-2.5 text-sm font-semibold text-[#142B4A] hover:bg-slate-100"
        }
      >
        Sign In
      </Link>
      <Link
        href="/join-as-provider"
        className={
          mobile
            ? "rounded-lg bg-[#142B4A] px-3 py-3 text-center text-sm font-semibold text-white"
            : "rounded-lg bg-[#142B4A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
        }
      >
        Join as Professional
      </Link>
    </>
  );
}

function AccountMenu({
  accountName,
  dashboardPath,
  logoutError,
  onLogout,
}: {
  accountName: string;
  dashboardPath: string;
  logoutError: string | null;
  onLogout(): void;
}) {
  return (
    <details className="relative">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#142B4A] hover:bg-slate-100">
        <span className="flex size-8 items-center justify-center rounded-full bg-blue-100 text-[#142B4A]">
          {accountName.slice(0, 1).toUpperCase()}
        </span>
        <span className="max-w-32 truncate">{accountName}</span>
      </summary>
      <div className="absolute right-0 top-12 z-10 flex w-60 flex-col gap-1 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
        <AccountLinks
          accountName={accountName}
          dashboardPath={dashboardPath}
          logoutError={logoutError}
          onLogout={onLogout}
        />
      </div>
    </details>
  );
}

function AccountLinks({
  accountName,
  dashboardPath,
  logoutError,
  onLogout,
}: {
  accountName: string;
  dashboardPath: string;
  logoutError: string | null;
  onLogout(): void;
}) {
  return (
    <>
      <p className="px-3 py-2 text-xs text-slate-500">Signed in as {accountName}</p>
      <Link href={dashboardPath} className={linkClass}>Dashboard</Link>
      <Link href="/profile" className={linkClass}>Profile</Link>
      <Link href="/favourites" className={linkClass}>Favourites</Link>
      <Link href="/settings" className={linkClass}>Settings</Link>
      {logoutError && <p role="alert" className="px-3 py-2 text-xs text-red-700">{logoutError}</p>}
      <button
        type="button"
        onClick={onLogout}
        className="rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-red-700 hover:bg-red-50"
      >
        Sign out
      </button>
    </>
  );
}

